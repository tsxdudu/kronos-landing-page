'use client';

import { X, Diamond } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';
import type { Product } from '@/types/product';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onBuyClick: (e: React.MouseEvent, product: Product) => void;
}

export default function ProductModal({ product, isOpen, onClose, onBuyClick }: ProductModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-4xl bg-gradient-to-br from-[#1a1535] to-[#0f0a1e] rounded-3xl overflow-hidden border border-primary-600/30 shadow-2xl shadow-primary-500/20 animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-black/70 rounded-full transition-all duration-200 group"
        >
          <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-200" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Left Side - Image */}
          <div className="relative h-64 md:h-auto bg-gradient-to-br from-primary-900/20 to-primary-800/10">
            {/* Badge */}
            {product.badge && (
              <div className={`absolute top-4 left-4 ${product.badgeColor} text-white px-4 py-1.5 rounded-full text-sm font-bold z-10 shadow-lg uppercase`}>
                {product.badge}
              </div>
            )}
            
            <Image 
              src={product.image} 
              alt={product.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1535] via-transparent to-transparent opacity-40"></div>
          </div>

          {/* Right Side - Content */}
          <div className="p-8 md:p-10 flex flex-col justify-between">
            {/* Header */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white leading-tight">
                {product.name}
              </h2>
              
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                {product.description}
              </p>
            </div>

            {/* Price Section */}
            <div>
              <div className="mb-6">
                <div className="text-5xl md:text-6xl font-bold mb-2">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                    R$ {product.price}
                  </span>
                </div>
                
                {/* Diamonds included */}
                <div className="flex items-center gap-2 text-lg">
                  <span className="text-gray-400">Inclui:</span>
                  <Diamond className="w-5 h-5 text-cyan-400 fill-cyan-400" />
                  <span className="font-bold text-cyan-400">{product.diamonds}</span>
                  <Diamond className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={(e) => onBuyClick(e, product)}
                className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-105 text-lg flex items-center justify-center"
              >
                Comprar Agora
              </button>

              {/* Extra info */}
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Entrega automática e instantânea</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
