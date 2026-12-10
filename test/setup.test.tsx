import { DOMAIN_TECH_MAP } from '@/lib/constants';
import { describe, expect, it } from 'vitest';
import { TestIntersectionObserver } from './setup';

describe('test setup', () => {
  it('resolves static image imports to the { src, width, height } shape Next gives them', () => {
    const react = DOMAIN_TECH_MAP.flatMap((d) => d.technologies).find(
      (t) => t.name === 'React.js'
    );
    expect(react?.imagePath).toMatchObject({ src: '/techstack/reactjs.png' });
    expect(react?.imagePath).toHaveProperty('width');
  });

  it('provides an IntersectionObserver that tests can drive', () => {
    const seen: boolean[] = [];
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => seen.push(e.isIntersecting))
    );
    const el = document.createElement('section');
    io.observe(el);
    const fake = TestIntersectionObserver.instances[0];
    expect(fake.targets).toEqual([el]);
    fake.trigger(el, true);
    expect(seen).toEqual([true]);
  });
});
