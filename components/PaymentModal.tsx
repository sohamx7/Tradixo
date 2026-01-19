
import React, { useState, useEffect } from 'react';
import { CreditCard, ShieldCheck, Lock, X, CheckCircle2, Loader2, ExternalLink } from 'lucide-react';
import { GamingAccount } from '../types';

interface PaymentModalProps {
  account: GamingAccount;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (transactionId: string) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ account, isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState<'method' | 'processing' | 'success'>('method');
  const [method, setMethod] = useState<'card' | 'paypal'>('card');
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' });

  if (!isOpen) return null;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate payment processing delay
    setTimeout(() => {
      setStep('success');
    }, 2500);
  };

  const handleFinish = () => {
    onSuccess('TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase());
    onClose();
    setStep('method');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#0d1117] border border-[#30363d] w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative">
        {step !== 'processing' && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {step === 'method' && (
          <div className="p-8 space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-white heading-font">Secure Checkout</h2>
              <p className="text-gray-400 text-sm">Review your order for <span className="text-indigo-400 font-bold">{account.title}</span></p>
            </div>

            <div className="bg-[#161b22] border border-[#30363d] p-4 rounded-2xl flex items-center justify-between">
              <span className="text-gray-300 font-medium">Total Amount</span>
              <span className="text-2xl font-black text-white">${account.price}</span>
            </div>

            <div className="flex bg-[#161b22] p-1 rounded-xl border border-[#30363d]">
              <button 
                onClick={() => setMethod('card')}
                className={`flex-1 flex items-center justify-center py-2 rounded-lg text-sm font-bold transition-all ${method === 'card' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-gray-400 hover:text-gray-200'}`}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Credit Card
              </button>
              <button 
                onClick={() => setMethod('paypal')}
                className={`flex-1 flex items-center justify-center py-2 rounded-lg text-sm font-bold transition-all ${method === 'paypal' ? 'bg-[#0070ba] text-white shadow-lg shadow-blue-500/20' : 'text-gray-400 hover:text-gray-200'}`}
              >
                <img src="https://www.paypalobjects.com/webstatic/mktg/logo-center/PP_Acceptance_Marks_for_LogoCenter_76x48.png" alt="PayPal" className="h-4 mr-2 grayscale brightness-200" />
                PayPal
              </button>
            </div>

            {method === 'card' ? (
              <form onSubmit={handlePayment} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Card Number</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="0000 0000 0000 0000"
                    className="w-full bg-[#0d1117] border border-[#30363d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Expiry</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="MM/YY"
                      className="w-full bg-[#0d1117] border border-[#30363d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">CVV</label>
                    <input 
                      type="password" 
                      required 
                      placeholder="***"
                      maxLength={4}
                      className="w-full bg-[#0d1117] border border-[#30363d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-indigo-500/20 flex items-center justify-center"
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Pay Securely
                </button>
              </form>
            ) : (
              <div className="space-y-6 text-center py-4">
                <p className="text-sm text-gray-400">You will be redirected to PayPal to complete your purchase securely.</p>
                <button 
                  onClick={handlePayment}
                  className="w-full py-4 bg-[#ffc439] hover:bg-[#f4b400] text-[#111] font-bold rounded-xl transition-all flex items-center justify-center"
                >
                  Continue with PayPal
                  <ExternalLink className="w-4 h-4 ml-2" />
                </button>
              </div>
            )}

            <div className="flex items-center justify-center space-x-4 pt-4 border-t border-[#30363d]">
              <div className="flex items-center text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3 mr-1 text-green-500" />
                PCI DSS Compliant
              </div>
              <div className="flex items-center text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                <Lock className="w-3 h-3 mr-1 text-green-500" />
                256-bit SSL
              </div>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="p-12 text-center space-y-6">
            <div className="relative inline-block">
              <div className="w-20 h-20 border-4 border-indigo-500/20 rounded-full border-t-indigo-600 animate-spin" />
              <Lock className="w-8 h-8 text-indigo-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Encrypting Transaction</h3>
              <p className="text-gray-500 text-sm">Please do not refresh or close this window...</p>
            </div>
            <div className="bg-indigo-500/5 rounded-xl p-4 border border-indigo-500/10">
              <p className="text-xs text-indigo-400 font-medium italic">"Securing your data with advanced cryptographic protocols."</p>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="p-10 text-center space-y-8 animate-scaleUp">
            <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border-4 border-green-500/20">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-white heading-font">Payment Success!</h2>
              <p className="text-gray-400">Funds are now held in Nexus Escrow for your safety.</p>
            </div>
            
            <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-4 text-left divide-y divide-[#30363d]">
              <div className="pb-3 flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Transaction ID</span>
                <span className="text-gray-300 font-mono">#TXN-{(Math.random()*1000000).toFixed(0)}</span>
              </div>
              <div className="pt-3 flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Recipient</span>
                <span className="text-indigo-400 font-bold">{account.seller}</span>
              </div>
            </div>

            <button 
              onClick={handleFinish}
              className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-green-500/20"
            >
              Contact Seller to Receive Account
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
