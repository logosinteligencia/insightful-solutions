import { motion } from "framer-motion";
import { BookOpen, ExternalLink } from "lucide-react";

const products = [
  {
    title: "Do Caos ao Controle",
    subtitle: "Guia Prático para Transformar seu Departamento Jurídico com Dados",
    description:
      "Aprenda a usar Business Intelligence, jurimetria e análise preditiva para proteger o patrimônio da sua empresa — com clareza, controle e decisões embasadas em evidências.",
    tag: "Jurídico Empresarial",
    url: "https://logosinteligencianegocios.hotmart.host/do-caos-ao-controle-edicao-um",
  },
  {
    title: "O Advogado Estratégico",
    subtitle: "Guia Prático para Transformar seu Escritório com Dados",
    description:
      "Aprenda a usar Business Intelligence, jurimetria e análise preditiva para fidelizar clientes corporativos — e se tornar o escritório que nenhum cliente quer dispensar.",
    tag: "Escritórios de Advocacia",
    url: "https://logosinteligencianegocios.hotmart.host/o-advogado-estrategico-edicao-um",
  },
];

const ProductsSection = () => {
  return (
    <section id="produtos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-[0.15em] uppercase text-primary mb-4">
            Produtos
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold max-w-[640px]">
            E-books e cursos para acelerar seus resultados
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[540px] leading-relaxed">
            Materiais práticos criados para quem quer dominar dados e inteligência de negócios na sua área.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product, i) => (
            <motion.a
              key={product.title}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl border border-border bg-card p-8 hover:border-primary/30 hover:shadow-lg transition-all flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                  <BookOpen className="text-primary" size={22} />
                </div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {product.tag}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-lg">{product.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{product.subtitle}</p>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {product.description}
              </p>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:underline mt-2">
                Ver página do produto <ExternalLink size={12} />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
