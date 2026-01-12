import { Image, Text, View } from "react-native";
import { Coin } from "../types/coin";

export function CoinRow({ coin }: { coin: Coin }) {
  return (
    <View
      style={{
        flexDirection: "row",
        padding: 12,
        alignItems: "center",
      }}
    >
      <Text style={{ width: 24 }}>{coin.market_cap_rank}</Text>
      <Image
        source={{ uri: coin.image }}
        style={{ width: 32, height: 32, marginHorizontal: 12 }}
      />
      <View style={{ flex: 1 }}>
        <Text>{coin.name}</Text>
        <Text style={{ color: "#666" }}>{coin.symbol.toUpperCase()}</Text>
      </View>
      <Text>${coin.current_price.toLocaleString()}</Text>
    </View>
  );
}
