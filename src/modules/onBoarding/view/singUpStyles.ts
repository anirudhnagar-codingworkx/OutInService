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
        alignItems: 'center',
        marginBottom: vw(20),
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
        gap: vw(20),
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
        fontWeight: '700',
        fontSize: vw(16),
        color: COLORS.textInput,
        paddingLeft: vw(17),
    },
    lastInitial:{
        flex: 1,
        backgroundColor: COLORS.textInputBg,
        borderColor: COLORS.borderColor,
        borderWidth: vw(1),
        borderRadius: vw(10),
        height: vw(56),
        fontWeight: '700',
        fontSize: vw(16),
        color: COLORS.textInput,
        paddingLeft: vw(17),
    },
    email:{
        backgroundColor: COLORS.textInputBg,
        borderColor: COLORS.borderColor,
        borderWidth: vw(1),
        borderRadius: vw(10),
        height: vw(56),
        fontWeight: '700',
        fontSize: vw(16),
        color: COLORS.textInput,
        paddingLeft: vw(17),
    },
    address:{
        flexDirection: 'row',
        gap: vw(15),
    },
    half:{
        flex : 1,
    },
    noCongregation:{
        // marginLeft: vw(25),
        marginTop: vw(5),
        paddingHorizontal: vw(25),
    },
    noCongregationText:{
        fontWeight: '700',
        fontSize: vw(15),
        color: COLORS.activeDot,
    },
    passwordContainer: {
    flexDirection: 'row',
    // marginHorizontal: vw(25),
    // backgroundColor: COLORS.textInputBg,
    // borderRadius: vw(10),
    // borderColor: COLORS.borderColor,
    // borderWidth: vw(1),
    // alignItems: 'center',
    // // paddingRight: vw(10),
    marginTop: vw(15),
    backgroundColor: COLORS.textInputBg,
    borderColor: COLORS.borderColor,
    borderWidth: vw(1),
    borderRadius: vw(10),
    height: vw(56),
    
    paddingLeft: vw(7),
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    paddingLeft: vw(13),
    height: vw(56),
    color: COLORS.textInput,
    fontWeight: '700',
    fontSize: vw(16),
  },
  eyeIconContainer: {
    padding: vw(7),
  },
  eyeIcon: {
    width: vw(18),
    height: vw(15),
  },
    termsContainer:{
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: vw(25),
        marginTop: vw(40),
    },
    checkBox:{
        width: vw(20),
        height: vw(20),
        borderRadius: vw(15),
        borderColor: COLORS.textInput,
        borderWidth: vw(1),
        marginRight: vw(12),
        marginTop: vw(3),
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkIcon:{
        width: vw(9),
        height: vw(5.5),
    },
    terms:{
        flex: 1,
        fontWeight: '400',
        fontSize: vw(16),
        lineHeight: vw(24),
        paddingRight: vw(35),
    },
    termsText:{
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
    registerBtn:{
        marginTop: vw(30),
       height: vw(56),
       borderRadius: vw(12),
       justifyContent: 'center',
       alignItems: 'center',
       marginBottom: vw(5),
       marginHorizontal: vw(25),
    },
    registerText:{
        color: COLORS.White,
    fontWeight: '800',
    fontSize: vw(18),
    },
    pressed: {
    opacity: 0.7,
  },
  footer:{
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: vw(30),
    marginRight: vw(10),
    marginBottom: vw(400),
  },
  singInBtn:{
    marginTop: vw(10),
  },
  singInText:{
    fontWeight: '600',
    fontSize: vw(15),
    letterSpacing: vw(15*0.01),
  },
  signInBtnText:{
    fontWeight: '700',
    fontSize: vw(15),
    color: COLORS.activeDot,
  }
})