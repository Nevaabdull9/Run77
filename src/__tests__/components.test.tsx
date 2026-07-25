import { fireEvent, screen } from '@testing-library/react-native';
import * as ReactNative from 'react-native';
import { StyleSheet } from 'react-native';

import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Chip } from '../components/Chip';
import { Text } from '../components/Text';
import { palettes } from '../theme';
import { renderWithTheme } from '../test-utils/render';

describe('Button', () => {
  it('calls onPress when tapped', async () => {
    const onPress = jest.fn();
    await renderWithTheme(<Button title="Play 1v1" onPress={onPress} />);
    fireEvent.press(screen.getByRole('button', { name: 'Play 1v1' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does nothing when disabled', async () => {
    const onPress = jest.fn();
    await renderWithTheme(<Button title="Submit result" onPress={onPress} disabled />);
    fireEvent.press(screen.getByRole('button', { name: 'Submit result' }));
    expect(onPress).not.toHaveBeenCalled();
  });
});

describe('Chip', () => {
  it('reports whether it is selected', async () => {
    await renderWithTheme(<Chip label="Busy now" selected />);
    expect(screen.getByRole('button', { name: 'Busy now' })).toBeSelected();
  });
});

describe('Text', () => {
  afterEach(() => jest.restoreAllMocks());

  it('uses the muted color for captions by default', async () => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue('dark');
    await renderWithTheme(<Text variant="caption">0.4 mi</Text>);
    const style = StyleSheet.flatten(screen.getByText('0.4 mi').props.style);
    expect(style.color).toBe(palettes.dark.textMuted);
  });
});

describe('Card and Badge', () => {
  it('render their content', async () => {
    await renderWithTheme(
      <Card>
        <Badge label="Silver II" tone="accent" />
      </Card>,
    );
    expect(screen.getByText('Silver II')).toBeTruthy();
  });
});
