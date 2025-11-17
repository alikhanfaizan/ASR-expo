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

export default function GpOrtho() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="menu" size={28} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text style={styles.title}>GP and ORTHO</Text>

      {/* Subtitle Row */}
      <View style={styles.row}>
        <Text style={styles.subtitle}>Lorem Ipsum</Text>
        <Text style={styles.viewAll}>View All &gt;</Text>
      </View>

      {/* Blue Card */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#273B73" }]}
        onPress={() => router.push("/gallery" as never)}
      >
        <Image
          source={require("../../assets/images/image8.png")}
          style={styles.cardImage}
        />

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>IMAGE</Text>
          <Text style={styles.cardDesc}>Lorem ipsum dolor sit amet.</Text>
        </View>
      </TouchableOpacity>

      {/* Yellow Card */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#D1AE3D" }]}
        onPress={() => router.push("/pdf" as never)}
      >
        <Image
          source={require("../../assets/images/image8.png")}
          style={styles.cardImage}
        />

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>PDF</Text>
          <Text style={styles.cardDesc}>Lorem ipsum dolor sit amet.</Text>
        </View>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 50,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#24304F",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  viewAll: {
    fontSize: 13,
    fontWeight: "600",
  },
  card: {
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    flexDirection: "row",
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 5,
  },
  cardDesc: {
    color: "#fff",
    fontSize: 12,
  },
});
