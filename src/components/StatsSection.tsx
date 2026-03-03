import { motion } from "framer-motion";

const stats = [
  { value: "73%", label: "Aumento em Produtividade", desc: "Ganhos significativos em eficiência operacional" },
  { value: "5h", label: "Tempo Economizado", desc: "Média semanal por colaborador com automação" },
  { value: "2.5x", label: "Velocidade nas Análises", desc: "Mais rápido que métodos tradicionais" },
];

const StatsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-navy" />
      <div className="absolute inset-0 bg-primary/[0.03]" />
      <div className="container relative z-10 mx-auto px-4">
        <motion.h2
          className="text-center text-3xl sm:text-4xl font-display font-bold mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Transformação Digital em <span className="text-gradient-gold">Números</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="text-center p-8 rounded-xl border border-border bg-card/50 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="text-5xl font-display font-bold text-gradient-gold mb-2">{s.value}</div>
              <div className="text-lg font-semibold mb-1">{s.label}</div>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
