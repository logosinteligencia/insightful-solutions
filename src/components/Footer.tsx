import logoIcon from "@/assets/logo-icon.jpg";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-2">
          <img src={logoIcon} alt="LOGOS" className="h-8 w-8 rounded-md object-cover" />
          <span className="font-display font-extrabold text-lg">
            LOGOS<span className="text-gradient-gold">.</span>
          </span>
        </a>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Logos Inteligência de Negócios · Curitiba, PR
        </p>

        <div className="flex gap-6">
          <a
            href="https://logosinteligencianegocios.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Site
          </a>
          <a
            href="https://wa.me/5541997117276"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
