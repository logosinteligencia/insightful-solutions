import { motion } from "framer-motion";
import { Zap, TrendingUp, Database, Expand } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Decisões Rápidas",
    description: "Acesse insights em tempo real e tome decisões informadas instantaneamente.",
  },
  {
    icon: TrendingUp,
    title: "ROI Comprovado",
    description: "Até 48% de ROI anual + payback em 2,7 anos com implementação adequada de BI.",
  },
  {
    icon: Database,
    title: "Integração Total",
    description: "Conecte todas as fontes de dados em uma única plataforma visual e intuitiva.",
  },
  {
    icon: Expand,
    title: "Escalabilidade",
    description: "Solução que cresce com seu negócio, de pequenas equipes a operações complexas.",
  },
];

const WhyBISection = () => {
  return (
    <section id="porque" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold">
            Por Que <span className="text-gradient-gold">Power BI</span>?
          </h2>
          <div className="mt-4 h-px w-24 mx-auto line-gold" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="p-6 rounded-xl bg-secondary border border-border hover:border-primary/30 transition-colors group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-gold transition-shadow">
                <f.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyBISection;
