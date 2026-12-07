import { Text, View, StyleSheet, Button } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Screen Title</Text>
      <Text>Screen Description</Text>
      <View>
        <Button title="Adicionar um evento" disabled/>
        <Button title="editar um evento" disabled/>
        <Button title="remover um evento" disabled/>
      </View>
      {/*TODO implement data fetch from back-end to read event data from own DB and list bellow*/}
      {/*<FlatList />*/}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
