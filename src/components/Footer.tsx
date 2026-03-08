import logoIcon from "@/assets/logo-icon.png";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={logoIcon} alt="LOGOS" className="h-8 w-8 rounded-md object-cover" />
          <span className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} LOGOS Inteligência de Negócios
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
