import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import principalLogo from "@/assets/LOGOS-principal-colorida.svg.asset.json";
import symbolLogo from "@/assets/LOGOS-simbolo-colorida.svg.asset.json";
import { Clock, Briefcase, Target } from "lucide-react";

const stats = [
  { value: "7+", label: "Anos de experiência", icon: Clock },
  { value: "30+", label: "Projetos entregues", icon: Briefcase },
  { value: "100%", label: "Foco em resultado", icon: Target },
];

const HeroSection = () => {
  return (
    <section id="inicio" className="relative flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-[radial-gradient(circle,hsl(var(--gold)/0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 text-center">
        <img src={principalLogo.url} alt="Logos Inteligência de Negócios" width={1760} height={680} className="hidden lg:block w-[640px] h-auto mx-auto mb-8" fetchPriority="high" />
        <img src={symbolLogo.url} alt="Logos Inteligência de Negócios" width={500} height={500} className="lg:hidden w-24 h-24 mx-auto mb-6" fetchPriority="high" />
        <motion.div
          className="inline-flex items-center gap-2 text-muted-foreground text-xs font-semibold tracking-normal uppercase px-4 py-1.5 rounded-full mb-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Consultoria em Inteligência de Negócios
        </motion.div>

        <motion.h1
          className="text-3xl sm:text-5xl lg:text-[3.5rem] font-display font-bold max-w-[820px] mx-auto leading-[1.15] text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Dados que fazem sentido.
          <br />
          Decisões que <span className="text-foreground">geram resultado.</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-muted-foreground max-w-[580px] mx-auto leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Transformamos dados dispersos em dashboards claros, integramos seus
          sistemas e estruturamos processos para que você lidere com informação —
          não com achismo.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Button asChild size="lg" variant="brand"><a
            href="https://wa.me/5541997117276"
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 text-base font-semibold"
          >
            <span className="sm:hidden">Consultoria gratuita</span>
            <span className="hidden sm:inline">Quero uma consultoria gratuita</span>
          </a></Button>
          <Button asChild size="lg" variant="outline"><a
            href="#produtos"
            className="h-12 text-base border-foreground/20 bg-transparent text-foreground hover:bg-muted hover:text-foreground"
          >
            Ver produtos →
          </a></Button>
        </motion.div>
      </div>

      {/* Stats section - separated and centered */}
      <motion.div
        className="container relative z-10 mx-auto px-4 mt-14"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[800px] mx-auto">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground text-3xl font-display font-bold">
                  {s.value}
                </span>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
