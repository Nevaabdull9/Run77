import { screen } from '@testing-library/react-native';

import { Avatar, initialsFor } from '../components/Avatar';
import { renderWithTheme } from '../test-utils/render';

describe('initialsFor', () => {
  it.each([
    ['@dre_hoops', 'DH'],
    ['@ace.s', 'AS'],
    ['@jaybuckets', 'JA'],
    ['lin_n', 'LN'],
    ['@123', '?'],
  ])('%s -> %s', (handle, expected) => {
    expect(initialsFor(handle)).toBe(expected);
  });
});

describe('Avatar', () => {
  it('shows initials and describes itself for screen readers', async () => {
    await renderWithTheme(<Avatar handle="@dre_hoops" avatarStyle="ocean" />);
    expect(screen.getByText('DH')).toBeTruthy();
    expect(screen.getByLabelText('Avatar for @dre_hoops')).toBeTruthy();
  });
});
