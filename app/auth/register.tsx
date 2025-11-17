import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TextInput as PaperInput } from "react-native-paper";

export default function RegisterScreen() {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);

  // Form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Heading */}
      <Text style={styles.title}>Register Now</Text>
      <Text style={styles.subtitle}>Welcome!!</Text>

      {/* Full Name */}
      <PaperInput
        label="Full Name"
        mode="outlined"
        value={fullName}
        onChangeText={setFullName}
        outlineColor="#2D3E50"
        activeOutlineColor="#2D3E50"
        style={styles.paperInput}
        theme={{ colors: { text: "#fff", placeholder: "#fff" } }}
      />

      {/* Email */}
      <PaperInput
        label="Email"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        outlineColor="#2D3E50"
        activeOutlineColor="#2D3E50"
        style={styles.paperInput}
        theme={{ colors: { text: "#fff", placeholder: "#fff" } }}
      />

      {/* Password */}
      <PaperInput
        label="Password"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPwd}
        outlineColor="#2D3E50"
        activeOutlineColor="#2D3E50"
        style={styles.paperInput}
        theme={{ colors: { text: "#fff", placeholder: "#fff" } }}
        right={
          <PaperInput.Icon
            icon={showPwd ? "eye-off" : "eye"}
            onPress={() => setShowPwd(!showPwd)}
          />
        }
      />

      {/* Terms */}
      <View style={styles.termsContainer}>
        <TouchableOpacity onPress={() => setIsChecked(!isChecked)}>
          <Ionicons
            name={isChecked ? "checkbox" : "square-outline"}
            size={22}
            color="#2D3E50"
          />
        </TouchableOpacity>
        <Text style={styles.termsText}>
          {" I accept the "}
          <Text style={styles.linkText}>Terms</Text> and{" "}
          <Text style={styles.linkText}>Conditions</Text>
        </Text>
      </View>

      {/* Sign Up */}
      <TouchableOpacity
        style={styles.signUpButton}
        onPress={() => router.push("/home")}
      >
        <Text style={styles.signUpText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.bottomText}>
        Already Register?{" "}
        <Text style={styles.linkText} onPress={() => router.push("/auth/login")}>
          Login
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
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

  /* Paper Input style */
  paperInput: {
    marginBottom: 15,
    // backgroundColor: "#2D3E50",
  },

  termsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  termsText: {
    color: "#000",
    marginLeft: 8,
  },
  linkText: {
    color: "#2D3E50",
    fontWeight: "600",
  },
  signUpButton: {
    backgroundColor: "#2D3E50",
    borderRadius: 30,
    paddingVertical: 15,
    marginTop: 100,
    alignItems: "center",
    marginBottom: 20,
  },
  signUpText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomText: {
    textAlign: "center",
    color: "#000",
  },
});
