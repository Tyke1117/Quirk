import { useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet, TouchableOpacity, Alert, ScrollView } from "react-native";
import { db } from "../firebaseconfig";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import * as ImagePicker from 'expo-image-picker';

function UpdateNews({ route, navigation }) {
  const { newsItem } = route.params;
  
  const [head, setHead] = useState(newsItem.head);
  const [desc, setDesc] = useState(newsItem.desc);
  const [news, setNews] = useState(newsItem.news);
  const [category, setCategory] = useState(newsItem.category);
  const [image, setImage] = useState(newsItem.image);
  
 
  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };
  async function updateNews(id,updatedData) {
    if (!id || !updatedData) {
      console.error("Invalid ID or data for updating news.");
      return;
    }
  
    try {
      const newsRef = doc(db, "news", id);
      await updateDoc(newsRef, {
        ...updatedData,
        date: serverTimestamp(),
        lastUpdated: serverTimestamp()
      });
      console.log(updatedData);
      Alert.alert("News updated successfully!");
      navigation.goBack();
    } catch (error) {
      console.error("Error updating news:", error);
    }
  }
    
  
  return (
    <ScrollView style={{flex:1,backgroundColor:"black"}}>
    <View style={styles.container}>
      {image && <Image source={{ uri: image }} style={styles.image} />}
      <Button title="Select Image" onPress={pickImageAsync} />

        <TextInput style={styles.input} placeholder="Update News Title" value={head} onChangeText={setHead} />
        <TextInput style={styles.input} placeholder="Update News Content" value={news} onChangeText={setNews} multiline />
        <TextInput style={styles.input} placeholder="Update News Category" value={category} onChangeText={setCategory} />

        <TouchableOpacity onPress={() => updateNews(newsItem.id, {head,desc,news,category,image})} style={styles.button}>
          <Text style={styles.buttonText}>Update News</Text>
        </TouchableOpacity>

    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "grey",
    color: "white",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: "#6200EE",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
});

export default UpdateNews;
