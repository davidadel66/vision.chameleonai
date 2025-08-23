'use client';
import { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import SearchInput from '../components/searchBar'

export default function App() {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (ticker: string) => {
    console.log(`ticker is ${ticker}`)
    router.push(`/dashboard/${ticker}/technical`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 via-blue-950 to-purple-950">
      <div className="flex flex-col items-center justify-center min-h-screen relative z-10">
        <div className="relative mb-16">
          <h1
            className={`text-11xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-11xl text-white 
              transition-opacity duration-[3000ms] ease-in-out 
              ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ fontFamily: 'Calluna, serif' }}
          >
            vision
          </h1>
          <div
            className={`absolute bottom-0 right-0 text-white/60 text-sm transition-all 
              duration-[3000ms] ease-in-out delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ fontFamily: 'Calluna, serif' }}
          >
            by ChameleonAI
          </div>
        </div>
        <div
          className={`text-xl text-center transition-all duration-[2000ms] ease-in-out delay-1000 
              ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          <div className={`px-9 py-4 transition-all duration-300 hover:scale-110 `}>
            <SearchInput onSubmit={handleSearch} />
          </div>
          <div className="mt-4 flex gap-3 text-sm text-white/70">
            <button onClick={() => handleSearch('AAPL')} className="underline-offset-2 hover:underline">AAPL</button>
            <button onClick={() => handleSearch('NVDA')} className="underline-offset-2 hover:underline">NVDA</button>
            <button onClick={() => handleSearch('TSLA')} className="underline-offset-2 hover:underline">TSLA</button>
          </div>
        </div>
      </div>

      <link
        href="https://fonts.googleapis.com/css2?family=Calluna:wght@1000;1200&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}
