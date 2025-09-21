import { configureStore } from '@reduxjs/toolkit'
import  addtocartSlice  from '/src/slices/addtocartSlice'

export default configureStore({
  reducer: {
    addtocart:addtocartSlice,
  }
})