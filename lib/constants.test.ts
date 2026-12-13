import { describe, expect, it } from 'vitest';
import {
  DOMAIN_TECH_MAP,
  DOMAINS,
  TECHNOLOGIES,
  type Technology,
} from './constants';

const technologies = DOMAIN_TECH_MAP.flatMap((domain) => domain.technologies);

/** The area a technology is filed under. */
function areaOf(key: Technology): string | undefined {
  return DOMAIN_TECH_MAP.find((domain) =>
    domain.technologies.some((tech) => tech.key === key)
  )?.title;
}

describe('DOMAIN_TECH_MAP', () => {
  it('lists each technology key once', () => {
    const keys = DOMAIN_TECH_MAP.flatMap((d) =>
      d.technologies.map((t) => t.key)
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('holds every technology except AI/ML', () => {
    const mapped = new Set<string>(technologies.map((tech) => tech.key));
    const missing = Object.entries(TECHNOLOGIES)
      .filter(([, value]) => !mapped.has(value))
      .map(([key]) => key);
    expect(missing).toEqual(['AI_ML']);
  });

  it('files Java, RabbitMQ and Swift where an engineer looks for them', () => {
    expect(areaOf(TECHNOLOGIES.JAVA_SPRING_BOOT)).toBe(DOMAINS.BACKEND);
    expect(areaOf(TECHNOLOGIES.RABBITMQ)).toBe(DOMAINS.BACKEND);
    expect(areaOf(TECHNOLOGIES.SWIFT)).toBe(DOMAINS.MOBILE);
  });

  it.each([
    ['CLAUDE_CODE', 'claude'],
    ['SWIFT', 'swift'],
    ['RABBITMQ', 'rabbitmq'],
    ['JAVA_SPRING_BOOT', 'springboot'],
    ['SHOPIFY_STOREFRONT_API', 'shopify'],
    ['ETHERS_JS', 'ethers'],
  ] as const)('draws %s with its own logo', (key, file) => {
    const tech = technologies.find((t) => t.key === TECHNOLOGIES[key]);
    expect(tech?.imagePath).toMatchObject({ src: `/techstack/${file}.svg` });
  });

  it('leaves the marks it has no file for empty', () => {
    const without = technologies.filter((tech) => tech.imagePath === null);
    expect(without.map((tech) => tech.name).sort()).toEqual([
      'LayerZero Protocol',
      'MCP',
      'Qoder',
      'SQLite',
      'Shippo',
      'Terraform',
      'Vitest',
      'WhatsApp Cloud API',
      'pptxgenjs',
    ]);
  });
});
