import { StyleSheet } from "react-native";
import { vw } from "../../../utils/dimensions";
import { COLORS } from "../../../utils/colors";

export const tutorialStyles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: COLORS.White,
    },
    topleftShape:{
        position: 'absolute',
        top: 0,
        left: 0
    },
    header:{
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      height: vw(100),
      paddingTop: vw(60),
      paddingRight: vw(16),
    },
    pressable:{
        padding: vw(8)
    },
    pressableSkipText:{
        fontWeight: '700',
        fontSize: vw(16)
    },
    flatList:{ 
      flexGrow: 0,
    },
    image01Container:{
        marginTop: vw(90),
        alignItems: 'center'
    },
    image01:{
        width: vw(360),
        height: vw(281)
    },
    footer:{
      paddingHorizontal: vw(28),
      paddingBottom: vw(36),
      marginTop: vw(10),
      alignItems: 'center',
    },
    dotsRow:{
      flexDirection: 'row',
      gap: vw(6),
      marginBottom: vw(24)
    },
    dot:{
      height: vw(4),
      borderRadius: vw(2)
    },
    activeDot:{
      width: vw(18),
      backgroundColor: COLORS.activeDot
    },
    inactiveDot:{
      width: vw(10),
      backgroundColor: COLORS.inactiveDot
    },
    title:{
      fontWeight: '700',
      fontSize: vw(24),
      textAlign: 'center',
      paddingHorizontal: vw(15),
      marginBottom: vw(12)
    },
    description:{
      fontWeight: '400',
      fontSize: vw(16),
      textAlign: 'center',
      marginBottom: vw(10),
      lineHeight: vw(30),
      paddingHorizontal: vw(10)
    },
    pressed:{
      opacity: 0.7
    },
    getStartedBtn:{
      width: '90%',
      height: vw(56),
      borderRadius: vw(12),
      alignSelf: 'center',
      backgroundColor: COLORS.activeDot,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vw(5),
      marginTop: vw(15)
    },
    getStartedText:{
      color: COLORS.White,
      fontWeight: '800',
      fontSize: vw(18)
    },
    ringContainer:{
      justifyContent: 'center',
      alignItems: 'center',
      
    },
    ring5:{
      width: vw(104),
      height: vw(104),
      borderRadius: vw(104),
      justifyContent: 'center',
      backgroundColor: COLORS.arrowRing5,
      alignItems: 'center'
    },
    ring4:{
      width: vw(92),
      height: vw(92),
      borderRadius: vw(92),
      backgroundColor: COLORS.arrowRing4,
      justifyContent: 'center',
      alignItems: 'center'
    },
    ring3:{
      width: vw(80),
      height: vw(80),
      borderRadius: vw(80),
      backgroundColor: COLORS.arrowRing3,
      justifyContent: 'center',
      alignItems: 'center'
    },
    ring2:{
      width: vw(68),
      height: vw(68),
      borderRadius: vw(68),
      backgroundColor: COLORS.arrowRing2,
      justifyContent: 'center',
      alignItems: 'center'
    },
    ring1:{
      width: vw(56),
      height: vw(56),
      borderRadius: vw(56),
      backgroundColor: COLORS.arrowRing1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    arrowIcon:{
      width: vw(40),
      height: vw(40),
      resizeMode: 'contain'
    }

})