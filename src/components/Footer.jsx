import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Footer = () => {
  const handleSocialClick = (platform) => {
    toast({
      title: `📱 ${platform}`,
      description: "🚧 Esta funcionalidade ainda não foi implementada—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="text-2xl font-bold">
                <span className="font-playfair text-3xl gold-accent">Aurora</span>
                <p className="text-sm font-lato text-gray-600">Galeria de Arte</p>
              </div>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Descobrindo e compartilhando a beleza da arte através de coleções únicas e experiências inesquecíveis.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Instagram, name: 'Instagram' },
                { icon: Facebook, name: 'Facebook' },
                { icon: Twitter, name: 'Twitter' }
              ].map(({ icon: Icon, name }) => (
                <Button
                  key={name}
                  variant="ghost"
                  size="icon"
                  onClick={() => handleSocialClick(name)}
                  className="hover:bg-gray-200 hover:text-accent-gold transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <span className="text-lg font-semibold text-gray-900 font-playfair">Links Rápidos</span>
            <nav className="flex flex-col space-y-2">
              {[
                { name: 'Início', href: '/' },
                { name: 'Galeria', href: '/galeria' },
                { name: 'Sobre Nós', href: '/sobre' },
                { name: 'Carrinho', href: '/carrinho' }
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-600 hover:text-accent-gold transition-colors text-sm"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <span className="text-lg font-semibold text-gray-900 font-playfair">Contato</span>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <MapPin className="h-4 w-4 text-accent-gold" />
                <span>Rua das Artes, 123<br />São Paulo, SP</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Phone className="h-4 w-4 text-accent-gold" />
                <span>(11) 9999-8888</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Mail className="h-4 w-4 text-accent-gold" />
                <span>contato@auroragaleria.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © 2025 Aurora Galeria de Arte. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm text-gray-600">
              <span className="hover:text-accent-gold cursor-pointer transition-colors">
                Política de Privacidade
              </span>
              <span className="hover:text-accent-gold cursor-pointer transition-colors">
                Termos de Uso
              </span>
              <span className="hover:text-accent-gold cursor-pointer transition-colors">
                Política de Devolução
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;