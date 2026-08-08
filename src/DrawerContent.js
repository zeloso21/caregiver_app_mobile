import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { useAuth } from "./AuthContext";
import { colors } from "./theme";

export default function AppDrawerContent(props) {
  const { name, logout } = useAuth();

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>가족간병 신청서</Text>
          <Text style={styles.headerSubtitle}>{name ? `${name}님` : ""}</Text>
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <View style={styles.footer}>
        <Pressable onPress={logout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>로그아웃</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: 8,
  },
  headerTitle: { fontSize: 16, fontWeight: "700", color: colors.ink },
  headerSubtitle: { fontSize: 13, color: colors.inkMuted, marginTop: 4 },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  logoutBtn: { paddingVertical: 10, alignItems: "center" },
  logoutText: { color: colors.err, fontSize: 14, fontWeight: "600" },
});
