import { Package, Users, FileText, TrendingUp, Zap, CheckCheck } from "lucide-react";

const features = [
  {
    icon: Package,
    title: "Gestão de Estoque",
    description: "Controle completo de entrada e saída de produtos, inventário em tempo real e alertas de estoque mínimo.",
  },
  {
    icon: TrendingUp,
    title: "Contas a Pagar e Receber",
    description: "Gerencie todo o fluxo financeiro da sua empresa com controle de vencimentos, pagamentos e recebimentos.",
  },
  {
    icon: Users,
    title: "Cadastro de Clientes",
    description: "Base de dados completa com histórico de compras, preferências e relacionamento personalizado.",
  },
  {
    icon: FileText,
    title: "Emissão de Documentos",
    description: "Emita cupons fiscais, notas fiscais e relatórios gerenciais com apenas alguns cliques.",
  },
  {
    icon: Zap,
    title: "Importação XML",
    description: "Entrada de mercadorias facilitada através da leitura automática de arquivos XML de fornecedores.",
  },
  {
    icon: CheckCheck,
    title: "Controle de Comissões",
    description: "Calcule automaticamente comissões de vendedores com regras personalizáveis para cada equipe.",
  },
];

export function Features() {
  return (
    <section id="recursos" className="py-20 md:py-32 bg-white">
      <div className="page-container px-4 md:px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900">
            Recursos Completos para Sua Empresa
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Tudo que você precisa para gerenciar seu negócio de forma profissional 
            e aumentar sua rentabilidade.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 p-8 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  <div className="mb-4 inline-flex p-3 rounded-xl bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  <h3 className="text-xl mb-3 text-gray-900">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
