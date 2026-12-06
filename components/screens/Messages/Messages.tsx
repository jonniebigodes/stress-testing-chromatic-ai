import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Avatar } from "../../Avatar/Avatar";
import { Badge } from "../../Badge/Badge";
import { Button } from "../../Button/Button";
import { Divider } from "../../Divider/Divider";
import { EmptyState } from "../../EmptyState/EmptyState";
import { FloatingActionButton } from "../../FloatingActionButton/FloatingActionButton";
import { Footer } from "../../Footer/Footer";
import { Spinner } from "../../Spinner/Spinner";

export interface ConversationItem {
  id: string;
  name: string;
  initials: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
  online?: boolean;
}

export interface MessagesProps {
  conversations?: ConversationItem[];
  searchQuery?: string;
  unreadTotal?: number;
  isLoading?: boolean;
  isEmpty?: boolean;
  onSelectThread?: (id: string) => void;
  onSearch?: (query: string) => void;
  onNewMessage?: () => void;
  onDeleteThread?: (id: string) => void;
}

const DEFAULT_CONVERSATIONS: ConversationItem[] = [
  { id: "1", name: "Alice Martin", initials: "AM", lastMessage: "Sure, see you at 3pm!", time: "2m ago", unreadCount: 2, online: true },
  { id: "2", name: "Bob Kumar", initials: "BK", lastMessage: "Can you send the files?", time: "15m ago", unreadCount: 1, online: false },
  { id: "3", name: "Support Team", initials: "ST", lastMessage: "Your ticket has been resolved.", time: "1h ago", unreadCount: 0, online: true },
  { id: "4", name: "Carol Zhang", initials: "CZ", lastMessage: "Thanks for the update!", time: "3h ago", unreadCount: 0, online: false },
  { id: "5", name: "David Lee", initials: "DL", lastMessage: "Let me know when you're free.", time: "1d ago", unreadCount: 0, online: false },
];

export const Messages = ({
  conversations,
  searchQuery,
  unreadTotal,
  isLoading = false,
  isEmpty = false,
  onSelectThread,
  onSearch,
  onNewMessage,
  onDeleteThread,
}: MessagesProps) => {
  const [localQuery, setLocalQuery] = useState(searchQuery ?? "");
  const convList = conversations ?? DEFAULT_CONVERSATIONS;
  const totalUnread = unreadTotal ?? convList.reduce((acc, c) => acc + c.unreadCount, 0);
  const showEmpty = isEmpty || (!isLoading && convList.length === 0);

  const filteredConversations = localQuery.trim()
    ? convList.filter((c) =>
        c.name.toLowerCase().includes(localQuery.toLowerCase())
      )
    : convList;

  const handleSearch = (value: string) => {
    setLocalQuery(value);
    (onSearch ?? (() => {}))(value);
  };

  return (
    <ScrollView style={styles.scroll}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Messages</Text>
          {totalUnread > 0 ? (
            <Badge
              label={String(totalUnread > 99 ? "99+" : totalUnread)}
              variant="error"
              size="small"
            />
          ) : null}
        </View>
        <Button label="New" onPress={onNewMessage ?? (() => {})} />
      </View>

      {/* Search bar */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          value={localQuery}
          onChangeText={handleSearch}
          placeholder="Search conversations…"
          placeholderTextColor="#8E8E93"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {localQuery.length > 0 ? (
          <Button label="×" onPress={() => handleSearch("")} />
        ) : null}
      </View>

      <Divider />

      {isLoading ? (
        <View style={styles.loadingArea}>
          <Spinner />
          <Text style={styles.loadingText}>Loading messages…</Text>
        </View>
      ) : showEmpty ? (
        <View style={styles.emptyArea}>
          <EmptyState
            title="No conversations yet"
            description="Start a new conversation using the button above."
            icon="💬"
          />
        </View>
      ) : filteredConversations.length === 0 ? (
        <View style={styles.emptyArea}>
          <EmptyState
            title="No results found"
            description={`No conversations matching "${localQuery}".`}
            variant="search"
          />
        </View>
      ) : (
        filteredConversations.map((c, index) => (
          <View key={c.id}>
            {index > 0 ? <Divider /> : null}
            <View style={styles.threadRow}>
              {/* Avatar with online dot */}
              <View style={styles.avatarWrapper}>
                <Avatar label={c.initials} size="medium" shape="circle" />
                {c.online ? <View style={styles.onlineDot} /> : null}
              </View>

              {/* Name + preview */}
              <View style={styles.threadContent}>
                <Text style={styles.threadName}>{c.name}</Text>
                <Text style={styles.threadPreview} numberOfLines={1}>
                  {c.lastMessage}
                </Text>
              </View>

              {/* Time + unread badge */}
              <View style={styles.threadMeta}>
                <Text style={styles.threadTime}>{c.time}</Text>
                {c.unreadCount > 0 ? (
                  <Badge
                    label={String(c.unreadCount)}
                    variant="error"
                    size="small"
                  />
                ) : null}
              </View>
            </View>
          </View>
        ))
      )}

      {/* FAB */}
      <FloatingActionButton
        onPress={onNewMessage ?? (() => {})}
        icon="✏"
        position="bottom-right"
      />

      <Divider style={styles.footerDivider} />
      <Footer variant="minimal" text="End-to-end encrypted" align="center" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000000",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#000000",
  },
  loadingArea: {
    paddingVertical: 40,
    alignItems: "center",
    gap: 8,
  },
  loadingText: {
    color: "#8E8E93",
    fontSize: 14,
  },
  emptyArea: {
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  threadRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: "center",
    gap: 12,
  },
  avatarWrapper: {
    position: "relative",
  },
  onlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#34C759",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  threadContent: {
    flex: 1,
    gap: 2,
  },
  threadName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000000",
  },
  threadPreview: {
    fontSize: 13,
    color: "#8E8E93",
  },
  threadMeta: {
    alignItems: "flex-end",
    gap: 4,
  },
  threadTime: {
    fontSize: 12,
    color: "#8E8E93",
  },
  footerDivider: {
    marginTop: 80,
  },
});
