'use client';

import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos Silva',
    image: '👨‍💼',
    rating: 5,
    text: 'Comprei os códiguin da angelical e chegaram na hora! Testei todos e funcionaram perfeitamente. Já recomendei para outros colegas.'
  },
  {
    name: 'Maria Oliveira',
    image: '👩‍💼',
    rating: 5,
    text: 'Recebi meu códiguin em menos de 5 minutos após a compra. Ativei sem problemas e está funcionando exatamente como prometido!'
  },
  {
    name: 'João Santos',
    image: '🧑‍💼',
    rating: 5,
    text: 'Produto original, códiguin válido e entrega instantânea. Já é a terceira vez que compro aqui e nunca tive problema!'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O que nossos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              Clientes
            </span>{' '}
            dizem
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Histórias reais de sucesso com o FX Snowzin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-dark-200 border border-primary-900/20 rounded-xl p-6 hover:border-primary-600/50 transition relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-primary-600/20" />
              
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{testimonial.image}</div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              <p className="text-gray-300">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
