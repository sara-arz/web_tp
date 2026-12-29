import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from "react-native";
import { getProducts, logoutUser } from "../services/api";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const { cartCount, toggleWishlist, isWishlisted } = useCart();

  const loadProducts = async (refresh = false) => {
    refresh ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      setProducts(await getProducts());
    } catch (e) {
      setError(e.message || "Unable to load products.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category).filter(Boolean))],
    [products],
  );
  const filtered = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      `${p.name} ${p.category || ""}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>
            TechNest<Text style={styles.dot}>.</Text>
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate("Wishlist")}
          >
            <Text style={{ fontSize: 21, color: "#ef4444" }}>♡</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate("Cart")}
          >
            <Text style={styles.headerIcon}>🛒</Text>
            {cartCount > 0 && <Text style={styles.count}>{cartCount}</Text>}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={async () => {
              await logoutUser();
              navigation.replace("Auth");
            }}
          >
            <Text style={styles.headerIcon}>↪</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search products..."
          placeholderTextColor="#94a3b8"
          style={styles.searchInput}
        />
      </View>
      <View style={styles.sectionHead}>
        <Text style={styles.sectionTitle}>Explore products</Text>
        <Text style={styles.resultCount}>{filtered.length} items</Text>
      </View>
      <View style={styles.categoryWrap}>
        <FlatList
          horizontal
          style={styles.categoryList}
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.chips}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setCategory(item)}
              style={[styles.chip, category === item && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  category === item && styles.chipTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
      <View style={styles.productsArea}>
        {loading ? (
          <ActivityIndicator size="large" color="#2563eb" />
        ) : error ? (
          <View style={styles.center}>
            <Text style={styles.error}>{error}</Text>
            <TouchableOpacity
              style={styles.retry}
              onPress={() => loadProducts()}
            >
              <Text style={styles.retryText}>Try again</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            key="two-columns"
            style={styles.productList}
            data={filtered}
            numColumns={2}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.grid}
            columnWrapperStyle={styles.gridRow}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => loadProducts(true)}
              />
            }
            ListEmptyComponent={
              <Text style={styles.empty}>No products found.</Text>
            }
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={() =>
                  navigation.navigate("ProductDetails", { product: item })
                }
                favorite={isWishlisted(item)}
                onFavorite={() => toggleWishlist(item)}
              />
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    color: "#172033",
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -1,
  },
  dot: { color: "#2563eb" },
  tagline: {
    color: "#94a3b8",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: 1,
  },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e8edf5",
  },
  headerIcon: { fontSize: 19 },
  count: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: 10,
    fontWeight: "800",
    paddingHorizontal: 5,
    borderRadius: 8,
  },
  hero: {
    marginHorizontal: 18,
    marginTop: 8,
    backgroundColor: "#172554",
    borderRadius: 22,
    padding: 22,
    overflow: "hidden",
  },
  eyebrow: {
    color: "#93c5fd",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 29,
    fontWeight: "900",
    lineHeight: 34,
    marginTop: 12,
  },
  heroSub: { color: "#cbd5e1", fontSize: 12, marginTop: 9 },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 18,
    marginTop: 18,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#e8edf5",
  },
  searchIcon: { color: "#64748b", fontSize: 25, marginRight: 8 },
  searchInput: { flex: 1, height: 48, color: "#172033" },
  sectionHead: {
    marginHorizontal: 20,
    marginTop: 21,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 17, fontWeight: "800", color: "#172033" },
  resultCount: { color: "#94a3b8", fontSize: 11, fontWeight: "600" },
  categoryWrap: { height: 58, flexShrink: 0, marginBottom: 10 },
  categoryList: { height: 48, flexGrow: 0, flexShrink: 0 },
  chips: { paddingHorizontal: 14, alignItems: "center", height: 48 },
  chip: {
    height: 38,
    minWidth: 62,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#fff",
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "#e8edf5",
    alignItems: "center",
    justifyContent: "center",
  },
  productsArea: { flex: 1, minHeight: 0 },
  productList: { flex: 1 },
  gridRow: { justifyContent: "space-between" },
  chipActive: { backgroundColor: "#2563eb", borderColor: "#2563eb" },
  chipText: { color: "#64748b", fontSize: 12, fontWeight: "700" },
  chipTextActive: { color: "#fff" },
  grid: { paddingHorizontal: 8, paddingTop: 4, paddingBottom: 28 },
  center: { alignItems: "center", marginTop: 45, padding: 20 },
  error: { color: "#dc2626", textAlign: "center" },
  retry: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
  },
  retryText: { color: "#fff", fontWeight: "700" },
  empty: { textAlign: "center", color: "#64748b", marginTop: 35 },
});
