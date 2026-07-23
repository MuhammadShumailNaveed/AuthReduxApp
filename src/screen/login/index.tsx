import { styles } from "./style";
import React from "react";
import { SafeAreaViewBase,Text } from "react-native";
export const login=()=>{

    return(

        <SafeAreaViewBase  style={styles.container}>
           <Text style={styles.title}>
            Welcome to Login Screen
           </Text>

        </SafeAreaViewBase>
    )
}