import { View ,StyleSheet,TouchableOpacity,Text,Button,TextInput, ScrollView, Alert,Image} from "react-native"
import { db, storage } from "../firebaseconfig";
import * as ImagePicker from "expo-image-picker";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { uploadBytes } from "firebase/storage";
import {ref} from "firebase/storage";

function addNews() {
    const [head, sethead] = useState("");
    const [desc, setdesc] = useState("");
    const [news, setnews] = useState("");
    const [category, setcategory] = useState("")
    const [image, setimage] = useState('');
    async function addNews() {
        if(!head || !desc || !news || !category){
            Alert.alert("Fill the details first")
        }
        else{
            try {
                let colRef=collection(db,"news");
                await addDoc(colRef,{
                    head:head,
                    desc:desc,
                    category:category,
                    news:news,
                    image: image,
                    date:serverTimestamp(),
                    lastUpdated: serverTimestamp()
                });
                Alert.alert("Successfully Added");
                sethead("");
                setdesc("");
                setnews("");
                setcategory("");
            } catch (error) {
                Alert.alert(error.message)
            }
        }
    }

        async function pickImageAsync() {
            await ImagePicker.requestMediaLibraryPermissionsAsync();
            let result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes:["images"],
              allowsEditing: true,
              quality: 1,
            });
        if (result.canceled) {
           Alert.alert("Please select an Image");
        } 
        try {
            let imageName = result.assets[0].uri.split("/").pop();
            setimage(result.assets[0].uri);
            let response = await fetch(result.assets[0].uri);
            let blob = await response.blob();
            let imageRef = ref(storage, `newsImage/${imageName}`);
            await uploadBytes(imageRef, blob);
            Alert.alert("Image uploaded successfully!");
        } catch (error) {
            
        }
        };  

    return(
        <ScrollView style={{flex:1,backgroundColor:"black"}}>
        <View style={styles.container}>
            {image && <Image source={{uri:image}} style={{height:"200",width:"200"}}/>}
            <Button title={"Select Image"} onPress={pickImageAsync}></Button>
            <TextInput style={{width:"80%",borderWidth:1,borderWidth:1,borderColor:"grey",color:"white"}} placeholder="Add news Title" placeholderTextColor={"grey"} value={head} onChangeText={sethead}></TextInput>

            <TextInput multiline style={{width:"80%",borderWidth:1,borderWidth:1,borderColor:"grey",color:"white"}} placeholder="Add news desc" placeholderTextColor={"grey"} value={desc} onChangeText={setdesc}/>

            <TextInput multiline style={{width:"80%",borderWidth:1,borderWidth:1,borderColor:"grey",color:"white"}} placeholder="Add news" placeholderTextColor={"grey"} value={news} onChangeText={setnews}/>

            <TextInput multiline style={{width:"80%",borderWidth:1,borderWidth:1,borderColor:"grey",color:"white"}} placeholder="Add news category" placeholderTextColor={"grey"} value={category} onChangeText={setcategory}/>
            <TouchableOpacity onPress={addNews}>
            <Text style={styles.btn}>Add News</Text>
            </TouchableOpacity>
        </View>
        </ScrollView>
    )
}

export default addNews
let styles=StyleSheet.create({
    container:{
        paddingTop:100,
        justifyContent:"center",
        alignItems:"center",
        gap:20,
        // marginTop:100,
        backgroundColor:"black"
    },
    btn:{
        backgroundColor:"#c2e96a",
        paddingHorizontal: 100,
        paddingVertical: 10,
        borderRadius: 30,
        marginTop: 20,
        shadowColor: "black",
        elevation: 20,
        fontSize: 15,
        fontWeight: "500",
        textAlign: "center"
    }
})