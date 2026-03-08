import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import logoIcon from "@/assets/logo-icon.png";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-navy" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-primary/5 blur-[100px]" />

      <div className="container relative z-10 mx-auto px-4 pt-20 flex flex-col items-center text-center">
        <motion.img
          src={logoIcon}
          alt="LOGOS Inteligência de Negócios"
          className="w-40 h-40 mb-8 rounded-2xl object-cover shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        />

        <motion.h1
          className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold max-w-4xl leading-tight text-navy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Power BI e Automações que{" "}
          <span className="text-gradient-gold">Transformam Negócios</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-muted-foreground max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Soluções inteligentes de Business Intelligence e automação para empresas
          que buscam decisões baseadas em dados e processos otimizados.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#contato"
            className="bg-gradient-gold text-white px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity text-base"
          >
            Agende uma Consultoria Gratuita
          </a>
          <a
            href="#portfolio"
            className="border border-primary/30 text-primary px-8 py-3.5 rounded-lg font-medium hover:bg-primary/10 transition-colors text-base"
          >
            Ver Portfólio
          </a>
        </motion.div>

        <motion.a
          href="#porque"
          className="mt-20 text-muted-foreground animate-float"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <ArrowDown size={24} />
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
