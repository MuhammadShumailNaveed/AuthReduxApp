import {createSlice,PayloadAction} from '@reduxjs/toolkit'
import { AuthState,LoginResponse} from '../../types/auth'
//setting up the initial state when render
const initialState:AuthState={
    user:null,
    token:null,
    isAuthenticated:false
}

const authslice=createSlice({
name:'auth',
initialState,
reducers:{
//updating user data after successful login
    loginSuccess:(state,action:PayloadAction<LoginResponse>)=>{
       state.user = {
        id: action.payload.id,
        userName: action.payload.userName,
        email: action.payload.email,
        firstName: action.payload.firstName,
        lastName: action.payload.lastName,
        gender: action.payload.gender,
        image: action.payload.image,
      };


state.token=action.payload.AccessToken,
state.isAuthenticated=true
},
//updating state after logout
logout:state=>{
    state.user=null;
    state.token=null;
    state.isAuthenticated=false
}

}


})
export const {loginSuccess,logout}=authslice.actions
export default authslice.reducer