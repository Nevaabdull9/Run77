import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { space } from '@/theme';

export default function RanksScreen() {
  return (
    <Screen>
      <View>
        <Text variant="title">Standings</Text>
        <Text variant="caption">Season 1</Text>
      </View>
      <View style={styles.chips}>
        <Chip label="Your court" selected />
        <Chip label="City" />
        <Chip label="Everyone" />
      </View>
      <Card>
        <Text variant="bodyStrong">No ranked games yet</Text>
        <Text variant="caption">Standings fill in as games are confirmed.</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row',
    gap: space.xs,
  },
});
