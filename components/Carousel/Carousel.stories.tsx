import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { fn } from "storybook/test";
import { Carousel } from "./Carousel";
import {
  colorSlide,
  HSLColorSlides,
  sampleColorSlides,
  textSlide,
} from "./SampleCarouselData";

const meta = {
  title: "Carousel",
  component: Carousel,
  args: {
    onChange: fn(),
  },
  argTypes: {
    items: { control: false },
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 3)} />,
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 3)} />,
};

export const TwoSlidesLight: Story = {
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 2)} />,
};

export const TwoSlidesDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 2)} />,
};

export const ThreeSlidesLight: Story = {
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 3)} />,
};

export const ThreeSlidesDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 3)} />,
};

export const FiveSlidesLight: Story = {
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const FiveSlidesDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const TenSlidesLight: Story = {
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={HSLColorSlides} />,
};

export const TenSlidesDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={HSLColorSlides} />,
};

export const SingleSlideLight: Story = {
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={[colorSlide("1", "#74B9FF", "🎯")]} />,
};

export const SingleSlideDark: Story = {
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={[colorSlide("1", "#74B9FF", "🎯")]} />,
};

export const EmptySlidesLight: Story = {
  args: { items: [] },
  decorators: [withLightTheme],
};

export const EmptySlidesDark: Story = {
  args: { items: [] },
  decorators: [withDarkTheme],
};

export const DotIndicatorsLight: Story = {
  args: {
    indicatorVariant: "dots",
    showIndicators: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides} />,
};

export const DotIndicatorsDark: Story = {
  args: {
    indicatorVariant: "dots",
    showIndicators: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides} />,
};

