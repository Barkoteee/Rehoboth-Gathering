import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, Phone, X } from 'lucide-react';
import { EventLayoutCategory, VENUE_INFO } from '../data/venueData';
import { EstimateConfig } from './ProposalCalculatorSection';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillEmail?: string;
  estimate?: EstimateConfig | null;
}

export function BookingModal({ isOpen, onClose, prefillEmail = '', estimate }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState(prefillEmail);
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState<EventLayoutCategory['id']>(
    estimate?.eventType || 'weddings'
  );
  const [guests, setGuests] = useState(estimate?.guests || 110);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillEmail) setEmail(prefillEmail);
  }, [prefillEmail]);

  useEffect(() => {
    if (estimate) {
      setEventType(estimate.eventType);
      setGuests(estimate.guests);
    }
  }, [estimate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const mailtoBody = encodeURIComponent(
    `Hello Rehoboth Gathering Place,\n\nName: ${name}\nPhone: ${phone}\nEvent Date: ${
      eventDate || 'Flexible'
    }\nGuests: ${guests}\nEvent Type: ${eventType}\nNotes: ${notes}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-[24px] bg-white dark:bg-[#0C1616] border border-slate-200 dark:border-teal-900/60 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 dark:bg-[#101F1E] hover:bg-slate-200 dark:hover:bg-teal-950 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
              13647 N 32nd Street, Phoenix, AZ 85032
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-display font-bold text-xl sm:text-2xl text-slate-950 dark:text-white"
            >
              Book a Tour or Request Proposal
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Share your preferred date and guest count—our family team responds promptly with
              direct availability and custom quote details.
            </p>

            {estimate && (
              <div className="mt-4 rounded-xl bg-[#2DD4BF]/12 border border-[#2DD4BF]/40 px-4 py-3 text-xs text-slate-800 dark:text-slate-200 flex items-center justify-between gap-2">
                <span>
                  Selected Setup: <strong>{estimate.guests} guests</strong> ·{' '}
                  {estimate.durationHours} hrs
                </span>
                <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  {estimate.includePhotoCorner ? 'Photo-Booth Included' : 'Standard Hall'}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Maria Gonzalez"
                    className="w-full rounded-xl border border-slate-200 dark:border-teal-900/60 bg-white dark:bg-[#101F1E] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488] dark:focus:border-[#2DD4BF]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(480) 555-0192"
                    className="w-full rounded-xl border border-slate-200 dark:border-teal-900/60 bg-white dark:bg-[#101F1E] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488] dark:focus:border-[#2DD4BF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-teal-900/60 bg-white dark:bg-[#101F1E] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488] dark:focus:border-[#2DD4BF]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-date"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Target Event Date
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-teal-900/60 bg-white dark:bg-[#101F1E] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488] dark:focus:border-[#2DD4BF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-type"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Gathering Type
                  </label>
                  <select
                    id="modal-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value as EventLayoutCategory['id'])}
                    className="w-full rounded-xl border border-slate-200 dark:border-teal-900/60 bg-white dark:bg-[#101F1E] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488] dark:focus:border-[#2DD4BF]"
                  >
                    <option value="weddings">Wedding Reception / Baby Shower</option>
                    <option value="milestones">Birthday, Anniversary / Tribute</option>
                    <option value="corporate">Corporate Seminar / Fundraiser</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="modal-guests"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Guest Count (Max 180)
                  </label>
                  <input
                    id="modal-guests"
                    type="number"
                    min={10}
                    max={180}
                    value={guests}
                    onChange={(e) => setGuests(Math.min(180, Math.max(10, Number(e.target.value))))}
                    className="w-full rounded-xl border border-slate-200 dark:border-teal-900/60 bg-white dark:bg-[#101F1E] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:border-[#0D9488] dark:focus:border-[#2DD4BF]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-notes"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                >
                  Tour Preference or Setup Notes
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Let us know if you'd like an evening walkthrough or catering kitchen preview..."
                  className="w-full rounded-xl border border-slate-200 dark:border-teal-900/60 bg-white dark:bg-[#101F1E] px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488] dark:focus:border-[#2DD4BF]"
                />
              </div>

              {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-slate-950 dark:bg-[#2DD4BF] hover:bg-slate-800 dark:hover:bg-[#5EEAD4] text-white dark:text-slate-950 text-sm font-semibold transition-colors cursor-pointer"
              >
                Send Inquiry & Request Quote
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="w-12 h-12 rounded-full bg-[#2DD4BF]/20 text-[#0D9488] dark:text-[#2DD4BF] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="mt-4 font-display font-bold text-xl text-slate-950 dark:text-white">
              Proposal Request Prepared
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Thank you, <span className="font-semibold text-slate-900 dark:text-white">{name}</span>.
              Your event details for{' '}
              <span className="tabular-nums font-semibold">{guests} guests</span> are ready. Send
              directly via email or call our North Phoenix desk anytime:
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`mailto:${VENUE_INFO.email}?subject=${encodeURIComponent(
                  `Event Inquiry - ${name}`
                )}&body=${mailtoBody}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] text-white dark:text-slate-950 text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email App</span>
              </a>
              <a
                href="tel:4802732388"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-teal-900/60 hover:bg-slate-50 dark:hover:bg-[#101F1E] text-slate-900 dark:text-white text-sm font-semibold transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                <span>{VENUE_INFO.phonePrimary}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              className="mt-5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
            >
              Return to Rehoboth Gathering Place
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
