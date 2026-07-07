import { Link } from 'react-router-dom'
import { BsCheck2Circle } from 'react-icons/bs'
import { LuFileSpreadsheet } from 'react-icons/lu'
import { FaRegHourglass } from 'react-icons/fa'
import { CHALLENGES } from '../data/dummy'

const STATUS_CONFIG = {
  Completed: {
    icon: <BsCheck2Circle className="text-xl text-green-500" />,
    description: 'You have solved this challenge',
  },
  Attempted: {
    icon: <LuFileSpreadsheet className="text-xl text-yellow-500" />,
    description: 'You have attempted this challenge but not solved it yet',
  },
  Pending: {
    icon: <FaRegHourglass className="text-lg text-gray-500 dark:text-gray-300" />,
    description: "You haven't attempted this challenge yet",
  },
}

// Status icon with a tooltip shown on hover
function StatusIcon({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.Pending
  return (
    <div className="group relative flex w-fit items-center">
      {config.icon}
      <span className="pointer-events-none absolute left-8 top-1/2 z-10 w-52 -translate-y-1/2 rounded-lg bg-gray-900 px-3 py-2 text-xs text-white opacity-0 shadow-lg transition group-hover:opacity-100 dark:bg-white dark:text-black">
        {config.description}
      </span>
    </div>
  )
}

const difficultyColor = {
  Easy: 'text-green-500',
  Moderate: 'text-yellow-500',
  Hard: 'text-red-500',
}

export default function ChallengesList() {
  return (
    <div className="rounded-xl bg-nav-light p-4 shadow dark:bg-nav-dark">
      <h2 className="mb-3 text-lg font-semibold">Challenges</h2>

      {/* Scrollable container so the table does not overflow the page */}
      <div className="max-h-80 overflow-auto rounded-lg">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="sticky top-0 bg-nav-light dark:bg-nav-dark">
            <tr className="border-b border-gray-400/40 text-xs uppercase tracking-wide">
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Difficulty</th>
              <th className="px-4 py-3">Solution rate</th>
            </tr>
          </thead>
          <tbody>
            {CHALLENGES.map((challenge) => (
              <tr
                key={challenge.id}
                className="border-b border-gray-400/20 transition hover:bg-black/5 dark:hover:bg-white/5"
              >
                <td className="px-4 py-3">
                  <StatusIcon status={challenge.status} />
                </td>
                <td className="px-4 py-3">
                  <Link
                    to={`/workspace/${challenge.id}`}
                    className="font-medium text-indigo-500 hover:underline"
                  >
                    {challenge.title}
                  </Link>
                </td>
                <td className="px-4 py-3">{challenge.category}</td>
                <td className={`px-4 py-3 font-medium ${difficultyColor[challenge.difficulty] || ''}`}>
                  {challenge.difficulty}
                </td>
                <td className="px-4 py-3">{challenge.solutionRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
