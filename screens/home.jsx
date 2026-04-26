import { View ,StyleSheet,Image,Text,TouchableOpacity,TextInput,FlatList,ScrollView, Button, Modal, ImageBackground, Alert} from "react-native";
import { useEffect, useRef, useState } from "react";
import { query, orderBy, getDocs, collection, setDoc, doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebaseconfig";
import { Dimensions } from 'react-native';

function HomeScreen({navigation}){
    const [data, setdata] = useState([]);
    const [savedNews, setSavedNews] = useState([]);
    const [image, setimage] = useState(require("../assets/save.png"));
    const [category, setcategory] = useState('');
    const windowWidth = Dimensions.get('window').width;
    const [filteredData, setFilteredData] = useState(data);
    const [selectedCategory, setSelectedCategory] = useState("All");

    const [selectedImg, setselectedImg] = useState('');
    const [modalView, setmodalView] = useState('');
    const [viewedImg, setviewedImg] = useState({});
    const [blur, setblur] = useState(0);
    
    const handleViewed = (item) =>{
        if (viewedImg[item.id]) {   
            handleImgView(item);
            setblur(100);
            
        } else {
            setviewedImg({...viewedImg,[item.id]:true});
            handleImgView(item);
        }
    }

    useEffect(() => {
      if(modalView && blur===100){
        Alert.alert("Image Viewed","You have already seen the image once",[
        {
            text:"OK",
            onPress:()=>setmodalView(false)
        }
        ])
      }
    }, [modalView])

    const handleImgView = (image) =>{
        setselectedImg(image);
        setmodalView(true);
    }

    useEffect(() => {
        setFilteredData(data); 
    }, [data]);

    const handleCategoryPress = (category) => {
        setSelectedCategory(category);
        if (category === "All") {
            setFilteredData(data); 
        } else {
            const filteredNews = data.filter((item) => item.category === category);
            setFilteredData(filteredNews);
        }
    };
    
    const allCategories = ["All", ...category]; 
    
    const user = auth.currentUser;
    const displayName = user ? user.displayName :"None";

    const handleSave = async (item) => {
        try {
          const userId = auth.currentUser?.uid;
      
          if (!userId) {
            console.error("User not logged in.");
            return;
          }
      
          const userSavedNewsRef = doc(db, "savedNews", userId);
          const userSavedNewsSnap = await getDoc(userSavedNewsRef);
      
          let userSavedNews = userSavedNewsSnap.exists() ? userSavedNewsSnap.data().news || [] : [];
      
         
          const isAlreadySaved = userSavedNews.some((news) => news.head === item.head);
      
          if (isAlreadySaved) {
            userSavedNews = userSavedNews.filter((news) => news.head !== item.head); // Remove if already saved
          } else {
            userSavedNews.push(item);
          }
      
          await setDoc(userSavedNewsRef, { news: userSavedNews });
          setSavedNews(userSavedNews); 
        } catch (error) {
          console.error("Error saving news:", error);
        }
      };

    useEffect(() => { 
        async function fetchData() {
          try {
            let dataArr = [];
            const q = query(collection(db, "news"), orderBy("lastUpdated", "desc", { nullsLast: true }));
            const querySnapshot = await getDocs(q);
            querySnapshot.forEach((doc) => {
              dataArr.push({ id: doc.id, ...doc.data() });
            });
            const arr = [...new Set(dataArr.map(item => item.category))];
            setcategory(arr);
            setdata(dataArr);
          } catch (error) {
            console.log("Error fetching news:", error);
          }
        }
        fetchData();
      }, []);
          
      const flatListRef = useRef(null);
      const [currentIndex, setCurrentIndex] = useState(0);
    
      const latestNews = data.slice(0, 5);
      const loopData = latestNews.length > 0 ? [...latestNews, latestNews[0]] : [];
      
      useEffect(() => {
        if (loopData.length < 1) return;
      
        const interval = setInterval(() => {
          if (flatListRef.current) {
            let nextIndex = currentIndex + 1;
            
            if (nextIndex >= loopData.length) {
              flatListRef.current.scrollToIndex({ index: 0, animated: false });
              setCurrentIndex(1);
              setTimeout(() => {
                flatListRef.current.scrollToIndex({ index: 1, animated: true });
              }, 100); 
            } else {
              flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
              setCurrentIndex(nextIndex);
            }
          }
        }, 3000);
      
        return () => clearInterval(interval);
      }, [currentIndex, loopData]);
      
      
    return(

        <ScrollView style={{backgroundColor:"black",paddingTop:20}}>
            <View style={styles.container}>
            <View style={styles.header}>
            <TouchableOpacity onPress={()=>navigation.navigate("profile")}>
                {/* <Image source={{uri:user.photoURL}} style={{height:40,width:40}} /> */}
            </TouchableOpacity>
                <View>
                    <Text style={styles.welcomeTxt}>Welcome</Text>
                    <Text style={styles.name}>{displayName}</Text>
                </View>
            </View>        

            <View style={styles.slider}>
                <FlatList
                    ref={flatListRef}
                    data={loopData}
                    keyExtractor={(item, index) => item ? `${item.id}-${index}` : `key-${index}`}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                        <TouchableOpacity
                        onPress={() => navigation.navigate('newsScreen', { newsItem: item })}
                        disabled={index === loopData.length - 1}
                        >
                        <View style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                            <Image source={{ uri: item.image }} style={styles.ProfileImg} />
                            <Text style={styles.headline}>{item.head}</Text>
                        </View>
                        </TouchableOpacity>
                    )}
                    getItemLayout={(data, index) => ({
                        length: (windowWidth-20),
                        offset: (windowWidth-20) * index,
                        index,
                    })}
                    />
                </View>   
        <View style={styles.trendings}>
        <Text style={styles.trendTxt}>Trending Right Now</Text>
        <FlatList
            data={allCategories}
            keyExtractor={(item) => item.toString()}
            showsHorizontalScrollIndicator={false}
            nestedScrollEnabled
            renderItem={({ item }) => (
                <View style={styles.topics}>
                    <TouchableOpacity
                        style={[
                            styles.items,
                            selectedCategory === item && { backgroundColor: "#c2e96a", color:"black"}
                        ]}
                        onPress={() => handleCategoryPress(item)}
                    >
                         <Text style={selectedCategory === item ? { color: "black",fontWeight:600 } : {color:"white"}}>{item}</Text>
                    </TouchableOpacity>
                </View>
            )}
            horizontal
        />
    </View>

    <FlatList
        data={filteredData}
        nestedScrollEnabled={true}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
            <TouchableOpacity onPress={() => navigation.navigate("newsScreen", { newsItem: item })}>
                <View style={styles.newsBox}>
                    <View style={{ height: 90, width: 90, borderRadius: 10 }}>
                        <TouchableOpacity onPress={()=>handleViewed(item.image)}>
                            <Image source={{ uri: item.image }} style={styles.newsImg} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.newsTxtPart}>
                        <Text style={{color:"white"}}>{item.head}</Text>
                        <Text style={styles.description}>{item.desc}</Text>

                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                        <TouchableOpacity onPress={() => handleSave(item)}> 
                            <Image source={savedNews.some((news) => news.id === item.id) ? require("../assets/saved.png") : image} style={styles.save} />
                        </TouchableOpacity>

                    </View>
                    
                    <Modal visible={modalView}>
                        <View style={{display:"flex",flex:1,justifyContent:"center",alignItems:"center"}}>
                            <ImageBackground source={{uri:selectedImg}} style={{height:500,width:500}} blurRadius={blur}/>
                            
                            <TouchableOpacity onPress={() => setmodalView(false)}>
                                <Text style={{fontSize:20,}}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    </Modal>

                </View>
            </TouchableOpacity>
        )}
    />
        </View>
            </ScrollView>
    )
}

