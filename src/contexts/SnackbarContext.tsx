import React, { createContext, useContext, useState, useCallback } from "react";
import { Snackbar, Portal, useTheme, Text } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface SnackbarContextType {
  showSnackbar: (message: string, duration?: number) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(
  undefined,
);

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error("useSnackbar must be used within a SnackbarProvider");
  }
  return context;
};

interface SnackbarProviderProps {
  children: React.ReactNode;
}

export const SnackbarProvider: React.FC<SnackbarProviderProps> = ({
  children,
}) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [duration, setDuration] = useState(Snackbar.DURATION_SHORT);
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  const showSnackbar = useCallback(
    (msg: string, dur: number = Snackbar.DURATION_SHORT) => {
      setMessage(msg);
      setDuration(dur);
      setVisible(true);
    },
    [],
  );

  const onDismiss = useCallback(() => {
    setVisible(false);
  }, []);

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <Portal>
        <Snackbar
          visible={visible}
          onDismiss={onDismiss}
          duration={duration}
          style={{
            bottom: insets.bottom,
            backgroundColor: theme.colors.primaryContainer,
          }}
          accessibilityLiveRegion="polite"
        >
          <Text
            variant="bodyLarge"
            style={{ color: theme.colors.onPrimaryContainer }}
          >
            {message}
          </Text>
        </Snackbar>
      </Portal>
    </SnackbarContext.Provider>
  );
};
