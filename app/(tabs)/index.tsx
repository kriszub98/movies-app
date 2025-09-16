import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Link href="/onboarding">
        <View style={{ height: 100, width: 100, backgroundColor: "yellow" }}>
          <Text>Avengers</Text>
        </View>
      </Link>
      <Link href="/movie/avangers">Avengers</Link>
      <Link href="/login-form">
        <View style={{ height: 100, width: 100, backgroundColor: "yellow" }}>
          <Text>Login</Text>
        </View>
      </Link>
    </View>
  );
}
