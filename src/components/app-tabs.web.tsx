// Web-only tab bar (iOS/Android use NativeTabs in app-tabs.tsx).
// The template version floated an "Expo Starter" pill over the top of every screen,
// which covered the CampusStore header in the browser. This version is a simple
// bottom tab bar, like the one the phone shows.
import { Tabs, TabList, TabTrigger, TabSlot, TabTriggerSlotProps, TabListProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={styles.slot} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, ...props }: TabTriggerSlotProps) {
  return (
    <Pressable {...props} ref={undefined} style={styles.tabButton}>
      <View style={[styles.tabPill, isFocused && styles.tabPillActive]}>
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{children}</Text>
      </View>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabBar}>
      {props.children}
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    flex: 1,
  },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  tabButton: {
    flex: 1,
    alignItems: 'center',
  },

  tabPill: {
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 999,
  },

  tabPillActive: {
    backgroundColor: '#E0E7FF',
  },

  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },

  tabLabelActive: {
    color: '#1E3A8A',
  },
});
