import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Menu,
  X,
  MapPin,
  ChevronRight,
  ChevronDown,
  Star,
  Search,
  Check,
  Award,
  CircleDollarSign,
  ThumbsUp,
  Droplets,
  HardHat,
  Truck
} from 'lucide-react';
import { useState, useEffect } from 'react';

// === DATA ===
const SERVICES = [
  { title: 'SPURGO FOGNATURE', icon: <Droplets className="w-10 h-10" />, img: '/hero_team.png' },
  { title: 'PRONTO INTERVENTO', icon: <Clock className="w-10 h-10" />, img: '/hero_team.png' },
  { title: 'VIDEOISPEZIONI', icon: <Search className="w-10 h-10" />, img: '/hero_team.png' },
  { title: 'LAVAGGIO ALTA PRESS.', icon: <Truck className="w-10 h-10" />, img: '/hero_team.png' },
];

const FAQS = [
  { q: 'Siete un team di autospurgo certificato?', a: 'Sì, Tedeschi Autospurghi è certificata ISO 9001:2015 e ISO 45001:2023. Operiamo nel pieno rispetto delle normative ambientali a Bologna.' },
  { q: 'In quali zone operate?', a: 'Copriamo tutta Bologna e la città metropolitana in tempi rapidi.' },
  { q: 'Quali sono i vostri orari? Siete aperti nel weekend?', a: 'Offriamo un servizio di pronto intervento spurghi attivo tutti i giorni, feriali e festivi, 24 ore su 24.' },
  { q: 'Qual è la vostra struttura dei prezzi?', a: 'Forniamo preventivi chiari e trasparenti prima di iniziare qualsiasi lavoro, senza costi nascosti.' },
  { q: 'Servite sia abitazioni private che aziende?', a: 'Sì, serviamo privati, condomini, aziende (Global Service, Ho.Re.Ca) e pubbliche amministrazioni.' },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-zinc-900 font-sans">
      {/* ===== TOP STRIP / CONTACT ===== */}
      <div className="bg-[#1A1A1A] text-white py-1">
        <div className="max-w-[1400px] mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm font-semibold">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 text-green-500">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Pronto Intervento — 24/7
            </span>
            <span className="hidden sm:inline-block text-zinc-500">|</span>
            <span className="hidden sm:flex items-center gap-1 text-zinc-300">
              <div className="flex text-brand-light/90">
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
              </div>
              <span className="ml-1 text-white">4.8-Star</span> Service
            </span>
          </div>

          <div className="flex items-center mt-2 md:mt-0">
            <div className="hidden lg:flex items-center gap-2 mr-4 text-zinc-300">
              Find a Plumber <br /> <span className="font-bold text-white">Near You</span>
            </div>
            <div className="hidden lg:flex relative">
              <input type="text" placeholder="Comune o CAP..." className="bg-zinc-800 text-white border-none rounded-sm px-4 py-2 text-sm focus:ring-2 focus:ring-brand outline-none" />
            </div>
            {/* The bold red phone block */}
            <a href="tel:051725353" className="flex items-center bg-brand hover:bg-red-700 transition-colors text-white font-black text-xl px-6 py-2 ml-4 skew-x-[-10deg]">
              <div className="skew-x-[10deg] flex items-center gap-2">
                <HardHat className="w-6 h-6" />
                051 725353
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* ===== MAIN NAVBAR ===== */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#151515] shadow-xl py-2' : 'bg-[#1A1A1A] py-4'} border-b border-zinc-800`}>
        <div className="max-w-[1400px] mx-auto px-4 flex justify-between items-center">
          {/* Brand Logo & Cursive */}
          <div className="flex flex-col items-start cursor-pointer">
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tighter flex items-center gap-2 leading-none">
              <span className="text-brand">TEDESCHI</span> AUTOSPURGHI
            </h1>
            {/* Cursive italic slogan matching the request */}
            <span className="text-white font-cursive text-lg md:text-xl tracking-wide mt-1 opacity-90 transform -rotate-2 origin-left">
              Operativi da oltre 60 anni, fatelo bene.
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8 text-white font-black uppercase text-sm tracking-widest">
            <a href="#" className="hover:text-brand transition-colors">Azienda</a>
            <a href="#" className="hover:text-brand transition-colors flex items-center gap-1">Servizi <ChevronDown className="w-4 h-4" /></a>
            <a href="#" className="hover:text-brand transition-colors">Zone Coperte</a>
            <a href="#" className="hover:text-brand transition-colors">Contatti</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[80vh] flex flex-col justify-end overflow-hidden pb-12 pt-32">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img src="/hero_team.png" alt="Tedeschi Autospurghi Team" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <div className="flex gap-4 mb-6">
              <span className="bg-brand text-white font-black text-xs md:text-sm uppercase px-4 py-2 rounded-full flex items-center gap-2 shadow-lg shadow-brand/30">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                Tedeschi Autospurghi
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter leading-none mb-4 drop-shadow-xl uppercase">
              EMERGENZA <span className="text-brand">SPURGO</span><br />
              BOLOGNA <span className="text-accent">24/7</span>
            </h2>

            <div className="flex flex-wrap gap-4 mt-8">
              <a href="tel:051725353" className="bg-accent text-[#1A1A1A] font-black uppercase text-lg px-8 py-4 skew-x-[-10deg] hover:bg-yellow-400 transition-colors hover:scale-105">
                <span className="block skew-x-[10deg]">PREVENTIVO VELOCE</span>
              </a>
              <a href="#inline-form" className="bg-brand text-white font-black uppercase text-lg px-8 py-4 skew-x-[-10deg] hover:bg-brand-light transition-colors hover:scale-105 shadow-xl shadow-brand/20">
                <span className="block skew-x-[10deg]">RICHIEDI INTERVENTO</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* INLINE HERO FORM (Like Fixed Today) */}
        <div className="relative z-20 max-w-[1400px] mx-auto px-4 w-full mt-16" id="inline-form">
          <div className="bg-white/10 backdrop-blur-md p-2 border border-white/20 shadow-2xl">
            <form className="flex flex-col md:flex-row gap-2">
              <input type="text" placeholder="Nome / Azienda..." className="flex-1 px-4 py-3 bg-white text-zinc-900 font-medium placeholder-zinc-500 rounded-sm outline-none focus:ring-2 focus:ring-brand" required />
              <input type="tel" placeholder="Cellulare..." className="flex-1 px-4 py-3 bg-white text-zinc-900 font-medium placeholder-zinc-500 rounded-sm outline-none focus:ring-2 focus:ring-brand" required />
              <input type="text" placeholder="Messaggio / Problema..." className="flex-2 px-4 py-3 bg-white text-zinc-900 font-medium placeholder-zinc-500 rounded-sm outline-none focus:ring-2 focus:ring-brand" required />
              <button type="button" className="bg-[#1A1A1A] hover:bg-zinc-800 text-white font-black uppercase px-8 py-3 tracking-widest transition-colors border border-[#1A1A1A]">
                INVIA RICHIESTA
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== BADGES / BANNER STRIPS ===== */}
      <section className="bg-white py-6 border-b-4 border-zinc-100">
        <div className="max-w-[1400px] mx-auto px-4 flex flex-col md:flex-row gap-4 justify-between">
          {/* Badge 1 */}
          <div className="flex-1 flex overflow-hidden group hover:-translate-y-1 transition-transform cursor-default">
            <div className="bg-accent text-[#1A1A1A] p-6 flex flex-col justify-center flex-1 relative custom-clip-right">
              <span className="font-black text-2xl uppercase leading-tight mr-10 z-10">Preventivi<br />Chiari & Fissi</span>
              <span className="font-bold text-sm tracking-widest mt-2 z-10 uppercase">Nessuna Sorpresa</span>
            </div>
            <div className="w-1/3 min-w-[120px] bg-zinc-200 -ml-12 overflow-hidden relative">
              <img src="/hero_team.png" className="w-full h-full object-cover" />
            </div>
          </div>
          {/* Badge 2 */}
          <div className="flex-1 flex overflow-hidden group hover:-translate-y-1 transition-transform cursor-default">
            <div className="bg-[#1A1A1A] text-white p-6 flex flex-col justify-center flex-1 relative custom-clip-right z-10">
              <span className="font-black text-2xl uppercase leading-tight italic mr-8">60+ Anni<br />di Esperienza</span>
              <span className="font-bold text-sm tracking-widest mt-2 text-accent uppercase">Dal 1960 a Bologna</span>
            </div>
            <div className="w-1/3 min-w-[120px] bg-zinc-200 -ml-12 overflow-hidden relative">
              <div className="w-full h-full bg-brand flex items-center justify-center p-4">
                <ShieldCheck className="w-16 h-16 text-white opacity-50" />
              </div>
            </div>
          </div>
          {/* Badge 3 */}
          <div className="flex-1 bg-brand text-white p-6 flex flex-col justify-center hover:-translate-y-1 transition-transform cursor-default relative overflow-hidden group">
            <div className="absolute right-0 top-0 text-white/10 group-hover:scale-120 transition-transform duration-500">
              <Clock className="w-32 h-32 -mt-4 -mr-4" />
            </div>
            <span className="font-black text-xl uppercase tracking-wider relative z-10">Bologna e Provincia</span>
            <span className="font-black text-4xl uppercase relative z-10 mt-1">EMERGENZA 24/7</span>
          </div>
        </div>
      </section>

      {/* ===== LETTER FROM THE OWNER ===== */}
      <section className="py-24 max-w-[1400px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-brand font-cursive text-3xl mb-2 text-brand">Dal 1960 al vostro servizio</div>
            <h2 className="text-5xl font-black text-[#1A1A1A] uppercase tracking-tighter mb-8 italic">LEADER DEL SETTORE<br />A BOLOGNA</h2>

            <div className="w-16 h-1 bg-brand mb-8"></div>

            <p className="text-zinc-600 font-medium text-lg leading-relaxed mb-6">
              Siamo molto più di un'azienda di spurghi a Bologna. Tedeschi Autospurghi s.r.l. opera nel settore degli spurghi ad alta pressione e nei servizi ambientali da <strong>più di 60 anni</strong>. Abbiamo costruito la nostra reputazione sulla fiducia, la sicurezza e la trasparenza.
            </p>
            <p className="text-zinc-600 font-medium text-lg leading-relaxed mb-6">
              Certificati ISO 9001:2015 e ISO 45001:2023, lavoriamo con privati, condomini, pubbliche amministrazioni e industrie, garantendo sempre il massimo livello di efficienza e un approccio sistematico alla gestione della salute e sicurezza sul lavoro.
            </p>
            <p className="text-zinc-600 font-medium text-lg leading-relaxed mb-10">
              Il nostro team è sempre reperibile per intervenire con tempestività e professionalità su qualsiasi problema alla rete fognaria. Lasciate a noi il lavoro sporco.
            </p>

            <div className="flex flex-col gap-1">
              <span className="font-black text-2xl text-[#1A1A1A] italic">Claudio Tedeschi</span>
              <span className="text-zinc-500 font-bold uppercase tracking-widest text-sm text-brand">CEO, Proprietario</span>
            </div>
          </div>

          <div className="relative">
            {/* Owner Image Placeholder - will update when generate finishes */}
            <div className="aspect-[4/5] rounded-tl-[100px] rounded-br-[100px] overflow-hidden border-8 border-white shadow-2xl relative bg-zinc-200">
              <img src="/owner_placeholder.png" alt="Claudio Tedeschi e il suo cane" className="w-full h-full object-cover grayscale opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center font-bold text-zinc-500">Immagine Proprietario In Arrivo</div>
            </div>

            {/* Decorative shape */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-accent -z-10 rounded-br-[100px]"></div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-brand font-cursive text-3xl mb-2">Perché Sceglierci</h3>
            <h2 className="text-4xl md:text-5xl font-black text-[#1A1A1A] uppercase tracking-tighter italic">PERCHÉ SCEGLIERE TEDESCHI AUTOSPURGHI</h2>
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="w-16 h-0.5 bg-zinc-300"></div>
              <div className="flex text-brand"><CheckCircle2 className="w-6 h-6 fill-current text-brand" /></div>
              <div className="w-16 h-0.5 bg-zinc-300"></div>
            </div>
            <p className="mt-8 text-zinc-600 font-medium max-w-2xl mx-auto text-lg">
              Offriamo un servizio di pronto intervento spurghi attivo tutti i giorni, feriali e festivi, 24 ore su 24, su tutta Bologna e provincia. Scopri perché siamo l'azienda leader.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center pt-8">
            <div className="space-y-12">
              <div className="flex items-center justify-end gap-6 text-right group">
                <div>
                  <h4 className="font-black text-xl text-[#1A1A1A] uppercase italic">In Orario, Sempre</h4>
                  <p className="text-zinc-500 font-medium text-sm mt-1 group-hover:text-brand transition-colors">Arriviamo tracciati entro i tempi stabiliti.</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-brand text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand/25">
                  <Clock className="w-7 h-7" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-6 text-right group">
                <div>
                  <h4 className="font-black text-xl text-[#1A1A1A] uppercase italic">Preventivi Fissi</h4>
                  <p className="text-zinc-500 font-medium text-sm mt-1 group-hover:text-brand transition-colors">Nessuna sorpresa sulla fattura finale.</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-brand text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand/25">
                  <CircleDollarSign className="w-7 h-7" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-6 text-right group">
                <div>
                  <h4 className="font-black text-xl text-[#1A1A1A] uppercase italic">Rispetto per la tua Proprietà</h4>
                  <p className="text-zinc-500 font-medium text-sm mt-1 group-hover:text-brand transition-colors">Lasciamo tutto pulito post-intervento.</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-brand text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand/25">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
              </div>
            </div>

            <div className="hidden lg:flex justify-center flex-col items-center">
              <img src="/hero_team.png" alt="Tedeschi Autospurghi Van" className="rounded-2xl shadow-xl w-3/4 object-cover border-4 border-white" />
            </div>

            <div className="space-y-12">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-brand text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand/25">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-xl text-[#1A1A1A] uppercase italic">Tecnici Certificati</h4>
                  <p className="text-zinc-500 font-medium text-sm mt-1 group-hover:text-brand transition-colors">Oltre 60 anni di esperienza ISO 9001/45001.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-brand text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand/25">
                  <ThumbsUp className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-xl text-[#1A1A1A] uppercase italic">Soddisfazione Garantita</h4>
                  <p className="text-zinc-500 font-medium text-sm mt-1 group-hover:text-brand transition-colors">Problema risolto al 100%.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-brand text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand/25">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-xl text-[#1A1A1A] uppercase italic">Garanzia Totale sui Lavori</h4>
                  <p className="text-zinc-500 font-medium text-sm mt-1 group-hover:text-brand transition-colors">Copertura assicurativa completa.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className="py-24 max-w-[1400px] mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-brand font-cursive text-3xl mb-2">I Nostri Servizi</h3>
          <h2 className="text-4xl md:text-5xl font-black text-[#1A1A1A] uppercase tracking-tighter italic">SERVIZI AMBIENTALI BOLOGNA</h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="w-16 h-0.5 bg-zinc-300"></div>
            <div className="flex text-brand"><Truck className="w-6 h-6 fill-current text-brand" /></div>
            <div className="w-16 h-0.5 bg-zinc-300"></div>
          </div>
          <p className="max-w-3xl mx-auto mt-6 text-zinc-600 font-medium">
            Tedeschi Autospurghi offre una vasta gamma di servizi di spurgo, di collaudo, bonifica e gestione rifiuti per aziende, condomini e PA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, idx) => (
            <div key={idx} className="relative bg-[#1A1A1A] rounded-xl overflow-hidden group cursor-default shadow-lg">
              <div className="absolute inset-0 z-0">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover opacity-40 group-hover:scale-110 group-hover:opacity-30 transition-all duration-700 grayscale mix-blend-overlay" />
              </div>
              <div className="relative z-10 p-8 flex flex-col items-center justify-end h-[350px]">
                <div className="w-20 h-20 bg-brand text-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-brand/20 group-hover:-translate-y-2 transition-transform">
                  {s.icon}
                </div>
                <div className="bg-white text-zinc-900 w-full text-center py-4 rounded font-black italic uppercase tracking-wider group-hover:bg-accent transition-colors shadow-sm">
                  {s.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FAQS ===== */}
      <section className="py-24 bg-[#F9F9F9] border-t border-zinc-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-black text-[#1A1A1A] uppercase italic text-center mb-12">DOMANDE FREQUENTI</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="bg-white border-l-4 border-brand shadow-sm">
                <button
                  onClick={() => setOpenFaq(idx === openFaq ? null : idx)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <span className="font-bold text-lg text-zinc-900">{faq.q}</span>
                  <ChevronDown className={`w-6 h-6 text-brand transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-zinc-600 font-medium">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#151515] text-white pt-20 pb-10 border-t-8 border-brand">
        <div className="max-w-[1400px] mx-auto px-4 text-center">
          <h1 className="text-3xl font-black text-white tracking-tighter mb-4">
            <span className="text-brand">TEDESCHI</span> AUTOSPURGHI
          </h1>
          <p className="text-zinc-500 mb-8 max-w-xl mx-auto font-medium leading-relaxed">
            Via della Corte, 8 — 40012 Calderara di Reno (BO)<br />
            P.IVA: IT000000000 | info@tedeschiautospurghi.it
          </p>
          <div className="flex justify-center gap-6 mb-12">
            <a href="#" className="font-bold text-sm uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="font-bold text-sm uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">Cookie Policy</a>
          </div>
          <p className="text-zinc-600 text-xs">
            © {new Date().getFullYear()} Tedeschi Autospurghi S.r.l. Tutti i diritti riservati.
          </p>
        </div>
      </footer>

      {/* GLOBAL CSS UTILS */}
      <style>{`
        .custom-clip-right {
           clip-path: polygon(0 0, 90% 0, 100% 100%, 0% 100%);
        }
      `}</style>
    </div>
  );
}
