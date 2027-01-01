import { useNavigation } from "@react-navigation/native";
import { useCallback, useMemo, useState } from "react"

export const Gender = [
    { id: 1, label: 'Male' , value: 'male'},
    { id: 2, label: 'Female' , value: 'female'},
    { id: 3, label: 'Trans' , value: 'transgender'}
]

export const useSingUpVM = ()=>{
    const [viewPassword, setViewPassword] = useState(true);
    // const [gender,setGender] = useState('');
    const [termsChecked,setTermsChecked] = useState(false);
    // const [password, setPassword] = useState('');
    const [form,setForm] = useState({
        firstName: '',
        lastInitial: '',
        gender: '',
        email: '',
        state: '',
        city: '',
        congregation: '',
        password: '',
        zipcode: ''
    })
    const [errors,setErrors] = useState({
        firstName: '',
        lastInitial: '',
        gender: '',
        email: '',
        state: '',
        city: '',
        congregation: '',
        password: '',
        zipcode: ''
    })
    const Validation = {
        firstName:{
            regex: /^(?=.{2,50}$)[a-zA-Z]+([ '-][a-zA-Z]+)*\.?$/,
            message: "Must be valid name of 2-50 characters"
        },
        lastInitial:{
            regex: /^(?=.{2,50}$)[a-zA-Z]+([ '-][a-zA-Z]+)*\.?$/,
            message: "Must be valid name of 2-50 characters"
        },
        email:{
            regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            message: "Enter a valid email"
        },
        congregation:{
            regex: /^(?=.{2,100}$)[a-zA-Z0-9]+([ '&.,-][a-zA-Z0-9]+)*\.?$/,
            message: "Enter a valid congregation"
        },
        password:{
           regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9\s]).{8,}$/,
           message: "Must  be atleast 8 chars long and have one upper,one lower and one special character" 
        },
        zipcode:{
            regex: /^\d{6}$/,
            message: "Must be 6-digit number"
        }

    }


    const isBtnActive = Object.values(form).every(
        (value)=> value.trim() !== ""
    )
    const navigation = useNavigation();
    // useCallback(()=>),[form]);

    const handleBackArrowPress = useCallback(()=>{
        navigation.goBack();
    },[navigation])
    
    // const handleGender = useCallback((input: string)=>{
    //     setGender(input)
    // },[])

    const handleTermsPress = useCallback(()=>{
        setTermsChecked(prev=>!prev)
    },[]) 

    const handleShowPassword = useCallback(() => {
    setViewPassword(prev => !prev);
  }, []);


    const handleRegister = useCallback((key,value)=>{
        setForm((prev)=>(
            {...prev,
            [key]: value}
        ))
    },[])

    const handleBlur = useCallback((key,value)=>{
        const valid = Validation[key]
        if(!valid.regex.test(value)){
            setErrors((prev)=>({
                ...prev,
                [key] : valid.message
            }))   
        }else{
            setErrors((prev)=>({
                ...prev,
                [key] : ''
            }))  
        }
    },[form])

    // const validateField = useCallback((key,value)=>{
    //     if(key==='firstName'){
    //         const regEx = /^(?=.{2,50}$)[a-zA-Z]+([ '-][a-zA-Z]+)*\.?$/
    //         return regEx.test(value)
    //     }
    //     else if(key==='lastInitial'){
    //         const regEx = /^(?=.{2,50}$)[a-zA-Z]+([ '-][a-zA-Z]+)*\.?$/
    //         return regEx.test(value)
    //     }
    //     else if(key==='email'){
    //         const regEx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    //         return regEx.test(value)
    //     }
    //     else if(key==='congregation'){
    //         const regEx = /^(?=.{2,100}$)[a-zA-Z0-9]+([ '&.,-][a-zA-Z0-9]+)*\.?$/
    //         return regEx.test(value)
    //     }
    //     else if(key==='password'){
    //         const regEx = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9\s]).{8,}$/
    //         return regEx.test(value)
    //     }
    // },[])

    const handlers = useMemo(()=>({
        firstName: handleRegister.bind(null,'firstName'),
        lastInitial: handleRegister.bind(null,'lastInitial'),
        gender: handleRegister.bind(null,'gender'),
        email: handleRegister.bind(null,'email'),
        state: handleRegister.bind(null,'state'),
        city: handleRegister.bind(null,'city'),
        password: handleRegister.bind(null,'password'),
        congregation: handleRegister.bind(null,'congregation'),
        zipcode: handleRegister.bind(null,'zipcode')
        
    }),[handleRegister])

    const validaters = useMemo(()=>({
        firstName: handleBlur.bind(null,'firstName',form.firstName),
        lastInitial: handleBlur.bind(null,'lastInitial',form.lastInitial),
        email: handleBlur.bind(null,'email',form.email),
        password: handleBlur.bind(null,'password',form.password),
        congregation: handleBlur.bind(null,'congregation',form.congregation),
        zipcode: handleBlur.bind(null,'zipcode',form.zipcode)
    }),[handleBlur])

    return{
        termsChecked,
        handleTermsPress,
        viewPassword,
        handleShowPassword,
        handleBackArrowPress,
        handlers,
        form,
        isBtnActive,
        validaters,
        errors,
    }
}