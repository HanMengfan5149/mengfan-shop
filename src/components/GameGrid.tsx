import { GAME_CATEGORY_LABELS } from '../data/games'
import type { Game } from '../types'

type GameGridProps = {
  games: readonly Game[]
  selectedId?: string
  onSelect: (game: Game) => void
}

/** Compact grid of pickable games for step 1. */
export default function GameGrid({ games, selectedId, onSelect }: GameGridProps) {
  return (
    <div role="group" aria-label="รายชื่อเกม" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {games.map((game) => {
        const isSelected = selectedId === game.id
        return (
          <button
            key={game.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(game)}
            className={`min-h-11 rounded-control border-2 px-3 py-2 text-start transition-colors duration-150 active:scale-[0.97] ${
              isSelected
                ? 'border-accent bg-surface-2 text-ink'
                : 'border-line bg-surface text-ink hover:border-mute/50 hover:bg-surface-2'
            }`}
          >
            <span className="block truncate text-sm font-medium">{game.name}</span>
            <span className="block text-[13px] text-mute">{GAME_CATEGORY_LABELS[game.category]}</span>
          </button>
        )
      })}
    </div>
  )
}
