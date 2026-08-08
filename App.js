import "react-native-gesture-handler";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, DrawerActions } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { View, ActivityIndicator, Pressable, Text } from "react-native";

import { AuthProvider, useAuth } from "./src/AuthContext";
import { colors } from "./src/theme";
import AppDrawerContent from "./src/DrawerContent";

import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import HomeScreen from "./src/screens/HomeScreen";
import InsuranceScreen from "./src/screens/InsuranceScreen";
import MatchingScreen from "./src/screens/MatchingScreen";
import ProcessScreen from "./src/screens/ProcessScreen";
import ApplicationListScreen from "./src/screens/ApplicationListScreen";
import ApplicationFormScreen from "./src/screens/ApplicationFormScreen";
import ApplicationDetailScreen from "./src/screens/ApplicationDetailScreen";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const stackScreenOptions = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.ink,
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.page },
};

const drawerScreenOptions = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.ink,
  headerShadowVisible: false,
  headerTitleStyle: { fontSize: 16 },
  drawerActiveBackgroundColor: colors.accentSoft,
  drawerActiveTintColor: colors.accent,
  drawerInactiveTintColor: colors.inkSecondary,
  drawerLabelStyle: { fontSize: 14 },
  sceneContainerStyle: { backgroundColor: colors.page },
};

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Signup" component={SignupScreen} options={{ title: "회원가입" }} />
    </Stack.Navigator>
  );
}

function ApplicationStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen
        name="List"
        component={ApplicationListScreen}
        options={({ navigation }) => ({
          title: "가족간병 신청서",
          headerLeft: () => (
            <Pressable
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
              hitSlop={10}
              style={{ marginRight: 12 }}
            >
              <Text style={{ fontSize: 20, color: colors.ink }}>☰</Text>
            </Pressable>
          ),
        })}
      />
      <Stack.Screen
        name="NewApplication"
        component={ApplicationFormScreen}
        options={{ title: "새 신청서 작성" }}
      />
      <Stack.Screen name="Detail" component={ApplicationDetailScreen} options={{ title: "신청 상세" }} />
    </Stack.Navigator>
  );
}

function AppDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={drawerScreenOptions}
      drawerContent={(props) => <AppDrawerContent {...props} />}
    >
      <Drawer.Screen name="Home" component={HomeScreen} options={{ title: "안내", drawerLabel: "안내" }} />
      <Drawer.Screen
        name="Insurance"
        component={InsuranceScreen}
        options={{ title: "간병인 보험가입", drawerLabel: "간병인 보험가입" }}
      />
      <Drawer.Screen
        name="Matching"
        component={MatchingScreen}
        options={{ title: "간병인 매칭", drawerLabel: "간병인 매칭" }}
      />
      <Drawer.Screen
        name="Application"
        component={ApplicationStack}
        options={{ headerShown: false, drawerLabel: "가족간병신청서" }}
      />
      <Drawer.Screen
        name="Process"
        component={ProcessScreen}
        options={{ title: "진행절차", drawerLabel: "진행절차" }}
      />
    </Drawer.Navigator>
  );
}

function Root() {
  const { token, loading } = useAuth();
  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.page }}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }
  return (
    <NavigationContainer>
      {token ? <AppDrawer /> : <AuthStack />}
      <StatusBar style="dark" />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Root />
    </AuthProvider>
  );
}
