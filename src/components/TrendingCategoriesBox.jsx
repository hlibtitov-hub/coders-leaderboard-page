import { TRENDING_CATEGORIES } from '../data/dummy'

// Lists the most submitted categories with the number
// of challenges available on the platform in each of them.
export default function TrendingCategoriesBox() {
  return (
    <div className="rounded-xl bg-nav-light p-4 shadow dark:bg-nav-dark">
      <h2 className="mb-3 text-lg font-semibold">Trending categories</h2>
      <ul>
        {TRENDING_CATEGORIES.map((item) => (
          <li
            key={item.category}
            className="flex items-center justify-between border-b border-gray-400/20 py-2 last:border-b-0"
          >
            <span>{item.category}</span>
            <span className="rounded-full bg-indigo-500 px-2.5 py-0.5 text-xs font-semibold text-white">
              {item.count}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
