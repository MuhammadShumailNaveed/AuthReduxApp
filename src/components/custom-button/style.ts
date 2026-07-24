import { Button, StyleSheet } from "react-native";
import COLORS from "../../constants/colors";


export const styles=StyleSheet.create(
    {

        button:{
            backgroundColor:COLORS.BLACK,
            height:50,
            borderRadius:8,
            justifyContent:'center',
            alignItems:'center',
            width:'auto'

        },

         text:{
            color:COLORS.WHITE,
            fontSize:16,
            fontWeight:'900'

         },
         disabled:{
            opacity:0.5
         }

    }
)