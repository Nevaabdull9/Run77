import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';

export default function ScanScreen() {
  return (
    <View style={styles.container}>
      <Text variant="title">Scan</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
