import { motion } from "framer-motion";

const stats = [
  { value: "7+", label: "Anos de experiência" },
  { value: "30+", label: "Projetos entregues" },
  { value: "100%", label: "Foco em resultado" },
];

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col justify-center pt-20 pb-16 overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute -top-48 -right-48 w-[700px] h-[700px] bg-[radial-gradient(circle,hsl(var(--gold)/0.1)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-[radial-gradient(circle,hsl(var(--gold-dark)/0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          className="inline-flex items-center gap-2 bg-primary/10 border border-primary/25 text-primary text-xs font-semibold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          ✦ Consultoria em Inteligência de Negócios
        </motion.div>

        <motion.h1
          className="text-3xl sm:text-5xl lg:text-[3.5rem] font-display font-bold max-w-[820px] leading-[1.15] text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Dados que fazem sentido.
          <br />
          Decisões que <span className="text-gradient-gold">geram resultado.</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-muted-foreground max-w-[580px] leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Transformamos dados dispersos em dashboards claros, integramos seus
          sistemas e estruturamos processos para que você lidere com informação —
          não com achismo.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4 items-start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <a
            href="https://wa.me/5541997117276"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-gold text-primary-foreground px-8 py-3.5 rounded-full font-bold hover:opacity-90 transition-all shadow-[0_0_30px_hsl(var(--gold)/0.25)] hover:shadow-[0_0_40px_hsl(var(--gold)/0.4)] hover:-translate-y-px text-base"
          >
            💬 Quero uma consultoria gratuita
          </a>
          <a
            href="#servicos"
            className="border border-border text-foreground px-8 py-3.5 rounded-full font-medium hover:bg-muted transition-colors text-base"
          >
            Ver serviços →
          </a>
        </motion.div>

        <motion.div
          className="mt-16 pt-12 border-t border-border flex flex-wrap gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <span className="text-3xl font-display font-extrabold text-foreground">
                {s.value.replace(/[+%]/g, "")}
                <span className="text-gradient-gold">{s.value.match(/[+%]/)?.[0]}</span>
              </span>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
