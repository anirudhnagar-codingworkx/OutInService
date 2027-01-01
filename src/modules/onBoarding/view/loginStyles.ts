import { StyleSheet } from "react-native";
import { COLORS } from "../../../utils/colors";
import { vw } from "../../../utils/dimensions";

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.White,
  },
  iconContainer: {
    marginTop: vw(80),
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: vw(107),
    height: vw(107),
    alignContent: 'center',
  },
  headingContainer: {
    width: vw(374),
    height: vw(74),
    marginTop: vw(20),
    paddingHorizontal: vw(10),
  },
  headingText: {
    fontWeight: '800',
    fontSize: vw(28),
    textAlign: 'center',
  },
  keyboardView: {
    flex: 1,
  },
  form: {
    marginTop: vw(60),
    paddingHorizontal: vw(25),
    // gap: vw(20)
  },
  inputTxt: {
    backgroundColor: COLORS.textInputBg,
    marginHorizontal: vw(25),
    paddingLeft: vw(13),
    borderRadius: vw(10),
    borderWidth: vw(1),
    borderColor: COLORS.borderColor,
    color: COLORS.textInput,
    height: vw(56),
  },
  passwordContainer: {
    flexDirection: 'row',
    marginHorizontal: vw(25),
    backgroundColor: COLORS.textInputBg,
    borderRadius: vw(10),
    borderColor: COLORS.borderColor,
    borderWidth: vw(1),
    alignItems: 'center',
    paddingRight: vw(10),
    marginTop: vw(15),
  },
  passwordInput: {
    flex: 1,
    paddingLeft: vw(13),
    height: vw(56),
    color: COLORS.textInput,
  },
  eyeIconContainer: {
    padding: 4,
  },
  eyeIcon: {
    width: vw(18),
    height: vw(15),
  },
  checkBoxContainer: {
    paddingLeft: vw(20),
    alignItems: 'center',
    // marginTop: vw(10),
    flexDirection: 'row',
    gap: vw(4),
  },
  checkBox: {
    width: vw(15),
    height: vw(15),
    borderRadius: vw(3),
    borderWidth: vw(1),
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkBoxText: {
    fontWeight: '700',
    fontSize: vw(15),
  },
  checkIcon: {
    width: vw(12),
    height: vw(8),
  },
  submitBtn: {
    marginTop: vw(20),
    height: vw(56),
    borderRadius: vw(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: vw(5),
    marginHorizontal: vw(25),
  },
  submitText: {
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
    marginTop: vw(170),
    marginRight: vw(10),
  },
  registerText:{
    fontWeight: '600',
    fontSize: vw(15),
    letterSpacing: vw(15*0.01),
  },
  registerBtnText:{
    fontWeight: '700',
    fontSize: vw(15),
    color: COLORS.activeDot,
  }

});
