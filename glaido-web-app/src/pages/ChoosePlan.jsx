import { Link } from 'react-router-dom';

export default function ChoosePlan() {
  return (
    <main className="flex-grow pb-24">
      <section className="mx-auto px-6 pt-8">
        
        {/* Hero Title Reveal */}
        <div className="text-center mb-10 overflow-hidden">
          <div className="animate-slide-up">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase mb-4">Glaido Intelligence</span>
            <h1 className="font-headline text-4xl sm:text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
              Next-Gen <br/> Transcription.
            </h1>
            <p className="text-sm text-on-surface-variant max-w-sm mx-auto leading-relaxed">
              Unlock the most advanced phonetic neural engines. Built for professionals in Pakistan and beyond.
            </p>
          </div>
        </div>

        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <span className="font-headline font-bold text-[10px] tracking-widest text-primary uppercase">Step 1 of 3</span>
            <span className="font-headline font-medium text-xs text-on-surface-variant">Configuration</span>
          </div>
          <div className="w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-gradient-to-r from-primary to-primary-container"></div>
          </div>
        </div>
        
        <div className="text-center mb-10">
          <h2 className="font-headline text-2xl font-extrabold tracking-tight text-on-surface mb-3">Choose your plan.</h2>
          <p className="text-sm text-on-surface-variant max-w-2xl mx-auto leading-relaxed">Select the tier that fits your needs.</p>
        </div>
        
        {/* Horizontally scrollable cards */}
        <div className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory scrollbar-hide -mx-6 px-6">
          
          {/* Starter Plan */}
          <div className="flex-none w-[85%] sm:w-[300px] flex flex-col p-8 rounded-3xl bg-surface-container-low transition-all duration-300 hover:bg-surface-container-lowest group relative snap-center border border-neutral-200 dark:border-neutral-800">
            <div className="mb-8">
              <span className="text-xs font-bold tracking-widest uppercase text-on-surface-variant/60 font-headline">Starter</span>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-sm font-bold text-on-surface-variant mr-1">PKR</span>
                <span className="text-4xl font-extrabold font-headline">0</span>
                <span className="text-on-surface-variant font-medium text-sm">/mo</span>
              </div>
            </div>
            <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Perfect for individuals getting started with digital voice architecture.</p>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">60 minutes per month</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">Standard processing speed</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">2 speaker detection</span>
              </li>
            </ul>
            <Link to="/customize" className="w-full py-4 px-6 rounded-xl font-headline font-bold text-on-surface bg-surface-container-highest transition-all duration-300 group-hover:bg-primary-container group-hover:text-white active:scale-95 text-center block">Select Plan</Link>
          </div>
          
          {/* Pro Plan */}
          <div className="flex-none w-[85%] sm:w-[300px] flex flex-col p-8 rounded-3xl bg-surface-container-lowest shadow-[0_20px_40px_rgba(27,28,28,0.06)] border-t-4 border-t-primary border border-x-neutral-200 border-b-neutral-200 dark:border-x-neutral-800 dark:border-b-neutral-800 relative snap-center">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-[10px] font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full whitespace-nowrap shadow-md">Most Popular</div>
            <div className="mb-8">
              <span className="text-xs font-bold tracking-widest uppercase text-primary font-headline">Pro</span>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-sm font-bold text-on-surface-variant mr-1">PKR</span>
                <span className="text-4xl font-extrabold font-headline">8,000</span>
                <span className="text-on-surface-variant font-medium text-sm">/mo</span>
              </div>
            </div>
            <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Advanced tools for professionals requiring precision and depth.</p>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">Unlimited hours</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">Priority AI processing</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">Unlimited speaker IDs</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">Editorial export suite</span>
              </li>
            </ul>
            <Link to="/customize" className="w-full py-4 px-6 rounded-xl font-headline font-bold text-on-primary bg-gradient-to-br from-primary to-primary-container shadow-lg active:scale-95 transition-all duration-200 text-center block">Select Plan</Link>
          </div>
          
          {/* Enterprise Plan */}
          <div className="flex-none w-[85%] sm:w-[300px] flex flex-col p-8 rounded-3xl bg-surface-container-low transition-all duration-300 hover:bg-surface-container-lowest group snap-center border border-neutral-200 dark:border-neutral-800">
            <div className="mb-8">
              <span className="text-xs font-bold tracking-widest uppercase text-on-surface-variant/60 font-headline">Enterprise</span>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-sm font-bold text-on-surface-variant mr-1">PKR</span>
                <span className="text-4xl font-extrabold font-headline">27,000</span>
                <span className="text-on-surface-variant font-medium text-sm">/mo</span>
              </div>
            </div>
            <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Scalable solutions for teams shaping the future of information.</p>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">Custom API access</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">On-premise deployments</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">Dedicated account lead</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="text-sm font-medium">Custom billing</span>
              </li>
            </ul>
            <Link to="/customize" className="w-full py-4 px-6 rounded-xl font-headline font-bold text-on-surface bg-surface-container-highest transition-all duration-300 group-hover:bg-primary-container group-hover:text-white active:scale-95 text-center block">Select Plan</Link>
          </div>
        </div>
        
      </section>
    </main>
  );
}
