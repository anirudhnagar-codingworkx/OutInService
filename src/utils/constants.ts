import { Platform } from "react-native";
import { vw } from "./dimensions";

export const isAndroid = Platform.OS === 'android'

export const hitSlop_10 = {
    top: vw(10),
    bottom: vw(10),
    left: vw(10),
    right: vw(10),
}