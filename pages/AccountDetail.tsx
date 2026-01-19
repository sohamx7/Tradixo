
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_ACCOUNTS } from '../constants';
import { ShieldCheck, MessageSquare, CreditCard, ChevronLeft, AlertCircle } from 'lucide-react';
import PaymentModal from '../components/PaymentModal';

const AccountDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const account = MOCK_ACCOUNTS.find(a => a.id === id);

  if (!account) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-white">Account Not Found</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-indigo-400 hover:underline">Return to Marketplace</button>
      </div>
    );
  }

  const handlePaymentSuccess = (txnId: string) => {
    // Navigate to chat with a success context or show a toast
    navigate('/chat');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center text-gray-400 hover:text-white transition-colors group"
      >
        <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
        Back to Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Image & Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#0d1117] border border-[#30363d] rounded-3xl overflow-hidden shadow-2xl">
            <img src={account.imageUrl} alt={account.title} className="w-full aspect-video object-cover" />
          </div>
          
          <div className="bg-[#0d1117] border border-[#30363d] rounded-3xl p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="bg-indigo-600/20 text-indigo-400 text-xs font-bold uppercase px-3 py-1 rounded-full mb-2 inline-block">
                  {account.game}
                </span>
                <h1 className="text-3xl font-extrabold text-white heading-font">{account.title}</h1>
              </div>
              <div className="text-3xl font-black text-white px-6 py-3 bg-[#161b22] rounded-2xl border border-[#30363d]">
                ${account.price}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-[#30363d]">
              <InfoBox label="Rank" value={account.rank || 'N/A'} />
              <InfoBox label="Level" value={account.level?.toString() || 'N/A'} />
              <InfoBox label="Seller" value={account.seller} />
              <InfoBox label="Status" value="Verified" />
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Product Description</h2>
              <div className="text-gray-400 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
                {account.description}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Account Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {account.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center p-3 bg-[#161b22] rounded-xl border border-[#30363d] text-gray-300">
                    <ShieldCheck className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Actions & Safety */}
        <div className="space-y-6">
          <div className="bg-[#0d1117] border border-[#30363d] rounded-3xl p-6 sticky top-24 shadow-2xl space-y-6">
            <div className="flex items-center p-4 bg-green-500/10 rounded-2xl border border-green-500/20">
              <ShieldCheck className="w-6 h-6 text-green-500 mr-3" />
              <div>
                <p className="text-green-500 font-bold text-sm">Safe Transaction</p>
                <p className="text-[10px] text-green-500/70">Payment held in escrow until delivery.</p>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => setIsPaymentModalOpen(true)}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all flex items-center justify-center shadow-lg shadow-indigo-500/20 transform hover:-translate-y-0.5 active:scale-95"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Buy Now
              </button>
              <button 
                onClick={() => navigate('/chat')}
                className="w-full py-4 bg-[#161b22] border border-[#30363d] text-white hover:bg-[#21262d] font-bold rounded-xl transition-all flex items-center justify-center"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Contact Seller
              </button>
            </div>

            <div className="pt-6 border-t border-[#30363d] space-y-4">
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-widest">Buyer Protection</h3>
              <ul className="space-y-3">
                <SafetyItem text="24/7 Support mediation" />
                <SafetyItem text="Guaranteed account delivery" />
                <SafetyItem text="Secure payment processing" />
              </ul>
            </div>

            <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/20 flex items-start">
              <AlertCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-amber-500/80">Never share your password or payment details directly in chat. Always use Nexus Arena escrow.</p>
            </div>
          </div>
        </div>
      </div>

      <PaymentModal 
        account={account}
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

const InfoBox = ({ label, value }: { label: string; value: string }) => (
  <div className="text-center sm:text-left">
    <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1">{label}</p>
    <p className="text-sm font-bold text-white truncate">{value}</p>
  </div>
);

const SafetyItem = ({ text }: { text: string }) => (
  <li className="flex items-center text-xs text-gray-400">
    <span className="w-1 h-1 bg-indigo-500 rounded-full mr-2" />
    {text}
  </li>
);

export default AccountDetail;
