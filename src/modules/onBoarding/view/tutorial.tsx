import { FlatList, Image, Pressable, Text, View } from "react-native"
import { tutorialStyles } from "./tutorialStyles"
import TopLeftShape from "../components/TopLeftShape"
import { figures } from "../assets"
import { useTutorialVM } from "../viewmodels/tutorialVM"
import { useCallback } from "react"


const Tutorial = ()=>{
    const { width,insets,isLastSlide, 
        flatListRef,
        Slides,
        getItemLayout,
        onFinish,
        keyExtractor,
        handleMomentumScrollEnd,
        currentIndex,
        handleNextBtnClick

    }  = useTutorialVM();
    const renderSlide = useCallback(({item})=>{
      return(
      <View style={[tutorialStyles.image01Container,{width}]}>
        <Image 
        source={item.image}
        style={tutorialStyles.image01}
        resizeMode= 'contain'
        />
      </View>
      )
    },[width])

     return (
    <View style={[tutorialStyles.container,{paddingBottom: insets.bottom}]}>
      <View pointerEvents='none' style={tutorialStyles.topleftShape}>
        <TopLeftShape/>
      </View> 
      <View style={tutorialStyles.header}>
      {!isLastSlide && (<Pressable
      onPress={onFinish}
      style={({pressed})=>[
        tutorialStyles.pressable,
        {opacity: pressed? 0.6 : 1}
      ]}
      >
        <Text style={tutorialStyles.pressableSkipText}>SKIP</Text>
      </Pressable>)
      }
      </View>
      
      
      <FlatList
      ref = {flatListRef}
      data = {Slides}
      style = {tutorialStyles.flatList}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator = {false}
      keyExtractor = {keyExtractor}
      onMomentumScrollEnd = {handleMomentumScrollEnd}
      getItemLayout={getItemLayout}
      renderItem={renderSlide}
      />
      
      <View style={tutorialStyles.footer}>
        <View style={tutorialStyles.dotsRow}>
        {Slides.map((_,index)=>(
          <View
          key = {index}
          style={[tutorialStyles.dot,
            currentIndex >= index ? tutorialStyles.activeDot : tutorialStyles.inactiveDot,
          ]}
          />
        ))}
        </View>
      </View>
      <Text style={tutorialStyles.title}>{Slides[currentIndex].title}</Text>
      <Text style={tutorialStyles.description}>
        {Slides[currentIndex].body}
      </Text>

      {isLastSlide ? (
        <Pressable
        style = {({pressed}) =>[
          tutorialStyles.getStartedBtn,
          pressed && tutorialStyles.pressed,
        ]}
        onPress={handleNextBtnClick}
        >
          <Text style={tutorialStyles.getStartedText}>Get Started</Text>
        </Pressable>
      ):(
        <Pressable
        style={({pressed})=>[
          tutorialStyles.ringContainer,
          pressed && tutorialStyles.pressed,
        ]}
        onPress={handleNextBtnClick}
        >
          <View style={tutorialStyles.ring5}>
            <View style={tutorialStyles.ring4}>
              <View style={tutorialStyles.ring3}>
                <View style={tutorialStyles.ring2}>
                  <View style={tutorialStyles.ring1}>
                    <Image source={figures.arrowIcon} style={tutorialStyles.arrowIcon} />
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

export default Tutorial;