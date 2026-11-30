"use client";

import { useState } from "react";

const destinations = [
  { value: "Turkey", label: "Turkey", flag: "\u{1F1F9}\u{1F1F7}" },
  { value: "Saudi Arabia", label: "Saudi Arabia", flag: "\u{1F1F8}\u{1F1E6}" },
  { value: "United Kingdom", label: "United Kingdom", flag: "\u{1F1EC}\u{1F1E7}" },
];

const countries: [string, string][] = [
  ["Afghanistan", "\u{1F1E6}\u{1F1EB}"], ["Albania", "\u{1F1E6}\u{1F1F1}"], ["Algeria", "\u{1F1E9}\u{1F1FF}"], ["Andorra", "\u{1F1E6}\u{1F1E9}"],
  ["Angola", "\u{1F1E6}\u{1F1F4}"], ["Argentina", "\u{1F1E6}\u{1F1F7}"], ["Armenia", "\u{1F1E6}\u{1F1F2}"], ["Australia", "\u{1F1E6}\u{1F1FA}"],
  ["Austria", "\u{1F1E6}\u{1F1F9}"], ["Azerbaijan", "\u{1F1E6}\u{1F1FF}"], ["Bahamas", "\u{1F1E7}\u{1F1F8}"], ["Bahrain", "\u{1F1E7}\u{1F1ED}"],
  ["Bangladesh", "\u{1F1E7}\u{1F1E9}"], ["Barbados", "\u{1F1E7}\u{1F1E7}"], ["Belarus", "\u{1F1E7}\u{1F1FE}"], ["Belgium", "\u{1F1E7}\u{1F1EA}"],
  ["Belize", "\u{1F1E7}\u{1F1FF}"], ["Bolivia", "\u{1F1E7}\u{1F1F4}"], ["Bosnia and Herzegovina", "\u{1F1E7}\u{1F1E6}"], ["Botswana", "\u{1F1E7}\u{1F1FC}"],
  ["Brazil", "\u{1F1E7}\u{1F1F7}"], ["Brunei", "\u{1F1E7}\u{1F1F3}"], ["Bulgaria", "\u{1F1E7}\u{1F1EC}"], ["Cambodia", "\u{1F1F0}\u{1F1ED}"],
  ["Cameroon", "\u{1F1E8}\u{1F1F2}"], ["Canada", "\u{1F1E8}\u{1F1E6}"], ["Chile", "\u{1F1E8}\u{1F1F1}"], ["China", "\u{1F1E8}\u{1F1F3}"],
  ["Colombia", "\u{1F1E8}\u{1F1F4}"], ["Costa Rica", "\u{1F1E8}\u{1F1F7}"], ["Croatia", "\u{1F1ED}\u{1F1F7}"], ["Cuba", "\u{1F1E8}\u{1F1FA}"],
  ["Cyprus", "\u{1F1E8}\u{1F1FE}"], ["Czech Republic", "\u{1F1E8}\u{1F1FF}"], ["Denmark", "\u{1F1E9}\u{1F1F0}"], ["Dominican Republic", "\u{1F1E9}\u{1F1F4}"],
  ["Ecuador", "\u{1F1EA}\u{1F1E8}"], ["Egypt", "\u{1F1EA}\u{1F1EC}"], ["El Salvador", "\u{1F1F8}\u{1F1FB}"], ["Estonia", "\u{1F1EA}\u{1F1EA}"],
  ["Ethiopia", "\u{1F1EA}\u{1F1F9}"], ["Fiji", "\u{1F1EB}\u{1F1EF}"], ["Finland", "\u{1F1EB}\u{1F1EE}"], ["France", "\u{1F1EB}\u{1F1F7}"],
  ["Georgia", "\u{1F1EC}\u{1F1EA}"], ["Germany", "\u{1F1E9}\u{1F1EA}"], ["Ghana", "\u{1F1EC}\u{1F1ED}"], ["Greece", "\u{1F1EC}\u{1F1F7}"],
  ["Guatemala", "\u{1F1EC}\u{1F1F9}"], ["Honduras", "\u{1F1ED}\u{1F1F3}"], ["Hong Kong", "\u{1F1ED}\u{1F1F0}"], ["Hungary", "\u{1F1ED}\u{1F1FA}"],
  ["Iceland", "\u{1F1EE}\u{1F1F8}"], ["India", "\u{1F1EE}\u{1F1F3}"], ["Indonesia", "\u{1F1EE}\u{1F1E9}"], ["Iran", "\u{1F1EE}\u{1F1F7}"],
  ["Iraq", "\u{1F1EE}\u{1F1F6}"], ["Ireland", "\u{1F1EE}\u{1F1EA}"], ["Israel", "\u{1F1EE}\u{1F1F1}"], ["Italy", "\u{1F1EE}\u{1F1F9}"],
  ["Jamaica", "\u{1F1EF}\u{1F1F2}"], ["Japan", "\u{1F1EF}\u{1F1F5}"], ["Jordan", "\u{1F1EF}\u{1F1F4}"], ["Kazakhstan", "\u{1F1F0}\u{1F1FF}"],
  ["Kenya", "\u{1F1F0}\u{1F1EA}"], ["Kuwait", "\u{1F1F0}\u{1F1FC}"], ["Kyrgyzstan", "\u{1F1F0}\u{1F1EC}"], ["Latvia", "\u{1F1F1}\u{1F1FB}"],
  ["Lebanon", "\u{1F1F1}\u{1F1E7}"], ["Libya", "\u{1F1F1}\u{1F1FE}"], ["Lithuania", "\u{1F1F1}\u{1F1F9}"], ["Luxembourg", "\u{1F1F1}\u{1F1FA}"],
  ["Malaysia", "\u{1F1F2}\u{1F1FE}"], ["Maldives", "\u{1F1F2}\u{1F1FB}"], ["Malta", "\u{1F1F2}\u{1F1F9}"], ["Mauritius", "\u{1F1F2}\u{1F1FA}"],
  ["Mexico", "\u{1F1F2}\u{1F1FD}"], ["Moldova", "\u{1F1F2}\u{1F1E9}"], ["Monaco", "\u{1F1F2}\u{1F1E8}"], ["Mongolia", "\u{1F1F2}\u{1F1F3}"],
  ["Morocco", "\u{1F1F2}\u{1F1E6}"], ["Myanmar", "\u{1F1F2}\u{1F1F2}"], ["Nepal", "\u{1F1F3}\u{1F1F5}"], ["Netherlands", "\u{1F1F3}\u{1F1F1}"],
  ["New Zealand", "\u{1F1F3}\u{1F1FF}"], ["Nigeria", "\u{1F1F3}\u{1F1EC}"], ["North Macedonia", "\u{1F1F2}\u{1F1F0}"], ["Norway", "\u{1F1F3}\u{1F1F4}"],
  ["Oman", "\u{1F1F4}\u{1F1F2}"], ["Pakistan", "\u{1F1F5}\u{1F1F0}"], ["Panama", "\u{1F1F5}\u{1F1E6}"], ["Paraguay", "\u{1F1F5}\u{1F1FE}"],
  ["Peru", "\u{1F1F5}\u{1F1EA}"], ["Philippines", "\u{1F1F5}\u{1F1ED}"], ["Poland", "\u{1F1F5}\u{1F1F1}"], ["Portugal", "\u{1F1F5}\u{1F1F9}"],
  ["Qatar", "\u{1F1F6}\u{1F1E6}"], ["Romania", "\u{1F1F7}\u{1F1F4}"], ["Russia", "\u{1F1F7}\u{1F1FA}"], ["Saudi Arabia", "\u{1F1F8}\u{1F1E6}"],
  ["Senegal", "\u{1F1F8}\u{1F1F3}"], ["Serbia", "\u{1F1F7}\u{1F1F8}"], ["Singapore", "\u{1F1F8}\u{1F1EC}"], ["Slovakia", "\u{1F1F8}\u{1F1F0}"],
  ["Slovenia", "\u{1F1F8}\u{1F1EE}"], ["South Africa", "\u{1F1FF}\u{1F1E6}"], ["South Korea", "\u{1F1F0}\u{1F1F7}"], ["Spain", "\u{1F1EA}\u{1F1F8}"],
  ["Sri Lanka", "\u{1F1F1}\u{1F1F0}"], ["Sudan", "\u{1F1F8}\u{1F1E9}"], ["Sweden", "\u{1F1F8}\u{1F1EA}"], ["Switzerland", "\u{1F1E8}\u{1F1ED}"],
  ["Syria", "\u{1F1F8}\u{1F1FE}"], ["Taiwan", "\u{1F1F9}\u{1F1FC}"], ["Tanzania", "\u{1F1F9}\u{1F1FF}"], ["Thailand", "\u{1F1F9}\u{1F1ED}"],
  ["Tunisia", "\u{1F1F9}\u{1F1F3}"], ["Turkey", "\u{1F1F9}\u{1F1F7}"], ["Uganda", "\u{1F1FA}\u{1F1EC}"], ["Ukraine", "\u{1F1FA}\u{1F1E6}"],
  ["United Arab Emirates", "\u{1F1E6}\u{1F1EA}"], ["United Kingdom", "\u{1F1EC}\u{1F1E7}"], ["United States", "\u{1F1FA}\u{1F1F8}"], ["Uruguay", "\u{1F1FA}\u{1F1FE}"],
  ["Uzbekistan", "\u{1F1FA}\u{1F1FF}"], ["Venezuela", "\u{1F1FB}\u{1F1EA}"], ["Vietnam", "\u{1F1FB}\u{1F1F3}"], ["Yemen", "\u{1F1FE}\u{1F1EA}"],
  ["Zambia", "\u{1F1FF}\u{1F1F2}"], ["Zimbabwe", "\u{1F1FF}\u{1F1FC}"],
];

