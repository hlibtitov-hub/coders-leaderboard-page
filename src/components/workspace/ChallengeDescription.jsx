import MarkdownPreview from '@uiw/react-markdown-preview'
import { useSelector } from 'react-redux'

// Renders the markdown-formatted description of the challenge.
export default function ChallengeDescription({ challenge }) {
  const theme = useSelector((state) => state.theme.mode)

  return (
    <div className="h-full overflow-auto rounded-xl bg-nav-light p-4 dark:bg-nav-dark">
      <div className="mb-2 flex items-center gap-3">
        <h1 className="text-xl font-bold">{challenge.title}</h1>
        <span className="rounded-full bg-indigo-500 px-2.5 py-0.5 text-xs font-semibold text-white">
          {challenge.difficulty}
        </span>
        <span className="text-sm text-gray-600 dark:text-gray-300">{challenge.category}</span>
      </div>
      <div data-color-mode={theme}>
        <MarkdownPreview source={challenge.description} />
      </div>
    </div>
  )
}
