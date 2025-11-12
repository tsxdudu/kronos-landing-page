'use client';

import { Smartphone, Download, Zap, Shield, Gift } from 'lucide-react';

export default function AppDownload() {
  return (
    <section id="app" className="py-20 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-primary-950/20 to-black"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Compre Nosso{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600">
              App
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Acesse todos os itens do Free Fire direto do seu celular
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Phone Mockup */}
          <div className="relative">
            <div className="relative mx-auto w-full max-w-sm">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/30 to-purple-600/30 rounded-[3rem] blur-2xl"></div>
              
              {/* Phone Frame */}
              <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-[3rem] p-3 border-4 border-gray-800 shadow-2xl">
                {/* Screen */}
                <div className="bg-black rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                  {/* Status Bar */}
                  <div className="bg-gradient-to-b from-primary-950 to-transparent h-12 flex items-center justify-between px-6 text-white text-xs">
                    <span>16:51</span>
                    <div className="flex gap-1">
                      <div className="w-1 h-3 bg-white rounded"></div>
                      <div className="w-1 h-3 bg-white rounded"></div>
                      <div className="w-1 h-3 bg-white rounded"></div>
                      <div className="w-1 h-3 bg-white/50 rounded"></div>
                    </div>
                  </div>
                  
                  {/* App Content Mockup */}
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600 mb-4">
                      FX Snowzin
                    </h3>
                    <div className="grid grid-cols-4 gap-3 mb-6">
                      {[...Array(12)].map((_, i) => (
                        <div key={i} className="aspect-square bg-gradient-to-br from-primary-800/40 to-primary-900/40 rounded-xl border border-primary-600/30"></div>
                      ))}
                    </div>
                    <div className="w-full h-12 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold">
                      GIRAR
                    </div>
                  </div>
                </div>
                
                {/* Home Button */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-gray-700 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Right Side - Features & Download */}
          <div className="space-y-8">
            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-dark-200/50 p-4 rounded-xl border border-primary-800/20 hover:border-primary-600/40 transition-colors">
                <div className="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Acesso Instantâneo</h4>
                  <p className="text-gray-400 text-sm">Roleta da sorte com todos os itens do Free Fire</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-dark-200/50 p-4 rounded-xl border border-primary-800/20 hover:border-primary-600/40 transition-colors">
                <div className="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Gift className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Prêmios Incríveis</h4>
                  <p className="text-gray-400 text-sm">Ganhe skins, personagens e muito mais</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-dark-200/50 p-4 rounded-xl border border-primary-800/20 hover:border-primary-600/40 transition-colors">
                <div className="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">100% Seguro</h4>
                  <p className="text-gray-400 text-sm">Aplicativo verificado e protegido</p>
                </div>
              </div>
            </div>

            {/* Download Button */}
            <div className="space-y-4">
              <a
                href="https://dashboard.veopag.com/pay/6912390747646"
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-bold py-5 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-105"
              >
                <div className="flex items-center justify-center gap-3">
                  <Download className="w-6 h-6 group-hover:animate-bounce" />
                  <div className="text-left">
                    <div className="text-sm opacity-90">Comprar Nosso apk</div>
                    <div className="text-lg">FX Snowzin</div>
                  </div>
                </div>
              </a>

              <p className="text-xs text-gray-500 text-center">
                📱 Compatível com Android 5.0 ou superior
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎮</span>
              <span>Roleta Interativa</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎁</span>
              <span>Itens Exclusivos</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span>Atualizações Constantes</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔒</span>
              <span>Totalmente Seguro</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
