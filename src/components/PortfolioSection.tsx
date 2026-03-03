import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Dashboard de Vendas",
    desc: "Pipeline completo, performance de vendedores e previsão de receita em tempo real.",
    url: "https://app.powerbi.com/view?r=eyJrIjoiNzljMjYyYTktYzRkYy00MjI2LWEwMzEtYzEyYTUzYjJmMjJmIiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9",
  },
  {
    title: "DRE Financeiro",
    desc: "Demonstração de resultados automatizada com indicadores de rentabilidade e projeções.",
    url: "https://app.powerbi.com/view?r=eyJrIjoiMDM5YmY2N2MtZTM5MS00MjRlLWE5OTMtOTc1NzlmZDVkYTU0IiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9",
  },
  {
    title: "People Analytics",
    desc: "Turnover, absenteísmo, performance e análise de clima organizacional.",
    url: "https://app.powerbi.com/view?r=eyJrIjoiYjk0MTUyYjUtNDc4My00MmRhLWEzNmMtNDI1YzRmMzYxMzFkIiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold">
            Nosso <span className="text-gradient-gold">Portfólio</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Explore modelos reais desenvolvidos pela LOGOS.</p>
          <div className="mt-4 h-px w-24 mx-auto line-gold" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/40 transition-all relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-gold opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display font-semibold text-lg">{p.title}</h3>
                <ExternalLink size={18} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <div className="mt-4 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Abrir no Power BI →
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
