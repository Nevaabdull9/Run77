import { StyleSheet, Text, View } from 'react-native';

import { fonts, useTheme } from '@/theme';

export default function HomeScreen() {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Runs</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>Scan. Play. Report. Rank.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 32,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 16,
  },
});
