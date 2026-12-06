import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Check, ArrowUpRight, Copy } from 'lucide-react';
import { REGIONS, recordAuditLead } from '../config/siteConfig';

export default function EstimateModal({
  isOpen,
  onClose,
  initialService = '',
  siteBrand,
  region = REGIONS.us,
}) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    service: initialService || 'Full Architectural Replacement',
    preferredWindow: 'Morning (8 AM – 12 PM)',
    urgency: 'Standard Scheduling (1–3 Days)',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmittedRecord(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const saved = await recordAuditLead({
      ...formData,
      region: region.code,
      brand: siteBrand?.brand || 'RIDGELINE',
    });
    setIsSubmitting(false);
    setSubmittedRecord(saved);
    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#E59A3C', '#F1B052', '#FFFFFF', '#0C0E10'],
      });
    } catch {}
  };

  const handleCopy = () => {
    if (!submittedRecord) return;
    const txt = `Ref: ${submittedRecord.refId} | ${submittedRecord.service} | ${submittedRecord.address} | ${submittedRecord.preferredWindow}`;
    navigator.clipboard?.writeText(txt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-carbon-950/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white text-carbon-950 border border-carbon-950/15 max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-obsidian-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:px-8 bg-limestone-200 border-b border-carbon-950/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-medium uppercase tracking-[0.18em] text-copper-600 block mb-1">
                  {siteBrand?.brand || 'RIDGELINE'} · {siteBrand?.city || 'Dallas–Fort Worth'}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-carbon-950 tracking-[-0.02em]">
                  Schedule Roof Assessment
                </h3>
              </div>

              <button
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 border border-carbon-950/15 flex items-center justify-center text-carbon-800 hover:bg-carbon-950 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {submittedRecord ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-12 h-12 rounded-full border border-copper-600 text-copper-600 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-copper-600 block">
                      Reference #{submittedRecord.refId}
                    </span>
                    <h4 className="font-display font-bold text-2xl sm:text-3xl text-carbon-950">
                      Assessment Confirmed
                    </h4>
                    <p className="text-sm text-carbon-700 max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="font-medium text-carbon-950">{submittedRecord.name}</span>.
                      A senior project director will contact{' '}
                      <span className="text-copper-600 font-medium">{submittedRecord.phone}</span> shortly to
                      confirm your {submittedRecord.preferredWindow} window.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={handleCopy}
                      className="px-4 py-3 border border-carbon-950/20 hover:border-copper-600 text-xs font-mono uppercase tracking-wider text-carbon-900 flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5 text-copper-600" />
                      <span>{copied ? 'Copied' : 'Copy Reference'}</span>
                    </button>
                    <button
                      onClick={() => {
                        setSubmittedRecord(null);
                        onClose();
                      }}
                      className="px-6 py-3 bg-carbon-950 hover:bg-copper-600 text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Return to Site
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-limestone-100 border border-carbon-950/15 text-sm text-carbon-950 focus:outline-none focus:border-copper-600 placeholder:text-stone-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder={region.phonePlaceholder}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-limestone-100 border border-carbon-950/15 text-sm text-carbon-950 focus:outline-none focus:border-copper-600 placeholder:text-stone-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-limestone-100 border border-carbon-950/15 text-sm text-carbon-950 focus:outline-none focus:border-copper-600 placeholder:text-stone-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                        Property Address &amp; ZIP/Postcode *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={region.addressPlaceholder}
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-limestone-100 border border-carbon-950/15 text-sm text-carbon-950 focus:outline-none focus:border-copper-600 placeholder:text-stone-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                      Requested Scope
                    </label>
                    <input
                      type="text"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-limestone-100 border border-carbon-950/15 text-sm text-carbon-950 focus:outline-none focus:border-copper-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                        Preferred Window
                      </label>
                      <select
                        value={formData.preferredWindow}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredWindow: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 bg-limestone-100 border border-carbon-950/15 text-sm text-carbon-950 focus:outline-none focus:border-copper-600 cursor-pointer"
                      >
                        <option value="Morning (8 AM – 12 PM)">Morning (8 AM – 12 PM)</option>
                        <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
                        <option value="Evening (4 PM – 7 PM)">Evening (4 PM – 7 PM)</option>
                        <option value="International Video Walkthrough">
                          International Video Walkthrough
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                        Urgency
                      </label>
                      <select
                        value={formData.urgency}
                        onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-limestone-100 border border-carbon-950/15 text-sm text-carbon-950 focus:outline-none focus:border-copper-600 cursor-pointer"
                      >
                        <option value="Standard Scheduling (1–3 Days)">
                          Standard (1–3 Days)
                        </option>
                        <option value="Emergency Storm Tarping">
                          Emergency Storm Tarping
                        </option>
                        <option value="Architectural Planning">Architectural Planning</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 mt-2 bg-carbon-950 hover:bg-copper-600 text-white font-display font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>
                      {isSubmitting ? 'Confirming Schedule...' : 'Confirm Assessment Booking'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-[11px] font-mono text-stone-500">
                    Complimentary 4K aerial scan and written inspection summary included.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
