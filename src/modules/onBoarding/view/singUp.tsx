import { View, Text, Image, TextInput, StyleSheet, Modal } from 'react-native'
import React from 'react'
import { figures } from '../assets'
import { AppStrings } from '../../../utils/strings'
// import { Dropdown } from 'react-native-element-dropdown'
import { Gender, useSingUpVM } from '../viewmodels/singUpVM'
import { COLORS } from '../../../utils/colors'
import { singUpStyles } from './singUpStyles'
import { Dropdown } from '../../../components/commonDropdown'
const singUp = () => {
    
    const {gender,handleGender} = useSingUpVM();

  return (
    <View style={singUpStyles.container}>
    <View style={singUpStyles.arrowContainer}>
        <Image source={figures.backArrowIcon} style={singUpStyles.arrowIcon}/>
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
            <View style={{flex: 1}}>
            <Dropdown
        placeholder={AppStrings.State}
        options={[]}
        value={[]}
        onSelect={handleGender}
        /></View>
        <View style={{flex: 1}}>
            <Dropdown
        placeholder={AppStrings.City}
        options={[]}
        value={[]}
        onSelect={handleGender}
        />
        </View>
        </View>
        {/* <Dropdown
        data={Gender}
        placeholder= {AppStrings.selectGender}
        placeholderStyle = {singUpStyles.genderPlaceholder}
        labelField= "label"
        valueField= "value"
        value={gender}
        onChange={handleGender}
        style={singUpStyles.genderDropdown}
        statusBarIsT
        /> */}
        {/* <View style = {{
            width:'100%',
            height:52,
            backgroundColor:'red'
        }}></View> */}
        <TextInput />
    </View>
    <View></View>
    <View></View>
    <View></View>
    </View>
   
  )
}

export default singUp


