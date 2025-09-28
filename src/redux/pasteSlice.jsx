import { createSlice } from '@reduxjs/toolkit'
import {toast} from 'react-hot-toast';

const savedPastes = localStorage.getItem("pastes");
let parsedPastes = [];

try {
  parsedPastes = savedPastes ? JSON.parse(savedPastes) : [];
} catch (e) {
  console.error("Invalid pastes in localStorage, resetting...");
  localStorage.removeItem("pastes"); // clear broken value
}

const initialState = {
  pastes: parsedPastes
};

export const pasteSlice = createSlice({
  name: 'pastes',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
      const paste=action.payload;
      state.pastes.push(paste);
  localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Created Successfully")
    },
   updateToPaste: (state, action) => {
  const updatedPaste = action.payload;  // ✅ this is the paste sent from Home.jsx
  const index = state.pastes.findIndex((p) => p._id === updatedPaste._id);

  if (index >= 0) {
    state.pastes[index] = updatedPaste; 
    localStorage.setItem("pastes", JSON.stringify(state.pastes));
    toast.success("updated successfully")
  }
},
    resetAllPastes: (state, action) => {
    
    },
    removeFromPastes:(state,action)=>{
      const pasteId=action.payload;
      const index=state.pastes.findIndex((item)=>item._id===pasteId);
      if(index>=0){
        state.pastes.splice(index,1);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.success("Past Deleted !")
      }

    }
  },
})

export const { addToPastes, updateToPaste, resetAllPastes, removeFromPastes} = pasteSlice.actions

export default pasteSlice.reducer