import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export interface FileItem {
  /** File name */
  name: string;
  /** File size in bytes */
  size: number;
  /** MIME type */
  type: string;
  /** Optional URI */
  uri?: string;
}

export interface FileUploaderProps {
  /** Callback when user taps to select files */
  onSelect?: () => void;
  /** Accepted file types (display only) */
  accept?: string;
  /** Maximum number of files allowed */
  maxFiles?: number;
  /** Maximum file size in bytes */
  maxSize?: number;
  /** Whether multiple files can be selected */
  multiple?: boolean;
  /** Whether the uploader is disabled */
  disabled?: boolean;
  /** Display variant */
  variant?: "dropzone" | "button" | "list";
  /** Currently selected files */
  files?: FileItem[];
  /** Callback when a file is removed */
  onRemove?: (index: number) => void;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function getFileIcon(type: string): string {
  if (type.startsWith("image/")) return "🖼️";
  if (type.startsWith("video/")) return "🎬";
  if (type.startsWith("audio/")) return "🎵";
  if (type.includes("pdf")) return "📄";
  if (type.includes("zip") || type.includes("compressed")) return "📦";
  if (type.includes("spreadsheet") || type.includes("excel")) return "📊";
  if (type.includes("document") || type.includes("word")) return "📝";
  return "📎";
}

/** FileUploader — file selection zone with list display */
export const FileUploader = ({
  onSelect,
  accept,
  maxFiles,
  maxSize,
  multiple = false,
  disabled = false,
  variant = "dropzone",
  files = [],
  onRemove,
  style,
}: FileUploaderProps) => {
  const isMaxReached = maxFiles != null && files.length >= maxFiles;
  const canAdd = !disabled && !isMaxReached;

  const handlePress = () => {
    if (canAdd) onSelect?.();
  };

  return (
    <View style={[styles.container, style]}>
      {/* Upload zone / button */}
      {variant === "dropzone" && (
        <Pressable
          onPress={handlePress}
          style={[
            styles.dropzone,
            !canAdd && styles.dropzoneDisabled,
          ]}
          disabled={!canAdd}
        >
          <Text style={styles.dropzoneIcon}>📁</Text>
          <Text style={[styles.dropzoneTitle, !canAdd && styles.textMuted]}>
            {isMaxReached ? "Maximum files reached" : "Tap to select files"}
          </Text>
          {accept != null && (
            <Text style={styles.dropzoneHint}>Accepted: {accept}</Text>
          )}
          {maxSize != null && (
            <Text style={styles.dropzoneHint}>Max size: {formatBytes(maxSize)}</Text>
          )}
          {multiple && !isMaxReached && (
            <Text style={styles.dropzoneHint}>Multiple files allowed</Text>
          )}
        </Pressable>
      )}

      {variant === "button" && (
        <Pressable
          onPress={handlePress}
          style={[styles.button, !canAdd && styles.buttonDisabled]}
          disabled={!canAdd}
        >
          <Text style={[styles.buttonText, !canAdd && styles.textMuted]}>
            {isMaxReached ? "Max files reached" : "📎 Select File" + (multiple ? "s" : "")}
          </Text>
        </Pressable>
      )}

      {variant === "list" && (
        <Pressable
          onPress={handlePress}
          style={[styles.listAddRow, !canAdd && styles.dropzoneDisabled]}
          disabled={!canAdd}
        >
          <Text style={[styles.listAddText, !canAdd && styles.textMuted]}>
            {isMaxReached ? "Maximum files reached" : "+ Add file" + (multiple ? "s" : "")}
          </Text>
          {accept != null && (
            <Text style={styles.dropzoneHint}>{accept}</Text>
          )}
        </Pressable>
      )}

      {/* File list */}
      {files.length > 0 && (
        <ScrollView style={styles.fileList} scrollEnabled={false}>
          {files.map((file, index) => (
            <View key={`${file.name}-${index}`} style={styles.fileRow}>
              <Text style={styles.fileIcon}>{getFileIcon(file.type)}</Text>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName} numberOfLines={1}>{file.name}</Text>
                <Text style={styles.fileSize}>{formatBytes(file.size)}</Text>
              </View>
              {onRemove != null && (
                <Pressable
                  onPress={() => onRemove(index)}
                  style={styles.removeButton}
                  hitSlop={8}
                  disabled={disabled}
                >
                  <Text style={styles.removeText}>✕</Text>
                </Pressable>
              )}
            </View>
          ))}
        </ScrollView>
      )}

      {/* Summary */}
      {maxFiles != null && (
        <Text style={styles.summary}>
          {files.length} / {maxFiles} file{maxFiles !== 1 ? "s" : ""}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  dropzone: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#D1D1D6",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F5F5F5",
  },
  dropzoneDisabled: {
    opacity: 0.5,
  },
  dropzoneIcon: {
    fontSize: 36,
  },
  dropzoneTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000000",
  },
  dropzoneHint: {
    fontSize: 12,
    color: "#8E8E93",
  },
  textMuted: {
    color: "#C7C7CC",
  },
  button: {
    borderWidth: 1,
    borderColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 15,
    color: "#007AFF",
    fontWeight: "600",
  },
  listAddRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#D1D1D6",
    borderRadius: 8,
    padding: 12,
  },
  listAddText: {
    fontSize: 14,
    color: "#007AFF",
  },
  fileList: {
    gap: 0,
  },
  fileRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 4,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  fileIcon: {
    fontSize: 20,
  },
  fileInfo: {
    flex: 1,
    gap: 2,
  },
  fileName: {
    fontSize: 14,
    color: "#000000",
    fontWeight: "500",
  },
  fileSize: {
    fontSize: 12,
    color: "#8E8E93",
  },
  removeButton: {
    padding: 4,
  },
  removeText: {
    fontSize: 14,
    color: "#8E8E93",
  },
  summary: {
    fontSize: 12,
    color: "#8E8E93",
    textAlign: "right",
  },
});
