import { describe, it, expect } from 'vitest';
import { palettes, themeTokens, colorContrast, exportTheme } from '../packages/tokens/src';
describe('contratos de tema',()=>{
 it('mantém contraste mínimo nos pares de texto e ação das dez paletas, nos dois modos',()=>{
  for(const p of palettes)for(const mode of ['light','dark'] as const){const t=themeTokens(p.id,mode);expect(colorContrast(t.action,t['on-action']),`${p.id}/${mode}/action`).toBeGreaterThanOrEqual(4.5);expect(colorContrast(t.text,t.surface),`${p.id}/${mode}/text`).toBeGreaterThanOrEqual(4.5);expect(colorContrast(t.muted,t.surface),`${p.id}/${mode}/muted`).toBeGreaterThanOrEqual(4.5);}
 });
 it('exporta configuração serializável sem perder o modo ou a densidade',()=>{const exported=exportTheme('oceano','dark','compact');const restored=JSON.parse(JSON.stringify(exported));expect(restored).toEqual(exported);expect(restored.name).toBe('Thamiel UI Lite');expect(restored.tokens.action).toBe('#BFDBFE');});
 it('preserva os significados de feedback ao mudar a marca',()=>{const baseline=themeTokens('citrus');for(const p of palettes){const t=themeTokens(p.id);expect([t.success,t.warning,t.danger]).toEqual([baseline.success,baseline.warning,baseline.danger]);}});
});
