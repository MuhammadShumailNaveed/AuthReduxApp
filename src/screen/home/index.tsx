import { styles } from "./style";
import React from "react";
import { SafeAreaViewBase,Text } from "react-native";
export const home=()=>{

    return(

        <SafeAreaViewBase  style={styles.container}>
           <Text style={styles.title}>
              Home Screen
           </Text>

        </SafeAreaViewBase>
    )
}