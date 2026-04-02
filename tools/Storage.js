import AsyncStorage from "@react-native-async-storage/async-storage";

// Pour les compositions
export const saveComps = async (value) => {
    const key = 'comps'
    try
    {
        const store = JSON.stringify(value).match(/.{1,1000000}/g);
        store.forEach((part, index) => { AsyncStorage.setItem((key + index), part); });
        AsyncStorage.setItem(key, ("" + store.length));
    }
    catch (error)
    {
        console.log("Could not save store : ");
        console.log(error.message);
    }
}
export const getComps = async () => {
    const key = 'comps'
    try{
        let store = "";
        let numberOfParts = await AsyncStorage.getItem(key);
        if(typeof(numberOfParts) === 'undefined' || numberOfParts === null)
        return null;
        else
        numberOfParts = parseInt(numberOfParts);
        for (let i = 0; i < numberOfParts; i++) { store += await AsyncStorage.getItem(key + i); }
        if(store === "")
        return null;
        return JSON.parse(store);
    }
    catch (error){
        console.log("Could not get [" + key + "] from store.");
        console.log(error);
        return null;
    }
}

// Pour les interpretations
export const saveInters = async (value) => {
    const key = 'inters'
    try
    {
        const store = JSON.stringify(value).match(/.{1,1000000}/g);
        store.forEach((part, index) => { AsyncStorage.setItem((key + index), part); });
        AsyncStorage.setItem(key, ("" + store.length));
    }
    catch (error)
    {
        console.log("Could not save store : ");
        console.log(error.message);
    }
}
export const getInters = async () => {
    const key = 'inters'
    try{
        let store = "";
        let numberOfParts = await AsyncStorage.getItem(key);
        if(typeof(numberOfParts) === 'undefined' || numberOfParts === null)
        return null;
        else
        numberOfParts = parseInt(numberOfParts);
        for (let i = 0; i < numberOfParts; i++) { store += await AsyncStorage.getItem(key + i); }
        if(store === "")
        return null;
        return JSON.parse(store);
    }
    catch (error){
        console.log("Could not get [" + key + "] from store.");
        console.log(error);
        return null;
    }
}

// Pour la visiste guidée au début
export const saveNew = async (value) => {
    try {
        await AsyncStorage.setItem('neew', value)
    } catch (error) {
        console.log(error)
    }
}
export const getNew = async () => {
    try {
        const myNew =await AsyncStorage.getItem('neew')
        return myNew
    } catch (error) {
        console.log(error)
    }
}