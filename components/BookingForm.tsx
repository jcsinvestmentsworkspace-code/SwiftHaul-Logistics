"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2, AlertCircle, MessageCircle, ArrowLeft } from "lucide-react";
import { TextInput, SelectInput, TextareaInput } from "./form/FormField";
import SectionHeading from "./form/SectionHeading";
import { swiftHaulConfig } from "@/lib/config";
import { estimateLocalPrice, generateBookingReference } from "@/lib/booking";
import { buildWhatsAppUrl, bookingWhatsAppMessage } from "@/lib/whatsapp";

type DeliveryType = "local" | "intercity";
type Status = "idle" | "submitting" | "success" | "error";

interface FormState {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  university: string;
  otherUniversity: string;
  pickupLocation: string;
  pickupAddress: string;
  pickupDate: string;
  pickupTime: string;
  deliveryType: DeliveryType;
  destination: string;
  recipientName: string;
  recipientPhone: string;
  deliveryLocation: string;
  bags: string;
  weightKg: string;
  luggageDescription: string;
  specialInstructions: string;
  agreeProhibited: boolean;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  phone: "",
  whatsapp: "",
  email: "",
  university: swiftHaulConfig.universities[0]?.id ?? "",
  otherUniversity: "",
  pickupLocation: "",
  pickupAddress: "",
  pickupDate: "",
  pickupTime: "",
  deliveryType: "local",
  destination: "",
  recipientName: "",
  recipientPhone: "",
  deliveryLocation: "",
  bags: "1",
  weightKg: "",
  luggageDescription: "",
  specialInstructions: "",
  agreeProhibited: false,
};

const PHONE_REGEX = /^[0-9+\s-]{9,15}$/;

