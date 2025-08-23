'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

export default function DashboardNav({ ticker }: { ticker: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [value, setValue] = useState(ticker);
  const tabs = useMemo(() => ([
    { name: 'Technical', href: `/dashboard/${ticker}/technical` },
    { name: 'Fundamental', href: `/dashboard/${ticker}/fundamental` },
    { name: 'Options', href: `/dashboard/${ticker}/options` },
    { name: 'News', href: `/dashboard/${ticker}/news` },
  ]), [ticker]);

  return (
    <div className="w-full border-b border-gray-700 bg-gray-900">
      <div className="mx-auto px-4 py-3">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <nav className="flex flex-wrap gap-4 lg:space-x-8">
            {tabs.map(t => {
              const active = pathname === t.href;
              return (
                <Link
                  key={t.name}
                  href={t.href}
                  className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    active 
                      ? 'border-white text-white' 
                      : 'border-transparent text-white/70 hover:text-white hover:border-white/50'
                  }`}
                >
                  {t.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <input
              value={value}
              onChange={e => setValue(e.target.value.toUpperCase())}
              onKeyDown={e => { if (e.key === 'Enter' && value.trim()) router.push(`/dashboard/${value}/technical`); }}
              placeholder="Symbol"
              className="flex-1 lg:flex-none px-3 py-2 border border-gray-600 bg-gray-800 rounded-md text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500 min-w-0"
            />
            <button
              onClick={() => value.trim() && router.push(`/dashboard/${value}/technical`)}
              className="px-4 py-2 bg-gray-800 text-white text-sm font-medium rounded-md hover:bg-gray-700 transition-colors border border-gray-600 whitespace-nowrap"
            >
              Go
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

