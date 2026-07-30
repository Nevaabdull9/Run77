import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { space } from '@/theme';

export default function MeScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Avatar handle="@you" size={84} />
        <View style={styles.identity}>
          <Text variant="heading">@you</Text>
          <Badge label="Unranked" tone="accent" />
        </View>
      </View>
      <Button title="Show my player card" variant="secondary" />
      <Card>
        <Text variant="label">Recent games</Text>
        <Text variant="caption">Your confirmed games will show up here.</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  identity: {
    gap: space.xs,
  },
});
