import paletteSource from './palettes.json';
import foundation from './foundation.json';

export type ThemeName = 'citrus'|'oceano'|'indigo'|'violeta'|'petroleo'|'coral'|'ambar'|'terracota'|'framboesa'|'grafite';
export type ThemeMode = 'light'|'dark';
export type Density = 'comfortable'|'compact';
export interface Palette { id:ThemeName; name:string; description:string; brand:string; action:string; soft:string; accent:string; }

/** Canonical values live in JSON and are shared with the CSS/DTCG generator. */
export const palettes: Palette[] = paletteSource as Palette[];
export const spacing: {0:number;1:number;2:number;3:number;4:number;5:number;6:number;8:number;10:number;12:number;16:number;20:number;24:number} = foundation.spacing;
export const radii: {sm:number;md:number;lg:number;xl:number;round:number} = foundation.radii;

type SemanticTokens = {
  brand:string; 'brand-soft':string; action:string; 'on-action':string; accent:string;
  bg:string; surface:string; 'surface-alt':string; text:string; muted:string; border:string;
  success:string; warning:string; danger:string; info:string;
};
type PaletteColor = 'brand'|'action'|'soft'|'accent';

export function getPalette(id:string):Palette {
  return palettes.find(palette => palette.id === id) ?? palettes[0];
}

export function themeTokens(id:ThemeName='citrus', mode:ThemeMode='light'):SemanticTokens {
  const palette = getPalette(id);
  const source = foundation.modes[mode === 'dark' ? 'dark' : 'light'];
  const tokens = {} as SemanticTokens;
  for (const key of Object.keys(source) as Array<keyof SemanticTokens>) {
    const value = source[key];
    const reference = /^\{palette\.(brand|action|soft|accent)\}$/.exec(value);
    tokens[key] = reference ? palette[reference[1] as PaletteColor] : value;
  }
  return tokens;
}

export function exportTheme(id:ThemeName, mode:ThemeMode='light', density:Density='comfortable') {
  return {name:foundation.name,version:foundation.version,theme:id,mode,density,tokens:themeTokens(id,mode)};
}

export function colorContrast(a:string,b:string):number {
  const lum=(h:string)=>{const c=h.replace('#','').match(/.{2}/g)?.map(x=>parseInt(x,16)/255)??[0,0,0];return c.map(x=>x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);};
  const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
