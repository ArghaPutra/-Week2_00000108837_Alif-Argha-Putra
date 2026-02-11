import { View, Text, Image, ScrollView, TextInput, StyleSheet } from "react-native";

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../assets/images/pp.jpg")}
        style={styles.image}
      />

      <Text style={styles.name}>Alif Argha</Text>
      <Text style={styles.email}>alifarghaptra@gmail.com</Text>

      <Image
        source={require("../assets/images/pais.jpg")}
        style={styles.image}
      />

      <Text style={styles.name}>Daiyan Faiz</Text>
      <Text style={styles.email}>daiyanfaiz@gmail.com</Text>

      <Image
        source={require("../assets/images/maura.jpg")}
        style={styles.image}
      />

      <Text style={styles.name}>Maura Adha</Text>
      <Text style={styles.email}>mauraadha@gmail.com</Text>

      <Image
        source={require("../assets/images/isan.jpg")}
        style={styles.image}
      />

      <Text style={styles.name}>Ihsan Faraj</Text>
      <Text style={styles.email}>ihsanfaraj@gmail.com</Text>

      <Image
        source={require("../assets/images/alpat.jpg")}
        style={styles.image}
      />

      <Text style={styles.name}>Alfath Ramdhani</Text>
      <Text style={styles.email}>alfathramdhani@gmail.com</Text>

      <Image
        source={require("../assets/images/hanif.jpg")}
        style={styles.image}
      />

      <Text style={styles.name}>Hanif Banar</Text>
      <Text style={styles.email}>hanifbanar@gmail.com</Text>

      <Image
        source={require("../assets/images/uprat.jpg")}
        style={styles.image}
      />

      <Text style={styles.name}>Eufrat Algaws</Text>
      <Text style={styles.email}>eufratalgaws@gmail.com</Text>

      <Image
        source={require("../assets/images/theo.jpg")}
        style={styles.image}
      />

      <Text style={styles.name}>Theofilus</Text>
      <Text style={styles.email}>theofilus@gmail.com</Text>

    </ScrollView>

    
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center", 
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  email: {
    fontSize: 16,
    color: "gray",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },
});
