import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section id="contato" className="py-28 bg-[hsl(220_40%_97%)] relative overflow-hidden text-center">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,hsl(var(--gold)/0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-[0.15em] uppercase text-primary mb-4">
            Vamos conversar?
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold max-w-[700px] mx-auto mb-5">
            Pronto para ter clareza sobre o seu negócio?
          </h2>
          <p className="text-muted-foreground max-w-[480px] mx-auto mb-10 leading-relaxed">
            Uma conversa de 30 minutos pode mostrar exatamente onde estão os seus
            maiores gargalos — e como resolvê-los.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/5541997117276"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-gold text-primary-foreground px-8 py-3.5 rounded-full font-bold hover:opacity-90 transition-all shadow-[0_0_30px_hsl(var(--gold)/0.25)]"
            >
              Falar pelo WhatsApp
            </a>
            <a
              href="mailto:lais@logosinteligencianegocios.com.br"
              className="border border-foreground/20 text-foreground px-8 py-3.5 rounded-full font-medium hover:bg-muted transition-colors"
            >
              Enviar e-mail →
            </a>
          </div>

          <p className="mt-5 text-sm text-muted-foreground">
            Sem compromisso. Sem script de vendas. Só uma boa conversa.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
