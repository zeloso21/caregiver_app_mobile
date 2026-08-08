import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { useAuth } from "../AuthContext";
import { api } from "../api";
import { ALL_FIELDS, STATUS_COLORS } from "../fields";
import { colors } from "../theme";

export default function ApplicationDetailScreen({ route }) {
  const { id } = route.params;
  const { token } = useAuth();
  const [application, setApplication] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.getApplication(token, id);
        setApplication(res.application);
      } catch (e) {
        setError(e.message);
      }
    })();
  }, [id, token]);

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }
  if (!application) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <View style={[styles.badge, { backgroundColor: STATUS_COLORS[application.status] || colors.inkMuted }]}>
        <Text style={styles.badgeText}>{application.status}</Text>
      </View>
      <Text style={styles.title}>{application.patient_name} 환자 신청서</Text>
      <Text style={styles.docNo}>접수번호 {application.doc_no_usage}</Text>

      {ALL_FIELDS.map((f) => (
        <View key={f.key} style={styles.row}>
          <Text style={styles.label}>{f.label}</Text>
          <Text style={styles.value}>{application[f.key] || "-"}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.page },
  center: { flex: 1, backgroundColor: colors.page, alignItems: "center", justifyContent: "center" },
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginBottom: 10 },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  title: { fontSize: 20, fontWeight: "700", color: colors.ink },
  docNo: { fontSize: 12, color: colors.inkMuted, marginTop: 4, marginBottom: 20 },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 10,
  },
  label: { fontSize: 12, color: colors.inkMuted },
  value: { fontSize: 15, color: colors.ink, marginTop: 2 },
  error: { color: colors.err, fontSize: 14 },
});
