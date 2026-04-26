import { StyleSheet, View,Text,TextInput,TouchableOpacity,Alert} from "react-native";
import { auth } from "../firebaseconfig";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
function ForgotPwd() {

    const [emailAdd, setemailAdd] = useState('');
    
    async function resetPwd() {
        if(emailAdd===""){
            Alert.alert("Enter email");
            return;
        }
        if(!auth.currentUser){
            Alert.alert("Error","You are not a user yet \nPlease Create an Account")
            return;
        }
        try {
            await sendPasswordResetEmail(auth,emailAdd);
            Alert.alert("Email Reset Link sent")
            setemailAdd("");
        } catch (error) {
            console.log(error.message)
        }
    }

    return(
        <View style={styles.container}>
            <Text style={styles.heading}>Forgot Password</Text>
            <View style={styles.inputContainer}>
                <Text style={styles.title}>Enter your email:</Text>
                <TextInput placeholder="Enter email" placeholderTextColor={"grey"} style={styles.input} multiline keyboardType="email-address" onChangeText={setemailAdd}/>
            </View>
            <TouchableOpacity style={{backgroundColor:"#c2e96a",paddingHorizontal:50,paddingVertical:8,borderRadius:20}} value={emailAdd} onPress={resetPwd}>
                <Text style={{fontWeight:500}}>Send Mail</Text>
            </TouchableOpacity>
        </View>
    )
}
export default ForgotPwd;
let styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"black",
        alignItems:"center",
        paddingTop:60,
        gap:10
    },
    heading:{
        color:"white",
        fontSize:25,
        fontWeight:600,
    },
    inputContainer:{
        width:300,
        marginTop:30
    },
    title:{
        color:"white"
    },
    input:{
        borderWidth:1,
        borderColor:"white",
        margin:10,
        paddingHorizontal:10,
        borderRadius:5,
        color:"white",
        textTransform:"lowercase"
    }
})