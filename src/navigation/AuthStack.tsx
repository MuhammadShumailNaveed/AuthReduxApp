import React from "react";
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import { login } from "../screen/login";
import { ROUTES} from "../constants/routes";

const Stack=createNativeStackNavigator()
export const AuthStack=()=>{
    return(

        <Stack.Navigator screenOptions={{
    headerShown:false
}}>
            <Stack.Screen
            name={ROUTES.LOGIN}
            component={login}
            />


        </Stack.Navigator>
    )
}