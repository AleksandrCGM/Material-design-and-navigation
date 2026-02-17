import { MD3DarkTheme, MD3LightTheme, MD3Theme } from "react-native-paper";
import { Colors } from "./colors";

const customDarkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    ...Colors.dark,
  },
};

const customLightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    ...Colors.light,
  },
};

export { customDarkTheme, customLightTheme };
