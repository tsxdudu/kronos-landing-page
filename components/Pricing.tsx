'use client';

import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '97',
    period: '/mês',
    description: 'Perfeito para começar',
    features: [
      'Até 1.000 mensagens/mês',
      '1 número conectado',
      'Suporte por email',
      'Dashboard básico',
      'Agendamento de mensagens'
    ],
    highlighted: false
  },
  {
    name: 'Professional',
    price: '197',
    period: '/mês',
    description: 'Ideal para crescer',
    features: [
      'Até 10.000 mensagens/mês',
      '3 números conectados',
      'Suporte prioritário',
      'Analytics avançado',
      'API de integração',
      'Multi-atendentes',
      'Chatbot inteligente'
    ],
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: '497',
    period: '/mês',
    description: 'Para grandes volumes',
    features: [
      'Mensagens ilimitadas',
      'Números ilimitados',
      'Suporte 24/7',
      'Gerente de conta dedicado',
      'Integração personalizada',
      'Treinamento da equipe',
      'SLA garantido'
    ],
    highlighted: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-dark-100">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Planos e <span className="text-primary-500">Preços</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Escolha o plano ideal para o seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-primary-600 to-primary-800 border-2 border-primary-500 relative scale-105'
                  : 'bg-dark-200 border border-primary-900/20'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-dark-400 px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  MAIS POPULAR
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm ${plan.highlighted ? 'text-primary-100' : 'text-gray-400'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center">
                  <span className="text-2xl">R$</span>
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className={`text-lg ${plan.highlighted ? 'text-primary-100' : 'text-gray-400'}`}>
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      plan.highlighted ? 'text-white' : 'text-primary-500'
                    }`} />
                    <span className={plan.highlighted ? 'text-white' : 'text-gray-300'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition ${
                  plan.highlighted
                    ? 'bg-white text-primary-600 hover:bg-gray-100'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                Começar Agora
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400">
            💳 Garantia de 7 dias - Cancele quando quiser
          </p>
        </div>
      </div>
    </section>
  );
}
