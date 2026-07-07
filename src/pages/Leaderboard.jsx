import Navbar from '../components/Navbar'
import { FaMedal } from 'react-icons/fa'
import { LEADERBOARD } from '../data/dummy'

const medalColors = {
  1: 'text-yellow-400',
  2: 'text-gray-400',
  3: 'text-amber-600',
}

// Leaderboard page: table with rank, name, score and solved challenges.
// Route: /leaderboard. Real data will come from the backend after integration.
export default function Leaderboard() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-4xl p-6">
        <div className="rounded-xl bg-nav-light p-4 shadow dark:bg-nav-dark">
          <h1 className="mb-4 text-2xl font-bold">Leaderboard</h1>

          <div className="overflow-auto rounded-lg">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-400/40 text-xs uppercase tracking-wide">
                  <th className="px-4 py-3">Rank</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Score</th>
                  <th className="px-4 py-3">Solved Challenges</th>
                </tr>
              </thead>
              <tbody>
                {LEADERBOARD.map((coder) => (
                  <tr
                    key={coder.rank}
                    className="border-b border-gray-400/20 transition hover:bg-black/5 dark:hover:bg-white/5"
                  >
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-2 font-semibold">
                        {medalColors[coder.rank] && (
                          <FaMedal className={medalColors[coder.rank]} />
                        )}
                        #{coder.rank}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {coder.first_name} {coder.last_name}
                    </td>
                    <td className="px-4 py-3">{coder.score}</td>
                    <td className="px-4 py-3">{coder.solved_challenges}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
