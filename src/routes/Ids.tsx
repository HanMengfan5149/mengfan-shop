import { useId } from 'react'
import { useSearchParams } from 'react-router-dom'
import AccountCard from '../components/AccountCard'
import IdsFilterBar from '../components/IdsFilterBar'
import { ACCOUNTS } from '../data/accounts'
import {
  ACCOUNT_GAME_OPTIONS,
  DEFAULT_SORT,
  SORT_OPTIONS,
  applyIdsFilters,
  filterAccounts,
  hasActiveFilters,
  parseIdsFilters,
  sortAccounts,
  type SortKey,
} from '../lib/accountFilters'

/** `/ids` — filters live in the URL so Back restores the previous view. */
export default function Ids() {
  const [searchParams, setSearchParams] = useSearchParams()
  const sortId = useId()

  const filters = parseIdsFilters(searchParams)
  const visible = sortAccounts(filterAccounts(ACCOUNTS, filters), filters.sort)
  const active = hasActiveFilters(filters)

  function updateFilters(patch: Parameters<typeof applyIdsFilters>[1]) {
    setSearchParams(applyIdsFilters(searchParams, patch))
  }

  function clearFilters() {
    setSearchParams(new URLSearchParams())
  }

  return (
    <div>
      <section className="border-b border-line bg-surface/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <p className="text-[13px] font-medium tracking-[0.14em] text-accent">ตลาดไอดี</p>
          <h1 className="mt-3 font-display text-2xl leading-tight font-medium tracking-tight text-ink sm:text-3xl">
            ไอดีเกมพร้อมเล่น
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute sm:text-base">
            บัญชีพร้อมเล่นที่ตรวจประวัติก่อนส่งมอบ ซื้อแล้วเปลี่ยนอีเมลและรหัสผ่านเป็นของคุณ
          </p>
          <p className="mt-4 text-[13px] text-mute">
            {ACCOUNTS.length} ไอดี · ตรวจประวัติก่อนส่งมอบ · เปลี่ยนอีเมลได้
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <IdsFilterBar filters={filters} games={ACCOUNT_GAME_OPTIONS} onChange={updateFilters} />

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p aria-live="polite" className="text-[13px] text-mute">
            {active
              ? `พบ ${visible.length} ไอดี จากทั้งหมด ${ACCOUNTS.length} รายการ`
              : `ไอดีทั้งหมด ${ACCOUNTS.length} รายการ`}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor={sortId} className="text-[13px] font-medium text-mute">
              เรียงตาม
            </label>
            <select
              id={sortId}
              value={filters.sort}
              onChange={(event) =>
                updateFilters({ sort: (event.target.value as SortKey) || DEFAULT_SORT })
              }
              className="min-h-11 rounded-control border border-line bg-surface px-3 text-sm text-ink"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label}
                </option>
              ))}
            </select>

            {active && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex min-h-11 items-center text-[13px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                ล้างตัวกรอง
              </button>
            )}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="mt-4 rounded-card border border-line bg-surface px-4 py-8 text-center">
            <h2 className="text-sm font-medium text-ink">ไม่พบไอดีที่ตรงกับตัวกรอง</h2>
            <p className="mt-1 text-[13px] text-mute">
              ลองล้างตัวกรองหรือเลือกเกมและช่วงราคาอื่น
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
            >
              ล้างตัวกรอง
            </button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {visible.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
