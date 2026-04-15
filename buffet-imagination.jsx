import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const WA = "https://wa.me/5516999999999?text=Olá!%20Vi%20o%20site%20do%20Buffet%20Imagination%20e%20gostaria%20de%20receber%20um%20orçamento%20para%20uma%20festa.";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

function Reveal({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}>
      {children}
    </motion.div>
  );
}

const toys = [
  { icon: "🏰", label: "Castelo Inflável",    desc: "Pula-pula gigante com segurança total para crianças de todas as idades." },
  { icon: "🎢", label: "Tobogã Inflável",      desc: "Descida radical e divertida que as crianças adoram e pedem bis." },
  { icon: "⭕", label: "Cama Elástica",         desc: "Saltos sem fim com estrutura certificada e monitores presentes." },
  { icon: "🎯", label: "Piscina de Bolinhas",  desc: "Mergulhe em mais de 5 mil bolinhas coloridas em ambiente seguro." },
  { icon: "🚗", label: "Carrinhos Elétricos",  desc: "Mini pista com carrinhos temáticos para as crianças pilotarem." },
  { icon: "🎨", label: "Espaço Criativo",       desc: "Pintura, massinha e atividades manuais supervisionadas." },
  { icon: "🧗", label: "Parede de Escalada",   desc: "Escalada kids segura com equipamentos profissionais e coloridos." },
  { icon: "🎠", label: "Carrossel Infantil",   desc: "Clássico e encantador, ideal para os menores da turma." },
];

const photos = [
  { bg: "from-blue-200 to-sky-300",      label: "Tema Fundo do Mar",  emoji: "🌊", span: "row-span-2" },
  { bg: "from-orange-200 to-amber-300",  label: "Tema Safari",        emoji: "🦁", span: "" },
  { bg: "from-pink-200 to-rose-300",     label: "Tema Princesas",     emoji: "👑", span: "" },
  { bg: "from-green-200 to-emerald-300", label: "Tema Dinossauros",   emoji: "🦕", span: "" },
  { bg: "from-purple-200 to-violet-300", label: "Tema Espaço",        emoji: "🚀", span: "" },
  { bg: "from-yellow-200 to-amber-300",  label: "Tema Fazendinha",    emoji: "🐄", span: "" },
];

const reviews = [
  { name: "Lais Fichina",   date: "Mai 2023", text: "Lugar ótimo para festa infantil! Muitos brinquedos, monitores atenciosos e buffet delicioso. Minha filha amou cada detalhe." },
  { name: "Glaucia Sonobe", date: "Out 2022", text: "Extremamente bem servido. Salgados quentinhos e staff super amigável e profissional. Recomendo muito!" },
  { name: "Allan Yetika",   date: "Ago 2023", text: "Bem espaçoso e com muitos brinquedos incríveis. As crianças não queriam ir embora de jeito nenhum." },
  { name: "Fernanda Lima",  date: "Dez 2023", text: "A decoração temática era incrível! Tudo muito organizado, equipe atenciosa e meu filho ficou encantado." },
  { name: "Carlos Mendes",  date: "Mar 2024", text: "Melhor buffet de Ribeirão Preto. Já fizemos 3 festas aqui e sempre superam as expectativas. Excelente!" },
  { name: "Patrícia Souza", date: "Jan 2024", text: "Estrutura impecável, buffet delicioso e os monitores cuidam muito bem das crianças. Nota 10!" },
];

function WAIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// NAV
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["Sobre", "Brinquedos", "Fotos", "Depoimentos", "Contato"];
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-sm" : "bg-transparent"}`}>
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1a73e8] to-[#0d47a1] flex items-center justify-center shadow-md">
            <span className="text-white text-xs font-black">Bi</span>
          </div>
          <span className={`font-black text-lg tracking-tight transition-colors ${scrolled ? "text-slate-800" : "text-white"}`}>
            Buffet Imagination
          </span>
        </a>
        <div className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className={`text-sm font-semibold transition-colors hover:text-[#f97316] ${scrolled ? "text-slate-600" : "text-white/90"}`}>
              {l}
            </a>
          ))}
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#f97316] hover:bg-[#ea6c0a] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-orange-200 active:scale-95">
            <WAIcon size={15} /> Orçamento
          </a>
        </div>
        <button className="md:hidden p-2 flex flex-col gap-1.5" onClick={() => setOpen(o => !o)}>
          <span className={`block w-5 h-0.5 transition-all origin-center ${scrolled ? "bg-slate-800" : "bg-white"} ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 transition-all ${scrolled ? "bg-slate-800" : "bg-white"} ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 transition-all origin-center ${scrolled ? "bg-slate-800" : "bg-white"} ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden">
            <div className="flex flex-col px-5 py-4 gap-4">
              {links.map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                  className="text-sm font-semibold text-slate-700 hover:text-[#1a73e8] transition-colors">{l}</a>
              ))}
              <a href={WA} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#f97316] text-white text-sm font-bold px-4 py-3 rounded-xl">
                <WAIcon size={16} /> Pedir Orçamento
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// HERO
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d47a1] via-[#1565c0] to-[#1a73e8]" />
      <div className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#f97316] opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute top-0 -left-32 w-[400px] h-[400px] rounded-full bg-[#f97316] opacity-10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 py-32 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial="hidden" animate="show" variants={stagger} className="text-center md:text-left">
          <motion.div variants={fadeUp}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse" />
            Mais de 20 anos realizando sonhos em Ribeirão Preto
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-white font-black leading-[1.1] mb-5"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontFamily: "'Poppins', sans-serif" }}>
            A festa que seu filho{" "}
            <span className="text-[#f97316]">sempre sonhou</span>{" "}
            começa aqui.
          </motion.h1>
          <motion.p variants={fadeUp} className="text-white/70 text-base leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
            Estrutura completa, brinquedos modernos, decorações temáticas e equipe especializada para tornar cada festa única e inesquecível.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a href={WA} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-[#f97316] hover:bg-[#ea6c0a] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all hover:shadow-xl hover:shadow-orange-500/30 active:scale-95">
              <WAIcon size={18} /> Solicitar Orçamento Grátis
            </a>
            <a href="#sobre"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all backdrop-blur-sm">
              Conhecer o Espaço
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-8 justify-center md:justify-start mt-10 pt-8 border-t border-white/10">
            {[["20+", "Anos de experiência"], ["5.000+", "Festas realizadas"], ["⭐ 5.0", "Avaliação média"]].map(([n, l]) => (
              <div key={l}>
                <p className="text-white font-black text-xl">{n}</p>
                <p className="text-white/50 text-xs mt-0.5">{l}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="hidden md:block">
          <div className="relative">
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/40">
              <div className="h-72 bg-gradient-to-br from-blue-50 via-orange-50 to-blue-100 flex items-center justify-center relative">
                <div className="text-center z-10">
                  <div className="text-7xl mb-2">🎉</div>
                  <p className="text-slate-500 text-sm font-medium">Insira uma foto real aqui</p>
                  <p className="text-slate-400 text-xs">ex: fachada ou salão do buffet</p>
                </div>
              </div>
              <div className="px-5 py-4 flex items-center gap-3 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a73e8] to-[#f97316] flex items-center justify-center text-white font-black">Bi</div>
                <div>
                  <p className="text-slate-800 font-bold text-sm">Buffet Imagination</p>
                  <p className="text-slate-400 text-xs">Av. Independência, 2267 – Jd. Sumare, Ribeirão Preto</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-[#f97316] text-white rounded-2xl px-5 py-3 shadow-xl shadow-orange-400/30">
              <p className="font-black text-xl">+200</p>
              <p className="text-xs font-medium opacity-90">festas por ano</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 72L1440 72L1440 36C1200 4 960 72 720 36C480 4 240 72 0 36L0 72Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

// SOBRE
function Sobre() {
  const pillars = [
    { icon: "🏆", title: "20 Anos de Tradição", desc: "Referência em festas infantis em Ribeirão Preto desde 2004, com milhares de famílias fidelizadas." },
    { icon: "📍", title: "Melhor Localização", desc: "Av. Independência, 2267 – Jd. Sumare. Fácil acesso, ótima visibilidade e estacionamento amplo." },
    { icon: "👨‍👩‍👧", title: "Equipe Especializada", desc: "Monitores treinados, equipe de buffet experiente e coordenadores dedicados ao seu evento." },
    { icon: "🍕", title: "Buffet Delicioso", desc: "Cardápio completo com salgados quentinhos, doces fresquinhos e tudo o que a criançada ama." },
    { icon: "🎨", title: "Decoração Temática", desc: "Cada festa ganha decoração personalizada exclusiva apresentada antes mesmo da entrada no salão." },
    { icon: "🔒", title: "Segurança Total", desc: "Brinquedos com manutenção regular, monitores em todas as áreas e estrutura certificada." },
  ];
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#f97316] uppercase mb-3 block">Quem somos</span>
          <h2 className="font-black text-4xl sm:text-5xl text-slate-800 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Sobre o <span className="text-[#1a73e8]">Buffet Imagination</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Há mais de 20 anos transformamos aniversários em memórias inesquecíveis para famílias de Ribeirão Preto e região.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <Reveal>
            <div className="space-y-4">
              <p className="text-slate-600 leading-relaxed">
                O <strong className="text-slate-800">Buffet Imagination</strong> nasceu com um único propósito: criar a festa perfeita para o seu filho. Com estrutura moderna, brinquedos variados e uma equipe apaixonada pelo que faz, somos o espaço mais completo para festas infantis da cidade.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Nossa experiência de duas décadas garante que cada detalhe seja cuidado com carinho — da decoração temática ao cardápio delicioso — para que você aproveite o dia sem nenhuma preocupação.
              </p>
              <a href={WA} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#1a73e8] font-bold text-sm hover:text-[#f97316] transition-colors mt-1">
                Agende uma visita gratuita →
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-orange-50 h-64 flex items-center justify-center border border-slate-100 relative">
              <div className="text-center">
                <div className="text-5xl mb-2">🎪</div>
                <p className="text-slate-400 text-sm">Foto do salão principal</p>
              </div>
              <span className="absolute top-4 right-4 bg-[#1a73e8] text-white text-xs font-bold px-3 py-1.5 rounded-full">Espaço 800m²</span>
            </div>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pillars.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="group p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-[#1a73e8]/20 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300 h-full">
                <span className="text-3xl block mb-3">{item.icon}</span>
                <h3 className="font-bold text-slate-800 text-sm mb-1.5" style={{ fontFamily: "'Poppins', sans-serif" }}>{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// BRINQUEDOS
function Brinquedos() {
  return (
    <section id="brinquedos" className="py-24 bg-[#f8faff]">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#f97316] uppercase mb-3 block">Diversão garantida</span>
          <h2 className="font-black text-4xl sm:text-5xl text-slate-800 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Nossos <span className="text-[#1a73e8]">Brinquedos</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Estrutura completa com brinquedos modernos, seguros e supervisionados para todas as idades.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {toys.map((toy, i) => (
            <Reveal key={toy.label} delay={i * 0.05}>
              <div className="group bg-white rounded-2xl p-5 border border-slate-100 hover:border-[#1a73e8]/30 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300 h-full flex flex-col">
                <div className="w-full h-32 rounded-xl mb-4 bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center border border-slate-100 group-hover:from-blue-100 group-hover:to-orange-100 transition-all">
                  <span className="text-5xl select-none">{toy.icon}</span>
                </div>
                <h3 className="font-bold text-slate-800 text-sm mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>{toy.label}</h3>
                <p className="text-slate-400 text-xs leading-relaxed flex-1">{toy.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="text-center mt-10">
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white font-bold px-7 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95 text-sm">
            <WAIcon size={17} /> Ver todos os brinquedos
          </a>
        </Reveal>
      </div>
    </section>
  );
}

// FOTOS
function Fotos() {
  const [active, setActive] = useState(null);
  return (
    <section id="fotos" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#f97316] uppercase mb-3 block">Galeria de festas</span>
          <h2 className="font-black text-4xl sm:text-5xl text-slate-800 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Momentos que <span className="text-[#1a73e8]">ficam para sempre</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Cada festa é única. Confira alguns dos nossos temas e inspire-se para o próximo!
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[180px]">
          {photos.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.06}
              className={i === 0 ? "row-span-2" : ""}>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => setActive(p)} style={{ height: "100%" }}
                className={`relative rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br ${p.bg} border border-white/50 shadow-sm`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl select-none">{p.emoji}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3">
                  <p className="text-white font-semibold text-sm">{p.label}</p>
                  <p className="text-white/60 text-xs">📷 Adicione sua foto</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <AnimatePresence>
          {active && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                onClick={e => e.stopPropagation()}
                className={`bg-gradient-to-br ${active.bg} rounded-3xl w-full max-w-md aspect-square flex items-center justify-center relative shadow-2xl`}>
                <span className="text-[7rem]">{active.emoji}</span>
                <div className="absolute bottom-6 inset-x-6 bg-white/90 backdrop-blur rounded-2xl p-4 text-center">
                  <p className="font-bold text-slate-800">{active.label}</p>
                  <p className="text-slate-400 text-xs mt-0.5">Substitua por uma foto real desta festa</p>
                </div>
                <button onClick={() => setActive(null)}
                  className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors">✕</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal delay={0.3} className="text-center mt-8">
          <a href="https://instagram.com/imaginationbuffet" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-[#1a73e8] font-semibold text-sm transition-colors">
            Ver mais no Instagram @imaginationbuffet →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

// DEPOIMENTOS
function Depoimentos() {
  return (
    <section id="depoimentos" className="py-24 bg-[#f8faff]">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#f97316] uppercase mb-3 block">O que as famílias dizem</span>
          <h2 className="font-black text-4xl sm:text-5xl text-slate-800 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Quem viveu, <span className="text-[#1a73e8]">voltou</span>
          </h2>
          <div className="inline-flex items-center gap-3 bg-white border border-slate-100 rounded-2xl px-6 py-3 shadow-sm mt-2">
            <span className="font-black text-3xl text-slate-800" style={{ fontFamily: "'Poppins', sans-serif" }}>5.0</span>
            <div>
              <Stars />
              <p className="text-slate-400 text-xs mt-0.5">Mais de 200 avaliações verificadas</p>
            </div>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06}>
              <div className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-[#1a73e8]/20 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300 h-full flex flex-col">
                <Stars />
                <p className="text-slate-600 text-sm leading-relaxed my-4 flex-1">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1a73e8] to-[#f97316] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{r.name}</p>
                    <p className="text-slate-400 text-xs">{r.date}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// CONTATO
function Contato() {
  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#f97316] uppercase mb-3 block">Fale conosco</span>
          <h2 className="font-black text-4xl sm:text-5xl text-slate-800 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Vamos planejar a <span className="text-[#1a73e8]">festa perfeita?</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Nossa equipe está pronta para criar um orçamento personalizado sem compromisso.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <Reveal>
            <div className="space-y-4">
              {[
                { icon: "📍", label: "Endereço", val: "Av. Independência, 2267 – Jardim Sumare, Ribeirão Preto – SP, CEP 14025-390" },
                { icon: "📞", label: "Telefone", val: "(16) 3911-6363" },
                { icon: "📸", label: "Instagram", val: "@imaginationbuffet" },
                { icon: "🕐", label: "Atendimento", val: "Seg – Sáb: 9h às 18h | Domingo mediante agendamento" },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-xs font-bold text-[#1a73e8] uppercase tracking-wide mb-0.5">{item.label}</p>
                    <p className="text-slate-700 font-medium text-sm">{item.val}</p>
                  </div>
                </div>
              ))}
              <a href={WA} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25d366] hover:bg-[#1fba59] text-white font-bold text-sm px-7 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-green-200 active:scale-95 w-full">
                <WAIcon size={20} /> Solicitar Orçamento pelo WhatsApp
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
              <div className="h-80 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center relative">
                <div className="text-center z-10">
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }} className="text-5xl mb-3">📍</motion.div>
                  <p className="font-bold text-slate-700 text-sm">Buffet Imagination</p>
                  <p className="text-slate-400 text-xs mt-1">Av. Independência, 2267</p>
                  <p className="text-slate-400 text-xs">Jardim Sumare – Ribeirão Preto – SP</p>
                  <a href="https://maps.google.com/?q=Av.+Independência,+2267+Jardim+Sumare+Ribeirão+Preto+SP"
                    target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-block bg-[#1a73e8] text-white text-xs font-bold px-5 py-2.5 rounded-lg hover:bg-[#1557b0] transition-colors">
                    Abrir no Google Maps
                  </a>
                </div>
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="absolute rounded-full bg-[#1a73e8]/08"
                    style={{ width: 8 + (i % 3) * 8, height: 8 + (i % 3) * 8, left: `${(i * 43) % 85 + 5}%`, top: `${(i * 71) % 70 + 10}%`, background: `rgba(26,115,232,0.06)` }} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// CTA BANNER
function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#0d47a1] to-[#1a73e8] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-80 h-80 bg-[#f97316]/20 rounded-full blur-3xl" />
      <div className="relative max-w-3xl mx-auto px-5 text-center">
        <Reveal>
          <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">Datas esgotando rápido</p>
          <h2 className="font-black text-3xl sm:text-5xl text-white mb-5 leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Garanta a data da festa do seu filho!
          </h2>
          <p className="text-white/70 text-base mb-8 max-w-xl mx-auto">
            Fale com nossa equipe agora e receba um orçamento personalizado sem nenhum compromisso.
          </p>
          <motion.a href={WA} target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 bg-[#f97316] hover:bg-[#ea6c0a] text-white font-black text-lg px-9 py-5 rounded-2xl transition-colors shadow-2xl shadow-orange-900/30">
            <WAIcon size={22} /> Quero meu orçamento agora!
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}

// FOOTER
function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-10 px-5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1a73e8] to-[#f97316] flex items-center justify-center text-white font-black text-xs">Bi</div>
          <span className="text-white font-bold text-sm">Buffet Imagination</span>
        </div>
        <p className="text-xs text-center">© {new Date().getFullYear()} Buffet Imagination · Ribeirão Preto – SP. Todos os direitos reservados.</p>
        <a href={WA} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[#25d366] hover:text-green-400 font-semibold text-xs transition-colors">
          <WAIcon size={14} /> WhatsApp
        </a>
      </div>
    </footer>
  );
}

// FLOATING WA
function FloatingWA() {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 1800); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a href={WA} target="_blank" rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25d366] rounded-full flex items-center justify-center text-white shadow-2xl shadow-green-600/40"
          title="Falar no WhatsApp">
          <motion.span className="absolute inset-0 rounded-full bg-[#25d366]"
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }} />
          <WAIcon size={26} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// APP
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Poppins', -apple-system, sans-serif; background: white; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #1a73e8; border-radius: 3px; }
      `}</style>
      <Nav />
      <Hero />
      <Sobre />
      <Brinquedos />
      <Fotos />
      <Depoimentos />
      <Contato />
      <CTABanner />
      <Footer />
      <FloatingWA />
    </>
  );
}
