import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Profile } from "./Profile";

const meta = {
  title: "Screens/Profile",
  component: Profile,
  args: {
    onSave: fn(),
    onCancel: fn(),
  },
} satisfies Meta<typeof Profile>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const LoadingProfileLight: Story = {
  args: { isLoading: true },
  decorators: [withLightTheme],
};

export const LoadingProfileDark: Story = {
  args: {
    isLoading: true,
  },
  decorators: [withDarkTheme],
};

export const EmptyProfileLight: Story = {
  args: {
    user: { name: "New User", email: "user@example.com", initials: "NU" },
  },
  decorators: [withLightTheme],
};

export const EmptyProfileDark: Story = {
  args: {
    user: { name: "New User", email: "user@example.com", initials: "NU" },
  },
  decorators: [withDarkTheme],
};

export const ShortNameLight: Story = {
  args: {
    user: { name: "Jo", email: "jo@example.com", initials: "J", role: "User" },
  },
  decorators: [withLightTheme],
};

export const ShortNameDark: Story = {
  args: {
    user: { name: "Jo", email: "jo@example.com", initials: "J", role: "User" },
  },
  decorators: [withDarkTheme],
};

export const LongNameLight: Story = {
  args: {
    user: {
      name: "Alexandra Bartholomew-Henderson",
      email: "alexandra@example.com",
      initials: "AB",
      role: "Senior Engineer",
    },
  },
  decorators: [withLightTheme],
};

export const LongNameDark: Story = {
  args: {
    user: {
      name: "Alexandra Bartholomew-Henderson",
      email: "alexandra@example.com",
      initials: "AB",
      role: "Senior Engineer",
    },
  },
  decorators: [withDarkTheme],
};

export const LongBioLight: Story = {
  args: {
    user: {
      name: "Jane Doe",
      email: "jane@example.com",
      initials: "JD",
      bio: "I'm a product designer with over 10 years of experience working at startups and large tech companies. I specialize in user research, interaction design, and building design systems that scale.",
      role: "Designer",
    },
  },
  decorators: [withLightTheme],
};

export const LongBioDark: Story = {
  args: {
    user: {
      name: "Jane Doe",
      email: "jane@example.com",
      initials: "JD",
      bio: "I'm a product designer with over 10 years of experience working at startups and large tech companies. I specialize in user research, interaction design, and building design systems that scale.",
      role: "Designer",
    },
  },
  decorators: [withDarkTheme],
};

export const NoBioLight: Story = {
  args: {
    user: { name: "Jane Doe", email: "jane@example.com", initials: "JD" },
  },
  decorators: [withLightTheme],
};

export const NoBioDark: Story = {
  args: {
    user: { name: "Jane Doe", email: "jane@example.com", initials: "JD" },
  },
  decorators: [withDarkTheme],
};

export const LongEmailLight: Story = {
  args: {
    user: {
      name: "Jane",
      email: "very.long.email.address@subdomain.example.com",
      initials: "J",
    },
  },
  decorators: [withLightTheme],
};

export const LongEmailDark: Story = {
  args: {
    user: {
      name: "Jane",
      email: "very.long.email.address@subdomain.example.com",
      initials: "J",
    },
  },
  decorators: [withDarkTheme],
};

export const ViewModeLight: Story = {
  args: { isEditing: false },
  decorators: [withLightTheme],
};

export const ViewModeDark: Story = {
  args: {
    isEditing: false,
  },
  decorators: [withDarkTheme],
};

export const EditModeLight: Story = {
  args: {
    isEditing: true,
  },
  decorators: [withLightTheme],
};

export const EditModeDark: Story = {
  args: {
    isEditing: true,
  },
  decorators: [withDarkTheme],
};

export const EditModeWithUserLight: Story = {
  args: {
    isEditing: true,
    user: {
      name: "Jane Doe",
      email: "jane@example.com",
      initials: "JD",
      role: "Designer",
    },
  },
  decorators: [withLightTheme],
};

export const EditModeWithUserDark: Story = {
  args: {
    isEditing: true,
    user: {
      name: "Jane Doe",
      email: "jane@example.com",
      initials: "JD",
      role: "Designer",
    },
  },
  decorators: [withDarkTheme],
};

export const ZeroStatsLight: Story = {
  args: { stats: { posts: 0, followers: 0, following: 0 } },
  decorators: [withLightTheme],
};

export const ZeroStatsDark: Story = {
  args: {
    stats: { posts: 0, followers: 0, following: 0 },
  },
  decorators: [withDarkTheme],
};

export const LowStatsLight: Story = {
  args: { stats: { posts: 1, followers: 3, following: 2 } },
  decorators: [withLightTheme],
};

