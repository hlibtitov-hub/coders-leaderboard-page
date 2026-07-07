import Navbar from '../components/Navbar'
import CategoriesList from '../components/CategoriesList'
import ChallengesList from '../components/ChallengesList'
import TrendingCategoriesBox from '../components/TrendingCategoriesBox'
import TopKCodersList from '../components/TopKCodersList'

// Home page: list of challenges, categories, trending categories and top 4 coders.
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <CategoriesList />
          <ChallengesList />
        </div>
        <div className="flex flex-col gap-6">
          <TrendingCategoriesBox />
          <TopKCodersList />
        </div>
      </main>
    </div>
  )
}
