import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isAuthenticated: false,
  user: null, // { firstName, lastName, email, bio, avatarUrl, rank, score }
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn(state, action) {
      state.isAuthenticated = true
      state.user = {
        firstName: action.payload.firstName || action.payload.email.split('@')[0],
        lastName: action.payload.lastName || '',
        email: action.payload.email,
        bio: action.payload.bio || '',
        avatarUrl: action.payload.avatarUrl || 'https://i.pravatar.cc/150?img=3',
        rank: 12,
        score: 245,
      }
    },
    signOut(state) {
      state.isAuthenticated = false
      state.user = null
    },
    updateProfile(state, action) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
      }
    },
  },
})

export const { signIn, signOut, updateProfile } = authSlice.actions
export default authSlice.reducer
