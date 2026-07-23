
//All user instances which will be recieved in response from the API
//will be used in usaer profile screen
export interface User{
id:number
userName:string
email:string
firstName:string
lastName:string
gender:string
image:string
}
//extends function is used to add to more properties in the user other than Api response to store it in redux store
//will be used in auth service
export interface LoginResponse extends User{
AccessToken:string;
RefreshToken:string
}

//types and initial state declaration for the user that the user token and isAuthenticated can be either null or a string
//authslice we will be using authstate
export interface AuthState{
    user:User|null
    token:string|null
    isAuthenticated:boolean//used by the authentication
}