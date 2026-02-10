import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { CheckCheck, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export function ContactCTA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de envio
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contato" className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900">
                Solicite uma Demonstração Gratuita
              </h2>
              <p className="text-lg text-gray-600">
                Descubra como a Alpi Tecnologia pode transformar a gestão do seu negócio. 
                Nossa equipe está pronta para apresentar todas as funcionalidades.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <CheckCheck className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-1 text-gray-900">Demonstração Personalizada</h3>
                  <p className="text-gray-600">
                    Apresentação focada nas necessidades específicas do seu negócio
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <CheckCheck className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-1 text-gray-900">Sem Compromisso</h3>
                  <p className="text-gray-600">
                    Conheça o sistema sem nenhuma obrigação de compra
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <CheckCheck className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-1 text-gray-900">Suporte Completo</h3>
                  <p className="text-gray-600">
                    Treinamento e suporte para você e sua equipe
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 space-y-4 border-t border-gray-200">
              <div className="flex items-center gap-3 text-gray-600">
                <Phone className="h-5 w-5 text-blue-600" />
                <span>(11) 3000-0000</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="h-5 w-5 text-blue-600" />
                <span>contato@alpitecnologia.com.br</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="h-5 w-5 text-blue-600" />
                <span>São Paulo, SP - Brasil</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCheck className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl text-gray-900">Mensagem Enviada!</h3>
                <p className="text-gray-600">
                  Obrigado pelo seu interesse. Nossa equipe entrará em contato em breve.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm mb-2 text-gray-700">
                    Nome Completo *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm mb-2 text-gray-700">
                    E-mail *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm mb-2 text-gray-700">
                    Telefone *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(11) 98765-4321"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm mb-2 text-gray-700">
                    Empresa
                  </label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Nome da sua empresa"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm mb-2 text-gray-700">
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Conte-nos sobre seu negócio e suas necessidades"
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700">
                  Solicitar Demonstração
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  Ao enviar, você concorda em receber comunicações da Alpi Tecnologia
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
