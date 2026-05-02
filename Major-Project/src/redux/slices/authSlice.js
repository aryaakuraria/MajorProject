// import { createSlice } from '@reduxjs/toolkit'

// const authSlice = createSlice({
//   name: 'auth',
//   initialState: {
//     user: null,
//     loading: false,
//   },
//   reducers: {
//     setUser: (state, action) => {
//       state.user = action.payload
//     },
//     setLoading: (state, action) => {
//       state.loading = action.payload
//     },
//     logout: (state) => {
//       state.user = null
//     },
//   },
// })

// export const { setUser, setLoading, logout } = authSlice.actions
// export default authSlice.reducer


import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
    }
  }
})

export const { setUser, logout } = authSlice.actions
export default authSlice.reducer