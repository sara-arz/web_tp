import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import { colors } from "../theme";

function Field({ icon, right, ...props }) {
  return (
    <View style={s.field}>
      <Ionicons name={icon} size={19} color={colors.muted} />
      <TextInput
        style={s.input}
        placeholderTextColor={colors.muted}
        {...props}
      />
      {right}
    </View>
  );
}

export default function LoginScreen() {
  const { login, register, continueAsGuest } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isLogin = mode === "login";

  const switchMode = (m) => {
    setMode(m);
    setError("");
  };

  const submit = async () => {
    setError("");
    if (!email.trim() || !password || (!isLogin && !name.trim())) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      if (isLogin) await login(email.trim(), password);
      else await register(name.trim(), email.trim(), password);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={s.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={s.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={s.hero}>
          <View style={s.logo}>
            <Ionicons name="laptop" size={30} color="#fff" />
          </View>
          <Text style={s.brand}>TechNest</Text>
          <Text style={s.tagline}>
            Laptops for work, play and everything in between.
          </Text>
        </View>

        <View style={s.sheet}>
          <View style={s.tabs}>
            <Pressable
              style={[s.tab, isLogin && s.tabActive]}
              onPress={() => switchMode("login")}
            >
              <Text style={[s.tabText, isLogin && s.tabTextActive]}>Login</Text>
            </Pressable>
            <Pressable
              style={[s.tab, !isLogin && s.tabActive]}
              onPress={() => switchMode("register")}
            >
              <Text style={[s.tabText, !isLogin && s.tabTextActive]}>
                Register
              </Text>
            </Pressable>
          </View>

          {!isLogin && (
            <Field
              icon="person-outline"
              placeholder="Full name"
              value={name}
              onChangeText={setName}
            />
          )}
          <Field
            icon="mail-outline"
            placeholder="Email"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <Field
            icon="lock-closed-outline"
            placeholder="Password"
            secureTextEntry={!showPw}
            value={password}
            onChangeText={setPassword}
            right={
              <Pressable onPress={() => setShowPw(!showPw)} hitSlop={8}>
                <Ionicons
                  name={showPw ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color={colors.muted}
                />
              </Pressable>
            }
          />

          {!!error && (
            <View style={s.error}>
              <Ionicons name="alert-circle" size={16} color={colors.danger} />
              <Text style={s.errorText}>{error}</Text>
            </View>
          )}

          <Pressable
            style={[s.btn, loading && { opacity: 0.7 }]}
            onPress={submit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={s.btnText}>
                {isLogin ? "Sign in" : "Create account"}
              </Text>
            )}
          </Pressable>

          <Pressable style={s.guest} onPress={continueAsGuest}>
            <Text style={s.guestText}>Continue as guest</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.blue} />
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.navy },
  scroll: { flexGrow: 1 },
  hero: {
    alignItems: "center",
    paddingTop: 90,
    paddingBottom: 48,
    paddingHorizontal: 32,
  },
  logo: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: colors.blue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  brand: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.6,
  },
  tagline: {
    color: "#b6c4dc",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
  sheet: {
    flex: 1,
    backgroundColor: colors.bg,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingTop: 28,
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: colors.soft,
    borderRadius: 16,
    padding: 4,
    marginBottom: 22,
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 11, borderRadius: 12 },
  tabActive: { backgroundColor: colors.surface },
  tabText: { fontWeight: "700", color: colors.muted },
  tabTextActive: { color: colors.navy },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 54,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.line,
  },
  input: { flex: 1, fontSize: 15.5, color: colors.navy, paddingVertical: 0 },
  error: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    backgroundColor: colors.dangerBg,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  errorText: { color: colors.danger, flex: 1, fontSize: 13, fontWeight: "500" },
  btn: {
    height: 54,
    borderRadius: 16,
    backgroundColor: colors.blue,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  btnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  guest: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 22,
  },
  guestText: { color: colors.blue, fontWeight: "700" },
});
