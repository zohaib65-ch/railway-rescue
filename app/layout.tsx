import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Railway Rescue | National Emergency Incident Response & Fleet Command',
  description:
    'Real-time railway emergency response, incident dispatch system, trackside SOS alerts, locomotive breakdown recovery, and live passenger telemetry.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0b0f19] text-gray-100 antialiased selection:bg-red-500 selection:text-white flex flex-col">
        {/* Top Emergency System Banner */}
        <header className="border-b border-gray-800 bg-[#070a12]/90 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo & Brand */}
              <div className="flex items-center space-x-3">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/40 text-red-500 shadow-lg shadow-red-900/20">
                  <svg className="w-6 h-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-xl tracking-tight text-white">
                      RAILWAY<span className="text-red-500">RESCUE</span>
                    </span>
                    <span className="bg-red-950/80 text-red-400 text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-red-800/60 tracking-wider">
                      Live Command
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-mono hidden sm:block">National Incident Response & Telemetry Network</p>
                </div>
              </div>

              {/* Status Indicator & Live Metrics */}
              <div className="flex items-center space-x-4">
                <div className="hidden md:flex items-center space-x-6 text-xs font-mono bg-gray-900/80 border border-gray-800 px-4 py-2 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-gray-400">NETWORK STATUS:</span>
                    <span className="text-emerald-400 font-semibold">ALL SECTORS ONLINE</span>
                  </div>
                  <div className="h-4 w-px bg-gray-800" />
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">ACTIVE UNITS:</span>
                    <span className="text-amber-400 font-semibold">18 DEPLOYED</span>
                  </div>
                </div>

                {/* Direct Dial Emergency */}
                <a
                  href="tel:911"
                  className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-lg shadow-red-900/30 border border-red-400/30 transition-all hover:scale-105 active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="hidden xs:inline">HOTLINE: 911 / 1800-RAIL</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Global Operational Footer */}
        <footer className="border-t border-gray-900 bg-[#070a12] text-gray-400 text-xs py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-mono text-gray-300">RAILWAY RESCUE ENGINE v2.4.0 — Telemetry Sync Active</span>
            </div>
            <p className="text-gray-500">
              © {new Date().getFullYear()} National Railway Safety & Emergency Response Grid. Confidential Operator Portal.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
