import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Diagnóstico", desc: "Workshops colaborativos para entender necessidades e objetivos estratégicos." },
  { num: "02", title: "Planejamento", desc: "Arquitetura de dados, KPIs relevantes e roadmap detalhado." },
  { num: "03", title: "Desenvolvimento", desc: "Dashboards personalizados, automações e integração de fontes de dados." },
  { num: "04", title: "Treinamento", desc: "Capacitação da equipe para usar as ferramentas com autonomia." },
  { num: "05", title: "Suporte Contínuo", desc: "Acompanhamento de resultados e evolução constante das soluções." },
];

const ProcessSection = () => {
  return (
    <section id="processo" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold">
            Nosso <span className="text-gradient-gold">Processo</span>
          </h2>
          <div className="mt-4 h-px w-24 mx-auto line-gold" />
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              className="flex gap-6 items-start p-6 rounded-xl bg-secondary border border-border hover:border-primary/30 transition-colors"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-3xl font-display font-bold text-gradient-gold flex-shrink-0">{s.num}</div>
              <div>
                <h3 className="font-display font-semibold text-lg mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
