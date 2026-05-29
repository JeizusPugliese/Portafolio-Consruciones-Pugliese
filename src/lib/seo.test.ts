import { describe, expect, it } from 'vitest';
import { createOrganizationSchema, getRouteSeo } from './seo';

describe('seo route registry', () => {
  it('returns canonical metadata for the home route', () => {
    const seo = getRouteSeo('/');

    expect(seo.title).toContain('Construcciones Pugliese');
    expect(seo.canonical).toBe('https://construccionespugliese.com/');
    expect(seo.description.length).toBeGreaterThan(120);
  });

  it('falls back to project metadata for project detail routes', () => {
    const seo = getRouteSeo('/portafolio/residencial-altavista');

    expect(seo.title).toContain('Residencial Altavista');
    expect(seo.canonical).toBe('https://construccionespugliese.com/portafolio/residencial-altavista');
  });

  it('builds structured organization data with real contact channels', () => {
    const schema = createOrganizationSchema();

    expect(schema['@type']).toBe('LocalBusiness');
    expect(schema.name).toBe('Construcciones Pugliese');
    expect(schema.telephone).toBe('+573145778098');
    expect(schema.url).toBe('https://construccionespugliese.com/');
  });
});
