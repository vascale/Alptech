import { TrendingUp, Zap, CheckCheck, Users } from "lucide-react";

const benefits = [
  {
    stat: "35%",
    label: "Aumento na Rentabilidade",
    description: "Empresas que usam nosso sistema reportam aumento médio de 35% na rentabilidade",
    icon: TrendingUp,
  },
  {
    stat: "50%",
    label: "Redução de Erros",
    description: "Diminua erros de estoque e financeiro com automação inteligente",
    icon: CheckCheck,
  },
  {
    stat: "3x",
    label: "Mais Produtividade",
    description: "Processos otimizados que triplicam a produtividade da equipe",
    icon: Zap,
  },
  {
    stat: "24/7",
    label: "Suporte Dedicado",
    description: "Equipe de suporte pronta para ajudar quando você precisar",
    icon: Users,
  },
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 md:py-32 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="page-container px-4 md:px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            Resultados que Você Pode Medir
          </h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Mais de 1.000 empresas já transformaram sua gestão com a Alpi Tecnologia
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <div className="inline-flex p-3 rounded-full bg-white/20 mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="text-4xl md:text-5xl mb-2">{benefit.stat}</div>
                <h3 className="text-xl mb-3">{benefit.label}</h3>
                <p className="text-sm text-blue-100">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
