import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { hasMobileSummaryBar } from '../lib/layout'
import Footer from './Footer'
import Navbar from './Navbar'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only rounded-control bg-accent px-4 py-2 text-sm font-medium text-on-accent focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-60"
      >
        ข้ามไปที่เนื้อหา
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer mobileBarClearance={hasMobileSummaryBar(pathname)} />
    </div>
  )
}
