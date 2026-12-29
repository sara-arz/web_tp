import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import CartButton from "../components/CartButton";
import WishlistButton from "../components/WishlistButton";
import Loading from "../components/Loading";
import ErrorView from "../components/ErrorView";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { colors, shadow } from "../theme";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "asc", label: "Price: low to high" },
  { id: "desc", label: "Price: high to low" },
];

export default function ProductsScreen({ navigation }) {
  const { add } = useCart();
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState(0);

  const load = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      setProducts(await getProducts());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // refresh stock quietly when coming back to this screen (e.g. after checkout)
  useEffect(
    () =>
      navigation.addListener("focus", () => {
        getProducts()
          .then(setProducts)
          .catch(() => {});
      }),
    [navigation],
  );

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(products.map((p) => p.category).filter(Boolean))),
    ],
    [products],
  );

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q ||
          `${p.name} ${p.category} ${p.specs?.processor || ""}`
            .toLowerCase()
            .includes(q)),
    );
    const mode = SORTS[sort].id;
    if (mode === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (mode === "desc") list = [...list].sort((a, b) => b.price - a.price);
    // pad odd lists so the last card keeps its width
    return list.length % 2 ? [...list, { id: "__pad", pad: true }] : list;
  }, [products, query, category, sort]);

  if (loading) return <Loading text="Loading products..." />;
  if (error && !products.length)
    return <ErrorView message={error} onRetry={() => load()} />;

  const resultCount = data.filter((p) => !p.pad).length;
  const firstName = user?.name?.split(" ")[0];

  const listHeader = (
    <View>
      <View style={s.resultsRow}>
        <Text style={s.results}>
          {resultCount} {resultCount === 1 ? "product" : "products"}
        </Text>
        <Pressable
          style={s.sortBtn}
          onPress={() => setSort((sort + 1) % SORTS.length)}
        >
          <Ionicons name="swap-vertical" size={14} color={colors.blue} />
          <Text style={s.sortText}>{SORTS[sort].label}</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={s.container} edges={["top"]}>
      {/* Top bar */}
      <View style={s.topBar}>
        <View style={s.brandRow}>
          <View>
            <Text style={s.brand}>
              TechNest<Text style={s.dot}>.</Text>
            </Text>
            <Text style={s.hello}>
              {firstName ? `Hi, ${firstName}` : "Find your next laptop"}
            </Text>
          </View>
        </View>
        <View style={s.actions}>
          <Pressable style={s.iconBtn} onPress={logout} hitSlop={8}>
            <Ionicons
              name={user ? "log-out-outline" : "person-outline"}
              size={21}
              color={colors.navy}
            />
          </Pressable>
          <WishlistButton />
          <CartButton />
        </View>
      </View>

      {/* Search */}
      <View style={s.search}>
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput
          style={s.searchInput}
          placeholder="Search laptops, brands, processors"
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
        />
        {!!query && (
          <Pressable onPress={() => setQuery("")} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={colors.muted} />
          </Pressable>
        )}
      </View>

      {/* Category chips */}
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.chips}
        >
          {categories.map((c) => {
            const active = c === category;
            return (
              <Pressable
                key={c}
                onPress={() => setCategory(c)}
                style={[s.chip, active && s.chipActive]}
              >
                <Text style={[s.chipText, active && s.chipTextActive]}>
                  {c}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={data}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={s.list}
        ListHeaderComponent={listHeader}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => load(true)}
            tintColor={colors.blue}
          />
        }
        renderItem={({ item }) =>
          item.pad ? (
            <View style={{ flex: 1 }} />
          ) : (
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate("ProductDetails", {
                  id: item.id,
                  product: item,
                })
              }
              onAdd={() => add(item)}
            />
          )
        }
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={
          <View style={s.empty}>
            <Ionicons name="search-outline" size={40} color={colors.muted} />
            <Text style={s.emptyTitle}>No products found</Text>
            <Text style={s.emptySub}>Try another search or category.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.blue,
    alignItems: "center",
    justifyContent: "center",
  },
  brand: {
    color: "#172033",
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -1,
  },
  dot: { color: "#2563eb" },
  hello: { fontSize: 12, color: colors.muted, marginTop: -1 },
  actions: { flexDirection: "row", gap: 10 },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.surface,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    height: 48,
    borderRadius: 16,
    ...shadow,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.navy,
    paddingVertical: 0,
  },
  chips: { paddingHorizontal: 16, paddingVertical: 14, gap: 8 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  chipActive: { backgroundColor: colors.navy, borderColor: colors.navy },
  chipText: { fontWeight: "600", color: colors.navy, fontSize: 13 },
  chipTextActive: { color: "#fff" },
  list: { paddingHorizontal: 16, paddingBottom: 32 },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.navy,
    borderRadius: 24,
    padding: 20,
    overflow: "hidden",
  },
  heroTag: {
    color: "#8db5ff",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 21,
    fontWeight: "800",
    marginTop: 6,
    lineHeight: 27,
  },
  heroSub: { color: "#b6c4dc", fontSize: 12, marginTop: 8 },
  heroIcon: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "rgba(109,152,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  resultsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 12,
  },
  results: { fontSize: 16, fontWeight: "800", color: colors.navy },
  sortBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.soft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  sortText: { fontSize: 12, fontWeight: "600", color: colors.blue },
  empty: { alignItems: "center", paddingTop: 40, gap: 6 },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.navy,
    marginTop: 6,
  },
  emptySub: { color: colors.muted },
});
