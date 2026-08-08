// expo-secure-store는 웹에서 지원되지 않아(네이티브 키체인/키스토어 API 필요), 웹 빌드에서는
// AsyncStorage로 대체한다. 네이티브(iOS/Android)에서는 그대로 SecureStore를 쓴다.
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

const isWeb = Platform.OS === "web";

export const storage = {
  getItem: (key) => (isWeb ? AsyncStorage.getItem(key) : SecureStore.getItemAsync(key)),
  setItem: (key, value) => (isWeb ? AsyncStorage.setItem(key, value) : SecureStore.setItemAsync(key, value)),
  removeItem: (key) => (isWeb ? AsyncStorage.removeItem(key) : SecureStore.deleteItemAsync(key)),
};
