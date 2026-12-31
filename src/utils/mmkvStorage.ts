//import createMMKV

import { createMMKV } from "react-native-mmkv"

const storage = createMMKV()
const saveData = (key,value) => {
    storage.set(key,JSON.stringify(value))
}

const getData = (key) => {
    const value = storage.getString(key)
    return value !== null ? JSON.parse(value) : null
}

const deleteData = (key) => {
    storage.remove(key)
}