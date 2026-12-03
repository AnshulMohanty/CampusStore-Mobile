import AppTabs from '@/components/app-tabs';

// The (tabs) group: Home (index) and Explore share the tab bar.
// NativeTabs.Trigger names in app-tabs.tsx ("index", "explore") must match these files.
export default function TabLayout() {
  return <AppTabs />;
}
