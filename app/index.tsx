import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Top Illustration Section */}
      <View style={styles.topSection}>
        <Image
          source={require("../assets/images/Home.png")} // replace with your doctor illustration
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>

      {/* Center Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/images/logo.png")} // replace with your GM logo
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Bottom Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/auth/register")} // navigates to your tabs layout
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  topSection: {
    flex: 1.6,
    backgroundColor: "#B8AEE1",
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  illustration: {
    width: "85%",
    height: "85%",
  },
  logoContainer: {
    flex: 0.8,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
  },
  buttonContainer: {
    flex: 0.4,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#2D3E50",
    paddingVertical: 15,
    paddingHorizontal: 70,
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
