import SliceApp from './slice/sliceApp.js'
import { configureStore } from '@reduxjs/toolkit'
const store=configureStore({
  reducer:{
    SliceApp:SliceApp
  }
})
export default store;
