import { Monitor, Smartphone, TabletSmartphone } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function PlatformSection() {
  return (
    <section id="plataformas" className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="page-container px-4 md:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/flagged/photo-1581390476351-b5d89504a5cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBidXNpbmVzcyUyMGFwcHxlbnwxfHx8fDE3NjczNDYzNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Aplicativo em dispositivos móveis"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900">
                Acesse de Qualquer Lugar, a Qualquer Hora
              </h2>
              <p className="text-lg text-gray-600">
                Seu negócio não para. Por isso, nosso sistema funciona perfeitamente 
                em todos os dispositivos, mantendo suas informações sempre sincronizadas.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Monitor className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-gray-900">Desktop</h3>
                  <p className="text-gray-600">
                    Interface completa e otimizada para computadores Windows, Mac e Linux. 
                    Todos os recursos na sua estação de trabalho.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-gray-900">Celular</h3>
                  <p className="text-gray-600">
                    Aplicativo nativo para iOS e Android. Gerencie vendas, consulte 
                    estoque e emita cupons mesmo fora do estabelecimento.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <TabletSmartphone className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-gray-900">Tablet</h3>
                  <p className="text-gray-600">
                    Perfeito para uso em balcão, PDV móvel ou reuniões. 
                    Aproveite a portabilidade com tela maior para melhor visualização.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 px-6 py-4 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-blue-900">
                <strong>Sincronização em Tempo Real:</strong> Todas as alterações são 
                sincronizadas instantaneamente entre todos os seus dispositivos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
