import { StyleSheet } from "react-native";
import { COLORS } from "../../../utils/colors";
import { vw } from "../../../utils/dimensions";

export const singUpStyles = StyleSheet.create({
    container:{
        flex : 1,
        backgroundColor: COLORS.White,
    },
    arrowContainer:{
        width: vw(24),
        height: vw(24),
        paddingLeft: vw(16),
        marginTop: vw(87),
    },
    arrowIcon:{
        width: vw(24),
        height: vw(24)
    },
    header:{
        justifyContent: 'center',
        alignItems: 'center'
    },
    heading:{
        fontWeight: '800',
        fontSize: vw(30),
        textAlign: 'center',
    },
    headingText:{
        fontWeight: '400',
        fontSize: vw(16),
        color: COLORS.grayText,
    },
    form:{
        justifyContent: 'center',
        // alignItems: 'center',
        flex:1,
        paddingHorizontal: vw(25),
        gap: vw(5),
    },
    name:{
        flexDirection: 'row',
        gap: vw(15),
        // paddingHorizontal: vw(25),
    },
    firstName:{
        flex: 1,
        backgroundColor: COLORS.textInputBg,
        borderColor: COLORS.borderColor,
        borderWidth: vw(1),
        borderRadius: vw(10),
        height: vw(56),
    },
    lastInitial:{
        flex: 1,
        backgroundColor: COLORS.textInputBg,
        borderColor: COLORS.borderColor,
        borderWidth: vw(1),
        borderRadius: vw(10),
        height: vw(56),
    },
    email:{
        backgroundColor: COLORS.textInputBg,
        borderColor: COLORS.borderColor,
        borderWidth: vw(1),
        borderRadius: vw(10),
        height: vw(56),
    },
    genderDropdown:{
        // paddingHorizontal: vw(25),
        
        // height: vw(50),
        // width: vw(333),
        // borderRadius: vw(10),
        // backgroundColor: COLORS.textInputBg,
        // borderWidth: vw(1),
        // borderColor: COLORS.borderColor,
    },
    genderPlaceholder:{
        paddingLeft: vw(8),
        color: COLORS.grayInput,
    },
    address:{
        flexDirection: 'row',
    }
})