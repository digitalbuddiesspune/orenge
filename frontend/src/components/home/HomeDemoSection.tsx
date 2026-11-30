import React, { useState } from 'react';
import { useAppState } from '../../contexts/AppStateContext';
import {
  Gamepad2,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Server,
  Lock,
  Sparkles,
} from 'lucide-react';

export const HomeDemoSection: React.FC = () => {
  const { games, addDemoRequest } = useAppState();

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    phone: '',
    country: '',
    companyWebsite: '',
    gameSlug: '',
    preferredDate: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const matchedGame = games.find(
      (g) =>
        g.slug.toLowerCase() === formData.gameSlug.trim().toLowerCase() ||
        g.title.toLowerCase() === formData.gameSlug.trim().toLowerCase()
    );
    const gameTitle = matchedGame ? matchedGame.title : (formData.gameSlug.trim() || 'Custom Game');
    const gameSlug = matchedGame
      ? matchedGame.slug
      : formData.gameSlug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom-game';

    try {
      await addDemoRequest({
        fullName: formData.fullName,
        companyName: formData.companyName,
        businessEmail: formData.businessEmail,
        phone: formData.phone,
        country: formData.country,
        companyWebsite: formData.companyWebsite,
        gameSlug,
        gameTitle,
        preferredDate: formData.preferredDate,
        message: formData.message,
      });
      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="demo-section" className="relative py-20 lg:py-28 z-10">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#FF5B14]/[0.07] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF5B14]/10 border border-[#FF5B14]/30 text-[#FF782D] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Technical Demo</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Schedule Your Live Walkthrough
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Experience our sub-50ms multiplayer synchronization, inspect real-time anti-cheat telemetry, and test our unified platform APIs in a dedicated sandbox environment.
          </p>
        </div>

        {/* Form and Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Form Box */}
          <div className="lg:col-span-8 bg-[#101420]/90 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF5B14]/5 rounded-full blur-3xl pointer-events-none" />

            {isSubmitted ? (
              <div className="py-12 sm:py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white">
                  Demo Scheduled, {formData.fullName}!
                </h3>
                <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                  We have received your demonstration request. A calendar invitation and temporary sandbox access credentials will be sent to <strong className="text-white">{formData.businessEmail}</strong>.
                </p>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5 max-w-md mx-auto text-left text-xs font-mono text-gray-400 space-y-1">
                  <p>Company: <span className="text-white">{formData.companyName || 'Not Specified'}</span></p>
                  <p>Game Demo: <span className="text-[#FF782D]">{formData.gameSlug || 'Custom Game Engine'}</span></p>
                  <p>Target Date: <span className="text-emerald-400">{formData.preferredDate || 'Earliest Available'}</span></p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: '',
                      companyName: '',
                      businessEmail: '',
                      phone: '',
                      country: '',
                      companyWebsite: '',
                      gameSlug: 'ludo',
                      preferredDate: '',
                      message: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-semibold transition cursor-pointer"
                >
                  Request Another Game Demo
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                    Schedule Your Technical Walkthrough
                  </h3>
                  <span className="text-[11px] font-mono text-[#FF782D] bg-[#FF5B14]/10 border border-[#FF5B14]/20 px-2.5 py-1 rounded-full hidden sm:inline-block">
                    Direct Engineering Walkthrough
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">Company Name <span className="text-gray-500">(Optional)</span></label>
                    <input
                      type="text"
                      placeholder="e.g. PlayZen Interactive"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
                    />
                  </div>

                  {/* Business Email */}
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">Business Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@playzen.com"
                      value={formData.businessEmail}
                      onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
                    />
                  </div>

                  {/* Phone / WhatsApp */}
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">Phone / WhatsApp</label>
                    <input
                      type="text"
                      placeholder="+1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">Country / Jurisdiction *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. India, Malta, UK, Mexico"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
                    />
                  </div>

                  {/* Company Website */}
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">Company Website</label>
                    <input
                      type="url"
                      placeholder="https://playzen.com"
                      value={formData.companyWebsite}
                      onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
                    />
                  </div>

                  {/* Game Interested In */}
                  <div className="sm:col-span-2">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-mono text-gray-300">
                        Game Interested In *
                      </label>
                      <span className="text-[11px] text-gray-400">
                        Type any game name or select below
                      </span>
                    </div>
                    <input
                      type="text"
                      required
                      list="home-games-suggestions"
                      placeholder="Type game name (e.g. Ludo 3D, Poker, Teen Patti, Crash, Rummy...)"
                      value={formData.gameSlug}
                      onChange={(e) => setFormData({ ...formData, gameSlug: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
                    />
                    <datalist id="home-games-suggestions">
                      {games.map((g) => (
                        <option key={g.id} value={g.title}>
                          {g.category}
                        </option>
                      ))}
                      <option value="Custom Multiplayer Engine" />
                      <option value="Cards & Rummy Engine" />
                      <option value="Roulette & Casino Games" />
                      <option value="Crash & Instant Win Engine" />
                      <option value="Fantasy Sports Platform" />
                    </datalist>

                    {/* Quick popular tags */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                      <span className="text-[10px] text-gray-500 font-mono mr-1">Suggestions:</span>
                      {['Ludo 3D', 'Cards & Rummy', 'Roulette Engine', 'Crash Game', 'Teen Patti', 'Custom Engine'].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setFormData({ ...formData, gameSlug: tag })}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                            formData.gameSlug === tag
                              ? 'bg-[#FF5B14]/20 border border-[#FF5B14] text-[#FF782D]'
                              : 'bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preferred Date */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">Preferred Date / Timezone</label>
                    <input
                      type="text"
                      placeholder="e.g. Next Tuesday at 3 PM IST / 10 AM BST"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
                    />
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">Specific Focus Areas / Questions</label>
                    <textarea
                      rows={3}
                      placeholder="What specific aspects would you like demonstrated? (e.g. WebSocket latency benchmarks, admin dispute tools, custom wallet hooks, bot algorithms...)"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-gray-500 font-mono flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    Strictly Confidential B2B Demonstration
                  </span>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#FF5B14] to-[#FF782D] text-white font-bold text-sm shadow-xl shadow-[#FF5B14]/30 hover:opacity-95 transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Scheduling Demo...</span>
                    ) : (
                      <>
                        <Gamepad2 className="w-4 h-4" />
                        <span>Request Game Demo</span>
                      </>
                    )}
                  </button>
                </div>

                {submitError && (
                  <p className="text-sm text-red-400 font-mono text-center">{submitError}</p>
                )}
              </form>
            )}
          </div>

          {/* Highlights Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-3xl bg-[#121622]/90 border border-white/10 space-y-4 backdrop-blur-xl">
              <h4 className="font-display font-bold text-white text-base">What You Get in the Walkthrough</h4>
              <ul className="space-y-3.5 text-xs text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-[#FF5B14]/15 border border-[#FF5B14]/30 flex items-center justify-center text-[#FF782D] shrink-0 mt-0.5">
                    <Zap className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Sub-50ms Latency Test</strong>
                    Connect multi-device test clients to evaluate live WebSocket synchronization.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Anti-Cheat &amp; Telemetry</strong>
                    Inspect real-time server-side state authority and audit logs.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <Server className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">API Integration Sandbox</strong>
                    Review REST &amp; Webhook specifications for wallet, auth, and analytics integration.
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#FF5B14]/10 to-transparent border border-[#FF5B14]/20 space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF782D]">
                Direct Solutions Access
              </span>
              <p className="text-xs text-gray-300 leading-relaxed">
                Need NDA execution before sharing requirements? Our business development team can execute bilateral NDAs within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
