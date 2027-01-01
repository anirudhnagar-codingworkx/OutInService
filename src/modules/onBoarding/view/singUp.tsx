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
// import { Dropdown } from '../../../components/commonDropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { vw } from '../../../utils/dimensions';
import { hitSlop_10 } from '../../../utils/constants';
import { CommonDropdown, CommonTextInput } from '../../../components';
// import Dropdown from '../../../components/commonDropdown';
const SingUp = () => {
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
          <CommonTextInput 
          placeholder={AppStrings.firstName}
          placeholderTextColor={COLORS.placeHolder}
          value={form.firstName}
          onChangeText={handlers.firstName}
          onBlur={validaters.firstName}
          containerStyle={singUpStyles.half}
          error={errors.firstName}
          />
          
          {/* <TextInput
            placeholder={AppStrings.firstName}
            value={form.firstName}
            style={singUpStyles.firstName}
            placeholderTextColor={COLORS.placeHolder}
            onChangeText={handlers.firstName}
            onBlur={validaters.firstName}
          />{
            errors.firstName && <Text>{errors.firstName}</Text> 
          } */}
          <CommonTextInput 
          placeholder={AppStrings.lastInitial}
          placeholderTextColor={COLORS.placeHolder}
          value={form.lastInitial}
          onChangeText={handlers.lastInitial}
          onBlur={validaters.lastInitial}
          containerStyle={singUpStyles.half}
          error={errors.lastInitial}
          />
          {/* <TextInput
            placeholder={AppStrings.lastInitial}
            value={form.lastInitial}
            placeholderTextColor={COLORS.placeHolder}
            style={singUpStyles.lastInitial}
            onChangeText={handlers.lastInitial}
          /> */}
        </View>
        
        <CommonDropdown
          placeholder={AppStrings.selectGender}
          options={Gender}
          value={form.gender}
          onSelect={handlers.gender}
        />
        <CommonTextInput 
        placeholder={AppStrings.enterYourEmail}
        placeholderTextColor={COLORS.placeHolder}
        value={form.email}
        onChangeText={handlers.email}
        onBlur={validaters.email}
        error={errors.email}
        />
        {/* <TextInput
          placeholder={AppStrings.enterYourEmail}
          value={form.email}
          style={singUpStyles.email}
          placeholderTextColor={COLORS.placeHolder}
          onChangeText={handlers.email}
        /> */}
        <View style={singUpStyles.address}>
          <View style={singUpStyles.half}>
            <CommonDropdown
              placeholder={AppStrings.State}
              options={[]}
              value={[]}
              onSelect={handlers.state}
            />
          </View>
          <View style={singUpStyles.half}>
            <CommonDropdown
              placeholder={AppStrings.City}
              options={[]}
              value={[]}
              onSelect={handlers.city}
            />
          </View>
        </View>
        <CommonTextInput
        placeholder={AppStrings.enterCongregation}
        placeholderTextColor={COLORS.placeHolder}
        value={form.congregation}
        onChangeText={handlers.congregation}
        onBlur={validaters.congregation}
        error={errors.congregation}
        />
        {/* <TextInput
          placeholder={AppStrings.enterCongregation}
          value={form.congregation}
          style={singUpStyles.email}
          placeholderTextColor={COLORS.placeHolder}
          onChangeText={handlers.congregation}
        /> */}
        <CommonTextInput
        placeholder={AppStrings.Password}
        placeholderTextColor={COLORS.placeHolder}
        value={form.password}
        secureTextEntry={viewPassword}
        onChangeText={handlers.password}
        onBlur={validaters.password}
        icon={<TouchableOpacity
              style={singUpStyles.eyeIconContainer}
              onPress={handleShowPassword}
            >
              <Image source={viewPassword ? figures.eyeIcon  : figures.closedEyeIcon} style={singUpStyles.eyeIcon} />
            </TouchableOpacity>}
        error={errors.password}
        />
        {/* <View style={singUpStyles.passwordContainer}>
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
          </View> */}
        <CommonTextInput
        placeholder={AppStrings.Zip} 
        value={form.zipcode}
        placeholderTextColor={COLORS.placeHolder}
        onChangeText={handlers.zipcode}
        onBlur={validaters.zipcode}
        error={errors.zipcode}
        />
        {/* <TextInput
          placeholder={AppStrings.Zip}
          value={form.zipcode}
          style={singUpStyles.email}
          placeholderTextColor={COLORS.placeHolder}
          onChangeText={handlers.zipcode}
        /> */}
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
        <Pressable onPress={handleBackArrowPress}>
          <Text style={singUpStyles.signInBtnText}>{AppStrings.singIn}</Text>
        </Pressable>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default SingUp;
