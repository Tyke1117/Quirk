import { useState, useEffect } from "react";
import { View, FlatList, Text, Image, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { db } from "../firebaseconfig";
import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from "firebase/firestore";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

function allNews({ navigation }) {
 const [data, setdata] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const q = query(collection(db, "news"), orderBy("date", "desc"));
        onSnapshot(q, (snapshot) => {
          let dataArr = [];
          snapshot.forEach((doc) => {
            dataArr.push({ id: doc.id, ...doc.data()});
          });
          setdata(dataArr);
        });
      } catch (error) {
        console.log("Error",error);
      }
    }
    fetchData();
  }, []);

  const delOption = (id) =>
    Alert.alert('Delete News', 'Are you sure you want to delete this news', [
      {
        text: "Yes",
        onPress: () => delNews(id),
      },
      {
        text: "No",
        style: 'cancel'
      }
    ]);

  async function delNews(id) {
    try {
      let colRef = doc(db, "news", id);
      await deleteDoc(colRef);
    } catch (error) {
      Alert.alert("Failed to delete news");
      console.log(error);
    }
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate("updateNews", { newsItem: item })}>
            <View style={styles.newsBox}>
              <View style={{ height: 90, width: 90, borderRadius: 10 }}>
                <Image source={{uri:item.image}} style={styles.newsImg} />
              </View>
              <View style={styles.newsTxtPart}>
                <Text style={styles.heading}>{item.head}</Text>
                <Text style={styles.description}>{item.desc}</Text>
              </View>
              <TouchableOpacity onPress={() => delOption(item.id)}>
                <MaterialCommunityIcons name="delete" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

export default allNews;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    paddingTop: 20
  },
  newsItem: {
    flex: 1,
    padding: 20,
    backgroundColor: "black"
  },
  newsImg: {
    width: "100%",
    height: 200,
    borderRadius: 10
  },
  news: {
    color: "#BDBDBD"
  },
  newsBox: {
    marginTop: 20,
    height: 100,
    alignItems: "center",
    padding: 10,
    display: "flex",
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  newsImg: {
    height: 90,
    width: 90
  },
  newsTxtPart: {
    height: 80,
    width: 190,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderBottomColor: "black"
  },
  heading: {
    fontWeight: "500",
    color: "white"
  },
  description: {
    color: "#BDBDBD",
    textTransform: "capitalize",
    marginHorizontal: 10,
    marginTop: 5
  },
  save: {
    height: 30,
    width: 30
  }
});
