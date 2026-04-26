import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";

function NewsScreen() {
  const route = useRoute();
  const {newsItem} = route.params;
  return (
    <ScrollView>
    <View style={styles.container}>
      <View style={styles.newsItem}>   
        <Image source={{uri:newsItem.image}} style={styles.newsImg} />
        <Text style={styles.headline}>{newsItem.head}</Text>
        <Text style={styles.desc}>{newsItem.desc}</Text>
        <Text style={styles.news}>{newsItem.news}</Text>
      </View>
    </View>
    </ScrollView>
  );
}

export default NewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingTop: 40,
    backgroundColor: "white"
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
  headline: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    color:"#c2e96a"
  },
  desc: {
    fontSize: 16,
    color: "white",
    marginTop: 10
  },
  news:{
    color:"#BDBDBD"
  }
});
