import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';

export default function CourtsScreen() {
  return (
    <View style={styles.container}>
      <Text variant="title">Courts</Text>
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
