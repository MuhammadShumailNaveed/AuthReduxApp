import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AuthStack } from "./AuthStack";
import AppStack  from "./AppStack";
import { useAppSelector } from "../redux/hooks";
export const RootNavigator=()=>{
    const isAuthenticated=useAppSelector(
        state=>state.auth.isAuthenticated
    )
    return(
        <NavigationContainer>
            {isAuthenticated ? <AppStack/>:<AuthStack/>}
        </NavigationContainer>
    )
}