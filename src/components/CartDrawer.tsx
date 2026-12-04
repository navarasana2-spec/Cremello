import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Sparkles, Tag, Check, Truck, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import { calculateCart, formatINR, FREE_DELIVERY_THRESHOLD, VALID_PROMO_CODES } from '../utils/cart-calculator';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // Checkout flow state
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [deliveryDetails, setDeliveryDetails] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });
  const [checkoutErrors, setCheckoutErrors] = useState<Record<string, string>>({});
  const [confirmedOrderId, setConfirmedOrderId] = useState<string>('');

  if (!isOpen) return null;

  const calculation = calculateCart(items, appliedPromo);

  const handleApplyPromo = (codeToApply?: string) => {
    const code = (codeToApply || promoInput).trim().toUpperCase();
    if (!code) return;

    const matchedPromo = VALID_PROMO_CODES[code];
    if (matchedPromo) {
      if (calculation.subtotal < matchedPromo.minOrder) {
        setPromoMessage({
          text: `Add ${formatINR(matchedPromo.minOrder - calculation.subtotal)} more to unlock "${code}".`,
          isError: true,
        });
        return;
      }
      setAppliedPromo(code);
      setPromoInput(code);
      setPromoMessage({ text: `Promo code "${code}" applied successfully!`, isError: false });
    } else {
      setPromoMessage({ text: 'Invalid promo code. Try "SWEETWELCOME" or "PIXARCHEF15".', isError: true });
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoInput('');
    setPromoMessage(null);
  };

  const handleProceedToCheckout = () => {
    setCheckoutStep('checkout');
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!deliveryDetails.name.trim()) errors.name = 'Please provide your name.';
    if (!deliveryDetails.phone.trim() || deliveryDetails.phone.length < 8) errors.phone = 'Valid phone is required.';
    if (deliveryType === 'delivery' && !deliveryDetails.address.trim()) {
      errors.address = 'Delivery address is required.';
    }

    if (Object.keys(errors).length > 0) {
      setCheckoutErrors(errors);
      return;
    }

    setCheckoutErrors({});
    const newOrderId = `CRM-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrderId(newOrderId);
    setCheckoutStep('success');
  };

  const handleResetAndClose = () => {
    if (checkoutStep === 'success') {
      onClearCart();
      setCheckoutStep('cart');
      setAppliedPromo(null);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#4B2414]/70 backdrop-blur-xs transition-opacity"
        onClick={handleResetAndClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFAF3] shadow-2xl border-l border-[#E6D2BC] flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#E6D2BC] flex items-center justify-between bg-[#FFF3E3]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#D9923B]" />
              <h2 className="font-chunky text-xl font-bold text-[#4B2414]">
                {checkoutStep === 'cart' && 'Your Shopping Bag'}
                {checkoutStep === 'checkout' && 'Patisserie Checkout'}
                {checkoutStep === 'success' && 'Order Confirmed'}
              </h2>
            </div>
            <button
              onClick={handleResetAndClose}
              className="w-8 h-8 rounded-full bg-white hover:bg-[#FDE7CF] text-[#4B2414] flex items-center justify-center transition-colors cursor-pointer border border-[#E6D2BC]"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* STEP 1: CART ITEMS VIEW */}
          {checkoutStep === 'cart' && (
            <>
              {/* Free delivery tracker */}
              <div className="bg-[#FFF3E3] px-6 py-3 border-b border-[#E6D2BC] text-xs">
                {calculation.qualifiesForFreeDelivery && items.length > 0 ? (
                  <div className="flex items-center gap-2 text-[#7A8B4A] font-bold">
                    <Sparkles className="w-4 h-4 text-[#D9923B]" />
                    <span>Complimentary Handcrafted Delivery Unlocked!</span>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[#6B5142]">
                      <span>Add <strong className="text-[#4B2414]">{formatINR(calculation.freeDeliveryRemaining)}</strong> for free delivery</span>
                      <span className="tabular-nums font-bold text-[#D9923B]">{Math.round((calculation.subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%</span>
                    </div>
                    <div className="w-full bg-[#E6D2BC] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#D9923B] h-full rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (calculation.subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#E6D2BC]">
                {items.length === 0 ? (
                  <div className="text-center py-20 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#FFF3E3] text-[#A0AEC0] flex items-center justify-center mx-auto border border-[#E6D2BC]">
                      <ShoppingBag className="w-8 h-8 text-[#D9923B]" />
                    </div>
                    <p className="font-chunky text-xl text-[#4B2414]">Your shopping bag is empty</p>
                    <p className="text-xs text-[#6B5142] max-w-xs mx-auto">
                      Explore our handcrafted gelatos, croissants, and signature tiramisu to fill your box with sweetness.
                    </p>
                    <button
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-[#D9923B] rounded-full hover:bg-[#C57E28] transition-colors cursor-pointer amber-glow-sm"
                    >
                      <span>Explore Delicacies</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.product.id} className="py-4 flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#FDE7CF] shrink-0 border border-[#E6D2BC]">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-chunky text-sm font-bold text-[#4B2414] truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-[#6B5142] tabular-nums mt-0.5">
                          {formatINR(item.product.price)} each
                        </p>

                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity selector */}
                          <div className="inline-flex items-center border border-[#E6D2BC] rounded-full bg-[#FFF3E3] p-0.5">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full bg-white text-[#4B2414] flex items-center justify-center text-xs hover:bg-[#FDE7CF] transition-colors cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center font-bold text-xs tabular-nums text-[#4B2414]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full bg-white text-[#4B2414] flex items-center justify-center text-xs hover:bg-[#FDE7CF] transition-colors cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="font-chunky font-bold text-sm text-[#4B2414] tabular-nums">
                              {formatINR(item.product.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-[#A88878] hover:text-[#E78DA6] transition-colors p-1 cursor-pointer"
                              aria-label={`Remove ${item.product.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Promo Code & Bill Summary Footer */}
              {items.length > 0 && (
                <div className="p-6 bg-[#FFF3E3] border-t border-[#E6D2BC] space-y-4">
                  {/* Promo Input */}
                  <div>
                    {appliedPromo ? (
                      <div className="flex items-center justify-between bg-[#EFF4E7] text-[#7A8B4A] p-2.5 rounded-xl border border-[#7A8B4A]/40 text-xs font-semibold">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-[#7A8B4A]" />
                          <span>Code <strong>{appliedPromo}</strong> applied ({calculation.discountPercentage}% OFF)</span>
                        </div>
                        <button
                          onClick={handleRemovePromo}
                          className="text-xs text-[#B85775] font-bold underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Enter Promo (e.g. SWEETWELCOME)"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            className="flex-1 px-3 py-2 bg-white border border-[#E6D2BC] rounded-lg text-xs uppercase tracking-wider focus:outline-hidden focus:border-[#D9923B] font-medium"
                          />
                          <button
                            onClick={() => handleApplyPromo()}
                            className="px-4 py-2 text-xs font-bold bg-[#D9923B] text-white rounded-lg hover:bg-[#C57E28] transition-colors cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-[#6B5142]">
                          <span>Try:</span>
                          <button
                            onClick={() => handleApplyPromo('SWEETWELCOME')}
                            className="text-[#D9923B] underline font-bold cursor-pointer"
                          >
                            SWEETWELCOME (-15%)
                          </button>
                        </div>
                      </div>
                    )}
                    {promoMessage && (
                      <p className={`text-[11px] mt-1 font-medium ${promoMessage.isError ? 'text-[#E78DA6]' : 'text-[#7A8B4A]'}`}>
                        {promoMessage.text}
                      </p>
                    )}
                  </div>

                  {/* Bill Breakdown */}
                  <div className="space-y-1.5 text-xs text-[#5C4033] pt-2 border-t border-[#E6D2BC]">
                    <div className="flex justify-between">
                      <span>Item Subtotal</span>
                      <span className="tabular-nums font-semibold">{formatINR(calculation.subtotal)}</span>
                    </div>

                    {calculation.discount > 0 && (
                      <div className="flex justify-between text-[#7A8B4A] font-bold">
                        <span>Promo Discount</span>
                        <span className="tabular-nums">- {formatINR(calculation.discount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Artisanal Packaging & Insulated Box</span>
                      <span className="tabular-nums">{formatINR(calculation.packagingFee)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Handcrafted Delivery</span>
                      <span className="tabular-nums">
                        {calculation.deliveryFee === 0 ? (
                          <span className="text-[#7A8B4A] font-bold">FREE</span>
                        ) : (
                          formatINR(calculation.deliveryFee)
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between text-[11px] text-[#6B5142]">
                      <span>GST (5% Food Services)</span>
                      <span className="tabular-nums">{formatINR(calculation.gstAmount)}</span>
                    </div>

                    <div className="flex justify-between text-base font-bold text-[#4B2414] pt-2 border-t border-[#E6D2BC]">
                      <span>Estimated Total</span>
                      <span className="font-chunky text-xl text-[#4B2414] tabular-nums">
                        {formatINR(calculation.total)}
                      </span>
                    </div>
                  </div>

                  {/* Proceed to Checkout CTA */}
                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full py-3.5 px-6 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-98 amber-glow"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4 text-[#FFF3E3]" />
                  </button>
                </div>
              )}
            </>
          )}

          {/* STEP 2: CHECKOUT FORM VIEW */}
          {checkoutStep === 'checkout' && (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Delivery vs Pickup Selector */}
              <div className="p-1 bg-[#FFF3E3] rounded-xl border border-[#E6D2BC] grid grid-cols-2 gap-1 text-xs">
                <button
                  type="button"
                  onClick={() => setDeliveryType('delivery')}
                  className={`py-2 rounded-lg font-bold transition-all cursor-pointer ${
                    deliveryType === 'delivery'
                      ? 'bg-[#4B2414] text-white shadow-xs'
                      : 'text-[#5C4033] hover:text-[#4B2414]'
                  }`}
                >
                  Home Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`py-2 rounded-lg font-bold transition-all cursor-pointer ${
                    deliveryType === 'pickup'
                      ? 'bg-[#4B2414] text-white shadow-xs'
                      : 'text-[#5C4033] hover:text-[#4B2414]'
                  }`}
                >
                  Boutique Pickup
                </button>
              </div>

              <form onSubmit={handleConfirmOrder} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                    Customer Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Ananya Sen"
                    value={deliveryDetails.name}
                    onChange={(e) => setDeliveryDetails({ ...deliveryDetails, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                  />
                  {checkoutErrors.name && <p className="text-[11px] text-[#E78DA6] mt-1 font-medium">{checkoutErrors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                    Contact Mobile Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98200 12345"
                    value={deliveryDetails.phone}
                    onChange={(e) => setDeliveryDetails({ ...deliveryDetails, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                  />
                  {checkoutErrors.phone && <p className="text-[11px] text-[#E78DA6] mt-1 font-medium">{checkoutErrors.phone}</p>}
                </div>

                {deliveryType === 'delivery' ? (
                  <div>
                    <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                      Delivery Address & Landmark *
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Apartment / Villa, Street, Landmark, Pincode"
                      value={deliveryDetails.address}
                      onChange={(e) => setDeliveryDetails({ ...deliveryDetails, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B] resize-none"
                    />
                    {checkoutErrors.address && <p className="text-[11px] text-[#E78DA6] mt-1 font-medium">{checkoutErrors.address}</p>}
                  </div>
                ) : (
                  <div className="bg-[#FFF3E3] p-4 rounded-xl border border-[#E6D2BC] text-xs space-y-1">
                    <p className="font-bold text-[#4B2414]">Pickup Location:</p>
                    <p className="text-[#5C4033]">Cremello Flagship Atelier, 27 Beach Rd, Neelankarai, Chennai</p>
                    <p className="text-[11px] text-[#D9923B] font-bold">Your order will be packed in cold-insulation ready in 45 mins.</p>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#4B2414] mb-1">
                    Special Packaging Note or Message Card
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 'Happy Birthday Rohan!' or 'Eggless marking on box'"
                    value={deliveryDetails.notes}
                    onChange={(e) => setDeliveryDetails({ ...deliveryDetails, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] focus:outline-hidden focus:border-[#D9923B]"
                  />
                </div>

                {/* Payment Simulation Preview */}
                <div className="bg-[#FFF3E3] p-4 rounded-xl border border-[#E6D2BC] text-xs space-y-2">
                  <p className="font-bold text-[#4B2414]">Payment Method</p>
                  <div className="flex items-center gap-2 text-[#5C4033]">
                    <ShieldCheck className="w-4 h-4 text-[#7A8B4A]" />
                    <span>UPI / Cards / Net Banking / Cash on Delivery</span>
                  </div>
                  <p className="text-[11px] text-[#6B5142]">
                    Payment will be securely processed upon order confirmation.
                  </p>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="flex-1 py-3 text-xs font-bold text-[#4B2414] border-2 border-[#4B2414] rounded-full hover:bg-[#FFF3E3] cursor-pointer"
                  >
                    Back to Bag
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-md cursor-pointer amber-glow-sm"
                  >
                    Confirm & Place Order
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 3: ORDER SUCCESS RECEIPT */}
          {checkoutStep === 'success' && (
            <div className="flex-1 p-6 flex flex-col justify-between text-center space-y-6">
              <div className="space-y-4 my-auto">
                <div className="w-16 h-16 rounded-full bg-[#EFF4E7] text-[#7A8B4A] flex items-center justify-center mx-auto border border-[#7A8B4A]/30 animate-in zoom-in-75">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-chunky text-2xl font-bold text-[#4B2414]">
                  Deliciousness Is on Its Way!
                </h3>
                <p className="text-xs text-[#6B5142] max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#4B2414]">{deliveryDetails.name}</strong>. Your order has been scheduled with our pastry team.
                </p>

                <div className="bg-[#FFF3E3] p-5 rounded-2xl border border-[#E6D2BC] text-left text-xs space-y-2.5 max-w-sm mx-auto">
                  <div className="flex justify-between border-b border-[#E6D2BC] pb-2">
                    <span className="text-[#6B5142]">Order Reference</span>
                    <span className="font-mono font-bold text-[#D9923B]">{confirmedOrderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B5142]">Fulfilment</span>
                    <span className="font-semibold text-[#4B2414]">
                      {deliveryType === 'delivery' ? 'Express Cold Delivery' : 'Boutique Counter Pickup'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B5142]">Estimated Time</span>
                    <span className="font-bold text-[#7A8B4A]">Within 45 - 60 minutes</span>
                  </div>
                  <div className="flex justify-between border-t border-[#E6D2BC] pt-2 font-bold text-sm text-[#4B2414]">
                    <span>Amount Paid</span>
                    <span className="font-chunky text-[#4B2414] tabular-nums">{formatINR(calculation.total)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6D2BC]">
                <button
                  onClick={handleResetAndClose}
                  className="w-full py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-md transition-colors cursor-pointer amber-glow-sm"
                >
                  Return to Boutique
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

