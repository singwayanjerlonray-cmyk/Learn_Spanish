import { ReactNode, useEffect } from 'react';
import { Home, BookOpen, GraduationCap, Settings } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export function MobileLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  // Inject PWA tags dynamically (safe approach for client-only)
  useEffect(() => {
    const metaTags = [
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0' },
      { name: 'theme-color', content: '#4ADE80' },
      { name: 'mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
      { name: 'apple-mobile-web-app-title', content: 'SpanishSpark' }
    ];

    metaTags.forEach(tag => {
      if (!document.querySelector(`meta[name="${tag.name}"]`)) {
        const meta = document.createElement('meta');
        meta.name = tag.name;
        meta.content = tag.content;
        document.head.appendChild(meta);
      }
    });
  }, []);

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/lesson', icon: BookOpen, label: 'Lesson' },
    { path: '/b1', icon: GraduationCap, label: 'B1' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="min-h-screen bg-[#F0FDF4] w-full flex justify-center">
      <div className="w-full max-w-[420px] bg-[#F0FDF4] min-h-screen flex flex-col relative shadow-2xl overflow-hidden">
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-24 no-scrollbar relative z-10">
          {children}
        </main>

        {/* Fixed Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#E2E8F0] pb-safe z-50 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
          <div className="flex justify-around items-center h-20 px-2">
            {navItems.map((item) => {
              const isActive = location === item.path || (item.path !== '/' && location.startsWith(item.path));
              const Icon = item.icon;
              return (
                <Link key={item.path} href={item.path} className="flex-1 flex flex-col items-center justify-center min-h-[48px]">
                  <div className={`
                    flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300
                    ${isActive ? 'text-[#4ADE80] scale-110' : 'text-[#64748B] hover:bg-gray-50'}
                  `}>
                    <Icon className="w-6 h-6 mb-1" strokeWidth={isActive ? 3 : 2} />
                    <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                      {item.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
