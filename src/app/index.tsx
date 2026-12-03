import { Link, router } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

const RED = "#21b1f9";

export default function Index() {
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.container}>
      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/page2")}
      >
        <Text style={styles.linkText}>ไปหน้าที่ 2</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex1")}
      >
        <Text style={styles.linkText}>Ex01</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex2")}
      >
        <Text style={styles.linkText}>Ex02</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex3")}
      >
        <Text style={styles.linkText}>Ex03</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex4")}
      >
        <Text style={styles.linkText}>Ex04</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex5")}
      >
        <Text style={styles.linkText}>Ex05</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex6")}
      >
        <Text style={styles.linkText}>Ex06</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex7")}
      >
        <Text style={styles.linkText}>Ex07</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex8")}
      >
        <Text style={styles.linkText}>Ex08</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex9")}
      >
        <Text style={styles.linkText}>Ex09</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex10")}
      >
        <Text style={styles.linkText}>Ex10</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex11")}
      >
        <Text style={styles.linkText}>Ex11</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/ex12")}
      >
        <Text style={styles.linkText}>Ex12</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.link, { backgroundColor: RED }]}
        onPress={() => router.push("/resort")}
      >
        <Text style={styles.linkText}>Resort</Text>
      </TouchableOpacity>

      <Link href={"/health" as any} style={[styles.link, { backgroundColor: RED }]}>
        <Text style={styles.linkText}>Health</Text>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingTop: 110,
    paddingBottom: 60,
  },
  link: {
    marginVertical: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    width: 240,
  },
  linkText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});