export default HomeScreen;

let styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"black",
        // marginTop:20,
        padding:10
    },
    header:{
        // backgroundColor:"red",
        height:70,
        alignItems:"center",
        display:"flex",
        flexDirection:"row",
        gap:10
    },
    searchBar:{
        backgroundColor:"#E0E0E0",
        display:"flex",
        flexDirection:"row",
        width:"98%",
        paddingLeft:5,
        gap:1,
        borderRadius:20,
        justifyContent:"center",
        alignItems:"center",
        marginBottom:15
    },
    slider:{
        // backgroundColor:"red",
        height:200,
    },
    welcomeTxt:{
        fontSize:12,
        color:"white"
    },
    name:{
        fontWeight:500,
        fontSize:16,
        color:"white",
        textTransform:"capitalize",
    },
    bellImg:{
        height:30,
        width:30,
        marginLeft:190
    },
    searchbtn:{
        height:25,
        width:25
    },
    searchInput:{
        backgroundColor:"#E0E0E0",
        borderRadius:10,
        width:"80%"
    },
    ProfileImg:{
        height:"100%",
        width:40,
        padding:150,
        paddingVertical:0,
        resizeMode:"cover",
        marginHorizontal:20,
        borderRadius:10
    },
    headline:{
        width:"88%",
        position:"absolute",
        color:"white",
        fontWeight:700,
        backgroundColor:"#dfdfdf4a",
        elevation:1,
        borderBottomLeftRadius:10,
        borderBottomRightRadius:10,
        padding:8,
        textTransform:"capitalize",
    },
    trendTxt:{
        marginTop:20,
        fontWeight:600,
        color:"white",
    },
    topics:{
        height:50,
        padding:10,
    },
    items:{
        marginHorizontal:2,
        borderWidth:2,
        paddingHorizontal:15,
        paddingVertical:2,
        borderColor:"#c2e96a",
        borderRadius:20,
    },
    newsBox:{ 
        marginTop: 20, 
        height: 100, 
        alignItems: "center", 
        padding: 10, 
        display: "flex", 
        flexDirection: "row", 
        gap: 10, 
        marginBottom: 10,
        
    },
    newsImg:{ 
        height: 90, 
        width: 90  
    },
    newsTxtPart:{ 
        height: 80, 
        width: 190, 
        borderRadius: 10,
        justifyContent: "center", 
        alignItems: "center",
        borderBottomColor:"black",
        paddingTop:10
    },
    heading:{
         fontWeight: "500" 
    },
    description:{ 
        color: "#BDBDBD", 
        textTransform:"capitalize",
        marginHorizontal: 10, 
        marginTop: 5 
    },
    save:{
        height:30,
        width:30
    }
})


