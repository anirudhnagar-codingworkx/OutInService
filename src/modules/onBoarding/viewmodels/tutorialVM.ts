import { useCallback, useRef, useState } from "react";
import {  useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { figures } from "../assets";
import { screenNames } from "../../../navigation/screenNames";
import { useNavigation } from "@react-navigation/native";


export const Slides = [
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

export const useTutorialVM = () => {
  const { width } = useWindowDimensions();
  const [currentIndex,setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const isLastSlide = currentIndex === Slides.length - 1;

  const insets = useSafeAreaInsets();

  const navigation = useNavigation();

  const onFinish = useCallback(()=>{
    navigation.reset({
      index: 0,
      routes: [
        {name: screenNames.Login}
      ]
    })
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
    
    }),[]);
    return {
        width,insets,isLastSlide,
        flatListRef,
        Slides,
        getItemLayout,
        onFinish,
        keyExtractor,
        handleMomentumScrollEnd,
        currentIndex,
        handleNextBtnClick
    }

    
}
