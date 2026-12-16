import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { INITIAL_TREASURY_CARDS } from '../../data/initialData';
import { 
  CreditCard, 
  DollarSign, 
  TrendingDown, 
  TrendingUp, 
  Plus, 
  CheckCircle, 
  AlertCircle, 
  Shield, 
  RefreshCw,
  ExternalLink,
  Lock
} from 'lucide-react';
import { TreasuryCard } from '../../types';

export const MediaBuyTreasuryView: React.FC = () => {
  const { showToast } = useApp();
  const [cards, setCards] = useState<TreasuryCard[]>(INITIAL_TREASURY_CARDS);
  const [receivedBDT, setReceivedBDT] = useState<number>(418189);
  const [spentBDT, setSpentBDT] = useState<number>(414144);

  const remainingBDT = receivedBDT - spentBDT;

  const handleTopUp = (bankName: string) => {
    showToast(`Ad funds requisition requested for ${bankName}`, 'info');
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif-title text-2xl sm:text-3xl text-stone-900 font-semibold tracking-tight">
              Media Buy Treasury & Ad Card Vault
            </h1>
            <span className="bg-[#EAF856] text-black px-2.5 py-0.5 rounded-full text-xs font-mono font-bold">
              MULTI-CURRENCY
            </span>
          </div>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Meta, Google, and TikTok ad accounts treasury reconciliation for agency retainers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setReceivedBDT((prev) => prev + 50000);
              showToast('Added 50,000 BDT client ad deposit', 'success');
            }}
            className="px-4 py-2 bg-[#EAF856] hover:bg-[#d8e645] text-black font-bold text-xs rounded-full shadow-xs flex items-center gap-1.5 transition-transform hover:scale-102 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Deposit Ad Funds</span>
          </button>
        </div>
      </div>

      {/* Treasury Ribbon Banner */}
      <div className="bg-[#1E1E1E] text-white rounded-[28px] p-6 border border-stone-800 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-800 text-xs">
          <div className="flex items-center gap-2 text-stone-300">
            <Shield className="w-4 h-4 text-[#EAF856]" />
            <span className="font-semibold text-stone-200">Ad Spending Central Ledger</span>
          </div>
          <span className="font-mono text-[11px] text-stone-400">
            LAST SYNCED: REAL-TIME SECURE VAULT
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5">
          {/* Total Received */}
          <div className="space-y-1">
            <span className="text-xs text-stone-400 font-medium">Total Client Funds Received</span>
            <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-mono">
              BDT {receivedBDT.toLocaleString()}
            </div>
            <p className="text-xs text-stone-400">Equiv. USD ~$3,500.00</p>
          </div>

          {/* Total Spent */}
          <div className="space-y-1">
            <span className="text-xs text-stone-400 font-medium">Total Ad Spend Disbursed</span>
            <div className="text-2xl sm:text-3xl font-bold text-amber-400 tracking-tight font-mono">
              BDT {spentBDT.toLocaleString()}
            </div>
            <p className="text-xs text-stone-400">Equiv. USD ~$3,465.00</p>
          </div>

          {/* Remaining Balance */}
          <div className="space-y-1">
            <span className="text-xs text-stone-400 font-medium">Float / Remaining Balance</span>
            <div className="text-2xl sm:text-3xl font-bold text-[#EAF856] tracking-tight font-mono">
              BDT {remainingBDT.toLocaleString()}
            </div>
            <p className="text-xs text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Healthy Liquidity Ratio</span>
            </p>
          </div>
        </div>
      </div>

      {/* Visual Masked Credit Cards */}
      <div className="space-y-3">
        <h2 className="font-serif-title text-xl text-stone-900 font-semibold px-1">
          Active Ad Spending Cards
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card) => {
            const usagePercent = Math.round((card.spentBDT / card.limitBDT) * 100);

            return (
              <div
                key={card.id}
                className="bg-[#242424] text-white rounded-[28px] p-5 border border-stone-700 shadow-xl flex flex-col justify-between min-h-[220px] relative overflow-hidden"
              >
                {/* Decorative chip and shine */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-6 rounded-md bg-amber-400/90 border border-amber-300 shadow-2xs" />
                    <span className="text-xs font-semibold text-stone-200">{card.bankName}</span>
                  </div>
                  <Lock className="w-3.5 h-3.5 text-stone-400" />
                </div>

                <div className="my-4 space-y-1">
                  <span className="text-[11px] text-stone-400 uppercase tracking-widest block">
                    {card.cardType}
                  </span>
                  <p className="font-mono text-lg tracking-widest text-stone-100 font-semibold">
                    {card.maskedNumber}
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-[11px] text-stone-400">
                    <span>Limit: {card.limitBDT.toLocaleString()} BDT</span>
                    <span className={usagePercent > 90 ? 'text-red-400 font-bold' : 'text-stone-300'}>
                      {usagePercent}% Used
                    </span>
                  </div>

                  <div className="h-2 bg-stone-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        usagePercent > 90 ? 'bg-red-500' : 'bg-[#EAF856]'
                      }`}
                      style={{ width: `${Math.min(100, usagePercent)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-800 text-[10px] text-stone-400">
                    <span>HOLDER: {card.holderName}</span>
                    <span>EXP: {card.expiry}</span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    onClick={() => handleTopUp(card.bankName)}
                    className="w-full py-1.5 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3 text-[#EAF856]" />
                    <span>Request Balance Extension</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
