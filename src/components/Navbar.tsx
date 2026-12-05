import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/useCart'

const links = [
  { to: '/', label: 'หน้าแรก' },
  { to: '/topup', label: 'เติมเกม' },
  { to: '/ids', label: 'ซื้อไอดี' },
  { to: '/vouchers', label: 'บัตรของขวัญ' },
  { to: '/orders', label: 'คำสั่งซื้อ' },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-control px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-surface-2 text-accent'
      : 'text-mute hover:bg-surface-2/60 hover:text-ink',
  ].join(' ')

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const { count: cartCount } = useCart()

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/85 backdrop-blur-xl">
      <nav
        aria-label="เมนูหลัก"
        className="mx-auto flex h-16 w-full max-w-6xl items-center gap-2 px-4 sm:px-6"
      >
        <Link
          to="/"
          aria-label="Mengfan หน้าแรก"
          className="inline-flex h-11 items-center text-ink"
        >
          <span className="font-display text-lg font-semibold tracking-[0.2em]">
            MENGFAN
          </span>
        </Link>

        <ul className="ms-auto hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === '/'} className={navLinkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link
          to="/cart"
          onClick={() => setOpen(false)}
          className="relative ms-auto grid size-10 place-items-center rounded-control border border-line bg-surface/80 text-mute transition-colors hover:border-accent hover:text-accent md:ms-2"
        >
          <span className="sr-only">
            ตะกร้าสินค้า{cartCount > 0 ? ` ${cartCount} ชิ้น` : ''}
          </span>
          <CartIcon />
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={reduce ? false : { scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: reduce ? 0 : 0.15 }}
              className="absolute -end-1.5 -top-1.5 grid min-w-5 place-items-center rounded-badge bg-danger px-1 text-[11px] font-semibold text-on-accent"
            >
              {cartCount > 99 ? '99+' : cartCount}
            </motion.span>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="grid size-10 place-items-center rounded-control border border-line bg-surface/80 text-ink transition-colors hover:border-accent hover:text-accent md:hidden"
        >
          <span className="sr-only">{open ? 'ปิดเมนู' : 'เปิดเมนู'}</span>
          <span aria-hidden="true" className="relative block h-3.5 w-4.5">
            <span
              className={`absolute inset-x-0 top-0 h-0.5 rounded-full bg-current transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`}
            />
            <span
              className={`absolute inset-x-0 top-1.5 h-0.5 rounded-full bg-current transition-opacity ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`absolute inset-x-0 top-3 h-0.5 rounded-full bg-current transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line/70 md:hidden"
          >
            <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      [
                        'block rounded-control px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-surface-2 text-accent'
                          : 'text-mute hover:bg-surface-2/60 hover:text-ink',
                      ].join(' ')
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M3 4h2l2.2 10.2a1.6 1.6 0 0 0 1.6 1.3h7.8a1.6 1.6 0 0 0 1.6-1.3L20 7H6" />
      <circle cx="9.5" cy="19.5" r="1.2" />
      <circle cx="17.5" cy="19.5" r="1.2" />
    </svg>
  )
}
