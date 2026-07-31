import { screen } from '@testing-library/react-native';

import CourtsScreen from '../app/(tabs)/courts';
import MeScreen from '../app/(tabs)/me';
import RanksScreen from '../app/(tabs)/ranks';
import ScanScreen from '../app/(tabs)/scan';
import { renderWithTheme } from '../test-utils/render';

describe('tab screens', () => {
  it.each([
    ['Courts', CourtsScreen, 'Courts'],
    ['Scan', ScanScreen, 'Scan opponent'],
    ['Ranks', RanksScreen, 'Standings'],
    ['Me', MeScreen, '@you'],
  ])('%s renders its heading', async (_name, Component, heading) => {
    await renderWithTheme(<Component />);
    expect(screen.getByText(heading)).toBeTruthy();
  });
});
