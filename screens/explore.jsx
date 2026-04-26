import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, FlatList } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseconfig";

function Explore({navigation}) {
  const [newsData, setNewsData] = useState([]);
  const [filteredData, setfilteredData] = useState([]);
  const [searchQuery, setsearchQuery] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const querySnapshot = await getDocs(collection(db, "news"));
        const dataArr = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setNewsData(dataArr);
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    }
    fetchData();
  }, []);

  const handleSearch = (query) =>{
    setsearchQuery(query);
    if(query.trim() === ""){
      setfilteredData([]);
      return;
    }

    const filtered = newsData.filter((item)=>{
      const headMatch = item.head ?.toLowerCase().includes(query.toLowerCase());
      const categoryMatch = item.category ?.toLowerCase().includes(query.toLowerCase());
      return headMatch || categoryMatch;
    })
    setfilteredData(filtered);
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <TouchableOpacity>
          <Image source={require("./../assets/search.png")} style={styles.searchbtn} />
        </TouchableOpacity>

        <TextInput
          style={styles.searchInput}
          placeholder="Search news..."
          clearButtonMode="always"
          autoCapitalize="none"
          autoCorrect={false}
          value={searchQuery}
          onChangeText={handleSearch}
          multiline
        />
      </View>

      {filteredData.length > 0 ?(
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const date = item.date?.toDate ? item.date.toDate().toLocaleDateString() : "No date";
            return (
              <TouchableOpacity onPress={()=>navigation.navigate("newsScreen",{newsItem:item})}>
                <View style={styles.resultItem}>
                  <View style={{width:"80%"}}>
                    <Text style={styles.resultText}>{item.head}</Text>
                    <Text style={styles.dateText}>{date}</Text>
                  </View>
                  <View>
                    <Text style={{}}>{item.category}</Text>
                  </View>
                </View>
                
              </TouchableOpacity>
            );
          }}
        />
      ):(
        searchQuery !== "" && <Text>No news found</Text>
      )}
    </View>
  );
}

export default Explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 40,
    backgroundColor:"black"
  },
  searchBar: {
    backgroundColor: "#E0E0E0",
    flexDirection: "row",
    // backgroundColor:"red",
    width: "90%",
    paddingLeft: 5,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  searchbtn: {
    height: 25,
    width: 25,
  },
  searchInput: {
    backgroundColor: "#E0E0E0",
    borderRadius: 10,
    width: "80%",
    padding: 10,
  },
  resultItem: {
    display:"flex",
    flexDirection:"row",
    backgroundColor: "#F5F5F5",
    padding: 15,
    marginVertical: 5,
    width: "95%",
    borderRadius: 10,
    alignItems:"center"
  },
  resultText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  dateText: {
    fontSize: 12,
    color: "gray",
  },
  noResults: {
    marginTop: 20,
    fontSize: 16,
    color: "gray",
  },
});
