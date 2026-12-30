import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import React, { useCallback, useRef, useState } from 'react'
import TopLeftShape from '../components/TopLeftShape'
import { figures } from '../assets'
import { COLORS } from '../../../utils/colors'
import { vw } from '../../../utils/dimensions'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { screenNames } from '../../../navigation/screenNames'

const Slides = [
  {
    id: 1,
    image: figures.tutorialIcon01,
    title: "Immediately See Who Is Available to Work In Service",
    body: "With Out In Service you can see who is ready to partner up for service in your area."
  },
  {
    id: 2,
    image: figures.tutorialIcon02,
    title: "Widen Out Your Association\n(1 Peter 2:17)",
    body: "Out In Service can assist you in getting to know your brothers and sisters better!"
  },
  {
    id: 3,
    image: figures.tutorialIcon03,
    title: "We Run On Donations",
    body: "The Out In Service app was created by a pioneer brother and his 12 year old future pioneer son."
  }
]

const Tutorial = () => {
  const { width } = useWindowDimensions();
  const [currentIndex,setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const isLastSlide = currentIndex === Slides.length - 1;

  const insets = useSafeAreaInsets();

  const navigation = useNavigation();

  const onFinish = useCallback(()=>{
    navigation.navigate(screenNames.Login)
  },[navigation])

  const keyExtractor = useCallback((item)=>{
    return(
      item.id.toString()
    )
  },[])

  const handleMomentumScrollEnd = useCallback((e)=>{
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX/width);
    setCurrentIndex(index);
  },[])

  const handleNextBtnClick = useCallback(()=>{
    if(isLastSlide) {
      onFinish()
    }else{
      const nextIndex = currentIndex + 1
      flatListRef.current?.scrollToIndex({index: nextIndex})
      setCurrentIndex(nextIndex)
    }
  },[currentIndex,isLastSlide])

  const getItemLayout = useCallback((_,index)=>({
    length: width,
    offset: width * index,
    index,
    
    }),[])

    const renderSlide = useCallback(({item})=>{
      return(
      <View style={[styles.image01Container,{width}]}>
        <Image 
        source={item.image}
        style={styles.image01}
        resizeMode= 'contain'
        />
      </View>
      )
    },[width])

  return (
    <View style={[styles.container,{paddingBottom: insets.bottom}]}>
      <View pointerEvents='none' style={styles.topleftShape}>
        <TopLeftShape/>
      </View> 
      <View style={styles.header}>
      {!isLastSlide && (<Pressable
      onPress={onFinish}
      style={({pressed})=>[
        styles.pressable,
        {opacity: pressed? 0.6 : 1}
      ]}
      >
        <Text style={styles.pressableSkipText}>SKIP</Text>
      </Pressable>)
      }
      </View>
      
      
      <FlatList
      ref = {flatListRef}
      data = {Slides}
      style = {styles.flatList}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator = {false}
      keyExtractor = {keyExtractor}
      onMomentumScrollEnd = {handleMomentumScrollEnd}
      getItemLayout={getItemLayout}
      renderItem={renderSlide}
      />
      
      <View style={styles.footer}>
        <View style={styles.dotsRow}>
        {Slides.map((_,index)=>(
          <View
          key = {index}
          style={[styles.dot,
            currentIndex >= index ? styles.activeDot : styles.inactiveDot,
          ]}
          />
        ))}
        </View>
      </View>
      <Text style={styles.title}>{Slides[currentIndex].title}</Text>
      <Text style={styles.description}>
        {Slides[currentIndex].body}
      </Text>

      {isLastSlide ? (
        <Pressable
        style = {({pressed}) =>[
          styles.getStartedBtn,
          pressed && styles.pressed,
        ]}
        onPress={handleNextBtnClick}
        >
          <Text style={styles.getStartedText}>Get Started</Text>
        </Pressable>
      ):(
        <Pressable
        style={({pressed})=>[
          styles.ringContainer,
          pressed && styles.pressed,
        ]}
        onPress={handleNextBtnClick}
        >
          <View style={styles.ring5}>
            <View style={styles.ring4}>
              <View style={styles.ring3}>
                <View style={styles.ring2}>
                  <View style={styles.ring1}>
                    <Image source={figures.arrowIcon} style={styles.arrowIcon} />
                  </View>
                </View>
              </View>
            </View>
          </View>
          
        </Pressable>
      )
      }
    </View>
  )
}

export default Tutorial

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: COLORS.White,
    },
    topleftShape:{
        position: 'absolute',
        top: 0,
        left: 0
    },
    header:{
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      height: vw(100),
      paddingTop: vw(60),
      paddingRight: vw(16),
    },
    pressable:{
        padding: vw(8)
    },
    pressableSkipText:{
        fontWeight: '700',
        fontSize: vw(16)
    },
    flatList:{ 
      flexGrow: 0,
    },
    image01Container:{
        marginTop: vw(90),
        alignItems: 'center'
    },
    image01:{
        width: vw(360),
        height: vw(281)
    },
    footer:{
      paddingHorizontal: vw(28),
      paddingBottom: vw(36),
      marginTop: vw(10),
      alignItems: 'center',
    },
    dotsRow:{
      flexDirection: 'row',
      gap: vw(6),
      marginBottom: vw(24)
    },
    dot:{
      height: vw(4),
      borderRadius: vw(2)
    },
    activeDot:{
      width: vw(18),
      backgroundColor: COLORS.activeDot
    },
    inactiveDot:{
      width: vw(10),
      backgroundColor: COLORS.inactiveDot
    },
    title:{
      fontWeight: '700',
      fontSize: vw(24),
      textAlign: 'center',
      paddingHorizontal: vw(15),
      marginBottom: vw(12)
    },
    description:{
      fontWeight: '400',
      fontSize: vw(16),
      textAlign: 'center',
      marginBottom: vw(10),
      lineHeight: vw(30),
      paddingHorizontal: vw(10)
    },
    pressed:{
      opacity: 0.7
    },
    getStartedBtn:{
      width: '90%',
      height: vw(56),
      borderRadius: vw(12),
      alignSelf: 'center',
      backgroundColor: COLORS.activeDot,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vw(5),
      marginTop: vw(15)
    },
    getStartedText:{
      color: COLORS.White,
      fontWeight: '800',
      fontSize: vw(18)
    },
    ringContainer:{
      justifyContent: 'center',
      alignItems: 'center',
      
    },
    ring5:{
      width: vw(104),
      height: vw(104),
      borderRadius: vw(104),
      justifyContent: 'center',
      backgroundColor: COLORS.arrowRing5,
      alignItems: 'center'
    },
    ring4:{
      width: vw(92),
      height: vw(92),
      borderRadius: vw(92),
      backgroundColor: COLORS.arrowRing4,
      justifyContent: 'center',
      alignItems: 'center'
    },
    ring3:{
      width: vw(80),
      height: vw(80),
      borderRadius: vw(80),
      backgroundColor: COLORS.arrowRing3,
      justifyContent: 'center',
      alignItems: 'center'
    },
    ring2:{
      width: vw(68),
      height: vw(68),
      borderRadius: vw(68),
      backgroundColor: COLORS.arrowRing2,
      justifyContent: 'center',
      alignItems: 'center'
    },
    ring1:{
      width: vw(56),
      height: vw(56),
      borderRadius: vw(56),
      backgroundColor: COLORS.arrowRing1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    arrowIcon:{
      width: vw(40),
      height: vw(40),
      resizeMode: 'contain'
    }

})