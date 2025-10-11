import { useState } from "react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-4 left-4 z-50 w-14 h-14 bg-rusty-gold rounded-full flex items-center justify-center shadow-lg"
      >
        <svg className="w-6 h-6 text-rusty-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside 
        className={cn(
          "lg:hidden fixed left-0 top-0 bottom-0 w-[280px] bg-rusty-sidebar border-r border-rusty-border z-40 transition-transform duration-300 overflow-y-auto",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="h-[88px] flex items-center justify-center bg-rusty-gold/10 border-b border-rusty-border">
          <a href="/" onClick={() => setIsOpen(false)}>
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/256995fb33315af310ce046ad8248ab4d8b0024f?width=320" 
              alt="RustyLoot" 
              className="h-10"
            />
          </a>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          <MobileNavItem icon="🎮" label="Main" active />
          <MobileNavItem icon="🎰" label="Jackpot" balance="$ 0" />
          <MobileNavItem icon="🪙" label="Coinflip" balance="$ 5280" />
          <MobileNavItem icon="💣" label="Mines" />
          <MobileNavItem icon="🎯" label="Plinko" />
          <MobileNavItem icon="🎡" label="Wheel" />
          <MobileNavItem icon="⬆️" label="Upgrader" badge="NEW!" />
          <MobileNavItem icon="⚔️" label="PVP Mines" balance="$ 0" badge="NEW!" />
        </nav>
      </aside>
    </>
  );
}

interface MobileNavItemProps {
  icon: string;
  label: string;
  badge?: string;
  balance?: string;
  active?: boolean;
}

function MobileNavItem({ icon, label, badge, balance, active }: MobileNavItemProps) {
  return (
    <a 
      href="#" 
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg relative transition-colors",
        active ? "bg-rusty-gold/10 text-rusty-gold" : "text-rusty-text-muted hover:bg-rusty-bg/50"
      )}
    >
      <span className="text-2xl">{icon}</span>
      <div className="flex-1">
        <p className="text-sm uppercase font-medium">{label}</p>
        {balance && (
          <p className="text-xs text-rusty-text-tertiary mt-0.5">{balance}</p>
        )}
      </div>
      {badge && (
        <span className="bg-[#FF4A59] text-white text-[8px] px-1.5 py-0.5 rounded-sm font-oswald">
          {badge}
        </span>
      )}
    </a>
  );
}
