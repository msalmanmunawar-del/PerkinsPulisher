import { useState, FormEvent } from 'react';
import { CheckCircle2, Sparkles, Gift, BookOpen, ExternalLink, ShieldCheck, MapPin, Send, Flame, ArrowRight, Clock, Star, Zap, MessageCircle, MessageSquare, Loader2, Snowflake } from 'lucide-react';
import christmasHeroBg from '../assets/images/christmas_santa_library_hero_1796643262824.jpg';

interface HeroProps {
  onSubmitInquiry: (data: {
    name: string;
    email: string;
    phone: string;
    genre: string;
    wordCount: number;
    services?: string[];
    estimatedPrice?: number;
    expressCallback?: boolean;
    message?: string;
  }) => Promise<boolean | void> | void;
  onOpenScorecard: () => void;
}

export default function Hero({ onSubmitInquiry, onOpenScorecard }: HeroProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [genre, setGenre] = useState('fiction');
  const [wordCount, setWordCount] = useState<number>(45000);
  const [applyPromoOffer, setApplyPromoOffer] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (!cleanName) {
      setErrorMsg('Please enter your author name.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!cleanPhone) {
      setErrorMsg('Please enter your phone or WhatsApp number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const ok = await onSubmitInquiry({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        genre,
        wordCount,
        services: applyPromoOffer ? ['promo-publishing-499'] : ['publishing'],
        estimatedPrice: applyPromoOffer ? 499 : undefined,
        expressCallback: true,
        message: applyPromoOffer
          ? `[€499 COMPLETE PUBLISHING PACKAGE CLAIM FROM HERO]: Author claimed the 74% OFF Complete Publishing Package (€499 flat rate for custom cover, line editing, 3 versions: eBook/paperback/hardcover, and 100+ platform distribution).`
          : 'Quick Consultation request from Hero section.',
      });

      if (ok !== false) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setName('');
          setEmail('');
          setPhone('');
        }, 5000);
      } else {
        setErrorMsg('Delivery failed. Please try again or reach us directly on WhatsApp.');
      }
    } catch {
      setErrorMsg('Delivery failed. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const trustSymbols = [
    { text: "Amazon KDP", color: "hover:text-amber-500", icon: "📖" },
    { text: "Barnes & Noble", color: "hover:text-blue-500", icon: "📌" },
    { text: "Apple Books", color: "hover:text-pink-500", icon: "🍎" },
    { text: "Ingram Content", color: "hover:text-cyan-500", icon: "📦" },
    { text: "Kobo Books", color: "hover:text-purple-500", icon: "📱" },
    { text: "Google Play", color: "hover:text-emerald-500", icon: "⭐" },
  ];

  const highlights = [
    "Seamless Guided Self-Publishing Packages & Traditional Pipelines",
    "Keep 100% Royalties & Full Intellectual Ownership",
    "Global Distribution on 40,000+ Electronic & Retail Stores",
    "Expert Editorial Team from Top Bestselling Publishers",
    "Stunning Custom 3D Cover Layouts & Interior Formatting",
  ];

  const snowParticles = [
    { left: '6%', duration: '11s', delay: '0s', size: 12 },
    { left: '16%', duration: '14s', delay: '2s', size: 10 },
    { left: '28%', duration: '9.5s', delay: '1.2s', size: 14 },
    { left: '42%', duration: '13s', delay: '3.5s', size: 10 },
    { left: '56%', duration: '10.5s', delay: '0.8s', size: 12 },
    { left: '69%', duration: '12.5s', delay: '2.7s', size: 11 },
    { left: '82%', duration: '9s', delay: '1.8s', size: 13 },
    { left: '93%', duration: '13.5s', delay: '0.4s', size: 10 },
  ];

  return (
    <section id="home" className="relative bg-gradient-to-br from-[#071318] via-[#0b1f18] to-[#260b10] pt-8 pb-20 overflow-hidden text-white">
      {/* Christmas Santa Library Background Image + Calibrated Contrast Scrim */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          src={christmasHeroBg}
          alt="Santa Claus placing a gold-embossed hardcover book beside a Christmas tree in a classic library"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060f17]/90 via-[#071614]/75 to-[#060f17]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060f17]/90 via-transparent to-[#060f17]/55" />
      </div>

      {/* Subtle Compositor Snowfall */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        {snowParticles.map((flake, idx) => (
          <Snowflake
            key={idx}
            size={flake.size}
            className="snowflake-particle absolute top-0 text-white/45"
            style={{
              left: flake.left,
              ['--snow-duration' as string]: flake.duration,
              ['--snow-delay' as string]: flake.delay,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Side: Compelling Copy & Attention-Grabbing Offer Spotlight */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 animate-fadeIn">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-amber-300/40 text-amber-200 px-3 py-1 rounded-full text-xs font-bold leading-none">
                <Snowflake size={13} className="text-amber-300" />
                <span>DECEMBER CHRISTMAS EVENT • ENDS DEC 31</span>
              </div>
              <a 
                href="https://maps.google.com/?q=Perkins+Publisher+G%C4%A7ajnsielem+Malta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white px-3 py-1 rounded-full text-[11px] font-black leading-none transition-colors cursor-pointer"
                title="View Perkins Publisher on Google Maps"
              >
                <MapPin size={12} className="text-red-400 shrink-0" />
                <span>Għajnsielem, Gozo, GSM 1010, Malta</span>
                <span className="text-amber-300">•</span>
                <span className="text-amber-300 underline font-black flex items-center gap-0.5">
                  View on Maps
                  <ExternalLink size={10} />
                </span>
              </a>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-none tracking-tight drop-shadow-sm">
              Make Your Book A <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">Best Seller</span> With Our Expert Book Publishing Services
            </h1>

            {/* CHRISTMAS €499 HERO OFFER SPOTLIGHT BANNER */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-amber-400/75 bg-white/95 backdrop-blur-md p-5 sm:p-6 shadow-2xl shadow-black/40 ring-4 ring-amber-400/20 animate-fadeIn">
              {/* Subtle seasonal glow */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-400/15 rounded-full blur-2xl pointer-events-none" />
              
              {/* Top Banner Tags */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-800 via-red-700 to-emerald-800 text-white px-3.5 py-1 rounded-full text-xs font-black tracking-wider uppercase shadow-md">
                  <Gift size={14} className="text-amber-300" />
                  <span>CHRISTMAS DEAL • 74% DISCOUNT</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-black text-emerald-950 bg-white/95 border border-emerald-300 px-3 py-1 rounded-full shadow-2xs">
                  <Snowflake size={12} className="text-red-700 shrink-0" />
                  <span>Only 4 of 15 December Slots Left</span>
                </div>
              </div>

              {/* Price & Primary Value Proposition */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-red-900/15 pb-4 mb-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl sm:text-5xl font-black text-blue-950 tracking-tight">€499</span>
                    <span className="text-xl text-gray-500 font-bold line-through">€1,899</span>
                    <span className="bg-red-800 text-amber-300 text-xs font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-xs">
                      SAVE €1,400
                    </span>
                  </div>
                  <p className="text-sm font-black text-blue-950 mt-1 flex items-center gap-1.5">
                    <Gift size={14} className="text-red-700" />
                    <span>Christmas 3-Format Publishing Package — Valid Through Dec 31</span>
                  </p>
                </div>

                {/* Direct Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setApplyPromoOffer(true);
                      const nameInput = document.getElementById('hero-author-name');
                      if (nameInput) {
                        nameInput.focus();
                        nameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-800 via-emerald-900 to-blue-950 hover:from-amber-500 hover:to-amber-600 text-white hover:text-blue-950 px-5 py-3 rounded-xl font-black text-xs uppercase tracking-wider shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap active:scale-95 border border-amber-400/40"
                  >
                    <span>Claim €499 Christmas Deal</span>
                    <ArrowRight size={14} />
                  </button>

                  <a
                    href="https://wa.me/18033463495?text=Hello%20Perkins%20Publisher%2C%20I%20would%20like%20to%20inquire%20about%20the%20%E2%82%AC499%20Publishing%20Package."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-xl font-black text-xs uppercase tracking-wider shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap active:scale-95"
                    title="Chat directly on WhatsApp (+1 803 346-3495)"
                  >
                    <MessageCircle size={14} className="fill-white" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Comprehensive Deliverables Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-extrabold text-blue-950">
                <div className="flex items-center gap-1.5 bg-white/80 px-2.5 py-2 rounded-lg border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>Custom 3D Cover Design</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 px-2.5 py-2 rounded-lg border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>Professional Line Editing</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 px-2.5 py-2 rounded-lg border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>eBook + Paper + Hardcover</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 px-2.5 py-2 rounded-lg border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>100+ Global Retail Stores</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 px-2.5 py-2 rounded-lg border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>100% Royalties Retained</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 px-2.5 py-2 rounded-lg border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>Official EU ISBN & Barcode</span>
                </div>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-100 max-w-2xl font-medium leading-relaxed">
              We provide professional manuscript polishing, award-winning illustration artwork, custom formats, and global distribution. 
              <span className="font-extrabold text-amber-300 ml-1">From our Malta / EU office in Għajnsielem, Malta, Perkins Publisher offers full-scale self-publishing solutions where you keep 100% of your royalties and rights.</span> We guide you every step of the way.
            </p>

            {/* Checklist of Benefits */}
            <div className="space-y-2.5 pt-1">
              {highlights.map((text, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-400 shrink-0 mt-0.5" size={17} />
                  <span className="text-sm font-bold text-slate-100">{text}</span>
                </div>
              ))}
            </div>

            {/* Authentic Credentials & Direct Google Maps Verification */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/15">
              <div className="flex -space-x-2">
                <img 
                  className="w-9 h-9 rounded-full border-2 border-white object-cover" 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=72&h=72&q=80" 
                  srcSet="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=36&h=36&q=80 1x, https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=72&h=72&q=80 2x"
                  width="36" 
                  height="36" 
                  decoding="async" 
                  alt="Author Elena Petrova" 
                />
                <img 
                  className="w-9 h-9 rounded-full border-2 border-white object-cover" 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=72&h=72&q=80" 
                  srcSet="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=36&h=36&q=80 1x, https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=72&h=72&q=80 2x"
                  width="36" 
                  height="36" 
                  decoding="async" 
                  alt="Author Marcus Vance" 
                />
                <img 
                  className="w-9 h-9 rounded-full border-2 border-white object-cover" 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=72&h=72&q=80" 
                  srcSet="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=36&h=36&q=80 1x, https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=72&h=72&q=80 2x"
                  width="36" 
                  height="36" 
                  decoding="async" 
                  alt="Author Sarah Jenkins" 
                />
                <img 
                  className="w-9 h-9 rounded-full border-2 border-white object-cover" 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=72&h=72&q=80" 
                  srcSet="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=36&h=36&q=80 1x, https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=72&h=72&q=80 2x"
                  width="36" 
                  height="36" 
                  decoding="async" 
                  alt="Author David Sterling" 
                />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5 text-white font-bold text-sm">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    <span>100% Author Royalties &amp; Rights Retained</span>
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="flex items-center gap-1 text-slate-200 text-xs font-semibold">
                    <ShieldCheck size={14} className="text-amber-300" />
                    <span>EU ISBN &amp; Legal Deposit</span>
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-semibold">
                  <span>Registered in Malta (EU)</span>
                  <span>•</span>
                  <a 
                    href="https://maps.google.com/?q=Perkins+Publisher+G%C4%A7ajnsielem+Malta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-white font-bold inline-flex items-center gap-1 underline transition-colors cursor-pointer"
                    title="View Perkins Publisher on Google Maps"
                  >
                    <span>View Location on Google Maps</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Lead submission form transformed into the €499 Claim Engine */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white/95 backdrop-blur-md text-gray-900 rounded-2xl shadow-2xl border-2 border-amber-400/80 ring-4 ring-amber-400/15 relative overflow-hidden">
              
              {/* Header Banner on the Form Card */}
              <div className="bg-gradient-to-r from-[#7f1d1d] via-[#064e3b] to-[#0f172a] text-white px-5 py-3 flex items-center justify-between border-b border-amber-400/35">
                <div className="flex items-center gap-2">
                  <Gift size={15} className="text-amber-300" />
                  <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                    €499 Christmas Reservation
                  </span>
                </div>
                <span className="text-[10px] font-black bg-amber-400 text-red-950 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  DEC 74% OFF
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-extrabold text-blue-950 mb-1 flex items-center gap-2">
                  <Gift size={18} className="text-red-700" />
                  <span>Claim Your €499 Christmas Package</span>
                </h3>
                <p className="text-xs text-gray-500 font-bold mb-5">
                  Receive your instant publishing proposal & lock in our December holiday €499 rate.
                </p>

                {submitted ? (
                  <div className="py-12 text-center space-y-4 animate-scaleUp">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto border border-green-200">
                      <CheckCircle2 size={36} className="text-green-500" />
                    </div>
                    <h4 className="text-lg font-extrabold text-green-700">Christmas Deal Reserved!</h4>
                    <p className="text-xs text-gray-600 font-bold leading-relaxed max-w-xs mx-auto">
                      Your €499 December Christmas publishing package reservation has been logged. Our senior publishing team will review your manuscript summary and contact you within 15 minutes.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-extrabold text-gray-500 uppercase tracking-wider mb-1">
                        Author Name *
                      </label>
                      <input
                        id="hero-author-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sandra Vance"
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-extrabold text-gray-500 uppercase tracking-wider mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="sandra@example.com"
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-extrabold text-gray-500 uppercase tracking-wider mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 0199"
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-extrabold text-gray-500 uppercase tracking-wider mb-1">
                          Book Genre
                        </label>
                        <select
                          value={genre}
                          onChange={(e) => setGenre(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-xs font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        >
                          <option value="fiction">Fiction / Novel</option>
                          <option value="nonfiction">Non-Fiction</option>
                          <option value="scifi">Sci-Fi / Fantasy</option>
                          <option value="selfhelp">Self-Help / Business</option>
                          <option value="memoir">Memoir / Biography</option>
                          <option value="children">Children's Book</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-extrabold text-gray-500 uppercase tracking-wider mb-1">
                          Word Count ({wordCount.toLocaleString()})
                        </label>
                        <div className="pt-2">
                          <input
                            type="range"
                            min={5000}
                            max={120000}
                            step={5000}
                            value={wordCount}
                            onChange={(e) => setWordCount(parseInt(e.target.value))}
                            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Special €499 Package Promotion Checkbox Card */}
                    <div 
                      onClick={() => setApplyPromoOffer(!applyPromoOffer)}
                      className={`border-2 rounded-xl p-3.5 transition-all cursor-pointer select-none flex items-start gap-3 ${
                        applyPromoOffer
                          ? 'bg-gradient-to-r from-amber-500/15 via-amber-400/20 to-amber-500/15 border-amber-500 shadow-sm'
                          : 'bg-gray-50 border-gray-200 hover:bg-gray-100/70'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={applyPromoOffer}
                        onChange={(e) => setApplyPromoOffer(e.target.checked)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-4 h-4 mt-0.5 rounded border-gray-300 text-amber-500 focus:ring-amber-500 accent-amber-500 cursor-pointer shrink-0"
                      />
                      <div className="text-left">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-black text-blue-950 uppercase">
                            Lock In €499 Christmas Package
                          </span>
                          <span className="text-[9px] bg-red-800 text-amber-300 px-1.5 py-0.2 rounded font-black uppercase">
                            DEC 74% OFF
                          </span>
                        </div>
                        <p className="text-[10.5px] text-gray-600 font-bold leading-tight mt-0.5">
                          Includes custom cover, line editing, 3 versions (eBook, paperback, hardcover) + 100+ platform distribution.
                        </p>
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-bold" role="alert">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider font-black transition-all shadow-xl active:translate-y-0.5 mt-2 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed ${
                        applyPromoOffer
                          ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-600 hover:to-amber-700 text-blue-950 border border-amber-300 shadow-amber-500/25'
                          : 'bg-gradient-to-r from-blue-900 to-indigo-950 hover:from-amber-500 hover:to-amber-600 hover:text-blue-950 text-white'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          <span>Transmitting Proposal...</span>
                        </>
                      ) : (
                        <>
                          <Gift size={15} className="text-red-800" />
                          <span>{applyPromoOffer ? 'Claim €499 Christmas Package' : 'Get My Editorial Proposal'}</span>
                          <ArrowRight size={14} />
                        </>
                      )}
                    </button>

                    {/* Instant Live Chat & WhatsApp Dual Connect */}
                    <div className="pt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (typeof (window as any).Tawk_API?.maximize === 'function') {
                            (window as any).Tawk_API.maximize();
                          } else {
                            window.dispatchEvent(new CustomEvent('open-live-chat'));
                          }
                        }}
                        className="w-full bg-blue-950 hover:bg-blue-900 active:scale-[0.98] text-white font-black text-[11px] uppercase tracking-wider py-2.5 px-3 rounded-xl shadow-sm border border-blue-800 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        title="Open Live Chat (Tawk.to)"
                      >
                        <MessageSquare size={13} className="text-amber-400" />
                        <span>Live Chat</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      </button>

                      <a
                        href="https://wa.me/18033463495?text=Hello%20Perkins%20Publisher%2C%20I%20would%20like%20to%20inquire%20about%20publishing%20my%20book."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white font-black text-[11px] uppercase tracking-wider py-2.5 px-3 rounded-xl shadow-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        title="Chat directly on WhatsApp (+1 803 346-3495)"
                      >
                        <MessageCircle size={14} className="fill-white" />
                        <span>WhatsApp.me</span>
                      </a>
                    </div>

                    <div className="text-center pt-1">
                      <button
                        type="button"
                        onClick={onOpenScorecard}
                        className="text-[11px] font-bold text-amber-600 hover:text-amber-700 underline transition-colors"
                      >
                        Or, Check Manuscript Publishing Readiness
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Brand partners scroll strip */}
        <div className="mt-16 pt-8 border-t border-white/15">
          <p className="text-center text-xs text-slate-200 font-extrabold tracking-widest uppercase mb-6">
            Global Books Distributed & Indexed On Major Retailing Channels
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center">
            {trustSymbols.map((sym, index) => (
              <div
                key={index}
                className={`bg-white/95 hover:bg-white border border-white/20 p-3.5 rounded-xl shadow-md text-center font-bold text-xs text-blue-950 transition-all duration-300 flex items-center justify-center gap-1.5 ${sym.color} hover:shadow-lg cursor-pointer`}
              >
                <span className="text-base">{sym.icon}</span>
                <span>{sym.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
