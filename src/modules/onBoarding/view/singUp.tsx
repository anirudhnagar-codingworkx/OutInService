import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { figures } from '../assets';
import { AppStrings } from '../../../utils/strings';
import { Gender, useSingUpVM } from '../viewmodels/singUpVM';
import { COLORS } from '../../../utils/colors';
import { singUpStyles } from './singUpStyles';
import { Dropdown } from '../../../components/commonDropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { vw } from '../../../utils/dimensions';
import { hitSlop_10 } from '../../../utils/constants';
const singUp = () => {
  const {  
    termsChecked, handleTermsPress,
    viewPassword,handleShowPassword,
    handleBackArrowPress,
    handlers,form,
    isBtnActive,validaters,errors } =
    useSingUpVM();  

  return (
    <KeyboardAwareScrollView
      style={singUpStyles.container}
      enableOnAndroid={true}
      extraScrollHeight={vw(40)}
    >
      <View style={singUpStyles.arrowContainer}>
        <Pressable style={singUpStyles.arrowIcon} onPress={handleBackArrowPress}>
          <Image
            source={figures.backArrowIcon}
            style={singUpStyles.arrowIcon}
          />
        </Pressable>
      </View>
      <View style={singUpStyles.header}>
        <Text style={singUpStyles.heading}>{AppStrings.letsStarted}</Text>
        <Text style={singUpStyles.headingText}>
          {AppStrings.createYourApplication}
        </Text>
      </View>
      <View style={singUpStyles.form}>
        <View style={singUpStyles.name}>
          <TextInput
            placeholder={AppStrings.firstName}
            value={form.firstName}
            style={singUpStyles.firstName}
            placeholderTextColor={COLORS.placeHolder}
            onChangeText={handlers.firstName}
            onBlur={validaters.firstName}
          />{
            errors.firstName && <Text>{errors.firstName}</Text> 
          }
          <TextInput
            placeholder={AppStrings.lastInitial}
            value={form.lastInitial}
            placeholderTextColor={COLORS.placeHolder}
            style={singUpStyles.lastInitial}
            onChangeText={handlers.lastInitial}
          />
        </View>
        <Dropdown
          placeholder={AppStrings.selectGender}
          options={Gender}
          value={form.gender}
          onSelect={handlers.gender}
        />
        <TextInput
          placeholder={AppStrings.enterYourEmail}
          value={form.email}
          style={singUpStyles.email}
          placeholderTextColor={COLORS.placeHolder}
          onChangeText={handlers.email}
        />
        <View style={singUpStyles.address}>
          <View style={singUpStyles.half}>
            <Dropdown
              placeholder={AppStrings.State}
              options={[]}
              value={[]}
              onSelect={handlers.state}
            />
          </View>
          <View style={singUpStyles.half}>
            <Dropdown
              placeholder={AppStrings.City}
              options={[]}
              value={[]}
              onSelect={handlers.city}
            />
          </View>
        </View>
        <TextInput
          placeholder={AppStrings.enterCongregation}
          value={form.congregation}
          style={singUpStyles.email}
          placeholderTextColor={COLORS.placeHolder}
          onChangeText={handlers.congregation}
        />
        <View style={singUpStyles.passwordContainer}>
            <TextInput
              placeholder="Password"
              value={form.password}
              onChangeText={handlers.password}
              style={singUpStyles.passwordInput}
              placeholderTextColor={COLORS.placeHolder}
              secureTextEntry={viewPassword}
            />
            <TouchableOpacity
              style={singUpStyles.eyeIconContainer}
              onPress={handleShowPassword}
            >
              <Image source={viewPassword ? figures.eyeIcon  : figures.closedEyeIcon} style={singUpStyles.eyeIcon} />
            </TouchableOpacity>
          </View>
        <TextInput
          placeholder={AppStrings.Zip}
          value={form.zipcode}
          style={singUpStyles.email}
          placeholderTextColor={COLORS.placeHolder}
          onChangeText={handlers.zipcode}
        />
      </View>
      <Pressable style={singUpStyles.noCongregation} onPress={() => {}}>
        <Text style={singUpStyles.noCongregationText}>
          {AppStrings.iDontSeeCongregation}
        </Text>
      </Pressable>
      <View style={singUpStyles.termsContainer}>
        <Pressable
          style={[
            singUpStyles.checkBox,
            { backgroundColor: termsChecked ? COLORS.activeDot : COLORS.White },
          ]}
          onPress={handleTermsPress}
          hitSlop={hitSlop_10}
        >
          {termsChecked && (
            <Image
              source={figures.tickIcon}
              style={singUpStyles.checkIcon}
              resizeMode="contain"
            />
          )}
        </Pressable>
        <Text style={singUpStyles.terms}>
          {AppStrings.byCreatingAccount}{' '}
          <Text style={singUpStyles.termsText}>{AppStrings.termsOfUse}</Text> {AppStrings.and}{' '}
          <Text style={singUpStyles.termsText}>{AppStrings.privacyPolicy}</Text>
        </Text>
      </View>
      <Pressable
      disabled={!isBtnActive}
        style={({ pressed }) => [
          singUpStyles.registerBtn,
          pressed && singUpStyles.pressed,
          {
            backgroundColor: isBtnActive ? COLORS.activeDot : COLORS.inactiveDot,
          },
        ]}
        onPress={() => {}}
      >
        <Text style={singUpStyles.registerText}>{AppStrings.Register}</Text>
      </Pressable>
      <View style={singUpStyles.footer}>
        <Text style={singUpStyles.singInText}>{AppStrings.alreadyAccount}</Text>
        <Pressable>
          <Text style={singUpStyles.signInBtnText}>{AppStrings.singIn}</Text>
        </Pressable>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default singUp;
