import React, { useState } from 'react';
import { X, Calendar, Clock, Users, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { STORE_LOCATIONS } from '../data/products';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2 Guests',
    location: STORE_LOCATIONS[0].name,
    date: new Date().toISOString().split('T')[0],
    time: '16:30 (Afternoon High Tea)',
    occasion: 'Just because / Coffee & Gelato',
    specialNotes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Please provide your name.';
    if (!formData.phone.trim() || formData.phone.length < 8) newErrors.phone = 'Valid contact number required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#4B2414]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={handleResetAndClose}
    >
      <div
        className="relative max-w-lg w-full bg-[#FFFAF3] rounded-3xl overflow-hidden shadow-2xl border border-[#E6D2BC] my-8 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#FFF3E3] border-b border-[#E6D2BC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-[#D9923B]" />
            <div>
              <h3 className="font-chunky text-xl font-bold text-[#4B2414]">Reserve a Table</h3>
              <p className="text-[11px] text-[#6B5142]">Italian Gelateria & Patisserie Experience</p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-[#FDE7CF] text-[#4B2414] flex items-center justify-center transition-colors cursor-pointer border border-[#E6D2BC]"
            aria-label="Close reservation modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EFF4E7] text-[#7A8B4A] flex items-center justify-center mx-auto border border-[#7A8B4A]/30 animate-in zoom-in-75">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-chunky text-2xl font-bold text-[#4B2414]">
              Your Table Is Reserved
            </h4>
            <p className="text-xs text-[#6B5142] max-w-sm mx-auto leading-relaxed">
              We look forward to welcoming you, <strong className="text-[#4B2414]">{formData.name}</strong>. A confirmation SMS with directions has been sent to <span className="text-[#D9923B] font-bold">{formData.phone}</span>.
            </p>

            <div className="bg-[#FFF3E3] p-4 rounded-2xl border border-[#E6D2BC] text-left text-xs space-y-2 max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-[#6B5142]">Location</span>
                <span className="font-semibold text-[#4B2414]">{formData.location.split('&')[0]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B5142]">Party Size</span>
                <span className="font-semibold text-[#4B2414]">{formData.guests}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B5142]">Date & Slot</span>
                <span className="font-bold text-[#D9923B]">{formData.date} · {formData.time.split(' ')[0]}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="mt-4 px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-md cursor-pointer amber-glow-sm"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Vikram Mehra"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                />
                {errors.name && <p className="text-[11px] text-[#E78DA6] mt-1 font-medium">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                  Contact Mobile *
                </label>
                <input
                  type="tel"
                  placeholder="+91 99000 88776"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                />
                {errors.phone && <p className="text-[11px] text-[#E78DA6] mt-1 font-medium">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                  Parlour Location
                </label>
                <select
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                >
                  {STORE_LOCATIONS.map((loc) => (
                    <option key={loc.name} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                  Number of Guests
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                >
                  <option>1 Guest (Solo Table)</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>5-6 Guests</option>
                  <option>7+ Large Celebration Party</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                  Time Slot
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                >
                  <option>09:30 AM (Morning Coffee & Bakes)</option>
                  <option>11:30 AM (Brunch)</option>
                  <option>02:30 PM (Afternoon Gelato)</option>
                  <option>04:30 PM (High Tea & Entremets)</option>
                  <option>07:30 PM (Evening Café)</option>
                  <option>09:30 PM (Late Night Gelato Indulgence)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                Occasion / Seating Preference
              </label>
              <input
                type="text"
                placeholder="e.g. Birthday celebration / Prefer corner booth"
                value={formData.occasion}
                onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] transition-colors shadow-md cursor-pointer amber-glow"
              >
                Confirm Table Reservation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

