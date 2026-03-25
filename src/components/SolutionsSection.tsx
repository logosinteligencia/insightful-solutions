import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    label: "BI & DASHBOARDS",
    title: "Inteligência de Dados com Power BI",
    desc: "Dashboards executivos e operacionais que transformam seus dados brutos em decisões claras — conectados às suas fontes reais.",
    tags: ["Power BI", "KPIs", "Relatórios automáticos"],
  },
  {
    num: "02",
    label: "INTEGRAÇÃO",
    title: "Integração de Sistemas",
    desc: "Conectamos seu ERP, CRM, financeiro e plataformas como Conta Azul, Pipedrive, Asaas e outros — eliminando o trabalho manual.",
    tags: ["APIs", "Make / Zapier", "ERP"],
  },
  {
    num: "03",
    label: "PROCESSOS",
    title: "Otimização de Processos",
    desc: "Mapeamos, padronizamos e automatizamos seus processos para que a operação funcione com menos esforço e mais controle.",
    tags: ["BPM", "Automação", "Compliance"],
  },
  {
    num: "04",
    label: "JURÍDICO & COMPLIANCE",
    title: "Gestão Jurídica e Conformidade",
    desc: "Gestão de contratos, processos judiciais, monitoramento regulatório e gestão de riscos com dados rastreáveis.",
    tags: ["Compliance", "Auditoria", "Contratos"],
  },
  {
    num: "05",
    label: "RH & PESSOAS",
    title: "Dados e Indicadores para RH",
    desc: "Visibilidade real sobre headcount, turnover, custos com pessoas e conformidade — em tempo real, sem planilhas manuais.",
    tags: ["People Analytics", "Indicadores", "Dashboards"],
  },
  {
    num: "06",
    label: "FINANCEIRO",
    title: "Visibilidade Financeira e Controladoria",
    desc: "Consolidação de dados financeiros, DRE automatizado e painéis para Controllers e CFOs que precisam de precisão.",
    tags: ["DRE", "Controladoria", "Fluxo de caixa"],
  },
];

const SolutionsSection = () => {
  return (
    <section id="solucoes" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-[0.15em] uppercase text-primary mb-4">
            O que fazemos
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold max-w-[640px]">
            Soluções sob medida para o seu negócio
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[540px] leading-relaxed">
            Não vendemos pacotes prontos. Entendemos o seu contexto e entregamos
            o que faz sentido para você.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/20 transition-all overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <p className="font-display text-xs font-bold text-primary tracking-[0.1em] mb-4 opacity-70">
                {s.num} — {s.label}
              </p>
              <h3 className="font-display font-bold text-lg mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {s.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-muted border border-border text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
