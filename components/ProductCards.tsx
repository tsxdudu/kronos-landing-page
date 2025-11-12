'use client';

import { ShoppingCart, Diamond } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import ProductModal from './ProductModal';
import AccountVerificationModal from './AccountVerificationModal';
import type { Product } from '@/types/product';

const products: Product[] = [
  {
    id: 1,
    name: 'Pacote Especial GOLDEN',
    description: 'Pacote Especial Com Todos Os Kits Golden! Primário, Segundo, Terceiro e Quarto. Pacote (Possibildade De Todos Os Kits Diamantes!)',
    price: '80,00',
    oldPrice: '150,00',
    diamonds: 2000,
    image: '/image/pacote-golden.jpg',
    badge: 'POPULAR',
    badgeColor: 'bg-purple-600',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccab4a4a23e'
  },
  {
    id: 2,
    name: 'Pacote Especial Bunny',
    description: 'Kit Especial Bunny Contendo Pacote Recebível Normal, Coelhão Cor Azul, Coelhão Cor Laranja, Coelhão Cor Amarelo, Coelhão Cor Vermelho, Pose Coelinha Normal.',
    price: '60,00',
    oldPrice: '120,00',
    diamonds: 2000,
    image: '/image/pacote-bunny.jpg',
    badge: 'POPULAR',
    badgeColor: 'bg-purple-600',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccad68eb748'
  },
  {
    id: 3,
    name: 'Pacote Especial Angelical',
    description: 'Kit Angelical Contendo Todas As Aparências! Mansões E Femininas, Com Bônus De 3k De Diamantes!',
    price: '50,00',
    oldPrice: '100,00',
    diamonds: 2000,
    image: '/image/pacote-angelical.jpg',
    badge: 'POPULAR',
    badgeColor: 'bg-purple-600',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccab9df4228'
  },
  {
    id: 4,
    name: 'Pacote Especial Dino',
    description: 'Kit Dino Especial Contendo Todas As Aparências! Do Dino! Com Bônus De 2k De Diamantes!',
    price: '50,00',
    oldPrice: '100,00',
    diamonds: 2000,
    image: '/image/pacote-dino.jpg',
    badge: 'ACESSO JÁ',
    badgeColor: 'bg-cyan-500',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccabc4c022e'
  },
  {
    id: 5,
    name: 'Pacote Especial Criminal Dourado',
    description: 'Pacote Especial Criminal Dourado Contendo Todas As Skins Do Painel Criminais, Com Bônus De 3k De Diamantes!',
    price: '50,00',
    oldPrice: '100,00',
    diamonds: 2000,
    image: '/image/pacote-criminal.jpg',
    badge: 'POPULAR',
    badgeColor: 'bg-purple-600',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccacb9352ce'
  },
  {
    id: 6,
    name: 'Pacote Especial Squid Game',
    description: 'Pacote Especial Squid Game Contendo Item Principal Do Evento (jogador 456, Skin Guarda Rosa Cor Verde, Baratta E Muito Mais!)',
    price: '50,00',
    oldPrice: '100,00',
    diamonds: 2000,
    image: '/image/pacote-squid.jpg',
    badge: 'POPULAR',
    badgeColor: 'bg-purple-600',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccace4130d2'
  },
  {
    id: 7,
    name: 'Pacote Especial PUNHO',
    description: 'Pacote Especial PUNHO Contendo Painel Galaxy Hopper, Punho Thunderblast, Punho Luz Prinx, Punho Azarento Uivante! E Punho Meteoro!',
    price: '50,00',
    oldPrice: '100,00',
    diamonds: 2000,
    image: '/image/pacote-punho.jpg',
    badge: 'POPULAR',
    badgeColor: 'bg-purple-600',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccad96e1369'
  },
  {
    id: 8,
    name: 'Pacote Especial Barbinha',
    description: 'Pacote Especial Barbinha Contendo 2 Skins De Barbinha! Com Bônus De 2k De Diamantes!',
    price: '40,00',
    oldPrice: '80,00',
    diamonds: 2000,
    image: '/image/pacote-barbinha.jpg',
    badge: 'ACESSO JÁ',
    badgeColor: 'bg-cyan-500',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccac3249ae2'
  },
  {
    id: 10,
    name: 'Pacote Especial Super Craque',
    description: 'Pacote Especial Super Craque Contendo Skin Principal Com Bônus De 2k De Diamantes!',
    price: '40,00',
    oldPrice: '80,00',
    diamonds: 2000,
    image: '/image/pacote-craque.jpg',
    badge: 'ACESSO JÁ',
    badgeColor: 'bg-cyan-500',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccad13021d3'
  },
  {
    id: 11,
    name: 'Pacote Especial P90 Corosão Dourada',
    description: 'Pacote Especial P90 Contendo A Primeira P90 Curada, Dourada. 100 Tokens Para Baixar Mais Skins!',
    price: '40,00',
    oldPrice: '80,00',
    diamonds: 2000,
    image: '/image/pacote-p90.jpg',
    badge: 'ACESSO JÁ',
    badgeColor: 'bg-cyan-500',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccad33ce349'
  },
  {
    id: 12,
    name: 'Pacote Especial PANTUFAS 2.0',
    description: 'Kit Pantufas 2.0 Contendo Pantufas De Dinos, Pantufas De Tigre, Pantufas De Ursos, Pantufas De Coelhinhos, Pantufas De Unicórnio!',
    price: '25,00',
    oldPrice: '50,00',
    diamonds: 2000,
    image: '/image/pacote-pantufas.jpg',
    badge: 'OPORTUNIDADE',
    badgeColor: 'bg-pink-500',
    paymentLink: 'https://dashboard.veopag.com/pay/68ccadb4c1929'
  },
  {
    id: 13,
    name: 'Pacote Especial Golas Altas',
    description: 'Pacote Especial Contendo Todas As Golas De Golas Altas Com Bônus De 2k De Diamantes!',
    price: '30,00',
    oldPrice: '60,00',
    diamonds: 2000,
    image: '/image/pacote-golas-altas.jpg',
    badge: 'ACESSO JÁ',
    badgeColor: 'bg-cyan-500',
    paymentLink: 'https://dashboard.veopag.com/pay/68e8f32960edd'
  }
];

