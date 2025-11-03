import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'National Open-Data Dashboard',
  description: 'Track KPIs across sectors with live and regularly updated data.',
}

export default function RootLayout({ children }: { readonly children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen grid grid-cols-[260px_1fr] grid-rows-[60px_1fr]">
          <header className="col-span-2 row-[1] flex items-center justify-between px-6 border-b bg-white">
            <h1 className="text-lg font-semibold">National Open-Data Dashboard</h1>
            <nav className="text-sm text-gray-600 space-x-4">
              <Link href="/">Home</Link>
              <Link href="/sector/health">Health</Link>
              <Link href="/sector/education">Education</Link>
              <Link href="/sector/energy">Energy</Link>
            </nav>
          </header>
          <aside className="row-[2] border-r bg-gray-50 p-4">
            <div className="text-xs uppercase text-gray-500 mb-2">Sectors</div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/sector/health">Health</Link>
              </li>
              <li>
                <Link href="/sector/energy">Energy</Link>
              </li>
              <li>
                <Link href="/sector/education">Education</Link>
              </li>
              <li>
                <Link href="/sector/economy">Economy / Finance</Link>
              </li>
              <li>
                <Link href="/sector/infrastructure">Infrastructure</Link>
              </li>
              <li>
                <Link href="/sector/water">Water & Sanitation</Link>
              </li>
              <li>
                <Link href="/sector/environment">Environment & Climate</Link>
              </li>
              <li>
                <Link href="/sector/agriculture">Agriculture</Link>
              </li>
              <li>
                <Link href="/sector/transport">Transport</Link>
              </li>
              <li>
                <Link href="/sector/ict">ICT / Digital</Link>
              </li>
              <li>
                <Link href="/sector/governance">Governance & Procurement</Link>
              </li>
            </ul>
          </aside>
          <main className="row-[2] p-6 bg-gray-50">{children}</main>
        </div>
      </body>
    </html>
  )
}
