import { useState } from 'react'
import Split from 'react-split'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { javascript } from '@codemirror/lang-javascript'
import { useSelector, useDispatch } from 'react-redux'
import { setLanguage, setFontSize } from '../../redux/workspaceSlice'
import DropDown from '../DropDown'
import TestCases from './TestCases'

const DEFAULT_CODE = {
  python: '# Write your solution here\n\ndef solve():\n    pass\n',
  javascript: '// Write your solution here\n\nfunction solve() {\n\n}\n',
}

// The Playground hosts the code editor (top half) and the test cases (bottom half).
export default function Playground({ challenge }) {
  const dispatch = useDispatch()
  const { language, fontSize } = useSelector((state) => state.workspace)
  const theme = useSelector((state) => state.theme.mode)
  const [code, setCode] = useState(DEFAULT_CODE[language])

  const extensions = language === 'python' ? [python()] : [javascript()]

  const handleLanguageChange = (value) => {
    dispatch(setLanguage(value))
    setCode(DEFAULT_CODE[value])
  }

  return (
    <Split
      direction="vertical"
      sizes={[60, 40]}
      minSize={120}
      gutterSize={8}
      className="flex h-full flex-col"
    >
      {/* Top: editor configuration + code editor */}
      <div className="flex flex-col overflow-hidden rounded-xl bg-nav-light dark:bg-nav-dark">
        <div className="flex flex-wrap items-center gap-4 border-b border-gray-400/30 px-4 py-2">
          <DropDown
            label="Language"
            value={language}
            onChange={handleLanguageChange}
            options={[
              { value: 'python', label: 'Python' },
              { value: 'javascript', label: 'JavaScript' },
            ]}
          />
          <DropDown
            label="Font size"
            value={String(fontSize)}
            onChange={(value) => dispatch(setFontSize(Number(value)))}
            options={[12, 14, 16, 18, 20].map((size) => ({
              value: String(size),
              label: `${size}px`,
            }))}
          />
        </div>
        <div className="flex-1 overflow-auto" style={{ fontSize: `${fontSize}px` }}>
          <CodeMirror
            value={code}
            height="100%"
            theme={theme === 'dark' ? 'dark' : 'light'}
            extensions={extensions}
            onChange={(value) => setCode(value)}
          />
        </div>
      </div>

      {/* Bottom: test cases + submit */}
      <TestCases challenge={challenge} />
    </Split>
  )
}
