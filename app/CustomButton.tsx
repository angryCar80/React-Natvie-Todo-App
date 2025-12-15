import React from "react";
import {
  Text,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  StyleProp,
} from "react-native";

type Variant = "primary" | "secondary" | "danger";
type Size = "small" | "medium" | "large";

type Props = {
  title?: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: Variant;
  size?: Size;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  children?: React.ReactNode;
};

const styles = {
  button: {
    padding: 10,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,
  buttonText: {
    color: "#fff",
    fontSize: 16,
  } as TextStyle,
};

export default function CustomButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = "primary",
  size = "medium",
  containerStyle,
  textStyle,
  children,
}: Props) {
  const variantStyle = {
    primary: { backgroundColor: "#007AFF" },
    secondary: { backgroundColor: "#6C757D" },
    danger: { backgroundColor: "#DC3545" },
  }[variant];

  const sizeStyle = {
    small: { padding: 5 },
    medium: { padding: 10 },
    large: { padding: 15 },
  }[size];

  // Note: React Native accepts nested arrays for styles and will flatten them.
  containerStyle = [variantStyle, sizeStyle, containerStyle];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.button, containerStyle]}
    >
      {children || <Text style={[styles.buttonText, textStyle]}>{title}</Text>}
    </TouchableOpacity>
  );
}
