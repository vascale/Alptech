import { FileText, Package, MonitorSmartphone, Zap, TrendingUp, CheckCheck } from "lucide-react";

const detailedFeatures = [
  {
    icon: FileText,
    title: "Relatórios Gerenciais Completos",
    items: [
      "Relatórios de vendas por período",
      "Análise de produtos mais vendidos",
      "Gráficos de desempenho",
      "Exportação em PDF e Excel",
    ],
  },
  {
    icon: Package,
    title: "Controle de Estoque Avançado",
    items: [
      "Entrada e saída de produtos",
      "Alerta de estoque mínimo",
      "Controle de validade",
      "Inventário periódico",
    ],
  },
  {
    icon: MonitorSmartphone,
    title: "Emissão de Documentos Fiscais",
    items: [
      "Cupom fiscal eletrônico",
      "Nota Fiscal de produto (NF-e)",
      "Nota Fiscal de serviço (NFS-e)",
      "Impressão térmica e A4",
    ],
  },
  {
    icon: Zap,
    title: "Importação Inteligente",
    items: [
      "Leitura automática de XML",
      "Entrada rápida de mercadorias",
      "Atualização de preços",
      "Validação de dados",
    ],
  },
  {
    icon: TrendingUp,
    title: "Gestão Financeira",
    items: [
      "Contas a pagar com vencimentos",
      "Contas a receber parceladas",
      "Fluxo de caixa diário",
      "Conciliação bancária",
    ],
  },
  {
    icon: CheckCheck,
    title: "Controle de Comissões",
    items: [
      "Cálculo automático por vendedor",
      "Regras personalizáveis",
      "Relatórios de comissões",
      "Histórico completo",
    ],
  },
];

export function DetailedFeatures() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900">
            Funcionalidades Detalhadas
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conheça todos os recursos que vão transformar a gestão da sua empresa
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {detailedFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow"
              >
                <div className="mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>
                
                <h3 className="text-xl mb-6 text-gray-900">
                  {feature.title}
                </h3>
                
                <ul className="space-y-3">
                  {feature.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCheck className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
