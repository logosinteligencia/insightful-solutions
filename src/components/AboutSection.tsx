import { motion } from "framer-motion";
import { Target, Handshake, Settings } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Foco em resultado mensurável",
    desc: "Não entrego documentação. Entrego dashboards funcionando, sistemas integrados e processos rodando.",
  },
  {
    icon: Handshake,
    title: "Parceria de verdade",
    desc: "Trato cada projeto como se fosse o meu negócio — com comprometimento e transparência total.",
  },
  {
    icon: Settings,
    title: "Profundidade técnica + visão de negócio",
    desc: "Domino as ferramentas, mas nunca perco de vista o que importa: o impacto no seu resultado.",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold tracking-[0.15em] uppercase text-primary mb-4">
              Quem está por trás
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold max-w-[640px] mb-6">
              Consultoria com experiência real de negócio
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sou <strong className="text-foreground">Laís</strong>, fundadora da
              Logos. Com mais de 7 anos como consultora sênior, já trabalhei com
              empresas de diferentes setores — de franquias com 30+ unidades a
              grupos empresariais com operações complexas.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              A Logos nasceu para resolver um problema real: empresas que têm dados
              mas não têm visibilidade. Que têm sistemas mas não têm integração.
              Que crescem mas perdem o controle. Estou em{" "}
              <strong className="text-foreground">Curitiba, PR</strong> — e atendo
              em todo o Brasil.
            </p>
            <a
              href="https://wa.me/5541997117276"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-gold text-primary-foreground px-8 py-3.5 rounded-full font-bold hover:opacity-90 transition-all inline-block"
            >
              Conversar com a Laís →
            </a>
          </motion.div>

          <motion.div
            className="bg-card border border-border rounded-2xl p-10"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col gap-6">
              {values.map((v) => (
                <div key={v.title} className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <v.icon className="text-primary" size={16} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm mb-1">{v.title}</h4>
                    <p className="text-sm text-muted-foreground">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
