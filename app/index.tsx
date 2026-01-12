import { FlatList, Text } from "react-native";
import { useEffect, useState } from "react";
import { getCoins } from "../services/api";
import { Coin } from "../types/coin";
import { CoinRow } from "../components/CoinRow";

export default function Home() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCoins()
      .then(setCoins)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Text style={{ padding: 20 }}>Loading...</Text>;
  }

  return (
    <FlatList
      data={coins}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <CoinRow coin={item} />}
    />
  );
}
