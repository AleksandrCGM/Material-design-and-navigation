import React from "react";
import { Appbar, Menu } from "react-native-paper";
import { getHeaderTitle } from "@react-navigation/elements";
import type { StackHeaderProps } from "@react-navigation/stack";

type Props = StackHeaderProps & {
  isDark: boolean;
  onToggleTheme: () => void;
};

export default function CustomNavigationBar({
  route,
  options,
  back,
  navigation,
  isDark,
  onToggleTheme,
}: Props) {
  const [visible, setVisible] = React.useState(false);

  const title = getHeaderTitle(options, route.name);

  return (
    <Appbar.Header>
      {back ? <Appbar.BackAction onPress={() => navigation.goBack()} /> : null}
      <Appbar.Content title={title} />

      {!back ? (
        <Menu
          visible={visible}
          onDismiss={() => setVisible(false)}
          anchor={
            <Appbar.Action
              icon="dots-vertical"
              onPress={() => setVisible(true)}
            />
          }
        >
          <Menu.Item
            onPress={() => {
              onToggleTheme();
              setVisible(false);
            }}
            title={isDark ? "Light Theme" : "Dark Theme"}
            leadingIcon={isDark ? "white-balance-sunny" : "moon-waning-crescent"}
          />
        </Menu>
      ) : null}
    </Appbar.Header>
  );
}


