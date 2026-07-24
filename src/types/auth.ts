
//All user instances which will be recieved in response from the API
//will be used in usaer profile screen
export interface User{
id:number
username:string
email:string
firstName:string
lastName:string
gender:string
image:string
}
// Login request body
export interface LoginRequest {
  username: string;
  password: string;
}
//extends function is used to add to more properties in the user other than Api response to store it in redux store
//will be used in auth service
export interface LoginResponse extends User{
accessToken:string;
refreshToken:string
}

//types and initial state declaration for the user that the user token and isAuthenticated can be either null or a string
//authslice we will be using authstate
export interface AuthState{
    user:User|null
    token:string|null
    isAuthenticated:boolean//used by the authentication
}