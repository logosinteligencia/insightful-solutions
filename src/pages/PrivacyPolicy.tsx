import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Política de Privacidade | LOGOS Inteligência de Negócios</title>
        <meta name="description" content="Leia a Política de Privacidade da LOGOS Inteligência de Negócios e saiba como tratamos seus dados pessoais." />
        <link rel="canonical" href="https://logosinteligencianegocios.com.br/politica-de-privacidade" />
        <meta property="og:title" content="Política de Privacidade | LOGOS Inteligência de Negócios" />
        <meta property="og:description" content="Leia a Política de Privacidade da LOGOS Inteligência de Negócios." />
        <meta property="og:url" content="https://logosinteligencianegocios.com.br/politica-de-privacidade" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
              Política de Privacidade
            </h1>
            <p className="text-muted-foreground mb-6">
              Última atualização: {new Date().getFullYear()}
            </p>

            <div className="prose prose-lg max-w-none text-foreground">
              <p className="mb-6">
                A LOGOS Inteligência de Negócios valoriza a privacidade de seus visitantes e clientes. Esta Política de Privacidade explica como coletamos, usamos, armazenamos e protegemos suas informações pessoais ao acessar nosso site e utilizar nossos serviços.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">1. Dados que coletamos</h2>
              <p className="mb-4">
                Podemos coletar os seguintes dados pessoais, fornecidos voluntariamente por você:
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li>Nome completo</li>
                <li>E-mail corporativo</li>
                <li>Telefone/WhatsApp</li>
                <li>Nome da empresa e cargo</li>
                <li>Informações enviadas por formulário de contato</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">2. Como usamos seus dados</h2>
              <p className="mb-4">Utilizamos suas informações para:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li>Responder suas solicitações de contato e orçamento</li>
                <li>Prestar consultoria e serviços de Business Intelligence</li>
                <li>Enviar comunicações sobre novidades, produtos e conteúdos educativos</li>
                <li>Cumprir obrigações legais e contratuais</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">3. Compartilhamento de dados</h2>
              <p className="mb-6">
                Não vendemos seus dados pessoais. Compartilhamos informações apenas com prestadores de serviço essenciais à operação do site e dos serviços contratados (hospedagem, e-mail, analytics e plataformas de pagamento), sempre com cláusulas de confidencialidade e proteção de dados.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">4. Cookies e tecnologias de rastreamento</h2>
              <p className="mb-6">
                Nosso site pode utilizar cookies para melhorar a experiência de navegação e analisar o tráfego. Você pode gerenciar as preferências de cookies diretamente no seu navegador.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">5. Seus direitos</h2>
              <p className="mb-4">Você tem o direito de:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li>Solicitar acesso aos seus dados pessoais</li>
                <li>Corrigir dados incompletos ou desatualizados</li>
                <li>Solicitar a exclusão dos seus dados</li>
                <li>Revogar consentimentos fornecidos</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">6. Segurança</h2>
              <p className="mb-6">
                Adotamos medidas técnicas e organizacionais para proteger suas informações contra acesso não autorizado, perda, alteração ou divulgação indevida.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">7. Contato</h2>
              <p className="mb-6">
                Para exercer seus direitos ou tirar dúvidas sobre esta política, entre em contato pelo e-mail{" "}
                <a href="mailto:contato@logosinteligencianegocios.com.br" className="text-primary hover:underline">
                  contato@logosinteligencianegocios.com.br
                </a>{" "}
                ou pelo WhatsApp{" "}
                <a href="https://wa.me/5541997117276" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  +55 41 99711-7276
                </a>.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
