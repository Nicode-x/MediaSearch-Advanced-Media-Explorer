import { createSlice } from "@reduxjs/toolkit";
import {Bounce, toast} from "react-toastify"

const initialState={
    items:JSON.parse(localStorage.getItem('collection')) || []
}

const collectionSlice=createSlice({
    name:"collection",
    initialState,
    reducers:{
        addCollection:function(state,action){
            const alreadyExist =state.items.find(
                item=>item.id===action.payload.id
            )
            if(!alreadyExist){
                state.items.push(action.payload)
                localStorage.setItem('collection',JSON.stringify(state.items));
            }
        },
        removeCollection:function(state,action){
            state.items=state.items.filter(
                item=>item.id !== action.payload.id    
            )
        localStorage.setItem('collection',JSON.stringify(state.items));
        },
        clearCollection:function(state){
            state.items=[]
            localStorage.removeItem('collection');

        },
        addedToast:function(){
            toast.success('Added to Collection', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
            });
        },
        removeToast:function(){
            toast.success('Removed From Collection', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
            });
        },
        clearToast:function(){
            toast.success('Collection Cleared', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
            });
        }


    }
})

export const {addCollection,removeCollection,clearCollection,addedToast,removeToast,clearToast}=collectionSlice.actions;
export default collectionSlice.reducer;
