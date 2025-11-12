'use client';

import { useState } from 'react';
import { X, User, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface AccountVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  productName: string;
}

interface AccountData {
  basicInfo?: {
    nickname?: string;
    accountId?: string;
    region?: string;
    level?: number;
    rank?: number;
    liked?: number;
  };
  // Fallback para outras estruturas
  nickname?: string;
  nick?: string;
  name?: string;
  region?: string;
  level?: number;
  accountId?: string;
  account_id?: string;
  uid?: string;
  [key: string]: any;
}

export default function AccountVerificationModal({ 
  isOpen, 
  onClose, 
  onConfirm,
  productName 
}: AccountVerificationModalProps) {
  const [uid, setUid] = useState('');
  const { data, loading, error, fetchInfo } = useAuth<AccountData>();
  const [verified, setVerified] = useState(false);

  const handleVerify = async () => {
    if (uid.trim()) {
      setVerified(false);
      await fetchInfo(uid.trim());
    }
  };

  const handleConfirm = () => {
    if (data && verified) {
      onConfirm();
    }
  };

  const handleClose = () => {
    setUid('');
    setVerified(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-gradient-to-br from-[#1a1535] to-[#0f0a1e] rounded-3xl overflow-hidden border border-primary-600/30 shadow-2xl shadow-primary-500/20 animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-black/70 rounded-full transition-all duration-200 group"
        >
          <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-200" />
        </button>

        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-primary-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Verificar Conta Free Fire
            </h2>
            <p className="text-gray-400 text-sm">
              Para: <span className="text-primary-400 font-semibold">{productName}</span>
            </p>
          </div>

          {/* Input Section */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                ID da Conta Free Fire
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={uid}
                  onChange={(e) => {
                    setUid(e.target.value);
                    setVerified(false);
                  }}
                  placeholder="Digite seu ID (ex: 123456789)"
                  className="w-full px-4 py-3 bg-dark-100 border border-primary-800/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Verify Button */}
            {!verified && (
              <button
                onClick={handleVerify}
                disabled={!uid.trim() || loading}
                className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Verificando...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Verificar Conta
                  </>
                )}
              </button>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-400 text-sm font-medium">Erro ao verificar conta</p>
                  <p className="text-red-300 text-xs mt-1">
                    ID não encontrado. Verifique se digitou corretamente.
                  </p>
                </div>
              </div>
            )}

            {/* Success - Account Info */}
            {data && !error && (
              <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/30 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2 text-green-400 mb-3">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-semibold">Conta Verificada!</span>
                </div>
                
                {/* Nickname Destacado */}
                {(data.basicInfo?.nickname || data.nickname || data.nick || data.name) && (
                  <div className="bg-dark-100/50 rounded-lg p-4 border border-primary-500/20">
                    <p className="text-xs text-gray-400 mb-1">Nickname:</p>
                    <p className="text-2xl font-bold text-white break-words">
                      {data.basicInfo?.nickname || data.nickname || data.nick || data.name}
                    </p>
                  </div>
                )}

                {/* Outras Informações - Hidden on Mobile */}
                <div className="space-y-2 text-sm hidden md:block">
                  {(data.basicInfo?.accountId || data.accountId || data.account_id || data.uid) && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-700/30">
                      <span className="text-gray-400">ID:</span>
                      <span className="text-white font-mono font-semibold">
                        {data.basicInfo?.accountId || data.accountId || data.account_id || data.uid}
                      </span>
                    </div>
                  )}
                  {(data.basicInfo?.region || data.region) && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-700/30">
                      <span className="text-gray-400">Região:</span>
                      <span className="text-white font-semibold uppercase">
                        {data.basicInfo?.region || data.region}
                      </span>
                    </div>
                  )}
                  {(data.basicInfo?.level || data.level) && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-700/30">
                      <span className="text-gray-400">Nível:</span>
                      <span className="text-white font-semibold">
                        {data.basicInfo?.level || data.level}
                      </span>
                    </div>
                  )}
                  {data.basicInfo?.liked && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-400">Curtidas:</span>
                      <span className="text-white font-semibold">
                        {data.basicInfo.liked.toLocaleString('pt-BR')}
                      </span>
                    </div>
                  )}
                </div>

                {!verified && (
                  <button
                    onClick={() => setVerified(true)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-all duration-300 text-sm mt-4"
                  >
                    ✓ Confirmar que é minha conta
                  </button>
                )}
              </div>
            )}

            {/* Proceed to Payment Button */}
            {verified && data && (
              <button
                onClick={handleConfirm}
                className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-105 flex items-center justify-center gap-2"
              >
                Continuar para Pagamento
              </button>
            )}
          </div>

          {/* Info */}
          <div className="mt-6 pt-6 border-t border-primary-800/30">
            <p className="text-xs text-gray-500 text-center">
              🔒 Seus dados são protegidos e usados apenas para entrega do produto
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
