import { useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { screenNames } from "../../../navigation/screenNames";

export const useLoginVM = ()=>{
  const [viewPassword, setViewPassword] = useState(true);
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitState = email.trim().length > 0 && password.trim().length > 0;
  const navigation = useNavigation();
  const handleShowPassword = useCallback(() => {
    setViewPassword(prev => !prev);
  }, []);

  const handleRememberPress = useCallback(() => {
    setRemember(prev => !prev);
  }, []);

  const handleEmailInput = useCallback((input:string) => {
    setEmail(input);
  }, []);
  const handlePasswordInput = useCallback((input:string) => {
    setPassword(input);
  }, []);

  const handleSubmit = useCallback(()=>{
    
  },[navigation])

  const handleRegsiterPress = useCallback(()=>{
    navigation.navigate(screenNames.SingUp)
  },[navigation])
  return {
    email,
    handleEmailInput,
    password,
        handlePasswordInput,
        remember,
        viewPassword,
        handleShowPassword,
        submitState,
        handleRememberPress,
        handleSubmit,
        handleRegsiterPress
  }
}