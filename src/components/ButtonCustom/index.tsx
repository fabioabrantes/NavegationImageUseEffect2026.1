import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { styles } from "./styles";

type Props = TouchableOpacityProps & {
  iconName: keyof typeof Entypo.glyphMap;
  variant: "primary" | "secondary";
};
export function ButtonCustom({ iconName, variant, ...rest }: Props) {
  const colorCustomButton = variant === "primary" ? "#00A63E" : "#EC1F1F";

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colorCustomButton }]}
      activeOpacity={0.7}
      {...rest}
    >
      <Entypo name={iconName} size={24} color="#F4F4F5" />
    </TouchableOpacity>
  );
}
