import { View, StyleSheet, Image, Text, ScrollView, TouchableOpacity, Alert, Share } from "react-native";
import terms from "../profileScreens/Terms";
import { auth } from "../firebaseconfig";
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from "react";
import { onAuthStateChanged, updateProfile } from "firebase/auth";



function Profile({ navigation }) {

    
    const [displayName, setDisplayName] = useState('');
    const logout = () =>
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            {
                text: "Yes",
                onPress: () => navigation.replace("login")
            },
            {
                text: "No",
            }
        ]);
        useEffect(() => {
            
            const unsubscribe = onAuthStateChanged(auth, (user) => {
                if (user) {
                    setDisplayName(user.displayName || 'Guest');
                    setDisplayEmail(user.email || 'xyz@gmail.com');
                    setProfileImage(user.photoURL || require("./../assets/user.png"));
                }
            });
    
            return () => unsubscribe();
        }, []);
        const [profileImage, setProfileImage] = useState(null);

        const pickImage = async () => {
            try {
                let result = await ImagePicker.launchImageLibraryAsync({
                    mediaTypes: ImagePicker.MediaTypeOptions.Images,
                    allowsEditing: true,
                    aspect: [1, 1],
                    quality: 1,
                });
        
                if (!result.canceled && result.assets.length > 0) {
                    const imageUri=result.assets[0].uri;
                    await updateProfile(auth.currentUser, { photoURL: imageUri });
                    setProfileImage(imageUri);
                    Alert.alert('Success', 'Profile picture updated!');
                    console.log(profileImage);
                }
            } catch (error) {
                console.error('Image picking failed:', error);
                Alert.alert('Error', 'Failed to pick an image. Please try again.');
            }
        };
        

        const user = auth.currentUser;
        const displayEmail = user ? user.email: 'xyz@gmail.com';
        const displayImage = user && user.photoURL ? { uri: user.photoURL } : require("./../assets/user.png");
    async function sharePage() {
        try {
            await Share.share({
                message: "App is still building"
            });
        } catch (error) {
            Alert.alert("Failed");
        }
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.more}>
            <TouchableOpacity onPress={pickImage}>
                <Image source={displayImage} style={{ height: 100, width: 100, borderRadius: 50 }} />
            </TouchableOpacity>
                <Text style={styles.name}>{displayName}</Text>
                <Text style={styles.email}>{displayEmail}</Text>
                <TouchableOpacity onPress={() => navigation.navigate("editProfile")}>
                    <Text style={styles.edit}>Edit Profile</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.preferences}>
                <Text style={{textTransform:"capitalize",color:"#969c97",fontWeight:600,marginBottom:10,width:"90%"}}>preferences</Text>
                <View style={{backgroundColor:"black",borderRadius:20,shadowColor:"white",elevation:20}}>
                <TouchableOpacity onPress={()=>navigation.navigate("about")}>
                    <View style={{display:"flex",flexDirection:"row",alignItems:"center",
                    justifyContent:"space-between",borderBottomWidth:1,width:"98%",borderRadius:20,borderColor:"#969c97",
                    }}>

                    <Text style={{padding:20,color:"white"}}>About</Text>
                    <Image source={require("./../assets/next.png")} style={{height:15,width:15,marginRight:20}} />
                    </View>
                </TouchableOpacity>

                    <TouchableOpacity onPress={()=>navigation.navigate("saved")}>
                    <View style={{display:"flex",flexDirection:"row",alignItems:"center",
                    justifyContent:"space-between",borderBottomWidth:1,width:"98%",borderRadius:20,borderColor:"#969c97",
                    }}>
                    <Text style={{padding:20,color:"white"}}>Saved</Text>
                    <Image source={require("./../assets/next.png")} style={{height:15,width:15,marginRight:20}} />
                    </View>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={sharePage}>
                    <View style={{display:"flex",flexDirection:"row",alignItems:"center",
                    justifyContent:"space-between",borderBottomWidth:1,width:"98%",borderRadius:20,borderColor:"#969c97",
                    }}>
                    <Text style={{padding:20,color:"white"}}>Share</Text>
                    <Image source={require("./../assets/next.png")} style={{height:15,width:15,marginRight:20}} />
                    </View>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={logout}>
                    <View style={{display:"flex",flexDirection:"row",alignItems:"center",
                    justifyContent:"space-between",
                    }}>
                    <Text style={{padding:20,color:"#f64650"}}>Logout</Text>
                    <Image source={require("./../assets/logout.png")} style={{height:15,width:15,marginRight:20}} />
                    </View>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

function ProfileOption({ title, onPress, isLogout }) {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={styles.optionRow}>
                <Text style={[styles.optionText, isLogout && styles.logoutText]}>{title}</Text>
                <Image source={require("./../assets/next.png")} style={styles.nextIcon} />
            </View>
        </TouchableOpacity>
    );
}

export default Profile;

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "black"
    },
    more:{
        alignItems: "center",
        paddingTop: 50,
    },
    profileImg:{
        backgroundColor: "#beedbc",
        height: 100,
        width: 100,
        borderRadius: 50,
        resizeMode: "cover"
    },
    name:{
        fontSize: 20,
        fontWeight: "700",
        paddingTop: 15,
        color:"white"
    },
    email:{
        color: "grey",
        marginBottom: 15,
        fontSize: 12
    },
    edit:{
        backgroundColor: "white",
        color: "black",
        fontWeight:600,
        padding: 10,
        borderRadius: 20,
        paddingHorizontal: 15
    },
    preferences:{
        marginTop: 40,
        alignItems: "center",
        width: "97%",
        borderRadius: 20,
    },
    
});
