import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import * as ReactNative from 'react-native';

import { palettes, ThemeProvider, useTheme } from '../theme';

function ShowScheme() {
  const { scheme, colors } = useTheme();
  return <Text>{`${scheme} ${colors.background}`}</Text>;
}

describe('ThemeProvider', () => {
  afterEach(() => jest.restoreAllMocks());

  it('uses Daylight when the phone is in light mode', async () => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue('light');
    await render(
      <ThemeProvider>
        <ShowScheme />
      </ThemeProvider>,
    );
    expect(screen.getByText(`light ${palettes.light.background}`)).toBeTruthy();
  });

  it('defaults to Night Court otherwise', async () => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(null);
    await render(
      <ThemeProvider>
        <ShowScheme />
      </ThemeProvider>,
    );
    expect(screen.getByText(`dark ${palettes.dark.background}`)).toBeTruthy();
  });
});
