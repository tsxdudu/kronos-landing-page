'use client';

import { Trophy, Users, Shield, Headphones } from 'lucide-react';

const features = [
  {
    icon: Trophy,
    title: 'Experiência Comprovada',
    description: 'Mais de 3 anos no mercado fornecendo os melhores produtos para Free Fire'
  },
  {
    icon: Users,
    title: '10.000+ Clientes',
    description: 'Milhares de jogadores satisfeitos confiam em nossos produtos diariamente'
  },
  {
    icon: Shield,
    title: '100% Seguro',
    description: 'Produtos testados e aprovados com garantia de funcionamento e segurança'
  },
  {
    icon: Headphones,
    title: 'Suporte 24/7',
    description: 'Equipe dedicada sempre disponível para ajudar você com qualquer dúvida'
  }
];

export default function About() {
  return (
    <section id="sobre" className="py-20 px-4 bg-black/40">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Sobre o{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              FX Snowzin 
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Referência em produtos premium para Free Fire
          </p>
        </div>

        {/* Main Text Box */}
        <div className="bg-gradient-to-br from-primary-950/40 to-primary-900/20 border border-primary-800/30 rounded-2xl p-8 md:p-12 mb-12 backdrop-blur-sm">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Olá, sou o{' '}
            <span className="text-primary-400 font-semibold">FX Snowzin </span>, influenciador e especialista em Free Fire com mais de 3 anos de experiência no mercado de produtos digitais.
          </p>
          
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Minha missão é fornecer os melhores codiguins e hacks para que você possa dominar o jogo e se destacar entre os melhores jogadores. Todos os produtos são cuidadosamente selecionados e testados para garantir qualidade máxima e segurança.
          </p>
          
          <p className="text-gray-300 text-lg leading-relaxed">
            Com mais de{' '}
            <span className="text-primary-400 font-semibold">10.000 clientes satisfeitos</span>, construí uma reputação sólida baseada em confiança, qualidade e suporte excepcional. Cada compra é tratada com seriedade e comprometimento.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-primary-950/30 to-primary-900/10 border border-primary-800/30 rounded-2xl p-6 hover:border-primary-600/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/20"
            >
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary-600/20 to-primary-800/20 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-primary-600/30 group-hover:to-primary-800/30 transition">
                  <feature.icon className="w-7 h-7 text-primary-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
