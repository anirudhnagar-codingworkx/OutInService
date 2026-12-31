

const saveData = async (key,value) => {
    try{
        await AsyncStorage.setItem(key,JSON.stringify(value))
        console.log("Saved succesfully")
    }catch(err){
        console.log(err)
    }
}

const getData = async(key) => {
    try{
        const value = await AsyncStorage.getItem(key)
        return value!== null ? JSON.parse(value) : null
    }catch(err){
        console.log(err)
    }
}

const removeData = async (key) => {
    try{
        await AsyncStorage.removeItem(key)
    }catch(err){
        console.log(err)
    }
}
