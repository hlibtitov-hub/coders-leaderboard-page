// Statistics for completed challenges percentages, per difficulty level.
// Later the backend will send the solved/total numbers and we calculate
// the percentage on the frontend side.
const STATS = [
  { label: 'Easy', solved: 30, total: 50, barColor: 'bg-green-500' },
  { label: 'Moderate', solved: 12, total: 40, barColor: 'bg-yellow-500' },
  { label: 'Hard', solved: 4, total: 25, barColor: 'bg-red-500' },
]

export default function SolvedStats() {
  return (
    <div className="rounded-xl bg-nav-light p-4 shadow dark:bg-nav-dark">
      <h2 className="mb-4 text-lg font-semibold">Solved challenges</h2>
      <div className="flex flex-col gap-4">
        {STATS.map(({ label, solved, total, barColor }) => {
          const percentage = Math.round((solved / total) * 100)
          return (
            <div key={label}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium">{label}</span>
                <span>
                  {solved} / {total} ({percentage}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <div className={`h-full ${barColor}`} style={{ width: `${percentage}%` }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
