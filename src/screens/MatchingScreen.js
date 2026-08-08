import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { api } from "../api";
import { colors } from "../theme";

const GENDER_OPTIONS = [
  { key: "any", label: "무관" },
  { key: "male", label: "남성" },
  { key: "female", label: "여성" },
];

const AGE_OPTIONS = ["20대~30대", "40대", "50대", "60대", "70대 이상"];

export default function MatchingScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [period, setPeriod] = useState("");
  const [gender, setGender] = useState("any");
  const [ageRange, setAgeRange] = useState(AGE_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!name.trim()) return setError("신청자 이름을 입력해주세요.");
    if (!phone.trim()) return setError("연락처를 입력해주세요.");
    if (!period.trim()) return setError("희망 간병 기간을 입력해주세요.");
    setError(null);
    setLoading(true);
    try {
      await api.createMatchingRequest({
        requester_name: name.trim(),
        requester_phone: phone.trim(),
        period: period.trim(),
        preferred_gender: gender,
        preferred_age_range: ageRange,
        notes: notes.trim(),
      });
      Alert.alert("요청 완료", "간병인 매칭 요청이 접수됐습니다. 담당자가 확인 후 연락드립니다.");
      setName("");
      setPhone("");
      setPeriod("");
      setGender("any");
      setAgeRange(AGE_OPTIONS[0]);
      setNotes("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>
      <Text style={styles.title}>간병인 매칭 요청</Text>
      <Text style={styles.lead}>희망 조건을 알려주시면 조건에 맞는 간병인을 찾아 연락드립니다.</Text>

      <Field label="신청자 이름" required>
        <TextInput style={styles.input} value={name} onChangeText={setName} />
      </Field>
      <Field label="연락처" required>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      </Field>
      <Field label="희망 간병 기간" required>
        <TextInput
          style={styles.input}
          value={period}
          onChangeText={setPeriod}
          placeholder="예: 2026-09-01 ~ 2026-09-30"
          placeholderTextColor={colors.inkMuted}
        />
      </Field>

      <Field label="희망 간병인 성별">
        <View style={styles.pillRow}>
          {GENDER_OPTIONS.map((opt) => (
            <Pressable
              key={opt.key}
              style={[styles.pill, gender === opt.key && styles.pillActive]}
              onPress={() => setGender(opt.key)}
            >
              <Text style={[styles.pillText, gender === opt.key && styles.pillTextActive]}>{opt.label}</Text>
            </Pressable>
          ))}
        </View>
      </Field>

      <Field label="희망 간병인 연령대">
        <View style={styles.pillRow}>
          {AGE_OPTIONS.map((opt) => (
            <Pressable
              key={opt}
              style={[styles.pill, ageRange === opt && styles.pillActive]}
              onPress={() => setAgeRange(opt)}
            >
              <Text style={[styles.pillText, ageRange === opt && styles.pillTextActive]}>{opt}</Text>
            </Pressable>
          ))}
        </View>
      </Field>

      <Field label="기타 요청사항">
        <TextInput
          style={[styles.input, styles.inputMultiline]}
          value={notes}
          onChangeText={setNotes}
          multiline
        />
      </Field>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.button} onPress={onSubmit} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>매칭 요청하기</Text>}
      </Pressable>
    </ScrollView>
  );
}

function Field({ label, required, children }) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>
        {label}
        {required ? <Text style={styles.required}> *</Text> : null}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.page },
  title: { fontSize: 20, fontWeight: "700", color: colors.ink },
  lead: { fontSize: 13.5, color: colors.inkSecondary, marginTop: 6, marginBottom: 22, lineHeight: 20 },
  fieldWrap: { marginBottom: 16 },
  label: { fontSize: 13, color: colors.inkSecondary, marginBottom: 6 },
  required: { color: colors.err },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.ink,
  },
  inputMultiline: { minHeight: 70, textAlignVertical: "top" },
  pillRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  pill: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pillActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  pillText: { fontSize: 13, color: colors.inkSecondary },
  pillTextActive: { color: "#fff", fontWeight: "600" },
  error: { color: colors.err, fontSize: 13, marginBottom: 10 },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
