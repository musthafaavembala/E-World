import React, { useState, useEffect } from 'react';
import { servicesData, ServiceItem } from '../data/servicesData';
import { Phone, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { Reveal } from './Reveal';

interface BookingSectionProps {
  prefilledService?: ServiceItem | null;
}

const normalizePhone = (value: string) => {
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length === 12 && digitsOnly.startsWith('91')
    ? digitsOnly.slice(2)
    : digitsOnly;
};

export const BookingSection: React.FC<BookingSectionProps> = ({
  prefilledService,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<'Air Conditioner' | 'Washing Machine'>('Air Conditioner');
  const [service, setService] = useState(servicesData[0].title);
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      if (prefilledService.category === 'ac') {
        setCategory('Air Conditioner');
      } else {
        setCategory('Washing Machine');
      }
      setService(prefilledService.title);
    }
  }, [prefilledService]);

  const availableServices = servicesData.filter((s) =>
    category === 'Air Conditioner' ? s.category === 'ac' : s.category === 'washing-machine'
  );

  const handleCategoryChange = (nextCategory: typeof category) => {
    setCategory(nextCategory);
    const serviceCategory = nextCategory === 'Air Conditioner' ? 'ac' : 'washing-machine';
    const firstService = servicesData.find((item) => item.category === serviceCategory);
    if (firstService) setService(firstService.title);
    setErrors((previousErrors) => ({ ...previousErrors, service: '' }));
  };

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Please enter your full name';
    }

    const normalizedPhone = normalizePhone(phone);
    if (!/^\d{10}$/.test(normalizedPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    const serviceCategory = category === 'Air Conditioner' ? 'ac' : 'washing-machine';
    const selectedService = servicesData.find(
      (item) => item.title === service && item.category === serviceCategory,
    );
    if (!selectedService) {
      newErrors.service = 'Please choose a service';
    }

    if (!['Parappanangadi', 'Kondotty', 'Nearby Area (Confirm on WhatsApp)'].includes(location)) {
      newErrors.location = 'Please select your service location';
    }

    if (date && date < minDate) {
      newErrors.date = 'Please choose today or a future date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      window.setTimeout(() => {
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      }, 0);
      return;
    }

    const formattedDate = date ? date : 'Flexible / Next Available';
    const formattedMessage = message.trim() ? message.trim() : 'Standard service request';
    const normalizedPhone = normalizePhone(phone);

    const whatsappMessage =
      `Hello E WORLD,\n\n` +
      `I would like to book a service.\n\n` +
      `Name: ${name.trim()}\n` +
      `Phone: ${normalizedPhone}\n` +
      `Appliance: ${category}\n` +
      `Service: ${service}\n` +
      `Location: ${location}\n` +
      `Preferred Date: ${formattedDate}\n` +
      `Message: ${formattedMessage}\n\n` +
      `Please contact me regarding this service.\n\n` +
      `Thank you.`;

    const encoded = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/918157001618?text=${encoded}`;

    setSubmittedWhatsappUrl(whatsappUrl);
    setSubmitted(true);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="book" className="bg-[#FFFFFF] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B30]">
            WhatsApp Enquiry
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#181816] sm:text-4xl">
            Booking
          </h2>
        </Reveal>

        {/* Booking Card */}
        <div className="mt-6 rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-5 shadow-subtle sm:mt-8 sm:p-8">
          {submitted ? (
            <div className="flex flex-col items-center py-8 text-center sm:py-10" role="status" aria-live="polite">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EDF3F0] text-[#173B30]">
                <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl font-bold text-[#181816] sm:text-2xl">
                Opening WhatsApp...
              </h3>
              <p className="mt-2 max-w-md text-sm leading-[1.65] text-[#62625C]">
                Your enquiry is ready in WhatsApp. Tap send to contact the team.
              </p>
              <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="w-full rounded-full border border-[#E4E4DE] bg-white px-5 py-2.5 text-xs font-semibold text-[#181816] transition-all duration-200 hover:bg-[#F9F9F6] active:scale-[0.98] sm:w-auto"
                >
                  Book Another Service
                </button>
                <a
                  href={submittedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#181816] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#173B30] active:scale-[0.98] sm:w-auto"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  <span>Open WhatsApp</span>
                </a>
                <a
                  href="tel:+918157001618"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E4E4DE] bg-[#F9F9F6] px-5 py-2.5 text-xs font-semibold text-[#181816] transition-all duration-200 hover:bg-[#F2F2EC] active:scale-[0.98] sm:w-auto"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#173B30]" strokeWidth={1.5} />
                  <span>Call Us Directly</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Row 1: Name and Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-[#181816]">
                    Customer Name <span className="text-[#173B30]">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((previousErrors) => ({ ...previousErrors, name: '' }));
                    }}
                    placeholder="Your name"
                    className={`w-full rounded-md border bg-[#F9F9F6] px-3.5 py-2.5 text-sm text-[#181816] placeholder-[#62625C]/60 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173B30] ${
                      errors.name ? 'border-rose-600 ring-1 ring-rose-600' : 'border-[#E4E4DE]'
                    }`}
                  />
                  {errors.name && (
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                      <span id="name-error">{errors.name}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-[#181816]">
                    Phone Number <span className="text-[#173B30]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((previousErrors) => ({ ...previousErrors, phone: '' }));
                    }}
                    placeholder="10-digit number"
                    className={`w-full rounded-md border bg-[#F9F9F6] px-3.5 py-2.5 text-sm text-[#181816] placeholder-[#62625C]/60 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173B30] ${
                      errors.phone ? 'border-rose-600 ring-1 ring-rose-600' : 'border-[#E4E4DE]'
                    }`}
                  />
                  {errors.phone && (
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                      <span id="phone-error">{errors.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Row 2: Appliance Category Selection */}
              <fieldset>
                <legend className="mb-1.5 block text-xs font-semibold text-[#181816]">
                  Appliance <span className="text-[#173B30]">*</span>
                </legend>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('Air Conditioner')}
                    aria-pressed={category === 'Air Conditioner'}
                    className={`flex items-center justify-center gap-1.5 rounded-md border px-3 py-2.5 text-xs font-semibold transition-colors duration-200 active:scale-[0.98] ${
                      category === 'Air Conditioner'
                        ? 'border-[#173B30] bg-[#EDF3F0] text-[#173B30]'
                        : 'border-[#E4E4DE] bg-[#F9F9F6] text-[#62625C] hover:border-[#C5C5BE] hover:text-[#181816]'
                    }`}
                  >
                    <span>Air Conditioner</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCategoryChange('Washing Machine')}
                    aria-pressed={category === 'Washing Machine'}
                    className={`flex items-center justify-center gap-1.5 rounded-md border px-3 py-2.5 text-xs font-semibold transition-colors duration-200 active:scale-[0.98] ${
                      category === 'Washing Machine'
                        ? 'border-[#173B30] bg-[#EDF3F0] text-[#173B30]'
                        : 'border-[#E4E4DE] bg-[#F9F9F6] text-[#62625C] hover:border-[#C5C5BE] hover:text-[#181816]'
                    }`}
                  >
                    <span>Washing Machine</span>
                  </button>
                </div>
              </fieldset>

              {/* Row 3: Specific Service & Location */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="service" className="mb-1.5 block text-xs font-semibold text-[#181816]">
                    Service <span className="text-[#173B30]">*</span>
                  </label>
                  <select
                    id="service"
                    value={service}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((previousErrors) => ({ ...previousErrors, service: '' }));
                    }}
                    className={`w-full rounded-md border bg-[#F9F9F6] px-3.5 py-2.5 text-sm text-[#181816] transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173B30] ${
                      errors.service ? 'border-rose-600 ring-1 ring-rose-600' : 'border-[#E4E4DE]'
                    }`}
                  >
                    {availableServices.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                      <span id="service-error">{errors.service}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="location" className="mb-1.5 block text-xs font-semibold text-[#181816]">
                    Location <span className="text-[#173B30]">*</span>
                  </label>
                  <select
                    id="location"
                    value={location}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'location-error' : undefined}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (errors.location) setErrors((previousErrors) => ({ ...previousErrors, location: '' }));
                    }}
                    className={`w-full rounded-md border bg-[#F9F9F6] px-3.5 py-2.5 text-sm text-[#181816] transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173B30] ${
                      errors.location ? 'border-rose-600 ring-1 ring-rose-600' : 'border-[#E4E4DE]'
                    }`}
                  >
                    <option value="" disabled>
                      Select your location
                    </option>
                    <option value="Parappanangadi">Parappanangadi</option>
                    <option value="Kondotty">Kondotty</option>
                    <option value="Nearby Area (Confirm on WhatsApp)">
                      Nearby Area (Confirm on WhatsApp)
                    </option>
                  </select>
                  {errors.location && (
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                      <span id="location-error">{errors.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Row 4: Preferred Date (Optional) */}
              <div>
                <label htmlFor="date" className="mb-1.5 block text-xs font-semibold text-[#181816]">
                  Preferred date <span className="font-normal text-[#62625C]">(optional)</span>
                </label>
                <input
                  id="date"
                  type="date"
                  min={minDate}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'date-error' : undefined}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (errors.date) setErrors((previousErrors) => ({ ...previousErrors, date: '' }));
                  }}
                  className={`w-full rounded-md border bg-[#F9F9F6] px-3.5 py-2.5 text-sm text-[#181816] transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173B30] ${
                    errors.date ? 'border-rose-600 ring-1 ring-rose-600' : 'border-[#E4E4DE]'
                  }`}
                />
                {errors.date && (
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                    <span id="date-error">{errors.date}</span>
                  </div>
                )}
              </div>

              {/* Row 5: Additional Message (Optional) */}
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-[#181816]">
                  Problem details <span className="font-normal text-[#62625C]">(optional)</span>
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly describe the issue"
                  className="w-full rounded-md border border-[#E4E4DE] bg-[#F9F9F6] px-3.5 py-2.5 text-sm text-[#181816] placeholder-[#62625C]/60 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173B30]"
                />
              </div>

              {/* Submit CTA Button */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#181816] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#173B30] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
