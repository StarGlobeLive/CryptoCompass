import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Pressable, Text, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { fonts } from './ui-tokens';

/** iOS-style segmented control with a gliding pill. */
export function Segmented<T extends string>({ items, value, onChange, small = false }: { items: { value: T; label: string }[]; value: T; onChange: (v: T) => void; small?: boolean }) {
  const [w, setW] = useState(0);
  const idx = Math.max(0, items.findIndex((i) => i.value === value));
  const x = useSharedValue(0);
  const seg = w > 0 ? (w - 6) / items.length : 0;
  useEffect(() => {
    x.value = withSpring(idx * seg, { damping: 22, stiffness: 260, mass: 0.7 });
  }, [idx, seg, x]);
  const pill = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const h = small ? 32 : 38;
  return (
    <View onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)} style={{ flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 999, padding: 3, alignSelf: 'flex-start' }}>
      {seg > 0 ? <Animated.View style={[{ position: 'absolute', top: 3, left: 3, width: seg, height: h, borderRadius: 999, backgroundColor: '#F5F5F7' }, pill]} /> : null}
      {items.map((item) => {
        const on = item.value === value;
        return (
          <Pressable
            key={item.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => {
              if (!on) void Haptics.selectionAsync().catch(() => undefined);
              onChange(item.value);
            }}
            style={{ height: h, paddingHorizontal: small ? 12 : 16, justifyContent: 'center', alignItems: 'center', minWidth: small ? 56 : 72 }}
          >
            <Text style={{ fontFamily: fonts.bodyBold, fontSize: small ? 12.5 : 14, color: on ? '#0A0603' : '#C7C7CC' }}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
