import { motion } from "framer-motion";
import { ShoppingCart, DollarSign, Settings, Scale, ShieldCheck, Users, HeartHandshake } from "lucide-react";

const solutions = [
  {
    icon: ShoppingCart,
    title: "Vendas & Comercial",
    desc: "Pipeline de vendas, performance de vendedores, previsão de receita e análise de conversão.",
  },
  {
    icon: DollarSign,
    title: "Financeiro",
    desc: "Fluxo de caixa, análise de custos, DRE automatizado e projeções financeiras.",
  },
  {
    icon: Settings,
    title: "Operações",
    desc: "Gestão de estoque, eficiência produtiva, logística e KPIs operacionais.",
  },
  {
    icon: Scale,
    title: "Jurídico",
    desc: "Gestão de contratos, processos judiciais, prazos processuais e análise de riscos legais.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance",
    desc: "Monitoramento regulatório, gestão de riscos, auditorias e conformidade com normas.",
  },
  {
    icon: Users,
    title: "Recursos Humanos",
    desc: "Turnover, absenteísmo, performance, recrutamento e análise de clima organizacional.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Success",
    desc: "Satisfação de clientes, tempo de resposta, taxa de retenção, churn e NPS.",
  },
];

const SolutionsSection = () => {
  return (
    <section id="solucoes" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold">
            Soluções para <span className="text-gradient-gold">Todas as Áreas</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Dashboards e automações específicas para suas necessidades, independente do setor.
          </p>
          <div className="mt-4 h-px w-24 mx-auto line-gold" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              className="p-6 rounded-xl bg-secondary border border-border hover:border-primary/30 transition-all group cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-gold transition-shadow">
                <s.icon className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
