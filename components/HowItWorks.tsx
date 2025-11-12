'use client';

import { Upload, Settings, Send, BarChart } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Importe seus Contatos',
    description: 'Carregue sua lista de contatos de forma simples e rápida'
  },
  {
    icon: Settings,
    title: 'Configure sua Campanha',
    description: 'Personalize suas mensagens com variáveis dinâmicas'
  },
  {
    icon: Send,
    title: 'Envie ou Agende',
    description: 'Envie imediatamente ou programe para o melhor horário'
  },
  {
    icon: BarChart,
    title: 'Acompanhe Resultados',
    description: 'Monitore métricas e otimize suas conversões'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Como{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              Funciona
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            4 passos simples para começar a vender mais
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                <step.icon className="w-8 h-8 text-white" />
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary-600 to-transparent -z-0" />
              )}

              <div className="bg-dark-200 border border-primary-900/20 rounded-xl p-6 h-full hover:border-primary-600/50 transition-all duration-300">
                <div className="text-primary-400 font-bold text-sm mb-2">PASSO {index + 1}</div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
