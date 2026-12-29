import React, { useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { checkoutCart } from "../services/api";
import ProductImage from "../components/ProductImage";
import QtyStepper from "../components/QtyStepper";
import { colors, formatPrice, shadow } from "../theme";

export default function CartScreen({ navigation }) {
  const { items, inc, dec, remove, clear, subtotal, count } = useCart();
  const { user, logout } = useAuth();
  const [paying, setPaying] = useState(false);
  const insets = useSafeAreaInsets();

  if (!items.length) {
    return (
      <View style={s.empty}>
        <View style={s.emptyIcon}>
          <Ionicons name="bag-handle-outline" size={44} color={colors.blue} />
        </View>
        <Text style={s.emptyTitle}>Your cart is empty</Text>
        <Text style={s.emptySub}>Add a laptop and it will show up here.</Text>
        <Pressable style={s.browse} onPress={() => navigation.navigate("Products")}>
          <Text style={s.browseText}>Browse laptops</Text>
        </Pressable>
      </View>
    );
  }

  const checkout = async () => {
    if (!user) {
      Alert.alert("Login required", "Please log in or register to check out. Your cart will be kept.", [
        { text: "Cancel", style: "cancel" },
        // for a guest, logout() leaves guest mode, which shows the Login screen
        { text: "Log in", onPress: logout },
      ]);
      return;
    }
    setPaying(true);
    try {
      await checkoutCart(items.map((i) => ({ id: i.id, qty: i.qty })));
      clear();
      Alert.alert("Order placed 🎉", "Thank you for shopping at TechNest!");
      navigation.navigate("Products");
    } catch (e) {
      Alert.alert("Checkout failed", e.message);
    } finally {
      setPaying(false);
    }
  };

  return (
    <View style={s.container}>
      <FlatList
        data={items}
        keyExtractor={(i) => i.key}
        contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          !user ? (
            <View style={s.notice}>
              <Ionicons name="information-circle" size={18} color={colors.warn} />
              <Text style={s.noticeText}>Log in to keep your cart saved across devices.</Text>
            </View>
          ) : null
        }
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => (
          <View style={s.item}>
            <ProductImage uri={item.image || item.imageUrl} style={s.img} iconSize={28} />
            <View style={s.info}>
              <View style={s.nameRow}>
                <Text style={s.name} numberOfLines={2}>{item.name}</Text>
                <Pressable onPress={() => remove(item.key)} hitSlop={10}>
                  <Ionicons name="trash-outline" size={19} color={colors.danger} />
                </Pressable>
              </View>
              <View style={s.priceRow}>
                <QtyStepper small value={item.qty} onInc={() => inc(item.key)} onDec={() => dec(item.key)} />
                <Text style={s.price}>{formatPrice(item.price * item.qty)}</Text>
              </View>
            </View>
          </View>
        )}
      />

      <View style={[s.summary, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Row label={`Items (${count})`} value={formatPrice(subtotal)} />
        <Row label="Delivery" value="Free" valueStyle={{ color: colors.success }} />
        <View style={s.divider} />
        <Row label="Total" value={formatPrice(subtotal)} big />
        <Pressable style={[s.checkout, paying && { opacity: 0.6 }]} onPress={checkout} disabled={paying}>
          <Ionicons name="lock-closed" size={17} color="#fff" />
          <Text style={s.checkoutText}>{paying ? "Placing order..." : "Checkout"}</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Row({ label, value, big, valueStyle }) {
  return (
    <View style={s.row}>
      <Text style={[s.rowLabel, big && s.rowBig]}>{label}</Text>
      <Text style={[s.rowValue, big && s.rowBig, valueStyle]}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg, padding: 24 },
  emptyIcon: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.soft, alignItems: "center", justifyContent: "center", marginBottom: 18 },
  emptyTitle: { fontSize: 20, fontWeight: "800", color: colors.navy },
  emptySub: { color: colors.muted, marginTop: 6, marginBottom: 22 },
  browse: { backgroundColor: colors.blue, paddingHorizontal: 26, paddingVertical: 13, borderRadius: 14 },
  browseText: { color: "#fff", fontWeight: "700" },
  notice: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: colors.warnBg, padding: 12, borderRadius: 14, marginBottom: 14 },
  noticeText: { color: colors.warn, flex: 1, fontSize: 13, fontWeight: "500" },
  item: { flexDirection: "row", backgroundColor: colors.surface, borderRadius: 20, padding: 12, ...shadow },
  img: { width: 88, height: 88, borderRadius: 14, backgroundColor: "#fff" },
  info: { flex: 1, marginLeft: 12, justifyContent: "space-between" },
  nameRow: { flexDirection: "row", gap: 8, alignItems: "flex-start" },
  name: { flex: 1, fontWeight: "700", color: colors.navy, fontSize: 14, lineHeight: 18 },
  priceRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 10 },
  price: { fontWeight: "800", color: colors.blue, fontSize: 15 },
  summary: { backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 20, paddingTop: 20, ...shadow, shadowOffset: { width: 0, height: -6 } },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  rowLabel: { color: colors.muted, fontSize: 14, fontWeight: "500" },
  rowValue: { color: colors.navy, fontSize: 14, fontWeight: "700" },
  rowBig: { fontSize: 18, fontWeight: "800", color: colors.navy },
  divider: { height: 1, backgroundColor: colors.line, marginVertical: 8 },
  checkout: { marginTop: 14, height: 54, borderRadius: 16, backgroundColor: colors.navy, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  checkoutText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
