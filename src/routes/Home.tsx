import AccountCard from '../components/AccountCard'
import CategoryBanners from '../components/CategoryBanners'
import FaqSection from '../components/FaqSection'
import GameCard from '../components/GameCard'
import HomeHero from '../components/HomeHero'
import ProtectionSection from '../components/ProtectionSection'
import ReviewsSection from '../components/ReviewsSection'
import SectionHeader from '../components/SectionHeader'
import SupportBanner from '../components/SupportBanner'
import { ACCOUNTS } from '../data/accounts'
import { getGame } from '../data/games'
import {
  CATEGORY_BANNERS,
  FAQ_ITEMS,
  POPULAR_GAMES,
  PROTECTION_LIMITS,
  PROTECTION_STEPS,
  REVIEWS,
  REVIEW_SUMMARY,
  SUPPORT_BANNER,
} from '../data/home'

const PREVIEW_ACCOUNT_IDS = [
  'val-ascendant-starter',
  'ff-grandmaster-collection',
  'ml-legend-v',
  'roblox-premium-2200',
]

const previewAccounts = PREVIEW_ACCOUNT_IDS.flatMap((id) => {
  const account = ACCOUNTS.find((item) => item.id === id && item.stock > 0)
  return account ? [account] : []
})

const popularGames = POPULAR_GAMES.flatMap((entry) => {
  const game = getGame(entry.id)
  return game ? [{ game, badge: entry.badge }] : []
})

export default function Home() {
  return (
    <div>
      <HomeHero />

      <SupportBanner support={SUPPORT_BANNER} />

      <CategoryBanners items={CATEGORY_BANNERS} />

      {popularGames.length > 0 && (
        <section className="border-t border-line bg-surface/40">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
            <SectionHeader
              title="เกมยอดนิยม"
              description="เลือกเกมแล้วเติมด้วย UID ใช้เวลาไม่กี่ขั้นตอน"
              link={{ to: '/topup', label: 'ดูทั้งหมด', ariaLabel: 'ดูเกมทั้งหมด' }}
            />

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {popularGames.map(({ game, badge }) => (
                <GameCard key={game.id} game={game} badge={badge} />
              ))}
            </div>
          </div>
        </section>
      )}

      {previewAccounts.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
            <SectionHeader
              title="ไอดีพร้อมส่ง"
              description="บัญชีพร้อมเล่น ตรวจประวัติและเปลี่ยนอีเมลให้ก่อนส่งมอบ"
              link={{ to: '/ids', label: 'ดูทั้งหมด', ariaLabel: 'ดูไอดีทั้งหมด' }}
            />

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {previewAccounts.map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ProtectionSection steps={PROTECTION_STEPS} limits={PROTECTION_LIMITS} />

      <ReviewsSection summary={REVIEW_SUMMARY} reviews={REVIEWS} />

      <FaqSection items={FAQ_ITEMS} />
    </div>
  )
}
