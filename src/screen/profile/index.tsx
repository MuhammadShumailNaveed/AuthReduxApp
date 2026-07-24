import { styles } from "./style";
import React from "react";
import { SafeAreaViewBase,Text } from "react-native";
export const profile=()=>{

    return(

        <SafeAreaViewBase  style={styles.container}>
           <Text style={styles.title}>
            Welcome to your profile
           </Text>

        </SafeAreaViewBase>
    )
}