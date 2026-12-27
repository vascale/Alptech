import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="page-container flex h-16 items-center justify-between px-4 md:px-6 lg:px-10">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800">
            <span className="text-white font-bold">AT</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Alpi Tecnologia</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollToSection("recursos")} className="text-gray-600 hover:text-blue-600 transition-colors">
            Recursos
          </button>
          <button onClick={() => scrollToSection("beneficios")} className="text-gray-600 hover:text-blue-600 transition-colors">
            Benefícios
          </button>
          <button onClick={() => scrollToSection("plataformas")} className="text-gray-600 hover:text-blue-600 transition-colors">
            Multiplataforma
          </button>
          <Button onClick={() => scrollToSection("contato")} className="bg-blue-600 hover:bg-blue-700">
            Solicitar Demonstração
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <nav className="page-container flex flex-col gap-4 p-4">
            <button onClick={() => scrollToSection("recursos")} className="text-left text-gray-600 hover:text-blue-600 transition-colors py-2">
              Recursos
            </button>
            <button onClick={() => scrollToSection("beneficios")} className="text-left text-gray-600 hover:text-blue-600 transition-colors py-2">
              Benefícios
            </button>
            <button onClick={() => scrollToSection("plataformas")} className="text-left text-gray-600 hover:text-blue-600 transition-colors py-2">
              Multiplataforma
            </button>
            <Button onClick={() => scrollToSection("contato")} className="bg-blue-600 hover:bg-blue-700 w-full">
              Solicitar Demonstração
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
