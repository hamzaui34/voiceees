import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CustomizeExperience() {
  const [volume, setVolume] = useState(500);

  return (
    <main className="flex-grow pt-12 pb-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Progress Stepper */}
        <div className="mb-12 flex flex-col items-center">
          <div className="w-full max-w-md bg-surface-container-low h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-2/3"></div>
          </div>
          <div className="mt-4 flex justify-between w-full max-w-md text-[10px] font-label uppercase tracking-widest font-bold text-on-surface-variant">
            <span>Plan</span>
            <span className="text-primary text-center">Workspace</span>
            <span className="opacity-40 text-right">Review</span>
          </div>
        </div>

        {/* Header Content */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl font-headline font-extrabold tracking-tight text-on-surface mb-4">Sculpt Your Sound.</h1>
          <p className="text-on-surface-variant text-sm sm:text-lg max-w-2xl leading-relaxed">Customize your workspace environment for maximum precision. Every setting adjusts our neural engine.</p>
        </div>

        {/* Bento Grid Customization */}
        <div className="grid grid-cols-1 gap-6">
          {/* Language Selection */}
          <div className="bg-surface-container-low rounded-3xl p-6 flex flex-col justify-between border border-neutral-200 dark:border-neutral-800">
            <div>
              <div className="w-12 h-12 bg-surface-container-lowest rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">language</span>
              </div>
              <h3 className="text-xl font-headline font-bold mb-2">Primary Language</h3>
              <p className="text-on-surface-variant text-sm mb-6">Optimizes transcription for regional nuances.</p>
            </div>
            <div className="relative">
              <select className="w-full bg-surface-container-lowest border-none rounded-xl py-4 px-4 text-on-surface focus:ring-2 focus:ring-primary/20 appearance-none font-medium outline-none">
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>Urdu (Pakistan)</option>
                <option>Spanish (LatAm)</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 top-4 pointer-events-none text-on-surface-variant">expand_more</span>
            </div>
          </div>

          {/* Monthly Volume Slider */}
          <div className="bg-surface-container-low rounded-3xl p-6 border border-neutral-200 dark:border-neutral-800">
            <div className="flex justify-between items-start mb-8">
              <div>
                <div className="w-12 h-12 bg-surface-container-lowest rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary">query_stats</span>
                </div>
                <h3 className="text-xl font-headline font-bold mb-2">Volume</h3>
              </div>
              <div className="text-right pt-2">
                <span className="text-3xl font-headline font-black text-primary">{volume}</span>
                <span className="text-on-surface-variant font-bold text-xs block uppercase tracking-wider">Hrs / Mo</span>
              </div>
            </div>
            <div className="relative pt-2">
              <input 
                className="w-full h-1.5 bg-surface-container-highest rounded-full appearance-none cursor-pointer" 
                max="2000" 
                min="10" 
                type="range" 
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
              />
              <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                <span>10 Hrs</span>
                <span>Max Scale</span>
              </div>
            </div>
          </div>

          {/* Add-ons Section */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-surface-container-lowest p-6 rounded-2xl ring-1 ring-outline-variant/10 hover:ring-primary/20 transition-all cursor-pointer group flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[20px]">closed_caption</span>
              </div>
              <div className="flex-1">
                <h4 className="font-headline font-bold text-base mb-1">Live Captions</h4>
                <p className="text-on-surface-variant text-xs leading-relaxed mb-2">Zero-latency visual overlays.</p>
                <span className="text-primary font-bold text-xs">Included</span>
              </div>
              <div className="w-5 h-5 shrink-0 rounded-full border-2 border-primary-container flex items-center justify-center bg-primary text-white mt-1">
                <span className="material-symbols-outlined text-[10px]" style={{fontVariationSettings: "'wght' 700"}}>check</span>
              </div>
            </div>
            
            <div className="bg-surface-container-lowest p-6 rounded-2xl ring-1 ring-outline-variant/10 hover:ring-primary/20 transition-all cursor-pointer group flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[20px]">dictionary</span>
              </div>
              <div className="flex-1">
                <h4 className="font-headline font-bold text-base mb-1">Custom Vocabulary</h4>
                <p className="text-on-surface-variant text-xs leading-relaxed mb-2">Industry-specific jargon support.</p>
                <span className="text-on-surface-variant font-bold text-xs">+Rs 5,000/mo</span>
              </div>
              <div className="w-5 h-5 shrink-0 rounded-full border-2 border-outline-variant flex items-center justify-center mt-1"></div>
            </div>
            
            <div className="bg-surface-container-lowest p-6 rounded-2xl ring-1 ring-outline-variant/10 hover:ring-primary/20 transition-all cursor-pointer group flex items-start gap-4">
              <div className="w-10 h-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[20px]">lock</span>
              </div>
              <div className="flex-1">
                <h4 className="font-headline font-bold text-base mb-1">PII Masking</h4>
                <p className="text-on-surface-variant text-xs leading-relaxed mb-2">Auto-redact sensitive info.</p>
                <span className="text-on-surface-variant font-bold text-xs">+Rs 12,500/mo</span>
              </div>
              <div className="w-5 h-5 shrink-0 rounded-full border-2 border-outline-variant flex items-center justify-center mt-1"></div>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="mt-10 flex border border-neutral-200 dark:border-neutral-800 flex-col items-center justify-between p-6 bg-surface-container-low rounded-3xl gap-6">
          <Link to="/checkout" className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-white rounded-xl font-headline font-bold text-base shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-center block">
            Continue to Checkout
          </Link>
        </div>
      </div>
    </main>
  );
}
