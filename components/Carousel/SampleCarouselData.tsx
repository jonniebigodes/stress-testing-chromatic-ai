import { Text, View } from "react-native";
import type { CarouselItemType } from "./Carousel";

export function colorSlide(
  id: string,
  bg: string,
  label: string,
): CarouselItemType {
  return {
    id,
    content: (
      <View
        style={{
          flex: 1,
          backgroundColor: bg,
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <Text style={{ fontSize: 32 }}>{label}</Text>
      </View>
    ),
  };
}

export function textSlide(
  id: string,
  title: string,
  body: string,
  bg = "#FFFFFF",
): CarouselItemType {
  return {
    id,
    content: (
      <View
        style={{
          flex: 1,
          backgroundColor: bg,
          padding: 24,
          justifyContent: "center",
          gap: 8,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "700", color: "#000000" }}>
          {title}
        </Text>
        <Text style={{ fontSize: 14, color: "#3C3C43", lineHeight: 20 }}>
          {body}
        </Text>
      </View>
    ),
  };
}

export const sampleColorSlides: CarouselItemType[] = [
  colorSlide("1", "#FF6B6B", "🌅"),
  colorSlide("2", "#4ECDC4", "🌊"),
  colorSlide("3", "#45B7D1", "☁️"),
  colorSlide("4", "#96CEB4", "🌿"),
  colorSlide("5", "#FFEAA7", "🌻"),
  colorSlide("6", "#6C5CE7", "🔮"),
  colorSlide("7", "#00B894", "🌱"),
  colorSlide("8", "#F78CA2", "🌹"),
  colorSlide("9", "#F5C0C0", "🌺"),
  colorSlide("10", "#F7A8C8", "🌷"),
];

export const HSLColorSlides: CarouselItemType[] = [
  colorSlide("1", "hsl(0, 70%, 65%)", "1"),
  colorSlide("2", "hsl(36, 70%, 65%)", "2"),
  colorSlide("3", "hsl(72, 70%, 65%)", "3"),
  colorSlide("4", "hsl(108, 70%, 65%)", "4"),
  colorSlide("5", "hsl(144, 70%, 65%)", "5"),
  colorSlide("6", "hsl(180, 70%, 65%)", "6"),
  colorSlide("7", "hsl(216, 70%, 65%)", "7"),
  colorSlide("8", "hsl(252, 70%, 65%)", "8"),
  colorSlide("9", "hsl(288, 70%, 65%)", "9"),
  colorSlide("10", "hsl(324, 70%, 65%)", "10"),
];
