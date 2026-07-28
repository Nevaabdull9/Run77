import { render, screen } from '@testing-library/react-native';

import HomeScreen from '../app/(tabs)/index';

describe('HomeScreen', () => {
  it('shows the app name', async () => {
    await render(<HomeScreen />);
    expect(screen.getByText('Runs')).toBeTruthy();
  });
});
