import { Building2, CheckCircle2, Globe, Mail, MapPin, Phone, ShieldCheck, Sparkles, ArrowRight, ExternalLink, Award, BookOpen } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export default function AboutPage({ onNavigate, onOpenConsultation }: AboutPageProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-16 text-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-bold text-slate-500 font-mono">
            <li>
              <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-blue-950 transition-colors">
                Home
              </a>
            </li>
            <li className="text-slate-300">/</li>
            <li className="text-amber-600 font-black">About</li>
          </ol>
        </nav>

        <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 border border-amber-500/20 shadow-xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-black uppercase tracking-wider">
            <Building2 size={14} />
            <span>Malta &bull; European Union Publishing House</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight leading-tight">
            About Perkins Publisher
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Headquartered in Għajnsielem, Gozo, Malta, Perkins Publisher empowers authors, executives, and thought leaders worldwide to publish print, eBook, and audiobook editions across 40,000+ retailers while retaining 100% of their copyrights and royalties.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="bg-amber-500 hover:bg-amber-400 text-blue-950 font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Sparkles size={15} />
              <span>Request Free Editorial Consultation</span>
            </button>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all inline-flex items-center gap-2"
            >
              <span>Contact Our Team</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Award size={20} />
            </div>
            <h2 className="text-lg font-black text-blue-950 font-serif">100% Author Ownership</h2>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Authors retain full intellectual property rights, ISBN ownership, and 100% of net sales royalties paid directly in EUR, GBP, or USD with zero ongoing publisher cuts.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-950/10 text-blue-950 flex items-center justify-center">
              <BookOpen size={20} />
            </div>
            <h2 className="text-lg font-black text-blue-950 font-serif">End-to-End Craftsmanship</h2>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              From blind-NDA ghostwriting and Chicago Manual of Style editing to custom 3D cover wraps, interior typesetting, and Audible/ACX narration.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center">
              <Globe size={20} />
            </div>
            <h2 className="text-lg font-black text-blue-950 font-serif">Global Retail Reach</h2>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Direct distribution pipelines into Amazon KDP, Ingram Content Group, Waterstones, Barnes &amp; Noble, Fnac, Dymocks, Apple Books, and 40,000+ libraries.
            </p>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xs grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl font-black text-blue-950 font-serif">Transparent Flat-Fee Publishing Model</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Perkins Publisher bridges the quality gap between legacy New York/London publishing houses and independent self-publishing. Instead of surrendering your rights or waiting years for an acquisition board, authors work directly with experienced editors, cover designers, and global distribution specialists on a clear flat-rate agreement.
            </p>
            <ul className="space-y-2.5 text-xs font-bold text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>Subsidized €499 Complete 3-Format Publishing Package &amp; custom scopes</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>EU &amp; UK ISBN registration and mandatory national legal deposit compliance</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>Strict NDA manuscript confidentiality governed by Maltese &amp; EU law</span>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
              <a href="/terms" onClick={(e) => handleLinkClick(e, 'terms')} className="text-blue-900 hover:text-amber-600 underline">
                Read Terms of Service
              </a>
              <a href="/privacy" onClick={(e) => handleLinkClick(e, 'privacy')} className="text-blue-900 hover:text-amber-600 underline">
                Read Privacy Policy
              </a>
              <a href="/services/publishing" onClick={(e) => handleLinkClick(e, 'service-publishing')} className="text-blue-900 hover:text-amber-600 underline">
                Explore Publishing Packages
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-950 text-white rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-black uppercase tracking-wider">
              <ShieldCheck size={16} />
              <span>Verified Malta / EU Headquarters</span>
            </div>
            <div className="space-y-3 text-xs text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin size={15} className="text-red-400 shrink-0 mt-0.5" />
                <span>Għajnsielem, Gozo, GSM 1010, Malta (European Union)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={15} className="text-amber-400 shrink-0" />
                <a href="tel:18033463495" className="hover:text-white font-mono font-bold">+1 (803) 346-3495</a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={15} className="text-emerald-400 shrink-0" />
                <a href="tel:+35699444044" className="hover:text-white font-mono font-bold">+356 9944 4044 (Malta Desk)</a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail size={15} className="text-amber-400 shrink-0" />
                <a href="mailto:info@perkinspublisher.com" className="hover:text-white font-bold">info@perkinspublisher.com</a>
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Perkins+Publisher+G%C4%A7ajnsielem+Malta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 pt-1"
            >
              <span>View Headquarters on Google Maps</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
