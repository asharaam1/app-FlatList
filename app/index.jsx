import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import * as Sharing from "expo-sharing";
import { Asset } from "expo-asset";
import img from '../assets/images/image.png'; // Adjust the path as necessary
import { useRouter } from "expo-router";

const Index = () => {
  const router = useRouter();

  const onShare = async () => {
    try {
      const asset = Asset.fromModule(img);
      await asset.downloadAsync();

      const localUri = asset.localUri || asset.uri;

      if (!(await Sharing.isAvailableAsync())) {
        alert("Sharing is not available on your device");
        return;
      }

      await Sharing.shareAsync(localUri);
    } catch (error) {
      console.log("Error while sharing image:", error);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onShare}>
        <Text style={styles.text}>Share your Media</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/weight")}>
        <Text> screen weight </Text>
        </TouchableOpacity>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    color: "#333",
  },
});