export const BarIndicatorsLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const BarIndicatorsDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const NumberIndicatorsLight: Story = {
  args: {
    showIndicators: true,
    indicatorVariant: "numbers",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const NumberIndicatorsDark: Story = {
  args: {
    showIndicators: true,
    indicatorVariant: "numbers",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const NoIndicatorsLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: false,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const NoIndicatorsDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: false,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const DefaultVariantLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    variant: "default",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const DefaultVariantDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    variant: "default",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const CardVariantLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    variant: "card",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const CardVariantDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    variant: "card",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const CompactVariantLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    variant: "compact",
    height: 140,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const CompactVariantDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    variant: "compact",
    height: 140,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const ShortHeightLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    height: 120,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const ShortHeightDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    height: 120,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const DefaultHeightLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    height: 220,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const DefaultHeightDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    height: 220,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const TallHeightLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    height: 340,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const TallHeightDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    height: 340,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
    autoPlayInterval: 3000,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
    autoPlayInterval: 3000,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayFastLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
    autoPlayInterval: 1000,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayFastDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
    autoPlayInterval: 1000,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlaySlowLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
    autoPlayInterval: 6000,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlaySlowDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
    autoPlayInterval: 6000,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayNoIndicatorsLight: Story = {
  args: {
    indicatorVariant: "bars",
    autoPlay: true,
    showIndicators: false,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayNoIndicatorsDark: Story = {
  args: {
    indicatorVariant: "bars",
    autoPlay: true,
    showIndicators: false,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayBarsLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayBarsDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayCardLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
    variant: "card",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const AutoPlayCardDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    autoPlay: true,
    variant: "card",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    infinite: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    infinite: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteAutoPlayLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    infinite: true,
    autoPlay: true,
    autoPlayInterval: 2500,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteAutoPlayDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    infinite: true,
    autoPlay: true,
    autoPlayInterval: 2500,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteTwoSlidesLight: Story = {
  args: {
    infinite: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 2)} />,
};

export const InfiniteTwoSlidesDark: Story = {
  args: {
    infinite: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 2)} />,
};

export const InfiniteCardLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    infinite: true,
    variant: "card",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteCardDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    infinite: true,
    variant: "card",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteWithBarsLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    infinite: true,
    autoPlay: true,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteWithBarsDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    infinite: true,
    autoPlay: true,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteWithNumbersLight: Story = {
  args: {
    showIndicators: true,
    infinite: true,
    indicatorVariant: "numbers",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteWithNumbersDark: Story = {
  args: {
    showIndicators: true,
    infinite: true,
    indicatorVariant: "numbers",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const FirstSlideActiveLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    activeIndex: 0,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const FirstSlideActiveDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    activeIndex: 0,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const MiddleSlideActiveLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    activeIndex: 2,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const MiddleSlideActiveDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    activeIndex: 2,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const LastSlideActiveLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    activeIndex: 4,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const LastSlideActiveDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    activeIndex: 4,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const TextSlidesLight: Story = {
  args: {
    items: [],
  },
  decorators: [withLightTheme],
  render: () => (
    <Carousel
      indicatorVariant="dots"
      items={[
        textSlide(
          "1",
          "Welcome",
          "Swipe left to explore all the features of this component.",
          "#EEF2FF",
        ),
        textSlide(
          "2",
          "Customisable",
          "Choose between dots, bars, or number indicators to match your design.",
          "#FFF7ED",
        ),
        textSlide(
          "3",
          "Auto-play ready",
          "Enable autoPlay to cycle through slides automatically on a timer.",
          "#F0FFF4",
        ),
      ]}
    />
  ),
};

export const TextSlidesDark: Story = {
  args: {
    items: [],
  },
  decorators: [withDarkTheme],
  render: () => (
    <Carousel
      indicatorVariant="dots"
      items={[
        textSlide(
          "1",
          "Welcome",
          "Swipe left to explore all the features of this component.",
          "#EEF2FF",
        ),
        textSlide(
          "2",
          "Customisable",
          "Choose between dots, bars, or number indicators to match your design.",
          "#FFF7ED",
        ),
        textSlide(
          "3",
          "Auto-play ready",
          "Enable autoPlay to cycle through slides automatically on a timer.",
          "#F0FFF4",
        ),
      ]}
    />
  ),
};

export const ProductCarouselLight: Story = {
  args: {
    items: [],
  },
  decorators: [withLightTheme],
  render: () => (
    <Carousel
      variant="card"
      height={240}
      items={[
        {
          id: "1",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#F8F8F8",
                padding: 20,
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  width: "100%",
                  height: 100,
                  backgroundColor: "#E8E8E8",
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 40 }}>👟</Text>
              </View>
              <View>
                <Text
                  style={{ fontSize: 16, fontWeight: "700", color: "#000" }}
                >
                  Running Shoe Pro
                </Text>
                <Text style={{ fontSize: 13, color: "#666", marginTop: 2 }}>
                  Lightweight · Breathable
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "700",
                    color: "#007AFF",
                    marginTop: 6,
                  }}
                >
                  $129.99
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#F8F8F8",
                padding: 20,
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  width: "100%",
                  height: 100,
                  backgroundColor: "#E8E8E8",
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 40 }}>🎧</Text>
              </View>
              <View>
                <Text
                  style={{ fontSize: 16, fontWeight: "700", color: "#000" }}
                >
                  Wireless Headphones
                </Text>
                <Text style={{ fontSize: 13, color: "#666", marginTop: 2 }}>
                  Noise Cancelling · 30hr battery
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "700",
                    color: "#007AFF",
                    marginTop: 6,
                  }}
                >
                  $249.99
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#F8F8F8",
                padding: 20,
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  width: "100%",
                  height: 100,
                  backgroundColor: "#E8E8E8",
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 40 }}>⌚</Text>
              </View>
              <View>
                <Text
                  style={{ fontSize: 16, fontWeight: "700", color: "#000" }}
                >
                  Smart Watch Series X
                </Text>
                <Text style={{ fontSize: 13, color: "#666", marginTop: 2 }}>
                  Health tracking · GPS
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "700",
                    color: "#007AFF",
                    marginTop: 6,
                  }}
                >
                  $399.99
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const ProductCarouselDark: Story = {
  args: {
    items: [],
  },
  decorators: [withDarkTheme],
  render: () => (
    <Carousel
      variant="card"
      height={240}
      items={[
        {
          id: "1",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#F8F8F8",
                padding: 20,
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  width: "100%",
                  height: 100,
                  backgroundColor: "#E8E8E8",
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 40 }}>👟</Text>
              </View>
              <View>
                <Text
                  style={{ fontSize: 16, fontWeight: "700", color: "#000" }}
                >
                  Running Shoe Pro
                </Text>
                <Text style={{ fontSize: 13, color: "#666", marginTop: 2 }}>
                  Lightweight · Breathable
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "700",
                    color: "#007AFF",
                    marginTop: 6,
                  }}
                >
                  $129.99
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#F8F8F8",
                padding: 20,
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  width: "100%",
                  height: 100,
                  backgroundColor: "#E8E8E8",
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 40 }}>🎧</Text>
              </View>
              <View>
                <Text
                  style={{ fontSize: 16, fontWeight: "700", color: "#000" }}
                >
                  Wireless Headphones
                </Text>
                <Text style={{ fontSize: 13, color: "#666", marginTop: 2 }}>
                  Noise Cancelling · 30hr battery
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "700",
                    color: "#007AFF",
                    marginTop: 6,
                  }}
                >
                  $249.99
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#F8F8F8",
                padding: 20,
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  width: "100%",
                  height: 100,
                  backgroundColor: "#E8E8E8",
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 40 }}>⌚</Text>
              </View>
              <View>
                <Text
                  style={{ fontSize: 16, fontWeight: "700", color: "#000" }}
                >
                  Smart Watch Series X
                </Text>
                <Text style={{ fontSize: 13, color: "#666", marginTop: 2 }}>
                  Health tracking · GPS
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "700",
                    color: "#007AFF",
                    marginTop: 6,
                  }}
                >
                  $399.99
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const OnboardingCarouselLight: Story = {
  args: {
    items: [],
  },
  decorators: [withLightTheme],
  render: () => (
    <Carousel
      height={300}
      indicatorVariant="dots"
      items={[
        {
          id: "1",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#EEF2FF",
                alignItems: "center",
                justifyContent: "center",
                padding: 32,
                gap: 16,
              }}
            >
              <Text style={{ fontSize: 64 }}>👋</Text>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "700",
                  color: "#3730A3",
                  textAlign: "center",
                }}
              >
                Welcome aboard!
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#6366F1",
                  textAlign: "center",
                  lineHeight: 20,
                }}
              >
                Discover a better way to manage your daily tasks and stay
                productive.
              </Text>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#F0FFF4",
                alignItems: "center",
                justifyContent: "center",
                padding: 32,
                gap: 16,
              }}
            >
              <Text style={{ fontSize: 64 }}>📋</Text>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "700",
                  color: "#166534",
                  textAlign: "center",
                }}
              >
                Organise with ease
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#16A34A",
                  textAlign: "center",
                  lineHeight: 20,
                }}
              >
                Create projects, assign tasks, and track progress — all in one
                place.
              </Text>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#FFF7ED",
                alignItems: "center",
                justifyContent: "center",
                padding: 32,
                gap: 16,
              }}
            >
              <Text style={{ fontSize: 64 }}>🚀</Text>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "700",
                  color: "#9A3412",
                  textAlign: "center",
                }}
              >
                Ready to launch?
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#EA580C",
                  textAlign: "center",
                  lineHeight: 20,
                }}
              >
                You are all set. Tap &quot;Get started&quot; below to begin your
                journey.
              </Text>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const OnboardingCarouselDark: Story = {
  args: {
    items: [],
  },
  decorators: [withDarkTheme],
  render: () => (
    <Carousel
      height={300}
      indicatorVariant="dots"
      items={[
        {
          id: "1",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#EEF2FF",
                alignItems: "center",
                justifyContent: "center",
                padding: 32,
                gap: 16,
              }}
            >
              <Text style={{ fontSize: 64 }}>👋</Text>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "700",
                  color: "#3730A3",
                  textAlign: "center",
                }}
              >
                Welcome aboard!
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#6366F1",
                  textAlign: "center",
                  lineHeight: 20,
                }}
              >
                Discover a better way to manage your daily tasks and stay
                productive.
              </Text>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#F0FFF4",
                alignItems: "center",
                justifyContent: "center",
                padding: 32,
                gap: 16,
              }}
            >
              <Text style={{ fontSize: 64 }}>📋</Text>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "700",
                  color: "#166534",
                  textAlign: "center",
                }}
              >
                Organise with ease
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#16A34A",
                  textAlign: "center",
                  lineHeight: 20,
                }}
              >
                Create projects, assign tasks, and track progress — all in one
                place.
              </Text>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View
              style={{
                flex: 1,
                backgroundColor: "#FFF7ED",
                alignItems: "center",
                justifyContent: "center",
                padding: 32,
                gap: 16,
              }}
            >
              <Text style={{ fontSize: 64 }}>🚀</Text>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "700",
                  color: "#9A3412",
                  textAlign: "center",
                }}
              >
                Ready to launch?
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#EA580C",
                  textAlign: "center",
                  lineHeight: 20,
                }}
              >
                You are all set. Tap &quot;Get started&quot; below to begin your
                journey.
              </Text>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const TestimonialCarouselLight: Story = {
  args: {
    items: [],
  },
  decorators: [withLightTheme],
  render: () => (
    <Carousel
      variant="card"
      height={200}
      indicatorVariant="dots"
      infinite
      items={[
        {
          id: "1",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                justifyContent: "space-between",
                backgroundColor: "#FFFFFF",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#3C3C43",
                  lineHeight: 22,
                  fontStyle: "italic",
                }}
              >
                &quot;This is the best app I&apos;ve used in years. It
                completely changed how I manage my workflow and saved me hours
                every week.&quot;
              </Text>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: "#FF6B6B",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: "#FFF", fontWeight: "700" }}>A</Text>
                </View>
                <View>
                  <Text style={{ fontWeight: "600", fontSize: 13 }}>
                    Alice Johnson
                  </Text>
                  <Text style={{ fontSize: 12, color: "#8E8E93" }}>
                    Product Designer
                  </Text>
                </View>
                <Text
                  style={{ marginLeft: "auto", color: "#FF9500", fontSize: 14 }}
                >
                  ★★★★★
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                justifyContent: "space-between",
                backgroundColor: "#FFFFFF",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#3C3C43",
                  lineHeight: 22,
                  fontStyle: "italic",
                }}
              >
                &quot;Incredibly intuitive. My whole team adopted it within a
                day and we immediately saw a boost in collaboration and
                output.&quot;
              </Text>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: "#45B7D1",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: "#FFF", fontWeight: "700" }}>B</Text>
                </View>
                <View>
                  <Text style={{ fontWeight: "600", fontSize: 13 }}>
                    Bob Martinez
                  </Text>
                  <Text style={{ fontSize: 12, color: "#8E8E93" }}>
                    Engineering Lead
                  </Text>
                </View>
                <Text
                  style={{ marginLeft: "auto", color: "#FF9500", fontSize: 14 }}
                >
                  ★★★★★
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                justifyContent: "space-between",
                backgroundColor: "#FFFFFF",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#3C3C43",
                  lineHeight: 22,
                  fontStyle: "italic",
                }}
              >
                &quot;The auto-play feature keeps our team dashboard fresh and
                up to date without anyone having to touch a thing.&quot;
              </Text>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: "#96CEB4",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: "#FFF", fontWeight: "700" }}>C</Text>
                </View>
                <View>
                  <Text style={{ fontWeight: "600", fontSize: 13 }}>
                    Carol White
                  </Text>
                  <Text style={{ fontSize: 12, color: "#8E8E93" }}>
                    Startup Founder
                  </Text>
                </View>
                <Text
                  style={{ marginLeft: "auto", color: "#FF9500", fontSize: 14 }}
                >
                  ★★★★☆
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const TestimonialCarouselDark: Story = {
  args: {
    items: [],
  },
  decorators: [withDarkTheme],
  render: () => (
    <Carousel
      variant="card"
      height={200}
      indicatorVariant="dots"
      infinite
      items={[
        {
          id: "1",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                justifyContent: "space-between",
                backgroundColor: "#FFFFFF",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#3C3C43",
                  lineHeight: 22,
                  fontStyle: "italic",
                }}
              >
                &quot;This is the best app I&apos;ve used in years. It
                completely changed how I manage my workflow and saved me hours
                every week.&quot;
              </Text>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: "#FF6B6B",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: "#FFF", fontWeight: "700" }}>A</Text>
                </View>
                <View>
                  <Text style={{ fontWeight: "600", fontSize: 13 }}>
                    Alice Johnson
                  </Text>
                  <Text style={{ fontSize: 12, color: "#8E8E93" }}>
                    Product Designer
                  </Text>
                </View>
                <Text
                  style={{ marginLeft: "auto", color: "#FF9500", fontSize: 14 }}
                >
                  ★★★★★
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                justifyContent: "space-between",
                backgroundColor: "#FFFFFF",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#3C3C43",
                  lineHeight: 22,
                  fontStyle: "italic",
                }}
              >
                &quot;Incredibly intuitive. My whole team adopted it within a
                day and we immediately saw a boost in collaboration and
                output.&quot;
              </Text>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: "#45B7D1",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: "#FFF", fontWeight: "700" }}>B</Text>
                </View>
                <View>
                  <Text style={{ fontWeight: "600", fontSize: 13 }}>
                    Bob Martinez
                  </Text>
                  <Text style={{ fontSize: 12, color: "#8E8E93" }}>
                    Engineering Lead
                  </Text>
                </View>
                <Text
                  style={{ marginLeft: "auto", color: "#FF9500", fontSize: 14 }}
                >
                  ★★★★★
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                justifyContent: "space-between",
                backgroundColor: "#FFFFFF",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#3C3C43",
                  lineHeight: 22,
                  fontStyle: "italic",
                }}
              >
                &quot;The auto-play feature keeps our team dashboard fresh and
                up to date without anyone having to touch a thing.&quot;
              </Text>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: "#96CEB4",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: "#FFF", fontWeight: "700" }}>C</Text>
                </View>
                <View>
                  <Text style={{ fontWeight: "600", fontSize: 13 }}>
                    Carol White
                  </Text>
                  <Text style={{ fontSize: 12, color: "#8E8E93" }}>
                    Startup Founder
                  </Text>
                </View>
                <Text
                  style={{ marginLeft: "auto", color: "#FF9500", fontSize: 14 }}
                >
                  ★★★★☆
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const ImageStyleSlidesLight: Story = {
  args: {
    items: [],
  },
  decorators: [withLightTheme],
  render: () => (
    <Carousel
      height={260}
      indicatorVariant="numbers"
      items={[
        {
          id: "1",
          content: (
            <View style={{ flex: 1, backgroundColor: "#1A1A2E" }}>
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 72 }}>🏔️</Text>
              </View>
              <View style={{ padding: 16, backgroundColor: "rgba(0,0,0,0.5)" }}>
                <Text
                  style={{ color: "#FFF", fontWeight: "700", fontSize: 16 }}
                >
                  Mountain Escape
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 12,
                    marginTop: 2,
                  }}
                >
                  Swiss Alps · 4,200m
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View style={{ flex: 1, backgroundColor: "#0D3B66" }}>
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 72 }}>🌊</Text>
              </View>
              <View style={{ padding: 16, backgroundColor: "rgba(0,0,0,0.5)" }}>
                <Text
                  style={{ color: "#FFF", fontWeight: "700", fontSize: 16 }}
                >
                  Ocean Retreat
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 12,
                    marginTop: 2,
                  }}
                >
                  Maldives · Private island
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View style={{ flex: 1, backgroundColor: "#2D5016" }}>
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 72 }}>🌿</Text>
              </View>
              <View style={{ padding: 16, backgroundColor: "rgba(0,0,0,0.5)" }}>
                <Text
                  style={{ color: "#FFF", fontWeight: "700", fontSize: 16 }}
                >
                  Forest Lodge
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 12,
                    marginTop: 2,
                  }}
                >
                  Costa Rica · Eco resort
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const ImageStyleSlidesDark: Story = {
  decorators: [withDarkTheme],
  args: {
    items: [],
  },
  render: () => (
    <Carousel
      height={260}
      indicatorVariant="numbers"
      items={[
        {
          id: "1",
          content: (
            <View style={{ flex: 1, backgroundColor: "#1A1A2E" }}>
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 72 }}>🏔️</Text>
              </View>
              <View style={{ padding: 16, backgroundColor: "rgba(0,0,0,0.5)" }}>
                <Text
                  style={{ color: "#FFF", fontWeight: "700", fontSize: 16 }}
                >
                  Mountain Escape
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 12,
                    marginTop: 2,
                  }}
                >
                  Swiss Alps · 4,200m
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View style={{ flex: 1, backgroundColor: "#0D3B66" }}>
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 72 }}>🌊</Text>
              </View>
              <View style={{ padding: 16, backgroundColor: "rgba(0,0,0,0.5)" }}>
                <Text
                  style={{ color: "#FFF", fontWeight: "700", fontSize: 16 }}
                >
                  Ocean Retreat
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 12,
                    marginTop: 2,
                  }}
                >
                  Maldives · Private island
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View style={{ flex: 1, backgroundColor: "#2D5016" }}>
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 72 }}>🌿</Text>
              </View>
              <View style={{ padding: 16, backgroundColor: "rgba(0,0,0,0.5)" }}>
                <Text
                  style={{ color: "#FFF", fontWeight: "700", fontSize: 16 }}
                >
                  Forest Lodge
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 12,
                    marginTop: 2,
                  }}
                >
                  Costa Rica · Eco resort
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const DashboardCardsLight: Story = {
  decorators: [withLightTheme],
  args: {
    items: [],
  },
  render: () => (
    <Carousel
      variant="card"
      height={160}
      indicatorVariant="bars"
      autoPlay
      autoPlayInterval={4000}
      items={[
        {
          id: "1",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                backgroundColor: "#007AFF",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>
                Monthly Revenue
              </Text>
              <View>
                <Text
                  style={{ color: "#FFF", fontSize: 32, fontWeight: "700" }}
                >
                  $48,250
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  ▲ 12.4% vs last month
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                backgroundColor: "#34C759",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>
                Active Users
              </Text>
              <View>
                <Text
                  style={{ color: "#FFF", fontSize: 32, fontWeight: "700" }}
                >
                  12,847
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  ▲ 8.1% vs last week
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                backgroundColor: "#FF9500",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>
                Open Tickets
              </Text>
              <View>
                <Text
                  style={{ color: "#FFF", fontSize: 32, fontWeight: "700" }}
                >
                  34
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  ▼ 5 resolved today
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const DashboardCardsDark: Story = {
  decorators: [withDarkTheme],
  args: {
    items: [],
  },
  render: () => (
    <Carousel
      variant="card"
      height={160}
      indicatorVariant="bars"
      autoPlay
      autoPlayInterval={4000}
      items={[
        {
          id: "1",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                backgroundColor: "#007AFF",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>
                Monthly Revenue
              </Text>
              <View>
                <Text
                  style={{ color: "#FFF", fontSize: 32, fontWeight: "700" }}
                >
                  $48,250
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  ▲ 12.4% vs last month
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "2",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                backgroundColor: "#34C759",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>
                Active Users
              </Text>
              <View>
                <Text
                  style={{ color: "#FFF", fontSize: 32, fontWeight: "700" }}
                >
                  12,847
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  ▲ 8.1% vs last week
                </Text>
              </View>
            </View>
          ),
        },
        {
          id: "3",
          content: (
            <View
              style={{
                flex: 1,
                padding: 20,
                backgroundColor: "#FF9500",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>
                Open Tickets
              </Text>
              <View>
                <Text
                  style={{ color: "#FFF", fontSize: 32, fontWeight: "700" }}
                >
                  34
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  ▼ 5 resolved today
                </Text>
              </View>
            </View>
          ),
        },
      ]}
    />
  ),
};

export const CardWithNumbersLight: Story = {
  args: {
    showIndicators: true,
    variant: "card",
    indicatorVariant: "numbers",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const CardWithNumbersDark: Story = {
  args: {
    showIndicators: true,
    variant: "card",
    indicatorVariant: "numbers",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const CompactBarsAutoPlayLight: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    variant: "compact",
    height: 140,
    autoPlay: true,
    autoPlayInterval: 2000,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const CompactBarsAutoPlayDark: Story = {
  args: {
    indicatorVariant: "bars",
    showIndicators: true,
    variant: "compact",
    height: 140,
    autoPlay: true,
    autoPlayInterval: 2000,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteCardAutoPlayLight: Story = {
  args: {
    showIndicators: true,
    variant: "card",
    infinite: true,
    autoPlay: true,
    autoPlayInterval: 3000,
    indicatorVariant: "dots",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const InfiniteCardAutoPlayDark: Story = {
  args: {
    showIndicators: true,
    variant: "card",
    infinite: true,
    autoPlay: true,
    autoPlayInterval: 3000,
    indicatorVariant: "dots",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 5)} />,
};

export const TwoSlidesInfiniteLight: Story = {
  args: {
    infinite: true,
    autoPlay: true,
    indicatorVariant: "bars",
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 2)} />,
};

export const TwoSlidesInfiniteDark: Story = {
  args: {
    infinite: true,
    autoPlay: true,
    indicatorVariant: "bars",
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides.slice(0, 2)} />,
};

export const FullFeaturesLight: Story = {
  args: {
    infinite: true,
    autoPlay: true,
    autoPlayInterval: 2500,
    indicatorVariant: "dots",
    variant: "card",
    height: 260,
  },
  decorators: [withLightTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides} />,
};

export const FullFeaturesDark: Story = {
  args: {
    infinite: true,
    autoPlay: true,
    autoPlayInterval: 2500,
    indicatorVariant: "dots",
    variant: "card",
    height: 260,
  },
  decorators: [withDarkTheme],
  render: (args) => <Carousel {...args} items={sampleColorSlides} />,
};
