import { StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextStyle, View, ViewStyle } from "react-native"
import { vw } from "../../utils/dimensions";
import { COLORS } from "../../utils/colors";


interface Props extends TextInputProps{
    containerStyle?: StyleProp<ViewStyle>;
    error?: string;
    inputStyle?: StyleProp<TextStyle>;
    icon?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
}

const CommonTextInput = ({
    containerStyle,
    error,
    inputStyle,
    icon,
    style,
    ...rest
}:Props)=>{
    return(
        <View style={[styles.container,containerStyle]}>
        <View style={[styles.inputContainer,error?styles.error:null,style]}>
        <TextInput 
        style={[styles.input,inputStyle]}
        {...rest}
        />
        {icon?<View style={styles.icon}>{icon}</View>:null}
        </View>
        {error?<Text style={styles.errorText}>{error}</Text>:null}
        </View>
    )
}

export default CommonTextInput

const styles = StyleSheet.create({
    container:{
        // width: '100%'
    },
    inputContainer:{
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: vw(1),
        borderColor: COLORS.borderColor,
        borderRadius: vw(10),
        backgroundColor: COLORS.textInputBg,
        height: vw(56),
    },
    input:{
        flex: 1,
        paddingLeft: vw(17),
        fontWeight: '700',
        fontSize: vw(16),
        color: COLORS.textInput,
    },
    icon:{
        padding: vw(7),
    },
    error:{
        borderColor: COLORS.error,
    },
    errorText:{
        color: COLORS.error,
        fontSize: vw(12),
    }
})