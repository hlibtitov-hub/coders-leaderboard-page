import Navbar from '../components/Navbar'
import ProfileForm from '../components/profile/ProfileForm'
import SolvedStats from '../components/profile/SolvedStats'
import SubmissionHeatmap from '../components/profile/SubmissionHeatmap'

// Profile page: coders can view and manage their profile details.
// The layout is responsive: on small screens the two columns stack vertically.
export default function Profile() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-2">
        <ProfileForm />
        <div className="flex flex-col gap-6">
          <SolvedStats />
          <SubmissionHeatmap />
        </div>
      </main>
    </div>
  )
}
