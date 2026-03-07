import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/Button';
import { CreditCard, Truck, Receipt } from 'lucide-react';
import { toast } from 'react-toastify';

const steps = [
  { id: 1, label: 'Shipping', icon: Truck },
  { id: 2, label: 'Payment', icon: CreditCard },
  { id: 3, label: 'Review', icon: Receipt },
];

export const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  // Form states
  const [address, setAddress] = useState({ address: '', city: '', postalCode: '', country: '' });
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');

  if (cart.length === 0 && currentStep !== 4) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-heading font-medium mb-4">Your cart is empty</h2>
        <Button onClick={() => navigate('/')}>Return to Shop</Button>
      </div>
    );
  }

  const handleNextStep = (e) => {
    e.preventDefault();
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handlePlaceOrder = async () => {
    // Mock API call
    toast.success('Order placed successfully!');
    clearCart();
    setCurrentStep(4);
  };

  if (currentStep === 4) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center bg-surface p-12 rounded-2xl border border-slate-100 mt-12">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Truck size={40} />
        </div>
        <h2 className="text-3xl font-heading font-bold text-text-main mb-4">Thank you for your order!</h2>
        <p className="text-slate-500 mb-8 font-body">
          We've received your order and will contact you as soon as your package is shipped. You can find your purchase information in your account.
        </p>
        <Button onClick={() => navigate('/')}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      {/* Stepper */}
      <div className="flex justify-center mb-12 relative max-w-2xl mx-auto">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -z-10 -translate-y-1/2 rounded max-w-[80%] mx-auto"></div>
        {steps.map((step, idx) => (
          <div key={step.id} className={`flex flex-col items-center w-1/3 ${currentStep >= step.id ? 'text-primary' : 'text-slate-400'}`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-white mb-2 transition-colors ${
              currentStep === step.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 
              currentStep > step.id ? 'bg-primary border-primary text-white' : 'bg-slate-200 text-slate-500'
            }`}>
              <step.icon size={20} />
            </div>
            <span className="text-sm font-semibold font-heading bg-surface px-2">{step.label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Form Area */}
        <div className="flex-1 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
          {currentStep === 1 && (
            <form onSubmit={handleNextStep}>
              <h2 className="text-xl font-heading font-bold mb-6">Shipping Address</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                  <input required value={address.address} onChange={e => setAddress({...address, address: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                    <input required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Postal Code</label>
                    <input required value={address.postalCode} onChange={e => setAddress({...address, postalCode: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                  <input required value={address.country} onChange={e => setAddress({...address, country: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <Button type="submit" className="w-full mt-8">Continue to Payment</Button>
            </form>
          )}

          {currentStep === 2 && (
            <form onSubmit={handleNextStep}>
              <h2 className="text-xl font-heading font-bold mb-6">Payment Method</h2>
              <div className="space-y-4 shadow-sm border border-slate-200 p-4 rounded-xl">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="radio" name="payment" value="Credit Card"
                    checked={paymentMethod === 'Credit Card'} onChange={e => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="font-medium text-text-main">Credit Card (Stripe)</span>
                </label>
              </div>
              <div className="space-y-4 shadow-sm border border-slate-200 p-4 rounded-xl mt-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="radio" name="payment" value="UPI"
                    checked={paymentMethod === 'UPI'} onChange={e => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="font-medium text-text-main">UPI / Wallets (Razorpay)</span>
                </label>
              </div>
              <div className="flex gap-4 mt-8">
                <Button type="button" variant="outline" onClick={() => setCurrentStep(1)} className="flex-1">Back</Button>
                <Button type="submit" className="flex-1">Review Order</Button>
              </div>
            </form>
          )}

          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-heading font-bold mb-6">Review Your Order</h2>
              
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 mb-6">
                <h3 className="font-semibold text-text-main mb-2">Shipping</h3>
                <p className="text-slate-600 text-sm font-body">{address.address}, {address.city}, {address.postalCode}, {address.country}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 mb-8">
                <h3 className="font-semibold text-text-main mb-2">Payment Method</h3>
                <p className="text-slate-600 text-sm font-body">{paymentMethod}</p>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => setCurrentStep(2)} className="flex-1">Back</Button>
                <Button onClick={handlePlaceOrder} className="flex-1 bg-emerald-600 hover:bg-emerald-700 border-none">Place Order</Button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="w-full lg:w-96">
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl sticky top-24">
            <h3 className="text-lg font-heading font-bold mb-4">Order Summary</h3>
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {cart.map(item => (
                <div key={item.product} className="flex gap-3 items-center">
                  <div className="w-12 h-12 bg-white rounded flex items-center justify-center p-1 shrink-0">
                    <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                     <p className="text-sm font-medium line-clamp-1 text-slate-200">{item.name}</p>
                     <p className="text-xs text-slate-400">Qty: {item.qty}</p>
                  </div>
                  <div className="font-semibold text-sm">
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-2 border-t border-slate-800 pt-4 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (5%)</span>
                <span>${(cartTotal * 0.05).toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-slate-800 mt-4 pt-4 flex justify-between items-center">
              <span className="font-semibold text-lg font-heading">Total</span>
              <span className="font-bold text-xl text-primary">${(cartTotal * 1.05).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
