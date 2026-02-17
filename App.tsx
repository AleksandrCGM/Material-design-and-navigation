import "react-native-gesture-handler";
import React, { useMemo, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { PaperProvider } from "react-native-paper";
import { StatusBar } from "expo-status-bar";

import HomeScreen from "./HomeScreen";
import DetailsScreen from "./DetailsScreen";
import CustomNavigationBar from "./MyAppbar";
import { customDarkTheme, customLightTheme } from "./theme";

const Stack = createStackNavigator();

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const theme = useMemo(
    () => (isDark ? customDarkTheme : customLightTheme),
    [isDark]
  );

  const toggleTheme = () => setIsDark((v) => !v);

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            header: (props) => (
              <CustomNavigationBar
                {...props}
                isDark={isDark}
                onToggleTheme={toggleTheme}
              />
            ),
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen
            name="Details"
            component={DetailsScreen}
            options={{ title: "Login" }}
          />
        </Stack.Navigator>
      </NavigationContainer>

      <StatusBar style={isDark ? "light" : "dark"} />
    </PaperProvider>
  );
}
