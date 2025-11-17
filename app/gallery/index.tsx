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

export default function ImagePage() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 50 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>IMAGE</Text>

        <TouchableOpacity>
          <Ionicons name="menu" size={26} color="#000" />
        </TouchableOpacity>
      </View>

      {/* ----------- SECTION 1 ----------- */}
      <View style={styles.section}>
        <View style={styles.sectionTop}>
          <Text style={styles.sectionTitle}>Lorem Ipsum</Text>
          <Text style={styles.viewAll}>View All &gt;</Text>
        </View>

        <Text style={styles.sectionDesc}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Quis ipsum
          suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan
          lacus vel facilisis.
        </Text>

        <Image
          source={require("../../assets/images/image 8 (1).png")}
          style={styles.sectionImage}
        />
      </View>

      {/* ----------- SECTION 2 ----------- */}
      <View style={styles.section}>
        <View style={styles.sectionTop}>
          <Text style={styles.sectionTitle}>Lorem Ipsum</Text>
          <Text style={styles.viewAll}>View All &gt;</Text>
        </View>

        <Text style={styles.sectionDesc}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Quis ipsum
          suspendisse ultrices gravida.
        </Text>

        <Image
          source={require("../../assets/images/image 11 (1).png")}
          style={styles.sectionImage}
        />
      </View>

      {/* ----------- SECTION 3 ----------- */}
      <View style={styles.section}>
        <View style={styles.sectionTop}>
          <Text style={styles.sectionTitle}>Lorem Ipsum</Text>
          <Text style={styles.viewAll}>View All &gt;</Text>
        </View>

        <Text style={styles.sectionDesc}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </Text>

        <Image
          source={require("../../assets/images/image 12 (1).png")}
          style={styles.sectionImage}
        />
      </View>
    </ScrollView>
  );
}

/* ----------------- STYLES ----------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 50,
  },

  // HEADER
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#24304F",
  },

  // SECTIONS
  section: {
    marginBottom: 30,
  },
  sectionTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  viewAll: {
    fontSize: 14,
    fontWeight: "600",
  },
  sectionDesc: {
    fontSize: 13,
    lineHeight: 18,
    color: "#555",
    marginBottom: 15,
  },
  sectionImage: {
    width: "100%",
    height: 220,
    borderRadius: 10,
  },
});
