import React, { useState } from 'react';
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Sparkles,
  Receipt,
  RotateCcw,
  Printer,
  X,
  Package,
} from 'lucide-react';
import { UserState, ShopItem } from '../types';
import { initialShopItems } from '../data/shopData';
import { soundManager } from '../services/audio';
import { fireConfetti } from './ConfettiEffect';
import { AudioSpeakerButton } from './AudioSpeakerButton';

interface ShopTabProps {
  state: UserState;
  onPurchaseItems: (purchasedItems: Record<string, number>, starsBonus: number, badgeId?: string) => void;
}

interface PaidDenomination {
  id: string;
  value: number;
  isCoin: boolean;
}

export const ShopTab: React.FC<ShopTabProps> = ({ state, onPurchaseItems }) => {
  const { language, profile } = state;

  // Cart state: itemId -> quantity
  const [cart, setCart] = useState<Record<string, number>>({});
  // Selected/Active item for visual highlight
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  // Paid cash history (list of denominations clicked)
  const [paidCoins, setPaidCoins] = useState<PaidDenomination[]>([]);

  // Receipt Modal State
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [lastReceipt, setLastReceipt] = useState<{
    items: { item: ShopItem; qty: number; total: number }[];
    totalBill: number;
    paidAmount: number;
    changeAmount: number;
    date: string;
    receiptNo: string;
  } | null>(null);

  // Total Bill calculation
  const totalBill = Object.entries(cart).reduce((sum, [itemId, qty]) => {
    const item = initialShopItems.find((i) => i.id === itemId);
    const quantity = Number(qty);
    return sum + (item ? item.price * quantity : 0);
  }, 0);

  // Total Cash Tendered
  const totalPaid = paidCoins.reduce((sum, coin) => sum + coin.value, 0);

  // Change amount
  const changeToReturn = Math.max(0, totalPaid - totalBill);
  const remainingNeeded = Math.max(0, totalBill - totalPaid);

  // Add item to cart
  const handleAddToCart = (item: ShopItem) => {
    soundManager.playClickSound();
    setSelectedItemId(item.id);
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
  };

  // Remove single quantity
  const handleDecrement = (itemId: string) => {
    soundManager.playClickSound();
    setCart((prev) => {
      const current = prev[itemId] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  };

  // Remove item completely
  const handleRemoveItem = (itemId: string) => {
    soundManager.playClickSound();
    setCart((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  // Clear entire cart
  const handleClearCart = () => {
    soundManager.playClickSound();
    setCart({});
    setSelectedItemId(null);
  };

  // Add denomination to payment tray
  const handleAddMoney = (value: number, isCoin: boolean) => {
    soundManager.playCoinClink();
    const newEntry: PaidDenomination = {
      id: `${Date.now()}_${Math.random()}`,
      value,
      isCoin,
    };
    setPaidCoins((prev) => [...prev, newEntry]);
  };

  // Remove a single clicked paid coin/note
  const handleRemovePaidCoin = (id: string) => {
    soundManager.playClickSound();
    setPaidCoins((prev) => prev.filter((c) => c.id !== id));
  };

  // Clear all cash paid
  const handleClearCash = () => {
    soundManager.playClickSound();
    setPaidCoins([]);
  };

  // Quick: pay exact amount
  const handlePayExact = () => {
    if (totalBill <= 0) return;
    soundManager.playCoinClink();
    let remaining = totalBill;
    const denoms = [100, 50, 20, 10, 5, 2, 1];
    const generated: PaidDenomination[] = [];

    denoms.forEach((d) => {
      const count = Math.floor(remaining / d);
      for (let i = 0; i < count; i++) {
        generated.push({
          id: `${Date.now()}_${Math.random()}_${d}_${i}`,
          value: d,
          isCoin: d <= 5,
        });
      }
      remaining %= d;
    });

    setPaidCoins(generated);
  };

  // Currency breakdown for return change
  const getChangeBreakdown = (amount: number) => {
    if (amount <= 0) return [];
    const denominations = [100, 50, 20, 10, 5, 2, 1];
    let remaining = amount;
    const breakdown: { denom: number; count: number; isCoin: boolean }[] = [];

    denominations.forEach((d) => {
      const count = Math.floor(remaining / d);
      if (count > 0) {
        breakdown.push({ denom: d, count, isCoin: d <= 5 });
        remaining %= d;
      }
    });
    return breakdown;
  };

  // Complete checkout
  const handleCheckout = () => {
    if (totalBill <= 0 || totalPaid < totalBill) {
      soundManager.playErrorBuzz();
      return;
    }

    soundManager.playSuccessChime();
    fireConfetti();

    const itemsSummary = Object.entries(cart).map(([itemId, qty]) => {
      const item = initialShopItems.find((i) => i.id === itemId)!;
      const quantity = Number(qty);
      return {
        item,
        qty: quantity,
        total: item.price * quantity,
      };
    });

    const receiptData = {
      items: itemsSummary,
      totalBill,
      paidAmount: totalPaid,
      changeAmount: changeToReturn,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      receiptNo: `KMS-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    setLastReceipt(receiptData);
    setShowReceiptModal(true);

    // Reward stars & update profile inventory
    onPurchaseItems(cart, 20, 'shopkeeper_pro');
  };

  // Reset after receipt closed
  const handleFinishShopping = () => {
    setShowReceiptModal(false);
    setCart({});
    setPaidCoins([]);
    setSelectedItemId(null);
  };

  const totalCartItemCount: number = (Object.values(cart) as number[]).reduce(
    (sum: number, q: number) => sum + Number(q || 0),
    0
  );

  return (
    <div id="shop-market-view" className="space-y-6 pb-12 font-sans">
      {/* 1. Top Hero Banner (Matching Exact Layout & Theme) */}
      <div
        id="shop-hero-banner"
        className="p-5 sm:p-7 rounded-3xl bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#047857] text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden"
      >
        <div className="relative z-10 space-y-1.5 max-w-xl">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-[11px] font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>{language === 'kn' ? 'FLN ಗಣಿತ ಇಂಟರ್ಯಾಕ್ಟಿವ್ ಅಂಗಡಿ' : 'FLN MATH INTERACTIVE SHOP'}</span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
            <span>🏪</span>
            <span>{language === 'kn' ? 'ಮಕ್ಕಳ ಮಿನಿ ಸೂಪರ್‌ಮಾರ್ಕೆಟ್' : 'Kids Mini Supermarket'}</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-amber-100 font-semibold leading-relaxed">
            {language === 'kn'
              ? 'ವಸ್ತುಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ ಮತ್ತು ಭಾರತೀಯ ಕರೆನ್ಸಿ ನೋಟು-ನಾಣ್ಯಗಳಿಂದ ಬಿಲ್ ಪಾವತಿಸಿ!'
              : 'Pick items, add to cart & pay using Indian currency notes and coins!'}
          </p>
        </div>

        {/* Right Banner Widget: Cart Total Box */}
        <div className="relative z-10 w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3">
          <div className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 shadow-inner">
            <div className="w-11 h-11 rounded-xl bg-amber-400/30 border border-amber-300/40 flex items-center justify-center text-yellow-300 shrink-0">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-amber-100 font-bold">
                {language === 'kn' ? 'ಒಟ್ಟು ಬಿಲ್' : 'Cart Total'}
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white leading-none mt-0.5">
                ₹{totalBill}
              </div>
            </div>
          </div>

          <AudioSpeakerButton
            textToSpeak={
              language === 'kn'
                ? `ಮಕ್ಕಳ ಮಿನಿ ಸೂಪರ್‌ಮಾರ್ಕೆಟ್. ನಿಮ್ಮ ಕಾರ್ಟ್ ಬಿಲ್ ಮೊತ್ತ ₹${totalBill}.`
                : `Kids Mini Supermarket. Your current cart total is ₹${totalBill}. Pick items and pay using Indian currency notes and coins.`
            }
            language={language}
          />
        </div>
      </div>

      {/* 2. Main Shop Area (Left: Shelves, Right: Shopping Cart & Cash Register) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Shop Shelves (Tap to Buy) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Section Header */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">📦</span>
              <h3 className="text-base sm:text-lg font-black text-gray-900 tracking-tight">
                {language === 'kn' ? 'ಅಂಗಡಿ ಕಪಾಟುಗಳು (ಖರೀದಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ):' : 'Shop Shelves (Tap to Buy):'}
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs">
              {language === 'kn' ? `${initialShopItems.length} ವಸ್ತುಗಳು ಲಭ್ಯ` : `${initialShopItems.length} Items Available`}
            </span>
          </div>

          {/* 3-Column Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
            {initialShopItems.map((item) => {
              const inCartQty = cart[item.id] || 0;
              const isSelected = selectedItemId === item.id || inCartQty > 0;

              return (
                <div
                  key={item.id}
                  id={`shop-item-${item.id}`}
                  onClick={() => setSelectedItemId(item.id)}
                  className={`relative rounded-2xl bg-white p-3.5 sm:p-4 flex flex-col items-center justify-between text-center transition-all duration-200 cursor-pointer select-none group ${
                    isSelected
                      ? 'border-2 border-amber-400 ring-2 ring-amber-300 shadow-md scale-[1.01]'
                      : 'border-2 border-gray-100 hover:border-amber-300 hover:shadow-md'
                  }`}
                >
                  {/* Cart Quantity Badge */}
                  {inCartQty > 0 && (
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-white font-black text-[11px] shadow-xs animate-scale-up">
                      x{inCartQty}
                    </div>
                  )}

                  {/* 3D-styled Emoji Icon */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-4xl sm:text-5xl my-1.5 transform group-hover:scale-110 transition-transform duration-200">
                    {item.icon}
                  </div>

                  {/* Item Name */}
                  <div className="w-full">
                    <h4 className="font-black text-sm sm:text-base text-gray-900 line-clamp-1">
                      {language === 'kn' ? item.nameKn : item.nameEn}
                    </h4>
                  </div>

                  {/* Price Badge */}
                  <div className="my-2">
                    <span className="inline-block px-3.5 py-0.5 rounded-full bg-amber-100 text-amber-950 font-black text-xs sm:text-sm">
                      ₹{item.price}
                    </span>
                  </div>

                  {/* + Buy Button */}
                  <button
                    id={`btn-buy-${item.id}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(item);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-[#fffbeb] hover:bg-[#fef3c7] active:bg-[#fde68a] text-amber-950 font-black text-xs sm:text-sm border border-amber-200/80 transition-all active:scale-95 flex items-center justify-center gap-1 shadow-xs min-h-[38px]"
                  >
                    <Plus className="w-4 h-4 text-amber-700" />
                    <span>{language === 'kn' ? '+ ಖರೀದಿಸಿ' : '+ Buy'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Shopping Cart & Indian Currency Cash Register */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl border-2 border-gray-100 bg-white p-5 shadow-xs space-y-4">
            {/* Cart Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-xl">🛒</span>
                <h3 className="text-lg font-black text-gray-900">
                  {language === 'kn' ? 'ಶಾಪಿಂಗ್ ಕಾರ್ಟ್' : 'Shopping Cart'}
                </h3>
              </div>
              {totalCartItemCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearCart}
                  className="text-xs font-bold text-gray-400 hover:text-rose-600 flex items-center gap-1 transition-colors px-2 py-1 rounded-lg hover:bg-rose-50"
                  title="Clear Cart"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{language === 'kn' ? 'ಖಾಲಿ ಮಾಡಿ' : 'Clear'}</span>
                </button>
              )}
            </div>

            {/* Cart Items or Empty State */}
            {totalCartItemCount === 0 ? (
              <div className="py-8 px-4 text-center flex flex-col items-center justify-center space-y-2 text-slate-400">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl border border-slate-100">
                  🛒
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  {language === 'kn'
                    ? 'ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ. ಕಪಾಟಿನಿಂದ ವಸ್ತುಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ!'
                    : 'Cart is empty. Tap items to add!'}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {Object.entries(cart).map(([itemId, qty]) => {
                  const item = initialShopItems.find((i) => i.id === itemId);
                  if (!item) return null;
                  return (
                    <div
                      key={itemId}
                      className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xl shrink-0">{item.icon}</span>
                        <div className="min-w-0">
                          <h5 className="text-xs sm:text-sm font-black text-gray-900 truncate">
                            {language === 'kn' ? item.nameKn : item.nameEn}
                          </h5>
                          <span className="text-[11px] text-gray-500 font-semibold">
                            ₹{item.price} each
                          </span>
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex items-center bg-white rounded-lg border border-gray-200 shadow-xs">
                          <button
                            type="button"
                            onClick={() => handleDecrement(itemId)}
                            className="p-1 text-gray-600 hover:text-rose-600 hover:bg-gray-50 rounded-l-lg transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-black text-gray-900 min-w-[20px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAddToCart(item)}
                            className="p-1 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-xs sm:text-sm font-black text-amber-950 w-12 text-right">
                          ₹{item.price * Number(qty)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Total Bill Divider & Display */}
            <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
              <span className="text-sm sm:text-base font-bold text-gray-700">
                {language === 'kn' ? 'ಒಟ್ಟು ಬಿಲ್ (Total Bill):' : 'Total Bill:'}
              </span>
              <span className="text-2xl sm:text-3xl font-black text-orange-600 tracking-tight">
                ₹{totalBill}
              </span>
            </div>

            {/* Indian Currency Cash Register */}
            <div className="pt-3 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-black text-emerald-800 uppercase tracking-wider">
                  <span>💵</span>
                  <span>
                    {language === 'kn' ? 'ಹಣ ಪಾವತಿಸಿ (ನಾಣ್ಯ & ನೋಟುಗಳು):' : 'PAY MONEY (COINS & NOTES):'}
                  </span>
                </div>
                {totalPaid > 0 && (
                  <button
                    type="button"
                    onClick={handleClearCash}
                    className="text-[11px] font-bold text-gray-400 hover:text-rose-600 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{language === 'kn' ? 'ಹಣ ಮರುಹೊಂದಿಸಿ' : 'Clear Cash'}</span>
                  </button>
                )}
              </div>

              {/* Denominations Grid (Matching visual buttons from user screenshot) */}
              <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
                {/* ₹1 Coin */}
                <button
                  type="button"
                  onClick={() => handleAddMoney(1, true)}
                  className="p-2 rounded-xl bg-[#fef08a] hover:bg-[#fde047] active:bg-[#facc15] border border-[#facc15] text-[#713f12] font-black text-xs sm:text-sm flex flex-col items-center justify-center gap-0.5 shadow-xs active:scale-95 transition-all min-h-[48px]"
                >
                  <span>₹1</span>
                  <span className="text-[10px]">🪙</span>
                </button>

                {/* ₹2 Coin */}
                <button
                  type="button"
                  onClick={() => handleAddMoney(2, true)}
                  className="p-2 rounded-xl bg-[#bfdbfe] hover:bg-[#93c5fd] active:bg-[#60a5fa] border border-[#93c5fd] text-[#1e3a8a] font-black text-xs sm:text-sm flex flex-col items-center justify-center gap-0.5 shadow-xs active:scale-95 transition-all min-h-[48px]"
                >
                  <span>₹2</span>
                  <span className="text-[10px]">🪙</span>
                </button>

                {/* ₹5 Coin */}
                <button
                  type="button"
                  onClick={() => handleAddMoney(5, true)}
                  className="p-2 rounded-xl bg-[#fde047] hover:bg-[#eab308] active:bg-[#ca8a04] border border-[#eab308] text-[#713f12] font-black text-xs sm:text-sm flex flex-col items-center justify-center gap-0.5 shadow-xs active:scale-95 transition-all min-h-[48px]"
                >
                  <span>₹5</span>
                  <span className="text-[10px]">🪙</span>
                </button>

                {/* ₹10 Note */}
                <button
                  type="button"
                  onClick={() => handleAddMoney(10, false)}
                  className="p-2 rounded-xl bg-[#c2410c] hover:bg-[#9a3412] active:bg-[#7c2d12] border border-[#9a3412] text-white font-black text-xs sm:text-sm flex flex-col items-center justify-center gap-0.5 shadow-xs active:scale-95 transition-all min-h-[48px]"
                >
                  <span>₹10</span>
                  <span className="text-[10px]">💵</span>
                </button>

                {/* ₹20 Note */}
                <button
                  type="button"
                  onClick={() => handleAddMoney(20, false)}
                  className="p-2 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] active:bg-[#9a3412] border border-[#c2410c] text-white font-black text-xs sm:text-sm flex flex-col items-center justify-center gap-0.5 shadow-xs active:scale-95 transition-all min-h-[48px]"
                >
                  <span>₹20</span>
                  <span className="text-[10px]">💵</span>
                </button>

                {/* ₹50 Note */}
                <button
                  type="button"
                  onClick={() => handleAddMoney(50, false)}
                  className="p-2 rounded-xl bg-[#0891b2] hover:bg-[#0e7490] active:bg-[#155e75] border border-[#0e7490] text-white font-black text-xs sm:text-sm flex flex-col items-center justify-center gap-0.5 shadow-xs active:scale-95 transition-all min-h-[48px]"
                >
                  <span>₹50</span>
                  <span className="text-[10px]">💵</span>
                </button>

                {/* ₹100 Note */}
                <button
                  type="button"
                  onClick={() => handleAddMoney(100, false)}
                  className="p-2 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] active:bg-[#5b21b6] border border-[#6d28d9] text-white font-black text-xs sm:text-sm flex flex-col items-center justify-center gap-0.5 shadow-xs active:scale-95 transition-all min-h-[48px]"
                >
                  <span>₹100</span>
                  <span className="text-[10px]">💵</span>
                </button>

                {/* Quick Exact */}
                <button
                  type="button"
                  disabled={totalBill <= 0}
                  onClick={handlePayExact}
                  className={`p-2 rounded-xl border text-xs font-black flex flex-col items-center justify-center gap-0.5 shadow-xs active:scale-95 transition-all min-h-[48px] ${
                    totalBill > 0
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700 cursor-pointer'
                      : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                  }`}
                  title="Pay exact amount"
                >
                  <span>{language === 'kn' ? 'ನಿಖರ ಹಣ' : 'Exact'}</span>
                  <span className="text-[10px]">⚡</span>
                </button>
              </div>

              {/* Paid Cash Tray */}
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                  <span>{language === 'kn' ? 'ನೀವು ನೀಡಿದ ಹಣ:' : 'Money Tendered / Paid:'}</span>
                  <span className="text-sm font-black text-gray-900">₹{totalPaid}</span>
                </div>

                {/* Visual Chips of paid coins/notes */}
                {paidCoins.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 max-h-[70px] overflow-y-auto">
                    {paidCoins.map((coin) => (
                      <span
                        key={coin.id}
                        onClick={() => handleRemovePaidCoin(coin.id)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-black cursor-pointer shadow-2xs hover:opacity-80 transition-opacity ${
                          coin.value >= 50
                            ? 'bg-purple-100 text-purple-900 border border-purple-300'
                            : coin.value >= 10
                            ? 'bg-orange-100 text-orange-900 border border-orange-300'
                            : 'bg-yellow-100 text-yellow-900 border border-yellow-300'
                        }`}
                        title="Click to remove"
                      >
                        <span>{coin.isCoin ? '🪙' : '💵'}</span>
                        <span>₹{coin.value}</span>
                        <X className="w-3 h-3 ml-0.5 opacity-60" />
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-gray-400 italic">
                    {language === 'kn'
                      ? 'ಮೇಲಿನ ನೋಟು ಅಥವಾ ನಾಣ್ಯಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ಹಣ ನೀಡಿ.'
                      : 'Tap coin/note buttons above to tender money.'}
                  </p>
                )}

                {/* Financial Feedback Bar */}
                {totalBill > 0 && (
                  <div className="pt-2 border-t border-slate-200">
                    {totalPaid === 0 ? (
                      <div className="text-xs font-semibold text-amber-800 bg-amber-50 p-2 rounded-xl border border-amber-200 flex items-center gap-2">
                        <span>💡</span>
                        <span>
                          {language === 'kn'
                            ? `ಬಿಲ್ ಪಾವತಿಸಲು ₹${totalBill} ಮೌಲ್ಯದ ನಾಣ್ಯ/ನೋಟುಗಳನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.`
                            : `Tap notes/coins to pay the ₹${totalBill} bill.`}
                        </span>
                      </div>
                    ) : totalPaid < totalBill ? (
                      <div className="text-xs font-bold text-rose-800 bg-rose-50 p-2 rounded-xl border border-rose-200 flex items-center justify-between">
                        <span>{language === 'kn' ? 'ಇನ್ನೂ ಬೇಕಾದ ಹಣ:' : 'Remaining Needed:'}</span>
                        <span className="font-black text-rose-900">₹{remainingNeeded}</span>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="text-xs font-bold text-emerald-900 bg-emerald-50 p-2.5 rounded-xl border border-emerald-300 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>{language === 'kn' ? 'ವಾಪಸ್ ಬರುವ ಚಿಲ್ಲರೆ:' : 'Change to Return:'}</span>
                          </div>
                          <span className="font-black text-emerald-900 text-sm">₹{changeToReturn}</span>
                        </div>

                        {/* Breakdown of Change notes */}
                        {changeToReturn > 0 && (
                          <div className="p-2 rounded-xl bg-white border border-emerald-200 text-[11px] text-emerald-950 font-medium">
                            <span className="font-bold">
                              {language === 'kn' ? 'ಚಿಲ್ಲರೆ ನಾಣ್ಯ/ನೋಟುಗಳ ವಿವರ:' : 'Change breakdown: '}
                            </span>
                            {getChangeBreakdown(changeToReturn).map((item, idx) => (
                              <span key={idx} className="ml-1.5 font-bold inline-block">
                                {item.count} × {item.isCoin ? '🪙' : '💵'} ₹{item.denom}
                                {idx < getChangeBreakdown(changeToReturn).length - 1 ? ',' : ''}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Checkout / Pay Button */}
              <button
                id="btn-complete-checkout"
                type="button"
                disabled={totalBill === 0 || totalPaid < totalBill}
                onClick={handleCheckout}
                className={`w-full py-3 px-4 rounded-2xl font-black text-sm shadow-md flex items-center justify-center gap-2 transition-all min-h-[48px] ${
                  totalBill > 0 && totalPaid >= totalBill
                    ? 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-emerald-600/25 active:scale-95 cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Receipt className="w-4 h-4" />
                <span>
                  {language === 'kn'
                    ? 'ಬಿಲ್ ಪಾವತಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ 🧾 (+20 ⭐️)'
                    : 'Complete Checkout & Print Bill 🧾 (+20 ⭐️)'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Official Supermarket Receipt Modal */}
      {showReceiptModal && lastReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 border-2 border-amber-200 space-y-4 max-h-[90vh] overflow-y-auto">
            {/* Receipt Header */}
            <div className="text-center space-y-1 pb-3 border-b-2 border-dashed border-gray-200">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto text-2xl shadow-xs">
                🏪
              </div>
              <h3 className="text-lg font-black text-gray-900 uppercase tracking-wide">
                {language === 'kn' ? 'ಮಕ್ಕಳ ಮಿನಿ ಸೂಪರ್‌ಮಾರ್ಕೆಟ್' : 'Kids Mini Supermarket'}
              </h3>
              <p className="text-xs text-gray-500 font-semibold">
                {language === 'kn' ? 'ಗಣಿತ FLN ದೈನಂದಿನ ಹಣಕಾಸು ಕಲಿಕೆ' : 'FLN Math Everyday Financial Literacy'}
              </p>
              <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono pt-1">
                <span>Receipt: {lastReceipt.receiptNo}</span>
                <span>{lastReceipt.date}</span>
              </div>
            </div>

            {/* Customer Info */}
            <div className="flex items-center justify-between text-xs font-semibold text-gray-700 bg-amber-50/60 p-2.5 rounded-xl">
              <span>Customer: <strong className="text-gray-900">{profile.name}</strong></span>
              <span>School: <strong className="text-gray-900">{profile.schoolName}</strong></span>
            </div>

            {/* Itemized Table */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-black uppercase text-gray-400 pb-1 border-b border-gray-100">
                <span>Item</span>
                <span>Qty x Price</span>
                <span>Total</span>
              </div>

              {lastReceipt.items.map((entry, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-medium text-gray-800">
                  <span className="flex items-center gap-1.5">
                    <span>{entry.item.icon}</span>
                    <span className="font-bold">
                      {language === 'kn' ? entry.item.nameKn : entry.item.nameEn}
                    </span>
                  </span>
                  <span className="text-gray-500 font-mono text-[11px]">
                    {entry.qty} × ₹{entry.item.price}
                  </span>
                  <span className="font-bold font-mono">₹{entry.total}</span>
                </div>
              ))}
            </div>

            {/* Financial Totals */}
            <div className="space-y-1.5 pt-3 border-t-2 border-dashed border-gray-200 text-xs">
              <div className="flex justify-between font-bold text-gray-700">
                <span>Total Bill Amount:</span>
                <span className="text-sm font-black text-gray-900 font-mono">₹{lastReceipt.totalBill}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-700">
                <span>Cash Tendered:</span>
                <span className="font-black text-gray-900 font-mono">₹{lastReceipt.paidAmount}</span>
              </div>
              <div className="flex justify-between font-black text-emerald-700 bg-emerald-50 p-2 rounded-xl">
                <span>Change Returned:</span>
                <span className="text-base font-black font-mono">₹{lastReceipt.changeAmount}</span>
              </div>
            </div>

            {/* Rewards Notice */}
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-xs font-black text-amber-900">
                <span>🎉</span>
                <span>{language === 'kn' ? '+20 ನಕ್ಷತ್ರಗಳು & XP ಗಳಿಸಲಾಗಿದೆ!' : '+20 Stars & XP Earned!'}</span>
              </div>
              <p className="text-[11px] text-amber-800 font-medium">
                {language === 'kn'
                  ? 'ನಿಮ್ಮ ಶಾಲಾ ಬ್ಯಾಗ್‌ಗೆ ಖರೀದಿಸಿದ ವಸ್ತುಗಳು ಸೇರ್ಪಡೆಯಾಗಿವೆ!'
                  : 'Items have been added to your backpack inventory!'}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-2.5 px-3 rounded-xl border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{language === 'kn' ? 'ರಶೀದಿ ಮುದ್ರಿಸಿ' : 'Print Receipt'}</span>
              </button>
              <button
                type="button"
                onClick={handleFinishShopping}
                className="flex-1 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-amber-500/20"
              >
                <Package className="w-3.5 h-3.5" />
                <span>{language === 'kn' ? 'ಮತ್ತೆ ಖರೀದಿಸಿ' : 'Shop Again'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
