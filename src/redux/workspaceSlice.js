import { createSlice } from '@reduxjs/toolkit'

// Workspace slice keeps the code editor configuration:
// the selected programming language and the font size.
const workspaceSlice = createSlice({
  name: 'workspace',
  initialState: {
    language: 'python', // 'python' | 'javascript'
    fontSize: 14,
  },
  reducers: {
    setLanguage(state, action) {
      state.language = action.payload
    },
    setFontSize(state, action) {
      state.fontSize = action.payload
    },
  },
})

export const { setLanguage, setFontSize } = workspaceSlice.actions
export default workspaceSlice.reducer
