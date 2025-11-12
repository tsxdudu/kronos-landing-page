'use client';

import { CreditCard, Shield, Clock, Headphones } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f0a1e] border-t border-primary-800/30">
      {/* Top Features Bar */}
      <div className="border-b border-primary-800/30">
        <div className="container mx-auto max-w-7xl px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <CreditCard className="w-5 h-5 text-primary-400" />
              <span className="text-gray-300 text-sm">Somente PIX</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Shield className="w-5 h-5 text-primary-400" />
              <span className="text-gray-300 text-sm">Compra 100% Segura</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Clock className="w-5 h-5 text-primary-400" />
              <span className="text-gray-300 text-sm">Entrega Instantânea</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Headphones className="w-5 h-5 text-primary-400" />
              <span className="text-gray-300 text-sm">Suporte 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* FX Snowzin  */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                FX Snowzin 
              </span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Sua loja de confiança para codiguins e hacks de Free Fire. Produtos premium com garantia e suporte total.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-semibold text-white mb-4">Links Rápidos</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <a href="#pricing" className="hover:text-primary-400 transition">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-primary-400 transition">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary-400 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 transition">
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h4 className="font-semibold text-white mb-4">Suporte</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <span className="text-gray-300">WhatsApp: (11) 94524-3325</span>
              </li>
              <li>
                <span className="text-gray-300">Horário: 24 horas por dia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-primary-800/30">
        <div className="container mx-auto max-w-7xl px-4 py-6">
          <div className="text-center space-y-2">
            <p className="text-gray-400 text-sm">
              © {currentYear} FX Snowzin . Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-xs">
              Este site não é afiliado à Garena. Todos os produtos são digitais e de uso por conta e risco do usuário.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
