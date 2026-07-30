import { screen } from '@testing-library/react-native';

import PlayScreen from '../app/(tabs)/index';
import { renderWithTheme } from '../test-utils/render';

describe('PlayScreen', () => {
  it('shows the Play 1v1 button', async () => {
    await renderWithTheme(<PlayScreen />);
    expect(screen.getByRole('button', { name: 'Play 1v1' })).toBeTruthy();
  });
});
