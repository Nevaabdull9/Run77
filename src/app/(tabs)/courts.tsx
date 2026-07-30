import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { space } from '@/theme';

export default function CourtsScreen() {
  return (
    <Screen>
      <Text variant="title">Courts</Text>
      <View style={styles.chips}>
        <Chip label="Nearby" selected />
        <Chip label="Busy now" />
        <Chip label="Hot streaks" />
        <Chip label="Lights" />
      </View>
      <Card>
        <Text variant="bodyStrong">No courts yet</Text>
        <Text variant="caption">Courts near you will be listed here, nearest first.</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
  },
});
