import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TopLeftShape from '../components/TopLeftShape'
import { figures } from '../assets'

const Tutorial_01 = () => {
  return (
    <View style={styles.container}>
      <View pointerEvents='none' style={styles.topleftShape}>
        <TopLeftShape/>
      </View> 
      <Pressable
      onPress={()=>{}}
      style={({pressed})=>[
        styles.pressable,
        {opacity: pressed? 0.6 : 1}
      ]}
      >
        <Text style={styles.pressableText}>SKIP</Text>
      </Pressable>

      <View style={styles.image01Container}>
        <Image source={figures.tutorialIcon01} style={styles.image01}/>
      </View>
      <View>
      </View>
    </View>
  )
}

export default Tutorial_01

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    topleftShape:{
        position: 'absolute',
        top: 0,
        left: 0
    },
    pressable:{
        alignItems: 'flex-end',
        paddingTop: 60,
        paddingRight: 16,
        marginBottom: 20
    },
    pressableText:{
        fontWeight: '700',
        fontSize: 16
    },
    image01Container:{
        marginTop: 90
    },
    image01:{
        width: 360,
        height: 281
    }
})