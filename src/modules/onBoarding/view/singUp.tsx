import { View, Text, Image, TextInput, StyleSheet, Modal, Pressable } from 'react-native'
import React from 'react'
import { figures } from '../assets'
import { AppStrings } from '../../../utils/strings'
// import { Dropdown } from 'react-native-element-dropdown'
import { Gender, useSingUpVM } from '../viewmodels/singUpVM'
import { COLORS } from '../../../utils/colors'
import { singUpStyles } from './singUpStyles'
import { Dropdown } from '../../../components/commonDropdown'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { vw } from '../../../utils/dimensions'
const singUp = () => {
    
    const {gender,handleGender,termsChecked,handleTermsPress} = useSingUpVM();

  return (
    <KeyboardAwareScrollView 
    style={singUpStyles.container}
    enableOnAndroid = {true}
    extraScrollHeight={vw(90)}
    > 
    <View style={singUpStyles.arrowContainer}>
        <Pressable style={singUpStyles.arrowIcon}>
        <Image source={figures.backArrowIcon} style={singUpStyles.arrowIcon}/>
        </Pressable>
    </View>
    <View style={singUpStyles.header}>
        <Text style={singUpStyles.heading}>Let's Get You Started</Text>
        <Text style={singUpStyles.headingText}>Create your account to explore our application.</Text>
    </View>
    <View style={singUpStyles.form}>
        <View style={singUpStyles.name}>
            <TextInput placeholder= {AppStrings.firstName} 
            style={singUpStyles.firstName}
            placeholderTextColor={COLORS.placeHolder}
            />
            <TextInput placeholder= {AppStrings.lastInitial}
            placeholderTextColor={COLORS.placeHolder}
            style={singUpStyles.lastInitial}
            />
        </View>
        <Dropdown
        placeholder={AppStrings.selectGender}
        options={Gender}
        value={gender}
        onSelect={handleGender}
        />
        <TextInput placeholder= {AppStrings.enterYourEmail} 
            style={singUpStyles.email}
            placeholderTextColor={COLORS.placeHolder}
        />
        <View style={singUpStyles.address}>
            <View style={singUpStyles.half}>
            <Dropdown
        placeholder={AppStrings.State}
        options={[]}
        value={[]}
        onSelect={handleGender}
        /></View>
        <View style={singUpStyles.half}>
            <Dropdown
        placeholder={AppStrings.City}
        options={[]}
        value={[]}
        onSelect={handleGender}
        />
        </View>
        </View>
        <TextInput placeholder= {AppStrings.enterCongregation} 
            style={singUpStyles.email}
            placeholderTextColor={COLORS.placeHolder}
        />
        <TextInput placeholder= {AppStrings.enterPassword} 
            style={singUpStyles.email}
            placeholderTextColor={COLORS.placeHolder}
            secureTextEntry
        />
        <TextInput placeholder= {AppStrings.Zip} 
            style={singUpStyles.email}
            placeholderTextColor={COLORS.placeHolder}
        />
    </View>
    <Pressable style={singUpStyles.noCongregation}
    onPress={()=>{}}
    >
            <Text style={singUpStyles.noCongregationText}>I don’t see my Congregation</Text>
    </Pressable>
    <View style={singUpStyles.termsContainer}>
        <Pressable style={[singUpStyles.checkBox,{backgroundColor: termsChecked ? COLORS.activeDot : COLORS.White}]} onPress={handleTermsPress}>
            {termsChecked&&
            <Image source={figures.tickIcon} style={singUpStyles.checkIcon} resizeMode='contain'/>
            }
            </Pressable>
        <Text style={singUpStyles.terms}>
        By creating an account, I agree to the{' '}
        <Text style={singUpStyles.termsText}>
          Terms of Use,
        </Text>{' '}
        and{' '}
        <Text style={singUpStyles.termsText}>
          Privacy Policy.
        </Text>
      </Text>
    </View>
        <Pressable
                    style={({ pressed }) => [
                      singUpStyles.registerBtn,
                      pressed && singUpStyles.pressed,
                      {
                        backgroundColor: false
                          ? COLORS.activeDot
                          : COLORS.inactiveDot,
                      },
                    ]}
                    onPress={()=>{}}
                  >
                    <Text style={singUpStyles.registerText}>Register</Text>
                  </Pressable>
    <View style={singUpStyles.footer}>
                <Text style={singUpStyles.singInText}>Already have an account?</Text>
                <Pressable>
                    <Text style={singUpStyles.signInBtnText}> Sign In</Text>
                </Pressable>
            </View>
   </KeyboardAwareScrollView>
  )
}

export default singUp


