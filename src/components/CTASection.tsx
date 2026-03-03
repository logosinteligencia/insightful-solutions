import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section id="contato" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold max-w-2xl mx-auto">
            Pronto para Transformar Seus Dados em{" "}
            <span className="text-gradient-gold">Decisões</span>?
          </h2>
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
            A LOGOS está pronta para levar sua empresa ao próximo nível com Power BI
            e automações inteligentes.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5541997117276"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-gold text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
            >
              <Phone size={18} />
              Agende uma Consultoria Gratuita
            </a>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-primary" />
              <span>(41) 99711-7276</span>
            </div>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            Implementação estruturada com resultados mensuráveis desde as primeiras semanas.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
