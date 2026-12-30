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

const Login = () => {
  const [viewPassword, setViewPassword] = useState(true);
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitState = email.trim().length > 0 && password.trim().length > 0;

  const handleShowPassword = useCallback(() => {
    setViewPassword(prev => !prev);
  }, []);

  const handleRememberPress = useCallback(() => {
    setRemember(prev => !prev);
  }, []);

  const handleEmailInput = useCallback(input => {
    setEmail(input);
  }, []);
  const handlePasswordInput = useCallback(input => {
    setPassword(input);
  }, []);

  return (
    <KeyboardAvoidingView style={styles.container}>
      <ScrollView>
        <View style={styles.iconContainer}>
          <Image source={figures.loginIcon} style={styles.icon} />
        </View>
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>
            Welcome Back! Your Field Is Ready For Harvest!
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            placeholder={AppStrings.enterYourEmail}
            value={email}
            onChangeText={handleEmailInput}
            style={styles.inputTxt}
            placeholderTextColor={COLORS.placeHolder}
          />
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Password"
              value={password}
              onChangeText={handlePasswordInput}
              style={styles.passwordInput}
              placeholderTextColor={COLORS.placeHolder}
              secureTextEntry={viewPassword}
            />
            <TouchableOpacity
              style={styles.eyeIconContainer}
              onPress={handleShowPassword}
            >
              <Image source={figures.eyeIcon} style={styles.eyeIcon} />
            </TouchableOpacity>
          </View>
          <Pressable
            onPress={handleRememberPress}
            style={styles.checkBoxContainer}
          >
            <View style={styles.checkBox}>
              {remember && (
                <Image source={figures.checkIcon} style={styles.checkIcon} />
              )}
            </View>
            <Text style={styles.checkBoxText}>Remember Me</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.submitBtn,
              pressed && styles.pressed,
              {
                backgroundColor: submitState
                  ? COLORS.activeDot
                  : COLORS.inactiveDot,
              },
            ]}
            onPress={() => {}}
          >
            <Text style={styles.submitText}>Submit</Text>
          </Pressable>
        </View>

        <View></View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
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
  },
  inputTxt: {
    backgroundColor: COLORS.textInputBg,
    marginHorizontal: vw(25),
    paddingLeft: vw(13),
    borderRadius: vw(10),
    color: COLORS.textInput,
    height: vw(56),
  },
  passwordContainer: {
    flexDirection: 'row',
    marginHorizontal: vw(25),
    backgroundColor: COLORS.textInputBg,
    borderRadius: vw(10),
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
    paddingLeft: vw(50),
    alignItems: 'center',
    marginTop: vw(10),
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
    fontWeight: '400',
    fontSize: vw(15),
  },
  checkIcon: {
    width: vw(12),
    height: vw(8),
  },
  submitBtn: {
    marginTop: vw(20),
    width: '90%',
    height: vw(56),
    borderRadius: vw(12),
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: vw(5),
  },
  submitText: {
    color: COLORS.White,
    fontWeight: '800',
    fontSize: vw(18),
  },
  pressed: {
    opacity: 0.7,
  },
});
