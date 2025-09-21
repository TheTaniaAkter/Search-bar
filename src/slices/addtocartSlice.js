import { createSlice } from '@reduxjs/toolkit'

export const addtocartSlice = createSlice({
  name: 'cart',
  initialState: {
    value: 0,
  },
  reducers: {
    addtocart: (state,action) => {
      console.log(state.value);
      
      console.log(action.payload);
    },
 
  },
})


export const { addtocart } = addtocartSlice.actions

export default addtocartSlice.reducer