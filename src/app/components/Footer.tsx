import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="page-container px-4 md:px-6 lg:px-10 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800">
                <span className="text-white font-bold">AT</span>
              </div>
              <span className="text-xl text-white">Alpi Tecnologia</span>
            </div>
            <p className="text-sm text-gray-400">
              Sistema completo de gestão empresarial para aumentar a rentabilidade 
              e controle do seu negócio.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-white">Recursos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#recursos" className="hover:text-blue-400 transition-colors">
                  Gestão de Estoque
                </a>
              </li>
              <li>
                <a href="#recursos" className="hover:text-blue-400 transition-colors">
                  Contas a Pagar/Receber
                </a>
              </li>
              <li>
                <a href="#recursos" className="hover:text-blue-400 transition-colors">
                  Cadastro de Clientes
                </a>
              </li>
              <li>
                <a href="#recursos" className="hover:text-blue-400 transition-colors">
                  Emissão de Documentos
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-white">Empresa</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-blue-400 transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Suporte
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-white">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span>(61) 2626-1530</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>contato@alpitecnologia.com.br</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span>Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} Alpi Tecnologia. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-blue-400 transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
