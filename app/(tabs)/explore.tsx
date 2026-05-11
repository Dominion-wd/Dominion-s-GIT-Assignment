import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Image, StyleSheet } from "react-native";

export default function RestaurantScreen() {
  const colorScheme = useColorScheme();

  return (
    <ThemedView style={styles.container}>
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
        }}
        style={styles.image}
      />

      <ThemedText type="title" style={styles.title}>
        Tasty Bites Restaurant
      </ThemedText>

      <ThemedText type="subtitle" style={styles.subtitle}>
        Delicious meals made with love 🍲❤️
      </ThemedText>

      <ThemedText type="subtitle" style={styles.subtitle}>
        Where luxury meets delicacy !!!!!
      </ThemedText>

      <ThemedText style={styles.description}>
        Enjoy a variety of local and continental dishes prepared by top chefs.
        Dine-in or order online anytime.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    marginTop: 50,
    backgroundColor: "brown",
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 10,
  },
  description: {
    textAlign: "center",
    paddingHorizontal: 10,
  },
});
