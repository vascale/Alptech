import { Button } from "./ui/button";
import { CheckCheck, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20 md:py-32">
      <div className="page-container px-4 md:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 w-fit">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">Sistema Completo de Gestão</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tight text-gray-900">
              Gestão Empresarial Completa na Palma da Sua Mão
            </h1>
            
            <p className="text-lg text-gray-600 max-w-2xl">
              Controle total do seu negócio com o aplicativo mais completo do mercado. 
              Estoque, financeiro, clientes, produtos e muito mais em uma única plataforma.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button onClick={scrollToContact} size="lg" className="bg-blue-600 hover:bg-blue-700">
                Solicitar Demonstração Gratuita
              </Button>
              <Button onClick={scrollToContact} size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                Falar com Especialista
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCheck className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">Suporte Técnico Incluído</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCheck className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">Atualizações Automáticas</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1763038311036-6d18805537e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbmFnZW1lbnQlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzY3MzQ2MzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dashboard de Gestão Empresarial"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Aumento médio</p>
                  <p className="font-bold text-gray-900">+35% rentabilidade</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
