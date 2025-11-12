'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Como recebo meu código após a compra?',
    answer: 'Após a confirmação do pagamento, seu código de Free Fire é enviado automaticamente para seu email e WhatsApp em até 5 minutos. Você também pode acessar na área de "Meus Pedidos".'
  },
  {
    question: 'Os códigos são originais e seguros?',
    answer: 'Sim! Todos os códigos são 100% originais e adquiridos diretamente da Garena. Garantimos a validade e segurança de todos os produtos vendidos.'
  },
  {
    question: 'Como ativo meu código no Free Fire?',
    answer: 'Basta entrar no Free Fire, ir em "Recarregar" > "Gift Card", inserir seu código e confirmar. Os diamantes serão creditados automaticamente na sua conta.'
  },
  {
    question: 'Posso usar o código em qualquer servidor?',
    answer: 'Sim! Nossos códigos funcionam em todos os servidores do Free Fire: Brasil, América Latina e demais regiões. Basta ter uma conta ativa no jogo.'
  },
  {
    question: 'E se meu código não funcionar?',
    answer: 'Oferecemos garantia total! Se houver qualquer problema com seu código, entre em contato com nosso suporte que resolveremos imediatamente com reposição ou reembolso.'
  },
  {
    question: 'Qual a validade dos códigos?',
    answer: 'Os códigos não possuem prazo de validade. Você pode ativá-los quando quiser, sem pressa. Recomendamos guardar em local seguro até o uso.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 px-4 bg-black/40">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Perguntas{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              Frequentes
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Tire suas dúvidas sobre o FX Snowzin
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-dark-200 border border-primary-900/20 rounded-xl overflow-hidden hover:border-primary-600/50 transition-all duration-300"
            >
              <button
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-dark-100 transition"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-primary-400 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-primary-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-gray-400">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
