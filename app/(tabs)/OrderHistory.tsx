import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

const orders = [
  { id: "1", customer: "Ahmet Yılmaz", status: "Hazırlanıyor" },
  { id: "2", customer: "Zeynep Kaya", status: "Kargoya verildi" },
  { id: "3", customer: "Mehmet Demir", status: "Yolda" },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Kurye Siparişleri</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/order/${item.id}`)}
          >
            <Text style={styles.customer}>{item.customer}</Text>
            <Text style={styles.status}>{item.status}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  customer: {
    fontSize: 18,
    fontWeight: "600",
  },
  status: {
    marginTop: 4,
    color: "#555",
  },
});
