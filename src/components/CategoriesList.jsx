import { CATEGORIES } from '../data/dummy'

function Category({ name }) {
  return (
    <button className="rounded-full bg-nav-light px-4 py-1.5 text-sm font-medium shadow-sm transition hover:bg-indigo-500 hover:text-white dark:bg-nav-dark">
      {name}
    </button>
  )
}

export default function CategoriesList() {
  return (
    <div className="flex flex-wrap gap-3">
      {CATEGORIES.map((category) => (
        <Category key={category} name={category} />
      ))}
    </div>
  )
}
