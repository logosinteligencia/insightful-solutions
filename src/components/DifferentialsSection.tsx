import { motion } from "framer-motion";
import { Gem, Handshake, Rocket } from "lucide-react";

const diffs = [
  { icon: Gem, title: "Soluções Sob Medida", desc: "Dashboards e automações personalizadas para sua realidade específica." },
  { icon: Handshake, title: "Parceria de Longo Prazo", desc: "Relação contínua de evolução e suporte estratégico." },
  { icon: Rocket, title: "Implementação Ágil", desc: "Resultados rápidos e iterações constantes baseadas em feedback real." },
];

const DifferentialsSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold">
            Diferenciais <span className="text-gradient-gold">LOGOS</span>
          </h2>
          <div className="mt-4 h-px w-24 mx-auto line-gold" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {diffs.map((d, i) => (
            <motion.div
              key={d.title}
              className="text-center p-8 rounded-xl border border-border bg-card hover:glow-gold transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <d.icon className="text-primary" size={26} />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">{d.title}</h3>
              <p className="text-muted-foreground text-sm">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
