import { StyleSheet, Text, View,Image } from 'react-native'
import React, { useEffect } from 'react'
import { figures } from '../assets'
import { useNavigation } from '@react-navigation/native'
import { screenNames } from '../../../navigation/screenNames'

const Splash = () => {

  const navigation = useNavigation();
  useEffect(()=>{
    const timerId = setTimeout(()=>{
      navigation.navigate(screenNames.Tutorial_01)
    },2500)

    return ()=>clearTimeout(timerId);
  },[])

  return (
    <View style={styles.container}>
      <Image source={figures.splashIcon} style={styles.splashIcon} />
    </View>
  )
}

export default Splash

const styles = StyleSheet.create({
  container:{
    flex : 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center'
  },
  splashIcon:{
    width: 241,
    height: 317
  }

})