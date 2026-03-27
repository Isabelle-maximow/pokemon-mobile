import { Image, View } from "react-native";
import { styles } from "./style";

export default function Pokemon() {
  return (
    <View style={styles.container}>
      {/* CEBEÇALHO */}
      <View style={styles.header}>
        <Image
          style={{ width: 80 }}
          source={require("../assets/bulbasaur.png")}
        ></Image>
      </View>

      {/* INFORMAÇOES */}
      <Text style={styles.titulo}>Bulbasaur</Text>
      <View style={styles.info}>
        <Text style={styles.Dimensions}>6.9kg</Text>
        <Text>Peso</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.Dimensions}>0.7m</Text>
        <Text>Altura</Text>
      </View>
    </View>

    // evoluções
    <Text style={styles.titulo}>Evoluções</Text>
    <View style={styles.footer}>
      <View style={styles.footerCardContainer}>
        <View style={styles.footerCard}></View>
      </View>
    </View>
  );
}
