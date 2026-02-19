import { 
  Leaf, 
  Facebook, 
  Instagram, 
  Youtube, 
  MessageCircle,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const quickLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Jornada', href: '#timeline' },
  { label: 'Músicas', href: '#musicas' },
  { label: 'Doar', href: '#doar' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Registro', href: '#registro' },
];

const resources = [
  { label: 'Biografia Completa', href: '#' },
  { label: 'Letras das Músicas', href: '#' },
  { label: 'Documentos Legais', href: '#' },
  { label: 'Transparência', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div>
            <a href="#hero" className="flex items-center gap-2 mb-6 group">
              <div className="p-2 bg-[#2D5016] rounded-lg group-hover:bg-[#4A7C2C] transition-colors">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">Verdes Campos</span>
            </a>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Preservando o legado de Pedro Afonso Machado, construindo o futuro 
              da cultura moçambicana.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F4C430] hover:text-[#2C2C2C] transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F4C430] hover:text-[#2C2C2C] transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F4C430] hover:text-[#2C2C2C] transition-all duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F4C430] hover:text-[#2C2C2C] transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-gray-400 hover:text-[#F4C430] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-lg mb-6">Recursos</h4>
            <nav className="space-y-3">
              {resources.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-gray-400 hover:text-[#F4C430] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#F4C430] mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <a 
                    href="mailto:contacto@verdescampos.org" 
                    className="hover:text-[#F4C430] transition-colors"
                  >
                    contacto@verdescampos.org
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#F4C430] mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Telefone</p>
                  <a 
                    href="tel:+258841234567" 
                    className="hover:text-[#F4C430] transition-colors"
                  >
                    +258 84 123 4567
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F4C430] mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Endereço</p>
                  <p>Quelimane, Zambézia</p>
                  <p>Moçambique</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Fundação Verdes Campos. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 text-sm hover:text-[#F4C430] transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 text-sm hover:text-[#F4C430] transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
