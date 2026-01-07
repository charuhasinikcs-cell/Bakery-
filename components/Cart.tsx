
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#FFF9F5] shadow-2xl flex flex-col">
        <div className="p-6 border-b border-[#F5E1D2] flex justify-between items-center bg-white">
          <h2 className="text-2xl font-bold text-[#5D4037] serif">Your Bag</h2>
          <button onClick={onClose} className="p-2 hover:bg-[#F5E1D2] rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🥐</div>
              <p className="text-[#8D6E63] text-lg">Your bag is empty. Time to get some treats!</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 items-center animate-fade-in">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-2xl" />
                <div className="flex-1">
                  <h4 className="font-bold text-[#5D4037]">{item.name}</h4>
                  <p className="text-[#8D6E63] text-sm">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-lg bg-[#F5E1D2] flex items-center justify-center text-[#5D4037]"
                    >
                      -
                    </button>
                    <span className="font-semibold text-[#5D4037]">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-lg bg-[#F5E1D2] flex items-center justify-center text-[#5D4037]"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#5D4037]">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#F5E1D2] bg-white space-y-4">
            <div className="flex justify-between items-center text-xl font-bold text-[#5D4037]">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full py-4 bg-[#A1887F] hover:bg-[#8D6E63] text-white font-bold rounded-2xl transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
            >
              Order via WhatsApp
            </button>
            <p className="text-center text-xs text-[#8D6E63]">
              * Orders are confirmed manually via WhatsApp
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
