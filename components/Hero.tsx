'use client';

import { Zap, Gamepad2, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 px-4 overflow-hidden min-h-screen flex items-center">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-800/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-700/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-8">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tight">
            Domine o{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-primary-500 to-cyan-400">
              Free Fire
            </span>
            <br />
            <span className="text-white">
              com os melhores codiguins
            </span>
            <br />
            <span className="text-white">
              e hacks
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            Produtos premium, entrega instantânea e suporte 24/7. Seja
            <br />
            parte dos milhares de jogadores que confiam no FX Snowzin .
          </p>

          {/* CTA Button */}
          <div className="flex items-center justify-center pt-6">
            <a
              href="#pricing"
              className="group bg-gradient-to-r from-primary-600 via-primary-600 to-primary-700 hover:from-primary-500 hover:via-primary-600 hover:to-primary-600 text-white px-10 py-5 rounded-xl transition-all duration-300 flex items-center gap-2 text-lg font-bold shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70 hover:scale-105"
            >
              Ver Produtos
              <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-20 max-w-5xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative text-center backdrop-blur-sm bg-gradient-to-br from-primary-900/30 to-primary-950/30 p-8 rounded-2xl border border-primary-700/30 hover:border-primary-600/50 transition-all">
                <div className="text-5xl md:text-6xl font-bold mb-2">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                    10K+
                  </span>
                </div>
                <div className="text-gray-300 font-medium">Clientes Satisfeitos</div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative text-center backdrop-blur-sm bg-gradient-to-br from-primary-900/30 to-primary-950/30 p-8 rounded-2xl border border-primary-700/30 hover:border-primary-600/50 transition-all">
                <div className="text-5xl md:text-6xl font-bold mb-2">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                    99%
                  </span>
                </div>
                <div className="text-gray-300 font-medium">Taxa de Aprovação</div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative text-center backdrop-blur-sm bg-gradient-to-br from-primary-900/30 to-primary-950/30 p-8 rounded-2xl border border-primary-700/30 hover:border-primary-600/50 transition-all">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Shield className="w-8 h-8 text-primary-400" />
                  <div className="text-5xl md:text-6xl font-bold">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                      100%
                    </span>
                  </div>
                </div>
                <div className="text-gray-300 font-medium">Seguro</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
