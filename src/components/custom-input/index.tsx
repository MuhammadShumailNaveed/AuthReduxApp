import React, { DO_NOT_USE_OR_YOU_WILL_BE_FIRED_EXPERIMENTAL_MEDIA_SRC_TYPES } from "react";
import { TextInput,TextInputProps,TouchableOpacity,View } from "react-native";
import styles
 from "./style";
 import COLORS from "../../constants/colors";
 interface CustomInputProp extends TextInputProps{
    rightIcon?:React.ReactNode,
    rightIconOnPress?:()=>void
 }
 export const CustomInput=({rightIcon,
    rightIconOnPress,
    ...props
 }:CustomInputProp)=>{
return(
    <View style={styles.container}>
        <View style={styles.inputContainer}>
            <TextInput style={styles.input}
            placeholderTextColor={COLORS.LIGHT_GRAY}
            {...props}/>
        {rightIcon &&(<TouchableOpacity
        onPress={rightIconOnPress}
        style={styles.iconContainer}>
            {rightIcon}
        </TouchableOpacity>)}
 
        </View>
    </View>
)
 }