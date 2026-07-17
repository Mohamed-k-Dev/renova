import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle, Truck, Info, ShoppingBag, User, Phone, 
  MapPin, Building, Mail, ArrowLeft, ShieldCheck, RefreshCw 
} from 'lucide-react';
import { CartItem, Order } from '../types';

interface CheckoutViewProps {
  cart: CartItem[];
  cartSubtotal: number;
  onBackToCart: () => void;
  onPlaceOrder: (order: Order) => void;
  onOrderSuccess: () => void;
}

export default function CheckoutView({ cart, cartSubtotal, onBackToCart, onPlaceOrder, onOrderSuccess }: CheckoutViewProps) {
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    notes: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address || !formData.city) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API order placement
    setTimeout(() => {
      const generatedId = 'ECC-' + Math.floor(100000 + Math.random() * 900000);
      const newOrder: Order = {
        id: generatedId,
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        notes: formData.notes,
        items: [...cart],
        subtotal: cartSubtotal,
        status: 'pending',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      
      onPlaceOrder(newOrder);
      setIsSubmitting(false);
      setIsOrdered(true);
      setOrderId(generatedId);
    }, 1500);
  };

  if (isOrdered) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center" id="order-success-screen">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="bg-brand-card rounded-3xl p-10 border border-brand-border shadow-md space-y-6"
        >
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 shadow-sm animate-pulse">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-brand-dark">
              Order Confirmed!
            </h1>
            <p className="text-sm text-brand-muted font-sans">
              Thank you for choosing EcoCycle. Your circular investment is registered successfully.
            </p>
          </div>

          <div className="bg-brand-bg p-6 rounded-2xl text-left border border-brand-border divide-y divide-brand-border/60 text-xs md:text-sm font-sans space-y-4">
            <div className="flex justify-between pb-3">
              <span className="text-brand-muted">Order ID:</span>
              <span className="font-mono font-bold text-brand-dark">{orderId}</span>
            </div>
            
            <div className="pt-3 pb-3">
              <div className="text-brand-muted mb-2 font-semibold">Shipping Details:</div>
              <div className="text-brand-dark space-y-1">
                <p className="font-semibold">{formData.fullName}</p>
                <p>{formData.address}, {formData.city}</p>
                <p>Phone: {formData.phone}</p>
                {formData.email && <p>Email: {formData.email}</p>}
              </div>
            </div>

            <div className="pt-3 pb-3 flex justify-between">
              <span className="text-brand-muted">Payment Status:</span>
              <span className="text-primary font-bold">Pay on Delivery (COD)</span>
            </div>

            <div className="pt-3 flex justify-between font-display text-base font-extrabold text-brand-dark">
              <span>Amount to Pay:</span>
              <span>${cartSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
          </div>

          {/* Payment Notice Box */}
          <div className="p-4 rounded-xl bg-amber-500/5 text-amber-200 text-xs md:text-sm text-left border border-amber-500/20 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-400">Payment instructions:</p>
              <p className="mt-1 font-sans text-brand-muted leading-relaxed">
                Our shipping company partner will contact you via phone shortly before delivery. Please prepare the exact amount of <span className="font-bold text-brand-dark">${cartSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span> to pay the carrier in cash upon receiving your package.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onOrderSuccess();
            }}
            className="px-8 py-3 bg-primary text-white rounded-xl font-display text-xs font-bold shadow-md hover:bg-primary-dark transition-all cursor-pointer"
          >
            Return to Homepage
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-12" id="checkout-view-container">
      {/* Back button */}
      <button 
        onClick={onBackToCart}
        className="mb-8 flex items-center gap-2 text-brand-muted hover:text-primary transition-colors text-xs font-semibold cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Shopping Cart
      </button>

      <h1 className="font-display text-3xl font-extrabold text-brand-dark mb-2">
        Secure Checkout
      </h1>
      <p className="font-sans text-brand-muted text-sm mb-10">
        Fill in your delivery details. No upfront payment card is required.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT: Shipping Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-brand-card rounded-2xl p-6 md:p-8 border border-brand-border shadow-2xs space-y-6">
          <h2 className="font-display text-lg font-bold text-brand-dark pb-3 border-b border-brand-border flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Shipping & Delivery Address
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="fullName" className="block text-xs font-bold text-brand-muted uppercase tracking-wider">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-brand-muted/70 absolute left-3 top-3.5" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full bg-brand-bg border border-brand-border rounded-xl pl-10 pr-4 py-3 text-xs md:text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="block text-xs font-bold text-brand-muted uppercase tracking-wider">
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-brand-muted/70 absolute left-3 top-3.5" />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-brand-bg border border-brand-border rounded-xl pl-10 pr-4 py-3 text-xs md:text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold text-brand-muted uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-brand-muted/70 absolute left-3 top-3.5" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com (for updates)"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-brand-bg border border-brand-border rounded-xl pl-10 pr-4 py-3 text-xs md:text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>

            {/* City */}
            <div className="space-y-1.5">
              <label htmlFor="city" className="block text-xs font-bold text-brand-muted uppercase tracking-wider">
                City / Region <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-brand-muted/70 absolute left-3 top-3.5" />
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  placeholder="New York"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full bg-brand-bg border border-brand-border rounded-xl pl-10 pr-4 py-3 text-xs md:text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>
          </div>

          {/* Full Shipping Address */}
          <div className="space-y-1.5">
            <label htmlFor="address" className="block text-xs font-bold text-brand-muted uppercase tracking-wider">
              Exact Delivery Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-brand-muted/70 absolute left-3 top-3.5" />
              <input
                id="address"
                name="address"
                type="text"
                required
                placeholder="Street address, Apartment, Suite, Block number"
                value={formData.address}
                onChange={handleChange}
                className="w-full bg-brand-bg border border-brand-border rounded-xl pl-10 pr-4 py-3 text-xs md:text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>

          {/* Delivery Notes */}
          <div className="space-y-1.5">
            <label htmlFor="notes" className="block text-xs font-bold text-brand-muted uppercase tracking-wider">
              Special Delivery Instructions (Optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="E.g. Deliver during weekends, call before arriving..."
              value={formData.notes}
              onChange={handleChange}
              className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-3 text-xs md:text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
            />
          </div>

          {/* COD Notice Box */}
          <div className="p-5 rounded-2xl bg-brand-bg border border-brand-border space-y-3">
            <h3 className="font-display text-sm font-bold text-brand-dark flex items-center gap-2">
              <Truck className="w-5 h-5 text-emerald-500" />
              Payment Method: Cash On Delivery (COD)
            </h3>
            <p className="font-sans text-xs text-brand-muted leading-relaxed">
              We operate exclusively on a **Cash on Delivery** basis. No credit cards or online transfers are accepted. You will hand over the payment to the courier company agent upon receiving and verifying your shipment.
            </p>
            <p className="font-sans text-xs font-bold text-brand-dark/90">
              ✔️ Inspect package before paying • ✔️ Zero prepayment fees • ✔️ 100% Secure delivery
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || cart.length === 0}
            className="w-full h-14 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-display text-sm font-bold shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Registering Order...
              </span>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Confirm Order - Pay After Delivery
              </>
            )}
          </button>
        </form>

        {/* RIGHT: Order Summary Panel */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-brand-card rounded-2xl p-6 border border-brand-border shadow-2xs">
            <h2 className="font-display text-lg font-bold text-brand-dark pb-3 border-b border-brand-border flex items-center gap-2 mb-4">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Order Summary
            </h2>

            <div className="divide-y divide-brand-border/40 max-h-[300px] overflow-y-auto no-scrollbar pr-1">
              {cart.map((item, idx) => (
                <div key={`${item.id}-${item.configuration}-${idx}`} className="flex gap-3 py-3 items-center text-xs">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-brand-bg border border-brand-border" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-sans font-bold text-brand-dark truncate">{item.name}</h4>
                    <p className="text-[10px] text-brand-muted mt-0.5">{item.configuration}</p>
                    <p className="text-[10px] text-brand-muted mt-0.5">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-brand-dark font-mono">${(item.price * item.quantity).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-brand-border/60 pt-4 mt-4 space-y-3 font-sans text-xs md:text-sm">
              <div className="flex justify-between text-brand-muted">
                <span>Subtotal</span>
                <span className="font-bold text-brand-dark font-mono">${cartSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-brand-muted">
                <span>Shipping</span>
                <span className="text-emerald-500 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-brand-muted pb-3 border-b border-brand-border/60">
                <span>Est. Local Taxes</span>
                <span className="text-brand-muted italic">Paid on delivery</span>
              </div>
              <div className="flex justify-between font-display text-base font-extrabold text-brand-dark pt-2">
                <span>Total Due</span>
                <span className="text-primary">${cartSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          {/* Secure Purchase guarantee */}
          <div className="p-4 rounded-xl border border-brand-border bg-brand-bg/50 flex flex-col gap-3">
            <div className="flex gap-2.5 items-center">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span className="font-display text-xs font-bold text-brand-dark uppercase tracking-wider">Circular Trade Guarantee</span>
            </div>
            <p className="font-sans text-[11px] text-brand-muted leading-relaxed">
              We stand by our devices. If you are not completely satisfied within 30 days of receipt, contact our support line for free pickup and 100% money-back.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
