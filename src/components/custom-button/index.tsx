import React from "react";
import { TouchableOpacity,Text,ActivityIndicator } from "react-native";
import { styles } from "./style";
import COLORS from "../../constants/colors";
interface CustomButtonProps{
lable:string,
onPress:()=>void,
loading?:boolean,
disabled?:boolean


}
export const CustomButton=({
    lable,
    onPress,
    loading=false,
    disabled=false
}:CustomButtonProps)=>{
    return(


        <TouchableOpacity
        style={[styles.button,disabled && styles.disabled]}
        onPress={onPress}
        disabled={disabled||loading}
        >{
            loading?(
                <ActivityIndicator color={COLORS.LIGHT_GRAY}/>
            ):(
                <Text style={styles.text}>{lable}</Text>
            )
        }

        </TouchableOpacity>
    )
}