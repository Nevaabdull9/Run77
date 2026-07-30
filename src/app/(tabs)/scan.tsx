import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';

export default function ScanScreen() {
  return (
    <Screen>
      <Text variant="title">Scan opponent</Text>
      <Card>
        <Text variant="bodyStrong">Point at your opponent&rsquo;s card</Text>
        <Text variant="caption">
          Ranked games only start when both phones are at the same court.
        </Text>
      </Card>
      <Button title="Show my card instead" variant="secondary" />
    </Screen>
  );
}
