import { describe, expect, it } from 'vitest';
import { CATEGORY_LABELS, TOPICS, randomTopic } from './topics';

describe('TOPICS', () => {
  it('has unique, stable-looking ids', () => {
    const ids = TOPICS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^topic-[a-z0-9-]+$/);
  });

  it('covers every category with real topics', () => {
    for (const category of Object.keys(CATEGORY_LABELS)) {
      const inCategory = TOPICS.filter((t) => t.category === category);
      expect(inCategory.length).toBeGreaterThanOrEqual(10);
      for (const t of inCategory) expect(t.text.trim().length).toBeGreaterThanOrEqual(10);
    }
  });

  it('includes the topic that inspired the feature', () => {
    expect(TOPICS.some((t) => t.text === 'First cold day of the year')).toBe(true);
  });
});

describe('randomTopic', () => {
  it('returns a member of the pool', () => {
    for (let i = 0; i < 50; i++) {
      expect(TOPICS).toContain(randomTopic(TOPICS));
    }
  });

  it('never repeats the current topic when the pool has alternatives', () => {
    const current = TOPICS[0];
    for (let i = 0; i < 50; i++) {
      expect(randomTopic(TOPICS, current.id).id).not.toBe(current.id);
    }
  });

  it('tolerates a single-topic pool', () => {
    const only = TOPICS[0];
    expect(randomTopic([only], only.id)).toBe(only);
  });

  it('rejects an empty pool', () => {
    expect(() => randomTopic([])).toThrow();
  });
});
