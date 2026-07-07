import { useState } from 'react'

// Shows the challenge's test cases: the coder can select a case,
// inspect its input/expected output and submit the solution.
export default function TestCases({ challenge }) {
  const [selected, setSelected] = useState(0)
  const tests = challenge.tests || []
  const activeTest = tests[selected]

  const handleSubmit = () => {
    // The grading service will be implemented in the backend part.
    alert('Solution submitted for grading! 🚀')
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-xl bg-nav-light dark:bg-nav-dark">
      <div className="flex items-center justify-between border-b border-gray-400/30 px-4 py-2">
        <span className="font-semibold">Test cases</span>
        <button
          onClick={handleSubmit}
          className="rounded-lg bg-green-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          Submit
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {tests.map((test, index) => (
            <button
              key={test.id}
              onClick={() => setSelected(index)}
              className={`rounded-lg px-3 py-1 text-sm font-medium transition ${
                selected === index
                  ? 'bg-indigo-600 text-white'
                  : 'bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20'
              }`}
            >
              Case {index + 1}
            </button>
          ))}
        </div>

        {activeTest && (
          <div className="flex flex-col gap-3 text-sm">
            <div>
              <p className="mb-1 font-medium">Input:</p>
              <pre className="overflow-auto rounded-lg bg-black/10 p-3 dark:bg-black/40">
                {activeTest.inputText}
              </pre>
            </div>
            <div>
              <p className="mb-1 font-medium">Expected output:</p>
              <pre className="overflow-auto rounded-lg bg-black/10 p-3 dark:bg-black/40">
                {activeTest.outputText}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
