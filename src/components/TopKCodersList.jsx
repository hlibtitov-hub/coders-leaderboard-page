import { FaMedal } from 'react-icons/fa'
import { TOP_CODERS } from '../data/dummy'

const medalColors = ['text-yellow-400', 'text-gray-400', 'text-amber-600', 'text-indigo-400']

// Card for a single coder: avatar, rank icon, name and score.
export function CoderCard({ coder, rank }) {
  return (
    <div className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-black/5 dark:hover:bg-white/5">
      {coder.avatar_url && (
        <img
          src={coder.avatar_url}
          alt={`${coder.first_name} ${coder.last_name}`}
          className="h-10 w-10 rounded-full object-cover"
        />
      )}
      <div className="flex-1">
        <p className="font-medium">
          {coder.first_name} {coder.last_name}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300">{coder.score} pts</p>
      </div>
      <div className="flex items-center gap-1">
        <FaMedal className={medalColors[rank - 1] || 'text-gray-400'} />
        <span className="text-sm font-semibold">#{rank}</span>
      </div>
    </div>
  )
}

export default function TopKCodersList() {
  return (
    <div className="rounded-xl bg-nav-light p-4 shadow dark:bg-nav-dark">
      <h2 className="mb-3 text-lg font-semibold">Top coders</h2>
      <div className="flex flex-col gap-1">
        {TOP_CODERS.map((coder, index) => (
          <CoderCard key={coder.id} coder={coder} rank={index + 1} />
        ))}
      </div>
    </div>
  )
}
