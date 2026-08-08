import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme";

export default function InsuranceScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🛡️</Text>
      <Text style={styles.title}>간병인 보험가입</Text>
      <Text style={styles.desc}>준비 중인 메뉴입니다. 곧 이용하실 수 있습니다.</Text>
      <View style={styles.tipBox}>
        <Text style={styles.tipTitle}>미리 확인해두면 좋아요</Text>
        <Text style={styles.tipText}>
          가입하신 보험 상품이 가족 간병 및 간병비 지급을 지원하는지 약관을 먼저 확인해두시면,
          이 메뉴가 열렸을 때 더 빠르게 신청하실 수 있습니다.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.page, alignItems: "center", padding: 24, paddingTop: 80 },
  icon: { fontSize: 40, marginBottom: 16 },
  title: { fontSize: 20, fontWeight: "700", color: colors.ink, marginBottom: 8 },
  desc: { fontSize: 14, color: colors.inkMuted, textAlign: "center" },
  tipBox: {
    marginTop: 32,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 16,
    width: "100%",
  },
  tipTitle: { fontSize: 13, fontWeight: "700", color: colors.ink, marginBottom: 6 },
  tipText: { fontSize: 13, color: colors.inkSecondary, lineHeight: 20 },
});
