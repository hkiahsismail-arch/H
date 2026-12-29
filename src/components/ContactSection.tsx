import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { BUSINESS, SERVICE_CITIES, SERVICES, type ServiceId } from '../data/business';

interface SavedRequest {
  ref: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  urgency: string;
  details: string;
  submittedAt: string;
}

interface ContactSectionProps {
  preselectedService: ServiceId;
  preselectedCity: string;
}

const STORAGE_KEY = 'liberty_plumbing_requests_v1';

function getTexasOpenStatus(): { label: string; isOpen: boolean } {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const timeVal = hour + minute / 60;

    if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday)) {
      if (timeVal >= 8 && timeVal < 17) return { label: 'Open now until 5:00 PM CT', isOpen: true };
      return { label: 'Closed now · Opens Mon–Fri 8:00 AM CT', isOpen: false };
    }
    if (weekday === 'Sat') {
      if (timeVal >= 8 && timeVal < 14) return { label: 'Open now until 2:00 PM CT', isOpen: true };
      return { label: 'Closed now · Opens Monday 8:00 AM CT', isOpen: false };
    }
    return { label: 'Closed Sunday · Opens Monday 8:00 AM CT', isOpen: false };
  } catch {
    return { label: 'Mon–Fri 8–5 · Sat 8–2 CT', isOpen: false };
  }
}

