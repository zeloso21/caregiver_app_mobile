import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { colors } from "../theme";

const CHECKS = [
  {
    title: "보험 약관 확인",
    desc: "가입한 보험 상품이 가족 간병 및 간병비 지급을 지원하는지 약관을 먼저 확인합니다.",
  },
  {
    title: "사전 등록 원칙",
    desc: "간병을 먼저 시작한 뒤 나중에 등록하면 이전 기간은 보장받지 못하므로 반드시 시작 전에 처리합니다.",
  },
  {
    title: "지정 협회 이용",
    desc: "정식 직업소개업이나 사업자등록이 된 협회(예: 한국간병협회, 케어나인, 지역 간병인협회 등)를 통해 진행해야 증빙 서류 발급이 가능합니다.",
  },
];

const STEPS = [
  {
    title: "필요 정보 준비",
    desc: "간병할 가족의 성명, 주민등록번호, 입출금 계좌번호를 준비합니다.",
  },
  {
    title: "협회 접수",
    desc: "이용하려는 간병 협회 콜센터나 앱을 통해 환자 정보와 간병 수행 가족의 인적 사항을 접수하고 등록을 완료합니다.",
  },
  {
    title: "간병 일지 작성",
    desc: "간병 기간 동안 체온, 식사량, 상태 등을 모바일이나 수기로 꼼꼼히 기록합니다.",
  },
  {
    title: "서류 청구",
    desc: "간병 종료 후 협회에서 이용내역서, 확인내역서, 사업자등록증 등의 증빙 서류를 발급받아 보험사에 제출합니다.",
  },
];

export default function ProcessScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>
      <Text style={styles.title}>진행절차</Text>

      <Text style={styles.sectionTitle}>등록 전 필수 확인 사항</Text>
      {CHECKS.map((c) => (
        <View key={c.title} style={styles.checkRow}>
          <Text style={styles.checkMark}>✓</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.checkTitle}>{c.title}</Text>
            <Text style={styles.checkDesc}>{c.desc}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.sectionTitle}>등록 절차 및 준비물</Text>
      {STEPS.map((s, i) => (
        <View key={s.title} style={styles.stepRow}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>{i + 1}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.stepTitle}>{s.title}</Text>
            <Text style={styles.stepDesc}>{s.desc}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.page },
  title: { fontSize: 20, fontWeight: "700", color: colors.ink, marginBottom: 20 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.ink,
    marginTop: 12,
    marginBottom: 12,
  },
  checkRow: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  checkMark: { fontSize: 15, color: colors.ok, fontWeight: "700" },
  checkTitle: { fontSize: 14, fontWeight: "600", color: colors.ink },
  checkDesc: { fontSize: 12.5, color: colors.inkSecondary, marginTop: 3, lineHeight: 19 },
  stepRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },
  stepBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  stepBadgeText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  stepTitle: { fontSize: 14.5, fontWeight: "600", color: colors.ink },
  stepDesc: { fontSize: 12.5, color: colors.inkSecondary, marginTop: 3, lineHeight: 19 },
});
