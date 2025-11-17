import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>HOME</Text>

        <TouchableOpacity>
          <Ionicons name="menu" size={26} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Purple Welcome Card */}
      <View style={styles.welcomeCard}>
        <Text style={styles.smallText}>Welcome Back,</Text>
        <Text style={styles.nameText}>Hi, Lorem Ipsum</Text>
        <Text style={styles.descText}>Lorem ipsum dolor sit amet</Text>

        <Text style={styles.tempText}>40 C</Text>
      </View>

      {/* --- Category Cards --- */}
    <View style={styles.Cardcontainer}>
      {/* GP & Ortho */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/gp-ortho" as never)}
      >
        <Image
          source={require("../assets/images/image8.png")}
          style={styles.cardImage}
        />
        <Text style={styles.cardLabel}>GP and ORTHO</Text>
      </TouchableOpacity>

      {/* Gynecology */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/gynecology" as never)}
      >
        <Image
          source={require("../assets/images/image 11.png")}
          style={styles.cardImage}
        />
        <Text style={styles.cardLabel}>GYNECOLOGY</Text>
      </TouchableOpacity>

      {/* Skin Care */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/skin-care" as never)}
      >
        <Image
          source={require("../assets/images/image12.png")}
          style={styles.cardImage}
        />
        <Text style={styles.cardLabel}>SKIN CARE</Text>
      </TouchableOpacity>
</View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingTop: 60,
  },

  /* HEADER */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#24304F",

  },

  /* PURPLE CARD */
  welcomeCard: {
    backgroundColor: "#B8AEE1",
    padding: 20,
    borderRadius: 10,
    marginBottom: 25,
    position: "relative",
  },
  smallText: {
    fontSize: 12,
    color: "#2D3E50",
  },
  nameText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3E50",
  },
  descText: {
    fontSize: 12,
    marginTop: 3,
    color: "#2D3E50",
    opacity: 0.8,
  },
  tempText: {
    position: "absolute",
    right: 15,
    top: 15,
    fontWeight: "700",
    color: "#2D3E50",
  },
Cardcontainer:{
    alignItems:"center"

},
  /* CATEGORY CARDS */
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 25,
    elevation: 4, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    width:"60%",
    // justifyContent:"center",
    // alignItems:"center"
  },
  cardImage: {
    width: "100%",
    height: 200,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  cardLabel: {
    textAlign: "center",
    fontSize: 15,
    fontWeight: "700",
    paddingVertical: 12,
    color: "#000",
  },
});
