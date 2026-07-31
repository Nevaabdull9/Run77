import { fireEvent, screen } from '@testing-library/react-native';
import type { BottomTabBarProps } from 'expo-router/tabs';

import { TabBar } from '../components/TabBar';
import { renderWithTheme } from '../test-utils/render';

const routes = ['index', 'courts', 'scan', 'ranks', 'me'].map((name) => ({
  key: `${name}-key`,
  name,
}));

function renderTabBar(focusedIndex = 0) {
  const navigateToTab = jest.fn();
  const emit = jest.fn(() => ({ defaultPrevented: false }));
  const props = {
    state: { index: focusedIndex, routes },
    descriptors: {},
    emitter: { emit },
    navigateToTab,
    insets: { top: 0, right: 0, bottom: 0, left: 0 },
  } as unknown as BottomTabBarProps;
  return { navigateToTab, emit, render: () => renderWithTheme(<TabBar {...props} />) };
}

describe('TabBar', () => {
  it('shows four tabs and the Scan button', async () => {
    const { render } = renderTabBar();
    await render();
    for (const name of ['Play', 'Courts', 'Ranks', 'Me']) {
      expect(screen.getByRole('tab', { name })).toBeTruthy();
    }
    expect(screen.getByRole('button', { name: 'Scan opponent' })).toBeTruthy();
  });

  it('marks the focused tab as selected', async () => {
    const { render } = renderTabBar(1);
    await render();
    expect(screen.getByRole('tab', { name: 'Courts' })).toBeSelected();
    expect(screen.getByRole('tab', { name: 'Play' })).not.toBeSelected();
  });

  it('navigates when another tab is pressed', async () => {
    const { render, navigateToTab } = renderTabBar(0);
    await render();
    fireEvent.press(screen.getByRole('tab', { name: 'Ranks' }));
    expect(navigateToTab).toHaveBeenCalledWith('ranks-key');
  });

  it('opens the scanner from the center button', async () => {
    const { render, navigateToTab } = renderTabBar(0);
    await render();
    fireEvent.press(screen.getByRole('button', { name: 'Scan opponent' }));
    expect(navigateToTab).toHaveBeenCalledWith('scan-key');
  });

  it('does not navigate when the current tab is pressed again', async () => {
    const { render, navigateToTab } = renderTabBar(0);
    await render();
    fireEvent.press(screen.getByRole('tab', { name: 'Play' }));
    expect(navigateToTab).not.toHaveBeenCalled();
  });
});
