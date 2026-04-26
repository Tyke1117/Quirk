import { View, StyleSheet, Image, Text, ScrollView, TouchableOpacity, Alert} from "react-native";
import * as ImagePicker from 'expo-image-picker';
import { updateProfile } from "firebase/auth";
import { auth } from "../firebaseconfig";
import { useState } from "react";

function adminProfile({ navigation }) {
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
        
        const [profileImage, setProfileImage] = useState('');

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
        const displayName = user ? user.displayName : 'Admin';
        const displayEmail = user ? user.email: 'xyz@gmail.com';
        const displayImage = user && user.photoURL ? { uri: user.photoURL } : require("./../assets/user.png");
        
    return (
        <ScrollView style={styles.container}>
            <View style={styles.subContainer}>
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

                    <TouchableOpacity onPress={logout}>
                    <View style={{display:"flex",flexDirection:"row",alignItems:"center",
                    justifyContent:"space-between",width:"100%"
                    }}>
                    <Text style={{padding:20,color:"#f64650"}}>Logout</Text>
                    <Image source={require("./../assets/logout.png")} style={{height:15,width:15,marginRight:20}} />
                    </View>
                    </TouchableOpacity>
                </View>
            </View>
            </View>
        </ScrollView>
    );
}



export default adminProfile;

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "black",
    },
    subContainer:{
        alignItems:"center"
    },
    more:{
        alignItems: "center",
        paddingTop: 50,
        
    },
    profileImg:{
        backgroundColor: "#beedbc",
        height: 200,
        width: 200,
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
        width: "90%",
        alignItems: "center",
        justifyContent:"center",
        borderRadius: 20,
    },
    
});
