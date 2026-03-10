import { motion } from "framer-motion";
import heroOffice from "@/assets/hero-office.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="container relative z-10 mx-auto px-4 pt-20 flex flex-col items-center text-center">

        <motion.h1
          className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold max-w-4xl leading-tight text-foreground"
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
            className="bg-gradient-gold text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity text-base"
          >
            Agende uma Consultoria Gratuita
          </a>
          <a
            href="#portfolio"
            className="border border-border text-foreground px-8 py-3.5 rounded-lg font-medium hover:bg-muted transition-colors text-base"
          >
            Ver Portfólio
          </a>
        </motion.div>

        <motion.div
          className="mt-16 w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <img
            src={heroOffice}
            alt="Equipe analisando dashboards de Power BI em escritório moderno"
            className="w-full h-auto object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
