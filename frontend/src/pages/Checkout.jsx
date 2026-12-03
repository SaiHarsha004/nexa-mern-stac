import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { orderService } from '../services/orderService';
import { Button } from '../components/Button';
import { CreditCard, Truck, Receipt, Lock, Banknote, Smartphone } from 'lucide-react';
import { toast } from 'react-toastify';

const steps = [
  { id: 1, label: 'Shipping', icon: Truck },
  { id: 2, label: 'Payment', icon: CreditCard },
  { id: 3, label: 'Review', icon: Receipt },
];

export const Checkout = () => {
  const { cart, cartTotal, discountAmount, discountedTotal, coupon, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState(null);

  const [address, setAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Stripe');
  const [cardDetails, setCardDetails] = useState({ name: '', number: '', expiry: '', cvc: '' });
  const [upiId, setUpiId] = useState('');

  const shippingPrice = discountedTotal >= 100 || discountedTotal === 0 ? 0 : 10;
  const taxPrice = Number((discountedTotal * 0.05).toFixed(2));
  const totalPrice = Number((discountedTotal + shippingPrice + taxPrice).toFixed(2));

  if (!user && currentStep !== 4) {
    return (
      <div className="max-w-lg mx-auto py-20 px-4 text-center">
        <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-14 h-14 bg-neutral-100 text-neutral-900 rounded-full flex items-center justify-center mx-auto mb-5">
            <Lock size={24} aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-text-main mb-2">Sign in to Checkout</h1>
          <p className="text-slate-600 text-sm mb-6">
            Please sign in to your Nexa account so your order is linked to your order history.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button type="button" onClick={() => navigate('/login?redirect=/checkout')}>
              Sign In
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate('/register')}>
              Create Account
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0 && currentStep !== 4) {
    return (
      <div className="py-20 px-4 text-center">
        <h1 className="text-2xl font-heading font-medium mb-4">Your cart is empty</h1>
        <Button type="button" onClick={() => navigate('/products')}>Return to Shop</Button>
      </div>
    );
  }

  const handleNextStep = (e) => {
    e.preventDefault();
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handlePlaceOrder = async () => {
    setSubmitting(true);
    try {
      const orderItems = cart.map((item) => ({
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price,
        product: item.product,
        variantSelected: item.variantSelected,
      }));

      const res = await orderService.createOrder({
        orderItems,
        shippingAddress: address,
        paymentMethod,
        taxPrice,
        shippingPrice,
        totalPrice,
      });

      setPlacedOrderId(res.order?._id || null);
      toast.success('Order placed successfully!');
      clearCart(true);
      setCurrentStep(4);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  if (currentStep === 4) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4">
        <div className="text-center bg-white p-8 sm:p-12 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Truck size={36} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-heading font-bold text-text-main mb-3">Thank you for your order!</h1>
          {placedOrderId && (
            <p className="text-xs font-mono bg-slate-100 text-slate-700 inline-block px-3 py-1 rounded-full mb-4">
              Order ID: {placedOrderId}
            </p>
          )}
          <p className="text-slate-600 mb-8 font-body text-sm">
            We’ve received your order and saved it to your account. You can track its status anytime under My Orders.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button type="button" onClick={() => navigate('/profile')}>View My Orders</Button>
            <Button type="button" variant="outline" onClick={() => navigate('/products')}>Continue Shopping</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <h1 className="sr-only">Checkout</h1>

      {/* Stepper */}
      <nav aria-label="Checkout progress" className="mb-10 max-w-xl mx-auto">
        <ol className="flex justify-between relative">
          <div className="absolute top-6 left-[16%] right-[16%] h-0.5 bg-slate-200 -z-10" aria-hidden="true" />
          {steps.map((step) => {
            const active = currentStep === step.id;
            const completed = currentStep > step.id;
            return (
              <li
                key={step.id}
                aria-current={active ? 'step' : undefined}
                className={`flex flex-col items-center w-1/3 ${active || completed ? 'text-black' : 'text-slate-400'}`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-white mb-2 transition-colors ${
                    active || completed ? 'bg-black text-white shadow-md' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <step.icon size={18} aria-hidden="true" />
                </div>
                <span className="text-sm font-semibold font-heading px-2">{step.label}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10">
        {/* Left: Form Area */}
        <div className="w-full flex-1 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
          {currentStep === 1 && (
            <form onSubmit={handleNextStep}>
              <h2 className="text-xl font-heading font-bold mb-6 text-slate-900">Shipping Address</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="checkout-address" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Street Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="checkout-address"
                    name="address"
                    type="text"
                    required
                    autoComplete="street-address"
                    value={address.address}
                    onChange={(e) => setAddress({ ...address, address: e.target.value })}
                    placeholder="123 Market Street, Apt 4B"
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkout-city" className="block text-sm font-medium text-slate-700 mb-1.5">
                      City <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="checkout-city"
                      name="city"
                      type="text"
                      required
                      autoComplete="address-level2"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      placeholder="San Francisco"
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-postal" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Postal Code <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="checkout-postal"
                      name="postalCode"
                      type="text"
                      required
                      autoComplete="postal-code"
                      value={address.postalCode}
                      onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                      placeholder="94105"
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="checkout-country" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Country <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="checkout-country"
                    name="country"
                    type="text"
                    required
                    autoComplete="country-name"
                    value={address.country}
                    onChange={(e) => setAddress({ ...address, country: e.target.value })}
                    placeholder="United States"
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full mt-8">Continue to Payment</Button>
            </form>
          )}

          {currentStep === 2 && (
            <form onSubmit={handleNextStep}>
              <h2 className="text-xl font-heading font-bold mb-6 text-slate-900">Payment Method</h2>
              <div className="space-y-4">
                <label className={`block border p-4 rounded-xl cursor-pointer transition-colors ${paymentMethod === 'Stripe' ? 'border-black bg-slate-50/70' : 'border-slate-200'}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="Stripe"
                      checked={paymentMethod === 'Stripe'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 accent-black"
                    />
                    <CreditCard size={18} className="text-slate-700" aria-hidden="true" />
                    <span className="font-medium text-text-main">Credit / Debit Card (Stripe)</span>
                  </div>
                  {paymentMethod === 'Stripe' && (
                    <div className="mt-4 pt-4 border-t border-slate-200 space-y-3">
                      <div>
                        <label htmlFor="cc-name" className="block text-xs font-medium text-slate-600 mb-1">Name on Card</label>
                        <input
                          id="cc-name"
                          type="text"
                          autoComplete="cc-name"
                          value={cardDetails.name}
                          onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="cc-number" className="block text-xs font-medium text-slate-600 mb-1">Card Number</label>
                        <input
                          id="cc-number"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          value={cardDetails.number}
                          onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                          placeholder="4242 •••• •••• 4242"
                          className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="cc-exp" className="block text-xs font-medium text-slate-600 mb-1">Expiry (MM/YY)</label>
                          <input
                            id="cc-exp"
                            type="text"
                            autoComplete="cc-exp"
                            value={cardDetails.expiry}
                            onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                            placeholder="12/28"
                            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="cc-csc" className="block text-xs font-medium text-slate-600 mb-1">CVC</label>
                          <input
                            id="cc-csc"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            value={cardDetails.cvc}
                            onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })}
                            placeholder="123"
                            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </label>

                <label className={`block border p-4 rounded-xl cursor-pointer transition-colors ${paymentMethod === 'Razorpay' ? 'border-black bg-slate-50/70' : 'border-slate-200'}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="Razorpay"
                      checked={paymentMethod === 'Razorpay'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 accent-black"
                    />
                    <Smartphone size={18} className="text-slate-700" aria-hidden="true" />
                    <span className="font-medium text-text-main">UPI / Wallets (Razorpay)</span>
                  </div>
                  {paymentMethod === 'Razorpay' && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <label htmlFor="upi-id" className="block text-xs font-medium text-slate-600 mb-1">UPI ID</label>
                      <input
                        id="upi-id"
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="username@upi"
                        className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      />
                    </div>
                  )}
                </label>

                <label className={`block border p-4 rounded-xl cursor-pointer transition-colors ${paymentMethod === 'Cash' ? 'border-black bg-slate-50/70' : 'border-slate-200'}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="Cash"
                      checked={paymentMethod === 'Cash'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 accent-black"
                    />
                    <Banknote size={18} className="text-slate-700" aria-hidden="true" />
                    <span className="font-medium text-text-main">Cash on Delivery</span>
                  </div>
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
              <h2 className="text-xl font-heading font-bold mb-6 text-slate-900">Review Your Order</h2>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70 mb-4 flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-semibold text-sm text-text-main mb-1">Shipping Address</h3>
                  <p className="text-slate-600 text-sm">
                    {address.address}, {address.city}, {address.postalCode}, {address.country}
                  </p>
                </div>
                <button type="button" onClick={() => setCurrentStep(1)} className="text-xs font-semibold text-black hover:underline shrink-0">
                  Edit
                </button>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70 mb-8 flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-semibold text-sm text-text-main mb-1">Payment Method</h3>
                  <p className="text-slate-600 text-sm">{paymentMethod}</p>
                </div>
                <button type="button" onClick={() => setCurrentStep(2)} className="text-xs font-semibold text-black hover:underline shrink-0">
                  Edit
                </button>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => setCurrentStep(2)} className="flex-1">Back</Button>
                <Button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={submitting}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  {submitting ? 'Placing Order...' : `Place Order ($${totalPrice.toFixed(2)})`}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <aside aria-label="Order summary" className="w-full lg:w-[380px] shrink-0">
          <div className="bg-slate-950 text-white p-6 rounded-2xl shadow-xl sticky top-24">
            <h2 className="text-lg font-heading font-bold mb-4 text-white">Order Summary</h2>
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product} className="flex gap-3 items-center">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1 shrink-0 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1 text-slate-100">{item.name}</p>
                    <p className="text-xs text-slate-400">Qty: {item.qty}</p>
                  </div>
                  <div className="font-semibold text-sm text-white shrink-0">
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
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({coupon?.code})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shippingPrice === 0 ? 'Free' : `$${shippingPrice.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (5%)</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-slate-800 mt-4 pt-4 flex justify-between items-center">
              <span className="font-semibold text-lg font-heading text-white">Total</span>
              <span className="font-bold text-2xl text-white">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
