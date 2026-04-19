import { Outlet, Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Plan', icon: 'layers' },
  { path: '/customize', label: 'Details', icon: 'tune' },
  { path: '/checkout', label: 'Payment', icon: 'payments' }
];

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center sm:p-8">
      {/* Mock App Frame */}
      <div className="w-full h-[100dvh] sm:w-[414px] sm:h-[896px] bg-surface text-on-surface sm:border-[12px] border-neutral-800 dark:border-black sm:rounded-[48px] overflow-hidden flex flex-col relative font-body selection:bg-primary-fixed shadow-2xl relative">
        
        {/* Fake Notch for Desktop frame */}
        <div className="hidden sm:flex absolute top-0 inset-x-0 h-7 justify-center z-[60] pointer-events-none">
          <div className="w-32 h-6 bg-black rounded-b-3xl"></div>
        </div>

        {/* Scrollable Content Container (App Screen) */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col relative w-full scrollbar-hide pt-safe">
          
          {/* TopAppBar */}
          <header className="bg-[#fbf9f8] dark:bg-neutral-950 flex items-center justify-between px-6 py-6 w-full sticky top-0 z-50">
            <div className="flex items-center gap-2 pt-2 sm:pt-0">
              <span className="material-symbols-outlined text-[#6534FF] dark:text-[#8b63ff]" style={{fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24"}}>settings_voice</span>
              <span className="text-xl font-black tracking-tighter text-[#1b1c1c] dark:text-neutral-100 font-headline">Glaido</span>
            </div>
            
            <div className="flex items-center gap-4 pt-2 sm:pt-0">
              <button className="text-xs font-semibold text-on-surface bg-primary-container text-on-primary px-4 py-2 rounded-xl active:scale-95 transition-transform font-headline">
                Sign In
              </button>
            </div>
          </header>

          {/* Main Content Area */}
          <Outlet />

          <div className="h-24 shrink-0"></div> {/* Spacer for bottom nav */}
        </div>

        {/* BottomNavBar */}
        <nav className="absolute bottom-0 left-0 w-full flex justify-around items-center h-20 px-4 bg-[#fbf9f8]/90 dark:bg-neutral-950/90 backdrop-blur-xl z-[60] shadow-[0_-20px_40px_rgba(0,0,0,0.1)] border-t border-neutral-200/20 dark:border-neutral-800/50">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  isActive
                    ? "flex flex-col items-center justify-center text-[#6534FF] dark:text-[#8b63ff] scale-110 active:scale-90 transition-all duration-200"
                    : "flex flex-col items-center justify-center text-neutral-400 dark:text-neutral-600 grayscale active:scale-90 transition-all duration-200"
                }
              >
                <span 
                  className="material-symbols-outlined mb-1 text-2xl" 
                  style={isActive ? {fontVariationSettings: "'FILL' 1"} : {}}
                >
                  {item.icon}
                </span>
                <span className="font-manrope text-[10px] uppercase tracking-widest font-bold mt-1">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
