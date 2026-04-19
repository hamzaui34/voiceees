import { Link } from 'react-router-dom';

export default function SecureCheckout() {
  return (
    <main className="flex-grow pt-8 pb-32 px-6 mx-auto w-full">
      {/* Progress Bar */}
      <div className="mb-10 mx-auto">
        <div className="flex justify-between mb-3 leading-none">
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary-container">Step 3 of 3</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Enrollment</span>
        </div>
        <div className="h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-primary-container w-[100%]"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 items-start">
        {/* Right Column: Order Summary (Bento/Card) moved to top on mobile apps typically */}
        <div className="bg-surface-container-lowest rounded-3xl shadow-[0_20px_40px_rgba(27,28,28,0.08)] overflow-hidden border border-neutral-200 dark:border-neutral-800">
          <div className="p-6 border-b border-surface-container-low">
            <h3 className="text-lg font-extrabold tracking-tight mb-6">Order Summary</h3>
            
            {/* Selected Plan */}
            <div className="flex justify-between items-start mb-6 gap-2">
              <div>
                <span className="bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded mb-2 inline-block">Pro Architect</span>
                <p className="text-sm font-bold text-on-surface">Sonic Enterprise Monthly</p>
              </div>
              <p className="text-base font-bold text-on-surface shrink-0">Rs 8,000</p>
            </div>

            {/* Customizations */}
            <div className="space-y-4">
              <div className="flex justify-between text-[11px]">
                <span className="text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Real-time API Access
                </span>
                <span className="text-on-surface font-medium">Included</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Custom Vocabulary (x5)
                </span>
                <span className="text-on-surface font-medium">+Rs 2,500</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Priority Processing
                </span>
                <span className="text-on-surface font-medium">+Rs 1,400</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-surface-container-low/30 space-y-3">
            <div className="flex justify-between text-on-surface-variant text-xs">
              <span>Subtotal</span>
              <span>Rs 11,900</span>
            </div>
            <div className="flex justify-between text-on-surface-variant text-xs">
              <span>GST (18%)</span>
              <span>Rs 2,142</span>
            </div>
            <div className="pt-4 border-t border-surface-container-high flex justify-between items-center">
              <span className="text-sm font-extrabold tracking-tight">Total due today</span>
              <span className="text-xl font-black text-primary tracking-tighter">Rs 14,042</span>
            </div>
          </div>
        </div>

        {/* Left Column: Summary & Payment */}
        <div className="space-y-12">
          
          {/* Payment Method */}
          <section>
            <h2 className="text-xl font-extrabold tracking-tight mb-6 mt-4">Payment Method</h2>
            
            <div className="grid grid-cols-1 gap-3">
              <label className="relative flex items-center p-4 bg-surface-container-lowest rounded-2xl cursor-pointer group hover:ring-2 ring-primary/20 transition-all shadow-sm border border-neutral-200 dark:border-neutral-800">
                <input defaultChecked className="w-4 h-4 text-primary border-outline-variant focus:ring-primary" name="payment" type="radio" />
                <div className="ml-4 flex-1">
                  <p className="font-bold text-on-surface text-sm">Credit/Debit Card</p>
                  <div className="flex gap-2 mt-1">
                    <span className="material-symbols-outlined text-xs text-on-surface-variant">credit_card</span>
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Pakistani Banks</span>
                  </div>
                </div>
              </label>
              
              <label className="relative flex items-center p-4 bg-surface-container-low rounded-2xl cursor-pointer group hover:ring-2 ring-primary/20 transition-all border border-neutral-200 dark:border-neutral-800">
                <input className="w-4 h-4 text-primary border-outline-variant focus:ring-primary" name="payment" type="radio" />
                <div className="ml-4 flex-1">
                  <p className="font-bold text-on-surface text-sm">NayaPay</p>
                  <div className="flex gap-2 mt-1">
                    <span className="material-symbols-outlined text-xs text-on-surface-variant">account_balance_wallet</span>
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Fast &amp; Secure</span>
                  </div>
                </div>
              </label>
              
              <label className="relative flex items-center p-4 bg-surface-container-low rounded-2xl cursor-pointer group hover:ring-2 ring-primary/20 transition-all border border-neutral-200 dark:border-neutral-800">
                <input className="w-4 h-4 text-primary border-outline-variant focus:ring-primary" name="payment" type="radio" />
                <div className="ml-4 flex-1">
                  <p className="font-bold text-on-surface text-sm">Easypaisa</p>
                  <div className="flex gap-2 mt-1">
                    <span className="material-symbols-outlined text-xs text-on-surface-variant">send_money</span>
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Direct Transfer</span>
                  </div>
                </div>
              </label>
            </div>

            <div className="mt-6 p-6 bg-surface-container-lowest rounded-3xl shadow-[0_20px_40px_rgba(27,28,28,0.06)] space-y-4 border border-neutral-200 dark:border-neutral-800">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant ml-1">Card Number</label>
                <div className="relative">
                  <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm text-on-surface focus:ring-2 focus:ring-primary-container/20 transition-all outline-none" placeholder="•••• •••• •••• ••••" type="text" />
                  <span className="material-symbols-outlined absolute right-4 top-3 text-on-surface-variant text-[20px]">lock</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant ml-1">Expiry Date</label>
                  <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm text-on-surface focus:ring-2 focus:ring-primary-container/20 transition-all outline-none" placeholder="MM / YY" type="text" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant ml-1">CVC / CVV</label>
                  <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-sm text-on-surface focus:ring-2 focus:ring-primary-container/20 transition-all outline-none" placeholder="123" type="text" />
                </div>
              </div>
            </div>
            
            <button onClick={() => alert("Signup Complete")} className="w-full mt-8 py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-[16px] active:scale-95 transition-all shadow-xl shadow-primary/20 text-sm">
                Complete Signup
            </button>
            <p className="text-[10px] text-center text-on-surface-variant px-2 leading-relaxed mt-4">
              By clicking 'Complete Signup', you agree to our Terms of Service.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
