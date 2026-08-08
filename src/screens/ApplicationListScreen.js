import React, { useCallback, useState } from "react";
import { View, Text, FlatList, Pressable, StyleSheet, RefreshControl } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useAuth } from "../AuthContext";
import { api } from "../api";
import { colors } from "../theme";
import { STATUS_COLORS } from "../fields";

export default function ApplicationListScreen({ navigation }) {
  const { token, name } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.listApplications(token);
      setApplications(res.applications);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>{name ? `${name}님의 신청 내역` : "내 신청 내역"}</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FlatList
        data={applications}
        keyExtractor={(item) => String(item.id)}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        contentContainerStyle={{ padding: 20, paddingTop: 12 }}
        ListEmptyComponent={
          !loading && (
            <Text style={styles.empty}>아직 제출한 신청서가 없습니다.{"\n"}아래 버튼으로 새 신청서를 작성해보세요.</Text>
          )
        }
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate("Detail", { id: item.id })}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.patient_name} 환자</Text>
              <View style={[styles.badge, { backgroundColor: STATUS_COLORS[item.status] || colors.inkMuted }]}>
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.cardSub}>{item.hospital} · 간병시작 {item.care_start_date}</Text>
            <Text style={styles.cardDate}>{new Date(item.created_at).toLocaleString("ko-KR")}</Text>
          </Pressable>
        )}
      />

      <Pressable style={styles.fab} onPress={() => navigation.navigate("NewApplication")}>
        <Text style={styles.fabText}>+ 새 신청서 작성</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.page },
  greeting: { fontSize: 13, color: colors.inkMuted, paddingHorizontal: 20, paddingTop: 16 },
  error: { color: colors.err, fontSize: 13, marginHorizontal: 20, marginBottom: 8 },
  empty: { textAlign: "center", color: colors.inkMuted, marginTop: 60, lineHeight: 22 },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { fontSize: 16, fontWeight: "700", color: colors.ink },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  cardSub: { fontSize: 13, color: colors.inkSecondary, marginTop: 6 },
  cardDate: { fontSize: 11, color: colors.inkMuted, marginTop: 4 },
  fab: {
    position: "absolute",
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: colors.accent,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
  },
  fabText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
