import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Ionicons,
  AntDesign,
  Entypo,
  MaterialIcons,
} from "@expo/vector-icons";

import { TextInput as PaperInput } from "react-native-paper";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Back Arrow */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#2D3E50" />
      </TouchableOpacity>

      {/* Heading */}
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Welcome!!</Text>

      {/* Email - React Native Paper */}
      <PaperInput
        label="Email"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        outlineColor="#2D3E50"
        activeOutlineColor="#2D3E50"
        style={styles.paperInput}
      />

      {/* Password - React Native Paper */}
      <PaperInput
        label="Password"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPassword}
        outlineColor="#2D3E50"
        activeOutlineColor="#2D3E50"
        style={styles.paperInput}
        right={
          <PaperInput.Icon
            icon={showPassword ? "eye-off" : "eye"}
            onPress={() => setShowPassword(!showPassword)}
          />
        }
      />

      {/* Forgot Password */}
      <Text style={styles.forgot}>Forgot Password?</Text>

      {/* Login Button */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.push("/home")}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>OR</Text>
      <Text style={styles.loginWith}>Log in with</Text>

      {/* Social Icons */}
      <View style={styles.socialContainer}>
        <AntDesign name="google" size={30} color="#2D3E50" />
        <MaterialIcons name="facebook" size={30} color="#2D3E50" />
        <MaterialIcons name="email" size={30} color="#2D3E50" />
      </View>

      {/* Register Link */}
      <Text style={styles.bottomText}>
        Don’t have an account yet?{" "}
        <Text
          style={styles.linkText}
          onPress={() => router.push("/auth/register")}
        >
          Register Now
        </Text>
      </Text>
    </ScrollView>
  );
}

/* ------------------ STYLES ------------------ */

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  backButton: {
    marginTop: 40,
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2D3E50",
    marginBottom: 50,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#2D3E50",
    marginBottom: 20,
  },

  /* React Native Paper Inputs */
  paperInput: {
    marginBottom: 15,
    backgroundColor: "#fff",
  },

  forgot: {
    textAlign: "right",
    color: "#2D3E50",
    marginBottom: 25,
  },
  loginButton: {
    backgroundColor: "#2D3E50",
    borderRadius: 30,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  orText: {
    textAlign: "center",
    marginVertical: 10,
    color: "#000",
  },
  loginWith: {
    textAlign: "center",
    color: "#000",
    marginBottom: 10,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 50,
    marginBottom: 20,
  },
  bottomText: {
    textAlign: "center",
    color: "#000",
  },
  linkText: {
    color: "#2D3E50",
    fontWeight: "600",
  },
});
