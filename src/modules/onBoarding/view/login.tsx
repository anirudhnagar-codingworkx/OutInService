import {
  Image,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { figures } from '../assets';
import { vw } from '../../../utils/dimensions';
import { COLORS } from '../../../utils/colors';
import { AppStrings } from '../../../utils/strings';
import { useLoginVM } from '../viewmodels/loginVM';
import { loginStyles } from './loginStyles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { CommonTextInput } from '../../../components';

const Login = () => {
  
    const {email,handleEmailInput,
        password,
        handlePasswordInput,
        remember,
        viewPassword,
        handleShowPassword,
        submitState,
        handleRememberPress,handleSubmit,handleRegsiterPress} = useLoginVM()

  
  return (
    <KeyboardAwareScrollView
    style={loginStyles.container}
    enableOnAndroid = {true}
    extraScrollHeight={vw(90)}
    >
      
        <View style={loginStyles.iconContainer}>
          <Image source={figures.loginIcon} style={loginStyles.icon} />
        </View>
        <View style={loginStyles.headingContainer}>
          <Text style={loginStyles.headingText}>
            Welcome Back! Your Field Is Ready For Harvest!
          </Text>
        </View>

        <View style={loginStyles.form}>
          <CommonTextInput
          placeholder={AppStrings.enterYourEmail}
          placeholderTextColor={COLORS.placeHolder}
          containerStyle={{marginBottom: vw(20)}}
          inputStyle={{fontWeight: '600'}}
          value={email}
          onChangeText={handleEmailInput}
          />
          {/* <TextInput
            placeholder={AppStrings.enterYourEmail}
            value={email}
            onChangeText={handleEmailInput}
            style={loginStyles.inputTxt}
            placeholderTextColor={COLORS.placeHolder}
            onBlur={()=>{
              console.log('Fnc call')
            }}
          /> */}
          <CommonTextInput
          placeholder= {AppStrings.Password}
          placeholderTextColor={COLORS.placeHolder}
          containerStyle={{marginBottom: vw(5)}}
          inputStyle={{fontWeight: '600'}}
          value= {password}
          onChangeText={handlePasswordInput}
          secureTextEntry={viewPassword}
          icon={<TouchableOpacity
              style={loginStyles.eyeIconContainer}
              onPress={handleShowPassword}
            >
              <Image source={viewPassword ? figures.eyeIcon  : figures.closedEyeIcon} style={loginStyles.eyeIcon} />
            </TouchableOpacity>}
          />
          {/* <View style={loginStyles.passwordContainer}>
            <TextInput
              placeholder="Password"
              value={password}
              onChangeText={handlePasswordInput}
              style={loginStyles.passwordInput}
              placeholderTextColor={COLORS.placeHolder}
              secureTextEntry={viewPassword}
            />
            <TouchableOpacity
              style={loginStyles.eyeIconContainer}
              onPress={handleShowPassword}
            >
              <Image source={viewPassword ? figures.eyeIcon  : figures.closedEyeIcon} style={loginStyles.eyeIcon} />
            </TouchableOpacity>
          </View> */}
          <Pressable
            onPress={handleRememberPress}
            style={loginStyles.checkBoxContainer}
          >
            <View style={[loginStyles.checkBox,{borderColor: remember ? COLORS.activeDot: COLORS.textInput}]}>
              {remember && (
                <Image source={figures.checkIcon} style={loginStyles.checkIcon} />
              )}
            </View>
            <Text style={loginStyles.checkBoxText}>Remember Me</Text>
          </Pressable>

          <Pressable
          disabled={!submitState}
            style={({ pressed }) => [
              loginStyles.submitBtn,
              pressed && loginStyles.pressed,
              {
                backgroundColor: submitState
                  ? COLORS.activeDot
                  : COLORS.inactiveDot,
              },
            ]}
            onPress={handleSubmit}
          >
            <Text style={loginStyles.submitText}>Submit</Text>
          </Pressable>
        </View>

        <View style={loginStyles.footer}>
            <Text style={loginStyles.registerText}>Don't have an account?</Text>
            <Pressable onPress={handleRegsiterPress}>
                <Text style={loginStyles.registerBtnText}>Register Now</Text>
            </Pressable>
        </View>
      
    </KeyboardAwareScrollView>
  );
};

export default Login;
