import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import StickyColumn from './sticky-column';

let height = 0;

const column = () => screen.getByText('facts');
const mount = () =>
  render(
    <StickyColumn>
      <p>{'facts'}</p>
    </StickyColumn>
  );
const wrapper = () => column().parentElement as HTMLElement;

function stubFonts(ready: Promise<unknown>) {
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: { ready },
  });
}

beforeEach(() => {
  vi.stubGlobal('innerHeight', 900);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(
    () => height
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.stubGlobal('innerHeight', 768);
  Reflect.deleteProperty(document, 'fonts');
});

describe('StickyColumn', () => {
  it('holds a short column at the top', () => {
    height = 500;
    mount();
    expect(wrapper()).toHaveStyle({ top: '0px' });
  });

  it('lets a tall column scroll to its end, and follows window resizes', () => {
    height = 1400;
    mount();
    expect(wrapper()).toHaveStyle({ top: '-500px' });
    vi.stubGlobal('innerHeight', 1200);
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(wrapper()).toHaveStyle({ top: '-200px' });
  });

  it('measures again once the fonts have loaded', async () => {
    let load = () => {};
    stubFonts(new Promise<void>((resolve) => (load = resolve)));
    height = 500;
    mount();
    height = 1000;
    await act(async () => load());
    expect(wrapper()).toHaveStyle({ top: '-100px' });
  });

  it('stops listening, and ignores late fonts, after unmounting', async () => {
    let load = () => {};
    stubFonts(new Promise<void>((resolve) => (load = resolve)));
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = mount();
    unmount();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
    await act(async () => load());
    expect(screen.queryByText('facts')).not.toBeInTheDocument();
  });
});
