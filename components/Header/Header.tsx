import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/use-theme";
import { Button } from "../Button/Button";

export type HeaderProps = {
  user?: { name: string };
  onLogin: () => void;
  onLogout: () => void;
  onCreateAccount: () => void;
};

export const Header = ({
  user,
  onLogin,
  onLogout,
  onCreateAccount,
}: HeaderProps) => {
  const theme = useTheme();

  return (
    <View style={{ backgroundColor: theme.surface }}>
      <View
        style={[
          styles.wrapper,
          {
            borderBottomColor: theme.border,
          },
        ]}
      >
        <View style={styles.logoContainer}>
          <Text style={[styles.h1, { color: theme.text }]}>Acme</Text>
        </View>
        <View style={styles.buttonContainer}>
          {user ? (
            <>
              <Text style={{ color: theme.textMuted }}>Welcome, </Text>
              <Text style={[styles.userName, { color: theme.text }]}>{user.name}!</Text>

              <Button
                style={styles.button}
                size="small"
                onPress={onLogout}
                label="Log out"
              />
            </>
          ) : (
            <>
              <Button
                style={styles.button}
                size="small"
                onPress={onLogin}
                label="Log in"
              />

              <Button
                style={styles.button}
                primary
                size="small"
                onPress={onCreateAccount}
                label="Sign up"
              />
            </>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  h1: {
    fontWeight: "900",
    fontSize: 20,
    marginTop: 6,
    marginBottom: 6,
    marginLeft: 10,
    alignSelf: "flex-start",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    marginLeft: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  userName: {
    fontWeight: "700",
    flexShrink: 1,
  },
});
