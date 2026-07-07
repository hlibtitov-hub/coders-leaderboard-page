import { useParams, Navigate } from 'react-router-dom'
import Split from 'react-split'
import Navbar from '../components/Navbar'
import ChallengeDescription from '../components/workspace/ChallengeDescription'
import Playground from '../components/workspace/Playground'
import { CHALLENGES } from '../data/dummy'

// Workspace page, accessed via /workspace/:challengeId.
// The challengeId route parameter is used to fetch the challenge's data.
export default function Workspace() {
  const { challengeId } = useParams()
  const challenge = CHALLENGES.find((c) => c.id === Number(challengeId))

  if (!challenge) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="flex h-screen flex-col">
      <Navbar />
      <Split
        sizes={[50, 50]}
        minSize={280}
        gutterSize={8}
        className="flex flex-1 overflow-hidden p-4"
      >
        <ChallengeDescription challenge={challenge} />
        <Playground challenge={challenge} />
      </Split>
    </div>
  )
}
