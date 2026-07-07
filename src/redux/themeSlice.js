import { createSlice } from '@reduxjs/toolkit'

// Optional task: initialize the theme from the browser storage,
// so the user's last configuration is restored after reopening the tab.
const savedTheme = typeof window !== 'undefined' ? localStorage.getItem('theme') : null

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: savedTheme || 'light', // 'light' | 'dark'
  },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
    },
  },
})

export const { toggleTheme } = themeSlice.actions
export default themeSlice.reducer
