import { View, StyleSheet, Text, TouchableOpacity, TextInput, Alert } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "./../firebaseconfig";
import { faker } from "@faker-js/faker";

function Signup({ navigation }) {
    const [email, setEmail] = useState('');
    const [pwd, setPwd] = useState('');
    const [randomName, setrandomName] = useState('');

    async function handleSignUp() {
        if (pwd.trim() === "" || email.trim() === "") {
            Alert.alert("Error", "Please enter email and password");
            return;
        }
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, pwd);
            const user = cred.user;

            const name = faker.person.fullName();
            setrandomName(name);
            

            await updateProfile(user,{
                displayName:name,
            });
            await user.reload();
            console.log(user.displayName);
            console.log(user.email);
            Alert.alert("Account created successfully");
            navigation.navigate("bottomNav");
        } catch (error) {
            Alert.alert(error.message);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Let's Connect With Us!</Text>
            <TextInput placeholder="Email " placeholderTextColor="grey" style={styles.input} onChangeText={setEmail} keyboardType='email-address' autoCapitalize="none"/>
            <TextInput placeholder="Password" placeholderTextColor="grey" style={styles.input} onChangeText={setPwd} secureTextEntry  autoCapitalize="none"/>
uu
            <TouchableOpacity onPress={handleSignUp}>
                <Text style={styles.signup}>Signup</Text>
            </TouchableOpacity>
            
            
            <View style={styles.login}>
                <Text style={{color:"white"}}>Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("login")}>
                    <Text style={styles.loginTxt}>Login</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default Signup;

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
    },
    header:{
        fontWeight: "500",
        fontSize: 25,
        padding: 20,
        color:"white"
    },
    input: {
        padding: 20,
        borderWidth: 1,
        borderColor: "grey",
        borderRadius: 10,
        width: "90%",
        marginTop: 10,
        textTransform: "lowercase",
        color:"white"
    },
    signup:{
        backgroundColor: "#c2e96a",
        paddingHorizontal: 140,
        paddingVertical: 20,
        borderRadius: 30,
        marginTop: 20,
        shadowColor: "black",
        elevation: 20,
        fontSize: 15,
        fontWeight: "500",
        textAlign: "center"
    },
    or:{
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 20
    },
    apple:{
        backgroundColor: "black",
        paddingVertical: 20,
        borderRadius: 35,
        marginTop: 20,
        shadowColor: "black",
        elevation: 20,
        fontSize: 15,
        fontWeight: "500",
        color: "white",
        width: 320,
        textAlign: "center"
    },
    google:{
        backgroundColor: "white",
        paddingVertical: 20,
        borderRadius: 35,
        marginTop: 20,
        shadowColor: "black",
        elevation: 20,
        fontSize: 15,
        fontWeight: "500",
        width: 320,
        textAlign: "center"
    },
    login:{
        flexDirection: "row",
        marginTop: 20
    },
    loginTxt:{
        color: "#c2e96a",
        fontWeight: "600"
    }
});
