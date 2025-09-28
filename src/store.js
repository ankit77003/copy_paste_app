import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './redux/pasteSlice'  // ✅ import default reducer

export const store = configureStore({
  reducer: {
    paste: pasteReducer,   // ✅ pass the reducer function
  },
})
