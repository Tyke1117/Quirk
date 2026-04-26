import { View, StyleSheet, Text, TouchableOpacity, TextInput, Alert, BackHandler} from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseconfig";
import { useState } from "react";
import ToastManager,{ Toast } from "toastify-react-native";
function Login({ navigation }) {
    const [email, setEmail] = useState('');
    const [pwd, setPwd] = useState('');
    const adminEmail = "chudasamapari05@gmail.com";

    async function handleLogin() {
        if (email === "" || pwd === "") {
            Alert.alert("Error", "Enter email and password");
            return;
        }
        try {
            await signInWithEmailAndPassword(auth, email, pwd);
            if (email === adminEmail) {
                Toast.success("Admin Logged in");
                setTimeout(() => {
                    navigation.replace("adminSide");
                }, 1000);
            } else {
                Toast.success("Logged in Successfully")
                setTimeout(() => {
                    navigation.replace("bottomNav");
                }, 1000);
            }
        } catch (error) {
            Alert.alert(error.message);
            console.log(error)
        }
    }

    return (
        
        <View style={styles.container}>
            <ToastManager/>
            <Text style={styles.txt}>Let's Connect With Us!</Text>
            <TextInput 
                placeholder="Email"
                placeholderTextColor="grey"  
                style={styles.input} 
                onChangeText={(email) => setEmail(email)}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput 
                placeholder="Password" 
                placeholderTextColor="grey" 
                secureTextEntry={true} 
                style={[styles.input]} 
                onChangeText={(pwd) => setPwd(pwd)}
            />
            <TouchableOpacity onPress={()=>navigation.navigate("forgotPwd")}>
                <Text style={styles.forgotPwd}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleLogin}>
                <Text style={styles.login}>Login</Text>
            </TouchableOpacity>
            
            
            
            <View style={styles.signup}>
                <Text style={styles.acc}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("signup")}>
                    <Text style={styles.signupTxt}>Sign Up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default Login;

const styles = StyleSheet.create({
    container: {
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
    },
    txt: {
        fontWeight: "500",
        color:"white",
        fontSize: 25,
        padding: 20,
    },
    input: {
        padding: 20,
        borderWidth: 1,
        borderColor: "grey",
        borderRadius: 10,
        width: "90%",
        marginTop: 20,
        color:"white"
    },
    forgotPwd: {
        color: "grey",
        marginLeft: "55%",
        marginTop: 10,
    },
    login: {
        backgroundColor: "#c2e96a",
        paddingHorizontal: 140,
        paddingVertical: 20,
        borderRadius: 30,
        marginTop: 20,
        shadowColor: "black",
        elevation: 20,
        fontSize: 15,
        fontWeight: "500",
        textAlign: "center",
    },
    or: {
        display:"flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 20,
    },
    googleLogin: {
        backgroundColor: "white",
        paddingVertical: 20,
        borderRadius: 35,
        marginTop: 20,
        shadowColor: "black",
        elevation: 20,
        fontSize: 15,
        fontWeight: "500",
        width: 320,
        textAlign: "center",
    },
    signup: {
        flexDirection: "row",
        marginTop: 20,
    },
    signupTxt: {
        color: "#c2e96a",
        fontWeight: "600",
    },
    acc:{
        color:"white",
    }
});
