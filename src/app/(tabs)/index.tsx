import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { CardIcon, MeIcon } from '@/components/icons';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { space, useTheme } from '@/theme';

export default function PlayScreen() {
  const { colors } = useTheme();
  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.row}>
          <Avatar handle="@you" size={44} />
          <View>
            <Text variant="caption">Welcome back</Text>
            <Text variant="bodyStrong">@you</Text>
          </View>
        </View>
        <Badge label="0 pts" tone="primary" />
      </View>

      <Card>
        <Text variant="caption">Season rank</Text>
        <Text variant="display">—</Text>
        <Text variant="caption">Play a ranked game to get on the board.</Text>
      </Card>

      <Button title="Play 1v1" />

      <View style={styles.row}>
        <Card style={styles.half}>
          <MeIcon color={colors.accent} />
          <Text variant="bodyStrong">Team run</Text>
          <Text variant="caption">2v2 · 3v3 · 5v5</Text>
        </Card>
        <Card style={styles.half}>
          <CardIcon color={colors.primary} />
          <Text variant="bodyStrong">My card</Text>
          <Text variant="caption">Let them scan you</Text>
        </Card>
      </View>

      <Card>
        <Text variant="label">Courts near you</Text>
        <Text variant="caption">Nearby courts will show up here.</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  half: {
    flex: 1,
  },
});
