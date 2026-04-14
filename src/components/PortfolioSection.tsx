import { motion } from "framer-motion";
import { ExternalLink, BarChart3, DollarSign, ShoppingCart, Users, Scale, TrendingUp } from "lucide-react";

const portfolioItems = [
  { label: "Comercial", icon: BarChart3, url: "https://app.powerbi.com/view?r=eyJrIjoiY2M0MDYwNDItYjE4Mi00YTU4LThhYTUtMmIwZGRiMzA2NjFiIiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
  { label: "DRE", icon: DollarSign, url: "https://app.powerbi.com/view?r=eyJrIjoiNzdmODQxNmQtZjI1MC00ZGU5LThhOTktMDEyMTFlZWRkODQ5IiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
  { label: "Gestão de Vendas", icon: ShoppingCart, url: "https://app.powerbi.com/view?r=eyJrIjoiMDU2YmIyZmItMmJlYy00NDE0LWExMTEtM2E1ZWU5MjQ1YzgyIiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
  { label: "Gestão Jurídico", icon: Scale, url: "https://app.powerbi.com/view?r=eyJrIjoiZTAyMzllNDEtZTZlMy00MjBhLTkzOWEtYzFlZjRhY2U3ZTYwIiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
  { label: "Performance Comercial", icon: TrendingUp, url: "https://app.powerbi.com/view?r=eyJrIjoiYjU2ODhhOWQtMjc5Zi00NGQyLWExOTItZWJhNmZkZjA1OGQ3IiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
  { label: "People Analytics", icon: Users, url: "https://app.powerbi.com/view?r=eyJrIjoiMjI3OWNmMWQtZjJiMC00YTVjLWE2OWYtZDIzNjE0NWVhMWYzIiwidCI6IjUwYWFkM2NhLWFmZjQtNDYzYy04YzA2LTlhZThjNGNmZmRhNiJ9" },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 border-y border-border bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-[0.15em] uppercase text-primary mb-4">
            Veja na prática
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold max-w-[640px]">
            Dashboards que já estão rodando
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[540px] leading-relaxed">
            Explore exemplos reais de painéis construídos para diferentes áreas de negócio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-8 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-lg transition-all flex flex-col items-center text-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="font-display font-bold text-base">{item.label}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground group-hover:text-primary transition-colors">
                  Abrir dashboard <ExternalLink size={12} />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
