import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { TopBanner } from "./TopBanner";
import { Chat } from "./Chat";
import { MobileNav } from "./MobileNav";
import { ChatToggle } from "./ChatToggle";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-rusty-bg relative">
      {/* Left Sidebar - Desktop */}
      <Sidebar />

      {/* Mobile Navigation */}
      <MobileNav />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBanner />
        <Header />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Right Chat Sidebar - Desktop Only */}
      <div className="hidden xl:block">
        <Chat />
      </div>

      {/* Mobile Chat Toggle */}
      <ChatToggle />
    </div>
  );
}