export default function BookingForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [bookingRef, setBookingRef] = useState("");

  const priceEstimate = useMemo(
    () => estimateLocalPrice(parseFloat(form.weightKg)),
    [form.weightKg]
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!PHONE_REGEX.test(form.phone.trim())) next.phone = "Enter a valid phone number.";
    if (!PHONE_REGEX.test(form.whatsapp.trim())) next.whatsapp = "Enter a valid WhatsApp number.";
    if (form.university === "other" && !form.otherUniversity.trim())
      next.otherUniversity = "Please tell us your university.";

    if (!form.pickupLocation.trim()) next.pickupLocation = "Pickup location is required.";
    if (!form.pickupAddress.trim()) next.pickupAddress = "Pickup address is required.";
    if (!form.pickupDate) next.pickupDate = "Choose a pickup date.";
    if (!form.pickupTime) next.pickupTime = "Choose a pickup time.";

    if (!form.destination.trim()) next.destination = "Destination is required.";
    if (!form.recipientName.trim()) next.recipientName = "Recipient name is required.";
    if (!PHONE_REGEX.test(form.recipientPhone.trim()))
      next.recipientPhone = "Enter a valid recipient phone number.";
    if (!form.deliveryLocation.trim()) next.deliveryLocation = "Delivery location is required.";

    const bagsNum = parseInt(form.bags, 10);
    if (!bagsNum || bagsNum < 1) next.bags = "Enter at least 1 bag.";
    const weightNum = parseFloat(form.weightKg);
    if (!weightNum || weightNum <= 0) next.weightKg = "Enter an estimated weight in kg.";

    if (!form.agreeProhibited)
      next.agreeProhibited = "Please confirm you're not sending prohibited items.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) {
      const firstError = document.querySelector('[aria-invalid="true"]');
      firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setStatus("submitting");
    const ref = generateBookingReference();

    const universityLabel =
      form.university === "other"
        ? form.otherUniversity
        : swiftHaulConfig.universities.find((u) => u.id === form.university)?.label ?? form.university;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    const payload = {
      access_key: accessKey ?? "",
      subject: `New SwiftHaul booking request — ${ref}`,
      from_name: "SwiftHaul Website",
      booking_reference: ref,
      full_name: form.fullName,
      phone: form.phone,
      whatsapp: form.whatsapp,
      email: form.email || "Not provided",
      university: universityLabel,
      pickup_location: form.pickupLocation,
      pickup_address: form.pickupAddress,
      pickup_date: form.pickupDate,
      pickup_time: form.pickupTime,
      delivery_type: form.deliveryType,
      destination: form.destination,
      recipient_name: form.recipientName,
      recipient_phone: form.recipientPhone,
      delivery_location: form.deliveryLocation,
      bags: form.bags,
      weight_kg: form.weightKg,
      estimated_local_price: priceEstimate.applicable ? priceEstimate.label : "N/A (intercity)",
      luggage_description: form.luggageDescription || "Not provided",
      special_instructions: form.specialInstructions || "None",
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setBookingRef(ref);
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="reveal is-visible mx-auto max-w-lg rounded-3xl border border-line bg-white p-8 text-center sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500/15 text-yellow-600" style={{ animation: "pop 0.5s cubic-bezier(0.16,1,0.3,1)" }}>
          <CheckCircle2 size={32} />
        </div>
        <h2 className="font-display mt-5 text-2xl font-bold text-navy-900">
          Booking Request Received!
        </h2>
        <p className="mt-3 text-sm text-ink-soft">
          Your request has been sent to SwiftHaul. A coordinator will contact
          you via WhatsApp or phone to confirm your route, pickup time, driver
          availability, and final price.
        </p>

        <div className="mt-6 rounded-2xl bg-paper-dim px-5 py-4">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-soft">
            Booking reference
          </p>
          <p className="font-display mt-1 text-2xl font-bold text-navy-900">{bookingRef}</p>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={buildWhatsAppUrl(bookingWhatsAppMessage(bookingRef))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle size={17} />
            Chat on WhatsApp
          </a>
          <Link
            href="/"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-paper-dim"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-2xl space-y-8">
      {/* Customer information */}
      <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
        <SectionHeading n="1" title="Your information" />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <TextInput
              id="fullName"
              label="Full name"
              placeholder="e.g. Ama Owusu"
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              error={errors.fullName}
              autoComplete="name"
            />
          </div>
          <TextInput
            id="phone"
            label="Phone number"
            type="tel"
            placeholder="020 012 6569"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            error={errors.phone}
            autoComplete="tel"
          />
          <TextInput
            id="whatsappNumber"
            label="WhatsApp number"
            type="tel"
            placeholder="024 123 4567"
            value={form.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            error={errors.whatsapp}
          />
          <div className="sm:col-span-2">
            <TextInput
              id="email"
              label="Email address"
              type="email"
              optional
              placeholder="swifthaullogistics889@gmail.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              error={errors.email}
              autoComplete="email"
            />
          </div>
          <div className="sm:col-span-2">
            <SelectInput
              id="university"
              label="University"
              value={form.university}
              onChange={(e) => update("university", e.target.value)}
              error={errors.university}
            >
              {swiftHaulConfig.universities.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </SelectInput>
          </div>
          {form.university === "other" && (
            <div className="sm:col-span-2">
              <TextInput
                id="otherUniversity"
                label="Your university"
                placeholder="Enter your university"
                value={form.otherUniversity}
                onChange={(e) => update("otherUniversity", e.target.value)}
                error={errors.otherUniversity}
              />
            </div>
          )}
        </div>
      </section>

      {/* Pickup */}
      <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
        <SectionHeading n="2" title="Pickup details" />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <TextInput
              id="pickupLocation"
              label="Pickup location"
              placeholder="e.g. Legon, Volta Hall"
              value={form.pickupLocation}
              onChange={(e) => update("pickupLocation", e.target.value)}
              error={errors.pickupLocation}
            />
          </div>
          <div className="sm:col-span-2">
            <TextareaInput
              id="pickupAddress"
              label="Pickup address / details"
              placeholder="Room number, landmark, or other directions"
              value={form.pickupAddress}
              onChange={(e) => update("pickupAddress", e.target.value)}
              error={errors.pickupAddress}
            />
          </div>
          <TextInput
            id="pickupDate"
            label="Preferred pickup date"
            type="date"
            value={form.pickupDate}
            onChange={(e) => update("pickupDate", e.target.value)}
            error={errors.pickupDate}
            min={new Date().toISOString().split("T")[0]}
          />
          <TextInput
            id="pickupTime"
            label="Preferred pickup time"
            type="time"
            value={form.pickupTime}
            onChange={(e) => update("pickupTime", e.target.value)}
            error={errors.pickupTime}
          />
        </div>
      </section>

      {/* Destination */}
      <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
        <SectionHeading n="3" title="Destination" />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <SelectInput
              id="deliveryType"
              label="Delivery type"
              value={form.deliveryType}
              onChange={(e) => update("deliveryType", e.target.value as DeliveryType)}
              hint="Local covers campus-to-campus moves; intercity covers city-to-city routes."
            >
              <option value="local">Local / Campus</option>
              <option value="intercity">Intercity</option>
            </SelectInput>
          </div>
          <div className="sm:col-span-2">
            <TextInput
              id="destination"
              label="Destination"
              placeholder="e.g. Kumasi, or WIUC campus"
              value={form.destination}
              onChange={(e) => update("destination", e.target.value)}
              error={errors.destination}
            />
          </div>
          <TextInput
            id="recipientName"
            label="Recipient name"
            placeholder="Who's receiving the luggage?"
            value={form.recipientName}
            onChange={(e) => update("recipientName", e.target.value)}
            error={errors.recipientName}
          />
          <TextInput
            id="recipientPhone"
            label="Recipient phone number"
            type="tel"
            placeholder="024 123 4567"
            value={form.recipientPhone}
            onChange={(e) => update("recipientPhone", e.target.value)}
            error={errors.recipientPhone}
          />
          <div className="sm:col-span-2">
            <TextareaInput
              id="deliveryLocation"
              label="Delivery location / details"
              placeholder="Hostel, house address, or landmark"
              value={form.deliveryLocation}
              onChange={(e) => update("deliveryLocation", e.target.value)}
              error={errors.deliveryLocation}
            />
          </div>
        </div>
      </section>

      {/* Luggage */}
      <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
        <SectionHeading n="4" title="Luggage details" />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextInput
            id="bags"
            label="Number of bags"
            type="number"
            min={1}
            value={form.bags}
            onChange={(e) => update("bags", e.target.value)}
            error={errors.bags}
          />
          <TextInput
            id="weightKg"
            label="Estimated total weight (kg)"
            type="number"
            min={0}
            step="0.5"
            placeholder="e.g. 25"
            value={form.weightKg}
            onChange={(e) => update("weightKg", e.target.value)}
            error={errors.weightKg}
          />
          <div className="sm:col-span-2">
            <TextInput
              id="luggageDescription"
              label="Luggage description"
              optional
              placeholder="e.g. 2 suitcases and a backpack"
              value={form.luggageDescription}
              onChange={(e) => update("luggageDescription", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <TextareaInput
              id="specialInstructions"
              label="Special instructions"
              optional
              placeholder="Fragile items, preferred contact times, etc."
              value={form.specialInstructions}
              onChange={(e) => update("specialInstructions", e.target.value)}
            />
          </div>
        </div>

        {/* Price estimator */}
        <div className="mt-6 rounded-2xl bg-navy-900 p-5 text-white">
          {form.deliveryType === "local" ? (
            priceEstimate.applicable ? (
              <>
                <p className="text-xs font-medium uppercase tracking-wide text-white/50">
                  Estimated price
                </p>
                <p className="font-display mt-1 text-3xl font-bold text-yellow-500">
                  {priceEstimate.label}
                </p>
                <p className="mt-2 text-xs text-white/50">
                  Final price will be confirmed by a SwiftHaul coordinator.
                </p>
              </>
            ) : (
              <p className="text-sm text-white/60">
                Enter the estimated weight to see a local price estimate.
              </p>
            )
          ) : (
            <p className="text-sm text-white/70">
              Intercity pricing will be confirmed after your booking request.
            </p>
          )}
        </div>

        <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
          <input
            type="checkbox"
            checked={form.agreeProhibited}
            onChange={(e) => update("agreeProhibited", e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-line text-navy-900 focus:ring-navy-900/20"
            aria-invalid={!!errors.agreeProhibited}
          />
          <span>
            I confirm this delivery does not include prohibited, dangerous, or
            illegal items.
          </span>
        </label>
        {errors.agreeProhibited && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.agreeProhibited}</p>
        )}
      </section>

      {status === "error" && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>
            We couldn&apos;t submit your request right now. Please try again
            or contact SwiftHaul directly on{" "}
            <a
              href={buildWhatsAppUrl(bookingWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-yellow-500 px-6 py-4 text-base font-semibold text-navy-900 transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Submitting booking request...
          </>
        ) : (
          "Submit Booking Request"
        )}
      </button>
    </form>
  );
}
