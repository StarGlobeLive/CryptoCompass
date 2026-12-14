import { Modal, Pressable, ScrollView, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tx, ui } from '@cryptoclarity/content';
import { useAppState } from './state';

/** iOS-style bottom sheet: slides up, drag the handle down or tap outside to close. */
export function BottomSheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  const { locale } = useAppState();
  const y = useSharedValue(0);
  const drag = Gesture.Pan()
    .onUpdate((e) => {
      y.value = Math.max(0, e.translationY);
    })
    .onEnd((e) => {
      if (e.translationY > 110 || e.velocityY > 900) {
        runOnJS(onClose)();
        y.value = 0;
      } else y.value = withSpring(0, { damping: 20, stiffness: 240 });
    });
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Pressable onPress={onClose} style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }} accessibilityLabel={tx(locale, ui.close)} accessibilityRole="button" />
        <Animated.View style={[{ maxHeight: '82%', backgroundColor: '#1C1C1E', borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingBottom: Math.max(20, insets.bottom) }, style]}>
          <GestureDetector gesture={drag}>
            <View style={{ alignItems: 'center', paddingTop: 10, paddingBottom: 8 }}>
              <View style={{ width: 40, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.25)' }} />
            </View>
          </GestureDetector>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: 16, gap: 14 }}>{children}</ScrollView>
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
}