export const LowStatsDark: Story = {
  args: {
    stats: { posts: 1, followers: 3, following: 2 },
  },
  decorators: [withDarkTheme],
};

export const HighStatsLight: Story = {
  args: { stats: { posts: 500, followers: 50000, following: 1200 } },
  decorators: [withLightTheme],
};

export const HighStatsDark: Story = {
  args: {
    stats: { posts: 500, followers: 50000, following: 1200 },
  },
  decorators: [withDarkTheme],
};

export const VeryHighStatsLight: Story = {
  args: { stats: { posts: 9999, followers: 9999999, following: 99999 } },
  decorators: [withLightTheme],
};

export const VeryHighStatsDark: Story = {
  args: {
    stats: { posts: 9999, followers: 9999999, following: 99999 },
  },
  decorators: [withDarkTheme],
};

export const AdminRoleLight: Story = {
  args: {
    user: {
      name: "Admin User",
      email: "admin@example.com",
      initials: "AU",
      role: "Admin",
    },
  },
  decorators: [withLightTheme],
};

export const AdminRoleDark: Story = {
  args: {
    user: {
      name: "Admin User",
      email: "admin@example.com",
      initials: "AU",
      role: "Admin",
    },
  },
  decorators: [withDarkTheme],
};

export const UserRoleLight: Story = {
  args: {
    user: {
      name: "Regular User",
      email: "user@example.com",
      initials: "RU",
      role: "User",
    },
  },
  decorators: [withLightTheme],
};

export const UserRoleDark: Story = {
  args: {
    user: {
      name: "Regular User",
      email: "user@example.com",
      initials: "RU",
      role: "User",
    },
  },
  decorators: [withDarkTheme],
};

export const GuestRoleLight: Story = {
  args: {
    user: {
      name: "Guest",
      email: "guest@example.com",
      initials: "G",
      role: "Guest",
    },
  },
  decorators: [withLightTheme],
};

export const GuestRoleDark: Story = {
  args: {
    user: {
      name: "Guest",
      email: "guest@example.com",
      initials: "G",
      role: "Guest",
    },
  },
  decorators: [withDarkTheme],
};

export const FullPageLoadingLight: Story = {
  args: { isLoading: true },
  decorators: [withLightTheme],
};

export const FullPageLoadingDark: Story = {
  args: {
    isLoading: true,
  },
  decorators: [withDarkTheme],
};

export const LoadingNoUserLight: Story = {
  args: { isLoading: true },
  decorators: [withLightTheme],
};

export const LoadingNoUserDark: Story = {
  args: {
    isLoading: true,
  },
  decorators: [withDarkTheme],
};

export const CircleAvatarLight: Story = {
  args: {
    user: {
      name: "Jane Doe",
      email: "jane@example.com",
      initials: "JD",
      role: "Designer",
    },
  },
  decorators: [withLightTheme],
};

export const CircleAvatarDark: Story = {
  args: {
    user: {
      name: "Jane Doe",
      email: "jane@example.com",
      initials: "JD",
      role: "Designer",
    },
  },
  decorators: [withDarkTheme],
};

export const SquareInitialsLight: Story = {
  args: {
    user: {
      name: "Alex Kim",
      email: "alex@example.com",
      initials: "AK",
      role: "Engineer",
    },
  },
  decorators: [withLightTheme],
};

export const SquareInitialsDark: Story = {
  args: {
    user: {
      name: "Alex Kim",
      email: "alex@example.com",
      initials: "AK",
      role: "Engineer",
    },
  },
  decorators: [withDarkTheme],
};

export const RoundedInitialsLight: Story = {
  args: {
    user: {
      name: "Tom Miles",
      email: "tom@example.com",
      initials: "TM",
      role: "Manager",
    },
  },
  decorators: [withLightTheme],
};

export const RoundedInitialsDark: Story = {
  args: {
    user: {
      name: "Tom Miles",
      email: "tom@example.com",
      initials: "TM",
      role: "Manager",
    },
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Profile />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Profile />
    </View>
  ),
  decorators: [withDarkTheme],
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Profile />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Profile />
    </View>
  ),
  decorators: [withDarkTheme],
};

export const WithLongStatsLight: Story = {
  args: {
    stats: { posts: 12345, followers: 9876543, following: 54321 },
  },
  decorators: [withLightTheme],
};

export const WithLongStatsDark: Story = {
  args: {
    stats: { posts: 12345, followers: 9876543, following: 54321 },
  },
  decorators: [withDarkTheme],
};

export const SmallStatsLight: Story = {
  args: {
    stats: { posts: 5, followers: 50, following: 10 },
  },
  decorators: [withLightTheme],
};

export const SmallStatsDark: Story = {
  args: {
    stats: { posts: 5, followers: 50, following: 10 },
  },
  decorators: [withDarkTheme],
};