export function ContactSection({ preselectedService, preselectedCity }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(preselectedCity || 'New Waverly');
  const [serviceId, setServiceId] = useState<ServiceId>(preselectedService || 'service-repair');
  const [urgency, setUrgency] = useState<'Standard' | 'Urgent'>('Standard');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SavedRequest | null>(null);
  const [recentRequests, setRecentRequests] = useState<SavedRequest[]>([]);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const openStatus = getTexasOpenStatus();

  useEffect(() => {
    setServiceId(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedCity) {
      setCity(preselectedCity);
    }
  }, [preselectedCity]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedRequest[];
        if (Array.isArray(parsed)) setRecentRequests(parsed.slice(0, 3));
      }
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  }, []);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (details.trim().length < 8) {
      nextErrors.details = 'Briefly describe the plumbing issue or project.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const serviceLabel =
      SERVICES.find((s) => s.id === serviceId)?.title ?? 'Service & Repair';
    const refNumber = `LP-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const entry: SavedRequest = {
      ref: refNumber,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      service: serviceLabel,
      urgency,
      details: details.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [entry, ...recentRequests].slice(0, 3);
    setRecentRequests(updated);
    setSubmitted(entry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const buildMailtoHref = (req: SavedRequest) => {
    const subject = encodeURIComponent(`Service Request ${req.ref} — ${req.service} (${req.city})`);
    const body = encodeURIComponent(
      `Reference: ${req.ref}\nName: ${req.name}\nPhone: ${req.phone}\nEmail: ${req.email || 'Not provided'}\nCity: ${req.city}, TX\nService: ${req.service}\nPriority: ${req.urgency}\n\nProject Details:\n${req.details}`
    );
    return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-[#F7F8FA] py-16 sm:py-22">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Direct Contact & Hours Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#0F1F33] text-balance">
              Get in touch with Liberty Plumbing
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#4B586A]">
              Call directly for urgent leaks and water heater issues, or send your project
              details and we will follow up to schedule an estimate.
            </p>

            <div className="mt-8 divide-y divide-[#DFE4EA] border-y border-[#DFE4EA]">
              {/* Phone */}
              <div className="py-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B4532A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#4B586A]">Phone</p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-0.5 block font-mono tabular-nums text-base font-semibold text-[#0F1F33] hover:text-[#B4532A] transition-colors"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS.phoneDisplay, 'phone')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#4B586A] hover:text-[#0F1F33] border border-[#DFE4EA] bg-white rounded transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F1F33]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Email */}
              <div className="py-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#B4532A] mt-1 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#4B586A]">Email</p>
                    <a
                      href={BUSINESS.emailHref}
                      className="mt-0.5 block text-sm sm:text-[15px] font-semibold text-[#0F1F33] hover:text-[#B4532A] transition-colors break-all"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#4B586A] hover:text-[#0F1F33] border border-[#DFE4EA] bg-white rounded transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F1F33]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Address */}
              <div className="py-5 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B4532A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#4B586A]">Shop Address</p>
                  <p className="mt-0.5 text-[15px] font-semibold text-[#0F1F33]">
                    {BUSINESS.streetAddress}
                  </p>
                  <p className="text-sm text-[#4B586A]">{BUSINESS.cityStateZip}</p>
                </div>
              </div>

              {/* Hours */}
              <div className="py-5 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B4532A] mt-1 shrink-0" aria-hidden="true" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <p className="text-xs font-medium text-[#4B586A]">Business Hours</p>
                    <p
                      className={`text-xs font-medium ${
                        openStatus.isOpen ? 'text-[#0F1F33]' : 'text-[#4B586A]'
                      }`}
                    >
                      {openStatus.label}
                    </p>
                  </div>
                  <dl className="space-y-1.5 text-sm">
                    {BUSINESS.hours.map((row) => (
                      <div key={row.days} className="flex items-baseline justify-between gap-4">
                        <dt className="text-[#4B586A]">{row.days}</dt>
                        <dd className="font-mono tabular-nums font-medium text-[#0F1F33]">
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs font-mono tabular-nums text-[#4B586A]">
              Texas Responsible Master Plumber License: {BUSINESS.license}
            </p>
          </div>

          {/* Interactive Service Request Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DFE4EA] rounded-md p-6 sm:p-8 lg:p-9">
              {submitted ? (
                <div>
                  <p className="text-xs font-mono tabular-nums text-[#B4532A] font-medium">
                    Request Saved · Ref {submitted.ref}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0F1F33]">
                    Service summary ready for dispatch
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#4B586A]">
                    Your request details have been saved on this device. Send them directly via
                    email or call us with your reference code to lock in a time slot.
                  </p>

                  <dl className="mt-6 divide-y divide-[#DFE4EA] border-y border-[#DFE4EA] text-sm">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4B586A]">Customer</dt>
                      <dd className="font-medium text-[#0F1F33] text-right">{submitted.name}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4B586A]">Phone</dt>
                      <dd className="font-mono tabular-nums font-medium text-[#0F1F33] text-right">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4B586A]">Location &amp; Service</dt>
                      <dd className="font-medium text-[#0F1F33] text-right">
                        {submitted.city}, TX · {submitted.service}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#4B586A]">Priority</dt>
                      <dd className="font-medium text-[#0F1F33] text-right">
                        {submitted.urgency}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-[#4B586A] mb-1">Details</dt>
                      <dd className="text-[#111C2D] leading-[1.55]">{submitted.details}</dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildMailtoHref(submitted)}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-[#B4532A] hover:bg-[#96411E] rounded-md transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Send via Email
                    </a>
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-[#0F1F33] border border-[#DFE4EA] hover:bg-[#F7F8FA] rounded-md transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#B4532A]" aria-hidden="true" />
                      Call {BUSINESS.phoneDisplay}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setDetails('');
                    }}
                    className="mt-5 text-sm font-medium text-[#4B586A] hover:text-[#0F1F33] underline underline-offset-4 cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-6">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F1F33]">
                      Request Service or Estimate
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4B586A]">
                      Tell us what needs attention and which city you are located in.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="req-name"
                        className="block text-sm font-medium text-[#111C2D] mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="req-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Miller"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#111C2D] placeholder:text-[#8A96A6] focus:outline-none focus:border-[#0F1F33] ${
                          errors.name ? 'border-[#B4532A]' : 'border-[#DFE4EA]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#B4532A]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="req-phone"
                        className="block text-sm font-medium text-[#111C2D] mb-1.5"
                      >
                        Phone number
                      </label>
                      <input
                        id="req-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(936) 555-0194"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border rounded-md text-[#111C2D] placeholder:text-[#8A96A6] placeholder:font-sans focus:outline-none focus:border-[#0F1F33] ${
                          errors.phone ? 'border-[#B4532A]' : 'border-[#DFE4EA]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#B4532A]">{errors.phone}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="req-email"
                        className="block text-sm font-medium text-[#111C2D] mb-1.5"
                      >
                        Email address <span className="text-[#4B586A] font-normal">(optional)</span>
                      </label>
                      <input
                        id="req-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#111C2D] placeholder:text-[#8A96A6] focus:outline-none focus:border-[#0F1F33] ${
                          errors.email ? 'border-[#B4532A]' : 'border-[#DFE4EA]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#B4532A]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="req-city"
                        className="block text-sm font-medium text-[#111C2D] mb-1.5"
                      >
                        City
                      </label>
                      <select
                        id="req-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#DFE4EA] rounded-md text-[#111C2D] focus:outline-none focus:border-[#0F1F33]"
                      >
                        {SERVICE_CITIES.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}, TX
                          </option>
                        ))}
                        <option value="Nearby Area">Nearby Area (Walker / Montgomery)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="req-service"
                        className="block text-sm font-medium text-[#111C2D] mb-1.5"
                      >
                        Service needed
                      </label>
                      <select
                        id="req-service"
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value as ServiceId)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#DFE4EA] rounded-md text-[#111C2D] focus:outline-none focus:border-[#0F1F33]"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <span className="block text-sm font-medium text-[#111C2D] mb-1.5">
                        Scheduling priority
                      </span>
                      <div className="inline-flex p-1 bg-[#E9EDF2] rounded-md gap-1">
                        {(['Standard', 'Urgent'] as const).map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setUrgency(level)}
                            className={`px-4 py-2 text-xs font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
                              urgency === level
                                ? 'bg-white text-[#0F1F33]'
                                : 'text-[#4B586A] hover:text-[#0F1F33]'
                            }`}
                          >
                            {level === 'Standard' ? 'Standard Estimate' : 'Urgent Leak / No Water'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="req-details"
                        className="block text-sm font-medium text-[#111C2D] mb-1.5"
                      >
                        Project or issue details
                      </label>
                      <textarea
                        id="req-details"
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Describe what you are experiencing—for example, leaking water heater in garage, faucet replacement, or custom home rough-in."
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#111C2D] placeholder:text-[#8A96A6] focus:outline-none focus:border-[#0F1F33] resize-y ${
                          errors.details ? 'border-[#B4532A]' : 'border-[#DFE4EA]'
                        }`}
                      />
                      {errors.details && (
                        <p className="mt-1 text-xs text-[#B4532A]">{errors.details}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-sm font-semibold text-white bg-[#B4532A] hover:bg-[#96411E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Prepare Service Request
                    </button>
                    <p className="text-xs text-[#4B586A]">
                      Active leak? Call{' '}
                      <a
                        href={BUSINESS.phoneHref}
                        className="font-mono tabular-nums font-medium text-[#0F1F33] hover:text-[#B4532A]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </form>
              )}

              {recentRequests.length > 0 && !submitted && (
                <div className="mt-8 pt-6 border-t border-[#DFE4EA]">
                  <p className="text-xs font-medium text-[#4B586A] mb-3">
                    Recent requests saved on this device
                  </p>
                  <ul className="divide-y divide-[#DFE4EA] text-sm">
                    {recentRequests.map((req) => (
                      <li
                        key={req.ref}
                        className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                      >
                        <div>
                          <span className="font-mono tabular-nums text-xs text-[#B4532A] mr-2">
                            {req.ref}
                          </span>
                          <span className="font-medium text-[#0F1F33]">{req.service}</span>
                          <span className="text-[#4B586A]"> · {req.city}</span>
                        </div>
                        <span className="text-xs text-[#4B586A] font-mono tabular-nums">
                          {req.submittedAt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
