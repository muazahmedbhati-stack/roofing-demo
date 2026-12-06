import React, { useState } from 'react';
import { ArrowUpRight, Check, Lock, Copy } from 'lucide-react';
import { REGIONS, recordAuditLead } from '../config/siteConfig';

export default function SectionEstimate({ siteBrand, region = REGIONS.us }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    service: '4K Drone Audit & Estimate',
    channel: '4K On-Site / Video Audit',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [copied, setCopied] = useState(false);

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
  };

  const handleCopySummary = () => {
    if (!submittedRecord) return;
    const summary = `Ref: ${submittedRecord.refId} | ${submittedRecord.service} | ${submittedRecord.address} | Contact: ${submittedRecord.phone} (${submittedRecord.channel})`;
    navigator.clipboard?.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section
      id="estimate"
      className="py-16 sm:py-24 bg-carbon-950 text-white border-t border-white/10"
    >
      <div className="max-w-site mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Pitch */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-copper-400 block mb-3">
                06 · Book Your Audit
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-[1.06] tracking-[-0.03em] mb-4">
                Zero-pressure <br />
                <span className="text-copper-400">4K roof inspection.</span>
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Receive aerial photos, thermal moisture scans, and an exact line-item quote within 24 hours—on-site or via international remote architectural review.
              </p>
            </div>

            <div className="p-5 bg-carbon-900 border border-white/12 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-copper-400 block">
                  Direct Studio Desk · {siteBrand?.city || 'Dallas · Fort Worth'}
                </span>
                <a
                  href={siteBrand?.phoneHref || 'tel:2148337663'}
                  className="font-display font-bold text-2xl text-white hover:text-copper-400 transition-colors tabular-nums"
                >
                  {siteBrand?.phone || '(214) 833-7663'}
                </a>
              </div>
              <span className="text-[11px] font-mono text-white/60 text-right">
                Mon–Sat · 7a–7p
              </span>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/75">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-copper-400" /> Free 4K Drone Twin
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-copper-400" /> 60-Day Price Lock
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-copper-400" /> {region.standard}
              </span>
            </div>
          </div>

          {/* Right Streamlined Intake Form */}
          <div className="lg:col-span-7 bg-carbon-900 border border-white/15 p-6 sm:p-10">
            {submittedRecord ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-11 h-11 rounded-full border border-copper-400 text-copper-400 flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-copper-400 block">
                    Reference #{submittedRecord.refId}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white">
                    Audit Logged, {submittedRecord.name || 'Client'}.
                  </h3>
                  <p className="text-sm text-white/75 max-w-md mx-auto">
                    Your {submittedRecord.channel} request for{' '}
                    <span className="text-white">{submittedRecord.address}</span> is queued. We will reach out at{' '}
                    <span className="text-copper-400">{submittedRecord.phone}</span>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleCopySummary}
                    className="px-4 py-2.5 border border-white/25 hover:border-copper-400 text-xs font-mono text-white flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5 text-copper-400" />
                    <span>{copied ? 'Copied Reference' : 'Copy Scope Summary'}</span>
                  </button>
                  <button
                    onClick={() => setSubmittedRecord(null)}
                    className="px-4 py-2.5 text-xs font-mono text-copper-400 hover:text-white underline cursor-pointer"
                  >
                    Submit another property
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-white/70 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Miller"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-carbon-950 border border-white/20 text-sm text-white focus:outline-none focus:border-copper-400 placeholder:text-white/35"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-white/70 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={region.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-carbon-950 border border-white/20 text-sm text-white focus:outline-none focus:border-copper-400 placeholder:text-white/35"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-white/70 mb-1.5">
                      Property Address &amp; Country/ZIP *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={region.addressPlaceholder}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-3 bg-carbon-950 border border-white/20 text-sm text-white focus:outline-none focus:border-copper-400 placeholder:text-white/35"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-white/70 mb-1.5">
                      Service Needed
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 bg-carbon-950 border border-white/20 text-sm text-white focus:outline-none focus:border-copper-400 cursor-pointer"
                    >
                      <option value="4K Drone Audit & Estimate">4K Drone Audit &amp; Estimate</option>
                      <option value="Full Architectural Replacement">Full Architectural Replacement</option>
                      <option value="Storm & Hail Restoration">Storm &amp; Hail Restoration</option>
                      <option value="Standing Seam Metal">Standing Seam Metal</option>
                      <option value="Targeted Leak Repair">Targeted Leak Repair</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {['4K On-Site / Video Audit', 'WhatsApp Scope Review', 'Architectural Call'].map(
                    (ch) => (
                      <button
                        type="button"
                        key={ch}
                        onClick={() => setFormData({ ...formData, channel: ch })}
                        className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                          formData.channel === ch
                            ? 'bg-white text-carbon-950 border-white font-semibold'
                            : 'bg-carbon-950 text-white/65 border-white/15 hover:border-white/40'
                        }`}
                      >
                        {ch}
                      </button>
                    )
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full py-4 bg-copper-400 hover:bg-copper-300 text-carbon-950 font-display font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Confirming...' : 'Book Free 4K Drone Audit'}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-white/55">
                  <Lock className="w-3 h-3 text-copper-400" />
                  <span>Private consultation. Encrypted intake, never sold or shared.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
