import React, { forwardRef, useCallback, useImperativeHandle, useRef, type ReactNode, type StyleProp, type ViewStyle } from "react";
import { StyleSheet, Text, View } from "react-native";
import GorhomBottomSheet, { BottomSheetView, BottomSheetBackdrop } from "@gorhom/bottom-sheet";
import type { BottomSheetBackdropProps } from "@gorhom/bottom-sheet";

export interface BottomSheetRef {
  /** Open/expand the bottom sheet */
  open: () => void;
  /** Close/collapse the bottom sheet */
  close: () => void;
}

export interface BottomSheetProps {
  /** Snap point positions (e.g. ["50%", "90%"]) */
  snapPoints?: (string | number)[];
  /** Initial snap index (-1 = closed) */
  initialIndex?: number;
  /** Callback when the sheet is closed */
  onClose?: () => void;
  /** Optional title in the sheet header */
  title?: string;
  /** Sheet content */
  children: ReactNode;
  /** Whether to show the drag handle */
  showHandle?: boolean;
  /** Whether to show the backdrop */
  showBackdrop?: boolean;
  /** Whether panning down closes the sheet */
  enablePanDownToClose?: boolean;
  /** Custom style for the sheet content container */
  style?: StyleProp<ViewStyle>;
}

/** BottomSheet — bottom-anchored panel with snap points.
 * Must be rendered inside GestureHandlerRootView. */
export const BottomSheet = forwardRef<BottomSheetRef, BottomSheetProps>(
  (
    {
      snapPoints = ["50%", "90%"],
      initialIndex = -1,
      onClose,
      title,
      children,
      showHandle = true,
      showBackdrop = true,
      enablePanDownToClose = true,
      style,
    },
    ref
  ) => {
    const bottomSheetRef = useRef<GorhomBottomSheet>(null);

    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef.current?.expand(),
      close: () => bottomSheetRef.current?.close(),
    }));

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) =>
        showBackdrop ? (
          <BottomSheetBackdrop
            {...props}
            disappearsOnIndex={-1}
            appearsOnIndex={0}
            pressBehavior="close"
          />
        ) : null,
      [showBackdrop]
    );

    return (
      <GorhomBottomSheet
        ref={bottomSheetRef}
        index={initialIndex}
        snapPoints={snapPoints}
        enablePanDownToClose={enablePanDownToClose}
        onClose={onClose}
        handleIndicatorStyle={[
          styles.handle,
          !showHandle && styles.handleHidden,
        ]}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView style={[styles.contentContainer, style]}>
          {title != null && (
            <View style={styles.header}>
              <Text style={styles.title}>{title}</Text>
            </View>
          )}
          {children}
        </BottomSheetView>
      </GorhomBottomSheet>
    );
  }
);

BottomSheet.displayName = "BottomSheet";

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#E5E5EA",
    borderRadius: 2,
  },
  handleHidden: {
    opacity: 0,
  },
  header: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
    marginBottom: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
    textAlign: "center",
  },
});