const reasons = [
  { value: "tourism", label: "Tourism", desc: "Sightseeing and leisure" },
  { value: "business", label: "Business visit", desc: "Meetings and events" },
  { value: "family", label: "Visit family or friends", desc: "Staying with people you know" },
];

const speeds = [
  { value: "standard", label: "Standard", time: "3\u20135 working days", price: "$0.00" },
  { value: "express", label: "Express", time: "1\u20132 working days", price: "$0.00" },
  { value: "urgent", label: "Urgent", time: "Within 24 hours", price: "$0.00" },
];

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const steps = ["Your trip", "Travellers", "Review & payment"];

const inputCls =
  "w-full appearance-none rounded-lg border border-gray-200 bg-white px-4 py-3 text-[13px] text-[#0b2545] transition-colors focus:border-[#0b2545] focus:outline-none";

const selectCls = `${inputCls} pr-9`;

const labelCls = "mb-1.5 block text-[12px] font-semibold text-[#0b2545]";

function SelectArrow() {
  return (
    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
      <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
        <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function ApplyPage() {
  const [step, setStep] = useState(0);
  const [subStep, setSubStep] = useState(0);
  const [form, setForm] = useState({
    destination: "Saudi Arabia",
    passport: "Pakistan",
    reason: "tourism",
    arrivalMonth: "",
    arrivalDay: "",
    arrivalYear: "",
    departureMonth: "",
    departureDay: "",
    departureYear: "",
    speed: "standard",
    firstName: "",
    lastName: "",
    dobMonth: "",
    dobDay: "",
    dobYear: "",
    passportCountry: "Pakistan",
    passportNumber: "",
    expiryMonth: "",
    expiryDay: "",
    expiryYear: "",
    email: "",
    phoneCode: "+92",
    phone: "",
    liveCountry: "Pakistan",
    address: "",
    hajj: "",
  });
  const [message, setMessage] = useState<string | null>(null);
  const [submittedApps, setSubmittedApps] = useState<
    { tracking_id: string; full_name: string }[] | null
  >(null);
  const [loading, setLoading] = useState(false);
  const [travellers, setTravellers] = useState<Record<string, string>[]>([]);
  const [openIdx, setOpenIdx] = useState(0);
  const [agreed, setAgreed] = useState(false);

  const travellerKeys = [
    "firstName", "lastName",
    "dobMonth", "dobDay", "dobYear",
    "passportCountry", "passportNumber",
    "expiryMonth", "expiryDay", "expiryYear",
    "email", "phoneCode", "phone",
    "liveCountry", "address", "hajj",
  ];

  function draftData() {
    const d: Record<string, string> = {};
    travellerKeys.forEach((k) => {
      d[k] = form[k as keyof typeof form];
    });
    return d;
  }

  function resetDraft() {
    setForm((f) => ({
      ...f,
      firstName: "", lastName: "",
      dobMonth: "", dobDay: "", dobYear: "",
      passportCountry: "Pakistan", passportNumber: "",
      expiryMonth: "", expiryDay: "", expiryYear: "",
      email: "", phoneCode: "+92", phone: "",
      liveCountry: "Pakistan", address: "", hajj: "",
    }));
  }

  function set(name: string, value: string) {
    setForm((f) => ({ ...f, [name]: value }));
  }

  function dateGroup(
    prefix: "arrival" | "departure" | "dob" | "expiry",
    label: string
  ) {
    return (
      <div>
        <label className={labelCls}>
          {label} <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          <div className="relative">
            <select
              value={form[`${prefix}Month` as keyof typeof form]}
              onChange={(e) => set(`${prefix}Month`, e.target.value)}
              className={selectCls}
            >
              <option value="">Month</option>
              {months.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <SelectArrow />
          </div>
          <div className="relative">
            <select
              value={form[`${prefix}Day` as keyof typeof form]}
              onChange={(e) => set(`${prefix}Day`, e.target.value)}
              className={selectCls}
            >
              <option value="">Day</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <SelectArrow />
          </div>
          <div className="relative">
            <select
              value={form[`${prefix}Year` as keyof typeof form]}
              onChange={(e) => set(`${prefix}Year`, e.target.value)}
              className={selectCls}
            >
              <option value="">Year</option>
              {[2026, 2027, 2028].map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <SelectArrow />
          </div>
        </div>
      </div>
    );
  }

  const needsRequirements = form.destination === "Saudi Arabia";

  function editTraveller(i: number, targetSubStep: number) {
    const t = travellers[i];
    if (!t) return;
    setTravellers((ts) => ts.filter((_, j) => j !== i));
    setForm((f) => ({ ...f, ...t }));
    setSubStep(targetSubStep);
    setStep(1);
  }

  function handleNext() {
    if (step === 0 && travellers.length > 0) {
      setSubStep(2);
      setStep(1);
      return;
    }
    if (step === 1 && subStep === 0) {
      if (needsRequirements) {
        setSubStep(1);
      } else {
        setTravellers((t) => [...t, draftData()]);
        setSubStep(2);
      }
      return;
    }
    if (step === 1 && subStep === 1) {
      setTravellers((t) => [...t, draftData()]);
      setSubStep(2);
      return;
    }
    setSubStep(0);
    setStep((s) => Math.min(steps.length - 1, s + 1));
  }

  function handleBack() {
    if (step === 1 && subStep === 2) {
      // Re-open the last saved traveller for editing
      const last = travellers[travellers.length - 1];
      if (last) {
        setTravellers((t) => t.slice(0, -1));
        setForm((f) => ({ ...f, ...last }));
        setSubStep(needsRequirements ? 1 : 0);
        return;
      }
      setSubStep(needsRequirements ? 1 : 0);
      return;
    }
    if (subStep > 0) {
      setSubStep(0);
      return;
    }
    setStep((s) => Math.max(0, s - 1));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: travellers[0]
            ? `${travellers[0].firstName} ${travellers[0].lastName}`.trim()
            : `${form.firstName} ${form.lastName}`.trim(),
          email: travellers[0]?.email || form.email,
          phone: travellers[0]?.phone || form.phone,
          destination: form.destination,
          visaType: form.reason,
          travellers,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const list =
          Array.isArray(data.applications) && data.applications.length
            ? data.applications
            : [{ tracking_id: data.trackingId, full_name: "" }];
        setSubmittedApps(list);
      } else {
        setMessage("Submission failed. Please try again.");
      }
    } catch {
      setMessage("Unable to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[var(--card-bg)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[220px_1fr] lg:gap-12 lg:py-14">
        {/* Sidebar */}
        <aside>
          <h2 className="text-[15px] font-bold text-[#0b2545]">Your application</h2>
          <ul className="mt-5 flex flex-col gap-1.5">
            {steps.map((s, i) => (
              <li
                key={s}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 ${
                  i === step ? "bg-[#eef1f5]" : ""
                }`}
              >
                {i < step ? (
                  <span className="flex h-4 w-4 items-center justify-center text-[#0b2545]">
                    <svg width="11" height="9" viewBox="0 0 12 10" fill="none">
                      <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                ) : (
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      i === step ? "border-[#0b2545]" : "border-gray-300"
                    }`}
                  >
                    {i === step && (
                      <span className="h-2 w-2 rounded-full bg-[#0b2545]" />
                    )}
                  </span>
                )}
                <span
                  className={`text-[13px] ${
                    i <= step
                      ? "font-semibold text-[#0b2545]"
                      : "text-[var(--muted-text)]"
                  }`}
                >
                  {s}
                </span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Form card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* Card header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#14532d] text-white">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1.5l1.8 3.7 4.2.6-3 3 .7 4.2L8 11l-3.7 2 .7-4.2-3-3 4.2-.6L8 1.5z" fill="currentColor" />
                </svg>
              </span>
              <p className="text-[13px] font-semibold text-[#0b2545]">
                {form.destination} &middot; Visit visa
              </p>
            </div>
            <p className="text-[12px] text-[var(--muted-text)]">
              Step {step + 1} of {steps.length}
            </p>
          </div>
          <div className="h-[3px] bg-gray-100">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>

          <form onSubmit={handleSubmit} className="px-6 py-7 lg:px-8">
            {step === 0 && (
              <div className="flex flex-col gap-6">
                <h3 className="text-2xl font-bold text-[#0b2545]">Your trip</h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Destination</label>
                    <div className="relative">
                      <select
                        value={form.destination}
                        onChange={(e) => set("destination", e.target.value)}
                        className={selectCls}
                      >
                        {destinations.map((d) => (
                          <option key={d.value} value={d.value}>
                            {d.flag} {d.label}
                          </option>
                        ))}
                      </select>
                      <SelectArrow />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>
                      My passport is from <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={form.passport}
                        onChange={(e) => set("passport", e.target.value)}
                        className={selectCls}
                      >
                        {countries.map(([name, flag]) => (
                          <option key={name} value={name}>
                            {flag} {name}
                          </option>
                        ))}
                      </select>
                      <SelectArrow />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>
                    Reason for travel <span className="text-red-500">*</span>
                  </label>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {reasons.map((r) => (
                      <button
                        type="button"
                        key={r.value}
                        onClick={() => set("reason", r.value)}
                        className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-left transition-colors ${
                          form.reason === r.value
                            ? "border-[#0b2545] bg-[var(--card-bg)]"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                            form.reason === r.value
                              ? "border-[#0b2545]"
                              : "border-gray-300"
                          }`}
                        >
                          {form.reason === r.value && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0b2545]" />
                          )}
                        </span>
                        <span>
                          <span className="block text-[13px] font-semibold text-[#0b2545]">
                            {r.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[var(--muted-text)]">
                            {r.desc}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {dateGroup("arrival", "Arrival date")}
                {dateGroup("departure", "Departure date")}

                <div>
                  <label className={labelCls}>
                    Processing speed <span className="text-red-500">*</span>
                  </label>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {speeds.map((s) => (
                      <button
                        type="button"
                        key={s.value}
                        onClick={() => set("speed", s.value)}
                        className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-left transition-colors ${
                          form.speed === s.value
                            ? "border-[#0b2545] bg-[var(--card-bg)]"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                            form.speed === s.value
                              ? "border-[#0b2545]"
                              : "border-gray-300"
                          }`}
                        >
                          {form.speed === s.value && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0b2545]" />
                          )}
                        </span>
                        <span>
                          <span className="block text-[13px] font-semibold text-[#0b2545]">
                            {s.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[var(--muted-text)]">
                            {s.time}
                          </span>
                          <span className="mt-0.5 block text-[11px] font-semibold text-[#0b2545]">
                            {s.price}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 1 && subStep === 0 && (
              <div className="flex flex-col gap-6">
                <h3 className="text-2xl font-bold text-[#0b2545]">
                  Your passport
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>
                      First name(s) <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={form.firstName}
                      onChange={(e) => set("firstName", e.target.value)}
                      className={inputCls}
                      placeholder="Muhammad Ali"
                    />
                    <p className="mt-1.5 text-[11px] font-medium text-[var(--accent)]">
                      Check this matches your passport exactly.
                    </p>
                  </div>
                  <div>
                    <label className={labelCls}>
                      Last name <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={form.lastName}
                      onChange={(e) => set("lastName", e.target.value)}
                      className={inputCls}
                      placeholder="Khan"
                    />
                  </div>
                </div>

                {dateGroup("dob", "Date of birth")}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>
                      Passport country <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={form.passportCountry}
                        onChange={(e) => set("passportCountry", e.target.value)}
                        className={selectCls}
                      >
                        {countries.map(([name, flag]) => (
                          <option key={name} value={name}>
                            {flag} {name}
                          </option>
                        ))}
                      </select>
                      <SelectArrow />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>
                      Passport number <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={form.passportNumber}
                      onChange={(e) => set("passportNumber", e.target.value)}
                      className={inputCls}
                      placeholder="AB1234567"
                    />
                  </div>
                </div>

                {dateGroup("expiry", "Passport expiry")}

                <div className="border-t border-gray-100 pt-6">
                  <h4 className="text-[15px] font-bold text-[#0b2545]">
                    Contact details
                  </h4>
                  <p className="mt-1 text-[11px] text-[var(--muted-text)]">
                    We&apos;ll use these to send updates about your application.
                  </p>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelCls}>
                        Email address <span className="text-red-500">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        className={inputCls}
                        placeholder="name@example.com"
                      />
                    </div>
                    <div>
                      <label className={labelCls}>
                        Telephone <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-[110px_1fr] gap-3">
                        <div className="relative">
                          <select
                            required
                            value={form.phoneCode}
                            onChange={(e) => set("phoneCode", e.target.value)}
                            className={selectCls}
                          >
                            <option value="+92">🇵🇰 +92</option>
                            <option value="+966">🇸🇦 +966</option>
                            <option value="+971">🇦🇪 +971</option>
                            <option value="+90">🇹🇷 +90</option>
                            <option value="+44">🇬🇧 +44</option>
                            <option value="+1">🇺🇸 +1</option>
                          </select>
                          <SelectArrow />
                        </div>
                        <input
                          required
                          value={form.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          className={inputCls}
                          placeholder="300 1234567"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 sm:max-w-[50%]">
                    <label className={labelCls}>
                      Where do you live? <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={form.liveCountry}
                        onChange={(e) => set("liveCountry", e.target.value)}
                        className={selectCls}
                      >
                        {countries.map(([name, flag]) => (
                          <option key={name} value={name}>
                            {flag} {name}
                          </option>
                        ))}
                      </select>
                      <SelectArrow />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className={labelCls}>
                      Residential address <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={form.address}
                      onChange={(e) => set("address", e.target.value)}
                      className={inputCls}
                      placeholder="House number, street, area, city, postal code"
                    />
                    <p className="mt-1.5 text-[11px] text-[var(--muted-text)]">
                      Use the address where you currently live.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && subStep === 1 && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#0b2545]">
                    Requirements for your trip to {form.destination}
                  </h3>
                  <p className="mt-2 text-[12px] text-[var(--muted-text)]">
                    Answer the questions and choose the documents requested
                    for this route.
                  </p>
                </div>

                <div>
                  <h4 className="text-[15px] font-bold text-[#0b2545]">
                    Your visit
                  </h4>
                  <p className="mt-1 text-[11px] text-[var(--muted-text)]">
                    Country requirements: one short check
                  </p>

                  <div className="mt-4">
                    <label className={labelCls}>
                      Will you perform Hajj on this trip?{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { value: "yes", label: "Yes" },
                        { value: "no", label: "No" },
                      ].map((o) => (
                        <button
                          type="button"
                          key={o.value}
                          onClick={() => set("hajj", o.value)}
                          className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                            form.hajj === o.value
                              ? "border-[#0b2545] bg-[var(--card-bg)]"
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }`}
                        >
                          <span
                            className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                              form.hajj === o.value
                                ? "border-[#0b2545]"
                                : "border-gray-300"
                            }`}
                          >
                            {form.hajj === o.value && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#0b2545]" />
                            )}
                          </span>
                          <span className="text-[13px] font-semibold text-[#0b2545]">
                            {o.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && subStep === 2 && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#0b2545]">
                    How many travellers?
                  </h3>
                  <p className="mt-2 max-w-md text-[12px] text-[var(--muted-text)]">
                    For group bookings, the lead traveller fills out their
                    form now. Other travellers finish their forms after
                    payment.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {travellers.map((t, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--card-bg)] text-[12px] font-bold text-[#0b2545]">
                          {(t.firstName?.[0] || "?").toUpperCase()}
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-[#0b2545]">
                            {t.firstName} {t.lastName}
                          </p>
                          <p className="text-[11px] text-[var(--muted-text)]">
                            {t.passportCountry} &middot; {t.passportNumber}
                          </p>
                        </div>
                      </div>
                      {travellers.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setTravellers((ts) => ts.filter((_, j) => j !== i))
                          }
                          className="text-[12px] font-semibold text-red-500 transition-opacity hover:opacity-70"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      resetDraft();
                      setSubStep(0);
                    }}
                    className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 text-[13px] font-semibold text-[#0b2545] transition-colors hover:border-[#0b2545]"
                  >
                    + Add another Traveller
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4">
                  <div>
                    <p className="text-[13px] font-semibold text-[#0b2545]">
                      Total to pay
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--muted-text)]">
                      Travelza service fee $0.00 &middot; Visa fee: paid
                      separately
                    </p>
                  </div>
                  <p className="text-[15px] font-bold text-[#0b2545]">
                    $0.00
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5">
                <div>
                  <h3 className="text-2xl font-bold text-[#0b2545]">
                    Review your details
                  </h3>
                  <p className="mt-1.5 text-[12px] text-[var(--muted-text)]">
                    {travellers.length} of {travellers.length} ready for
                    review. Complete everyone&apos;s details before
                    confirming.
                  </p>
                </div>

                {travellers.map((t, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--card-bg)] text-[11px] font-bold text-[#0b2545]">
                          {`${t.firstName?.[0] || ""}${t.lastName?.[0] || ""}`.toUpperCase() || "?"}
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-[#0b2545]">
                            {t.firstName} {t.lastName}
                          </p>
                          <p className="text-[11px] font-medium text-green-600">
                            Details ready for review
                          </p>
                        </div>
                      </div>
                      <span className="text-[16px] text-[var(--muted-text)]">
                        {openIdx === i ? "−" : "+"}
                      </span>
                    </button>

                    {openIdx === i && (
                      <div className="flex flex-col gap-3 border-t border-gray-100 bg-[var(--card-bg)] p-4">
                        {[
                          {
                            title: `Why are you going to ${form.destination}?`,
                            onEdit: () => setStep(0),
                            rows: [
                              ["Purpose of visit", reasons.find((r) => r.value === form.reason)?.label],
                              ["Processing speed", speeds.find((s) => s.value === form.speed)?.label],
                            ],
                          },
                          {
                            title: "When is your trip?",
                            onEdit: () => setStep(0),
                            rows: [
                              ["When will you arrive?", `${form.arrivalDay} ${form.arrivalMonth} ${form.arrivalYear}`],
                              ["When will you leave?", `${form.departureDay} ${form.departureMonth} ${form.departureYear}`],
                            ],
                          },
                          {
                            title: "Your passport",
                            onEdit: () => editTraveller(i, 0),
                            rows: [
                              ["First name(s)", t.firstName],
                              ["Last name", t.lastName],
                              ["Date of birth", `${t.dobDay} ${t.dobMonth} ${t.dobYear}`],
                              ["Passport country", t.passportCountry],
                              ["Passport number", t.passportNumber],
                              ["Passport expiry", `${t.expiryDay} ${t.expiryMonth} ${t.expiryYear}`],
                            ],
                          },
                          {
                            title: "How can we reach you?",
                            onEdit: () => editTraveller(i, 0),
                            rows: [
                              ["Email address", t.email],
                              ["Telephone", `${t.phoneCode} ${t.phone}`],
                              ["Where do you live?", t.liveCountry],
                              ["Residential address", t.address],
                            ],
                          },
                          ...(needsRequirements
                            ? [{
                                title: "Country-specific requirements",
                                onEdit: () => editTraveller(i, 1),
                                rows: [
                                  ["Your visit", ""],
                                  ["Will you perform Hajj on this trip?", t.hajj === "yes" ? "Yes" : "No"],
                                ],
                              }]
                            : []),
                        ].map((sec) => (
                          <div
                            key={sec.title}
                            className="rounded-lg border border-gray-100 bg-white p-4"
                          >
                            <div className="flex items-center justify-between">
                              <p className="text-[13px] font-semibold text-[#0b2545]">
                                {sec.title}
                              </p>
                              <button
                                type="button"
                                onClick={sec.onEdit}
                                className="rounded-md border border-gray-200 px-2.5 py-1 text-[11px] font-semibold text-[#0b2545] transition-colors hover:border-[#0b2545]"
                              >
                                Edit
                              </button>
                            </div>
                            <dl className="mt-3 flex flex-col gap-2">
                              {sec.rows.map(([k, v]) => (
                                <div
                                  key={k}
                                  className="flex items-baseline justify-between gap-4"
                                >
                                  <dt className="text-[11px] text-[var(--muted-text)]">
                                    {k}
                                  </dt>
                                  <dd className="text-right text-[12px] font-semibold text-[#0b2545]">
                                    {v || "—"}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <p className="text-[11px] text-[var(--muted-text)]">
                  You&apos;ll add your passport photo and other documents
                  after payment.
                </p>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-4">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#0b2545]"
                  />
                  <span className="text-[12px] leading-relaxed text-[var(--muted-text)]">
                    I have checked every traveller&apos;s details and am
                    authorised to provide this information for them,
                    including any children. I authorise Travelza to prepare
                    and submit the application for these travellers using
                    the details and documents provided. Government approval
                    is not guaranteed.
                  </span>
                </label>

                <p className="text-[11px] text-[var(--muted-text)]">
                  No application has been submitted and no payment has been
                  taken.
                </p>

                {message && (
                  <p className="rounded-lg bg-red-50 px-4 py-3 text-[13px] font-medium text-red-600">
                    {message}
                  </p>
                )}
              </div>
            )}

            {/* Footer buttons */}
            <div className="mt-10 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBack}
                className={`inline-flex items-center gap-2 text-[13px] font-semibold text-[#0b2545] transition-opacity hover:opacity-70 ${
                  step === 0 ? "invisible" : ""
                }`}
              >
                &larr; Back
              </button>
              {step < 2 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-8 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90"
                >
                  Continue &rarr;
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading || !agreed}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-8 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90 disabled:opacity-50 sm:w-auto"
                >
                  {loading ? "Submitting..." : "Save and continue to payment"}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Success popup */}
      {submittedApps && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-7 w-7 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#0b2545]">
              {submittedApps.length > 1
                ? `${submittedApps.length} applications submitted!`
                : "Application submitted!"}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted-text)]">
              {submittedApps.length > 1
                ? "Each traveller has their own Application ID. Save them all — each one tracks a separate application."
                : "Your application has been received. Save your tracking ID — you can use it to check your application status anytime."}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {submittedApps.map((a) => (
                <div
                  key={a.tracking_id}
                  className="rounded-lg bg-[var(--card-bg-accent)] px-4 py-3"
                >
                  {a.full_name && (
                    <p className="text-[11px] font-semibold text-[var(--muted-text)]">
                      {a.full_name}
                    </p>
                  )}
                  <p className="font-mono text-[15px] font-bold tracking-wide text-[#0b2545]">
                    {a.tracking_id}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href="/track-application"
                className="flex h-11 flex-1 items-center justify-center rounded-lg bg-[var(--cta-bg)] px-4 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90"
              >
                Track application
              </a>
              <button
                onClick={() => setSubmittedApps(null)}
                className="flex h-11 flex-1 items-center justify-center rounded-lg border border-gray-200 px-4 text-[13px] font-semibold text-[#0b2545] transition-colors hover:border-[#0b2545]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
