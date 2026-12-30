import { useCallback, useState } from "react"

export const Gender = [
    { label: 'Male' , value: 'male'},
    { label: 'Female' , value: 'female'},
    { label: 'Trans' , value: 'transgender'}
]

export const useSingUpVM = ()=>{
    const [gender,setGender] = useState('');
    const [termsChecked,setTermsChecked] = useState(false);
    
    const handleGender = useCallback((input: string)=>{
        setGender(input)
    },[])

    const handleTermsPress = useCallback(()=>{
        setTermsChecked(prev=>!prev)
    },[])
    return{
        gender,
        handleGender,
        termsChecked,
        handleTermsPress,
    }
}