export default function ProductCards() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [productToBuy, setProductToBuy] = useState<Product | null>(null);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  const handleBuyClick = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    setProductToBuy(product);
    setIsVerificationModalOpen(true);
  };

  const handleVerificationConfirm = () => {
    setIsVerificationModalOpen(false);
    if (productToBuy) {
      window.open(productToBuy.paymentLink, '_blank');
      setProductToBuy(null);
    }
  };

  const handleVerificationClose = () => {
    setIsVerificationModalOpen(false);
    setProductToBuy(null);
  };

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Nossos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600">
              Pacotes
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Escolha o pacote ideal e receba instantaneamente no jogo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-gradient-to-br from-[#1e1739] via-[#1a1535] to-[#0f0a1e] rounded-2xl overflow-hidden border border-primary-700/20 hover:border-primary-500/60 transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-primary-500/30"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/0 via-primary-500/0 to-purple-600/0 group-hover:from-primary-600/10 group-hover:via-primary-500/5 group-hover:to-purple-600/10 transition-all duration-500 rounded-2xl"></div>
              
              {/* Badge */}
              {product.badge && (
                <div className={`absolute top-3 right-3 ${product.badgeColor} text-white px-4 py-1.5 rounded-full text-xs font-bold z-20 shadow-lg backdrop-blur-sm animate-pulse`}>
                  {product.badge}
                </div>
              )}

              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>

              {/* Image/Screenshot Section */}
              <div 
                className="relative h-48 bg-gradient-to-br from-primary-900/30 to-primary-800/20 overflow-hidden cursor-pointer"
                onClick={() => handleOpenModal(product)}
              >
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
                
                {/* Bottom gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1535] via-[#1a1535]/50 to-transparent opacity-70 z-10"></div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-primary-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                  <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="bg-white/10 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20">
                      <span className="text-white font-bold text-sm">👁️ Ver Detalhes</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 relative z-10">
                {/* Title */}
                <h3 className="text-lg font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-300 group-hover:to-primary-500 transition-all duration-300 min-h-[3.5rem] line-clamp-2">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-xs mb-4 min-h-[4rem] line-clamp-3 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {product.description}
                </p>

                {/* Price Section with improved design */}
                <div className="mb-4 bg-dark-100/30 rounded-xl p-3 border border-primary-800/20 group-hover:border-primary-600/40 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-500 line-through text-sm">
                      R$ {product.oldPrice}
                    </span>
                    <div className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">
                      -{Math.round((1 - parseFloat(product.price.replace(',', '.')) / parseFloat(product.oldPrice.replace(',', '.'))) * 100)}%
                    </div>
                  </div>
                  
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm text-gray-400">R$</span>
                      <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600">
                        {product.price}
                      </span>
                    </div>
                    
                    {/* Diamonds badge */}
                    <div className="flex items-center gap-1 bg-cyan-500/10 px-2 py-1 rounded-lg border border-cyan-500/20">
                      <Diamond className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                      <span className="text-xs font-bold text-cyan-400">+{product.diamonds}</span>
                    </div>
                  </div>
                </div>

                {/* CTA Button with improved design */}
                <button
                  onClick={(e) => handleBuyClick(e, product)}
                  className="relative w-full bg-gradient-to-r from-primary-600 via-primary-600 to-primary-700 hover:from-primary-500 hover:via-primary-500 hover:to-primary-600 text-white font-bold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-primary-900/50 group-hover:shadow-primary-500/50 group-hover:scale-[1.02] text-sm overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <ShoppingCart className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Comprar Agora</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Extra info */}
        <div className="mt-16 text-center space-y-6">
          <div className="inline-flex items-center gap-3 bg-primary-900/20 border border-primary-700/30 rounded-2xl px-8 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-300 font-medium">Entrega Automática e Instantânea</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔒</span>
              <span>Pagamento 100% Seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span>Receba em Segundos</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">💎</span>
              <span>Diamantes de Bônus</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              <span>Suporte 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onBuyClick={handleBuyClick}
        />
      )}

      {/* Account Verification Modal */}
      {productToBuy && (
        <AccountVerificationModal
          isOpen={isVerificationModalOpen}
          onClose={handleVerificationClose}
          onConfirm={handleVerificationConfirm}
          productName={productToBuy.name}
        />
      )}
    </section>
  );
}
