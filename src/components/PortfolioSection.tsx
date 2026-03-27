import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const portfolioItems = [
  { label: "Comercial", url: "https://app.powerbi.com/view?r=eyJrIjoiNjk1ZGUyOWUtZTk5Ny00ZTdlLWI0ZjctYmIzZjQ0ZmMwNmY2IiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
  { label: "DRE", url: "https://app.powerbi.com/view?r=eyJrIjoiMDM5YmY2N2MtZTM5MS00MjRlLWE5OTMtOTc1NzlmZDVkYTU0IiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
  { label: "Gestão de Vendas", url: "https://app.powerbi.com/view?r=eyJrIjoiNzljMjYyYTktYzRkYy00MjI2LWEwMzEtYzEyYTUzYjJmMjJmIiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
  { label: "People Analytics", url: "https://app.powerbi.com/view?r=eyJrIjoiYmRkMGYwMjItYzZkNC00NTc2LWIzYTUtM2FlZmQyZjQ4YjU0IiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-12 border-y border-border bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-[0.15em] uppercase text-primary whitespace-nowrap">
            Veja na prática
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {portfolioItems.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-background text-sm font-medium text-foreground hover:border-primary/30 hover:bg-primary/[0.04] transition-all group"
              >
                {item.label}
                <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
