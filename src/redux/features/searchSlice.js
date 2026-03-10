import { createSlice } from "@reduxjs/toolkit";

export const searchSlice=createSlice({
    name:"search",
    initialState:{
        query:'',
        activeTab:'',
        results:[],
        loading:false,
        error:null
    },
    reducers:{
        setQuery:function(state,action){
                state.query=action.payload

        },
        setActiveTabs:function(state,action){
            state.activeTab=action.payload
        },
        setLoading:function(state){
            state.loading=true
            state.error=null

        },
        setResults:function(state,action){
            state.loading=false
            state.results=action.payload

        },
        setError:function(state,action){
            state.error=action.payload
            state.loading=false

        },
        clearResults(state){
            state.results=[]
        },
    }
})

export const{setActiveTabs,setError,setLoading,setQuery,setResults,clearResults}=searchSlice.actions
export default searchSlice.reducer