export type ThemeName = 'citrus' | 'oceano' | 'indigo' | 'violeta' | 'petroleo' | 'coral' | 'ambar' | 'terracota' | 'framboesa' | 'grafite';
export type ThemeMode = 'light' | 'dark';
export type Density = 'comfortable' | 'compact';
export interface Palette {
    id: ThemeName;
    name: string;
    description: string;
    brand: string;
    action: string;
    soft: string;
    accent: string;
}
/** Canonical values live in JSON and are shared with the CSS/DTCG generator. */
export declare const palettes: Palette[];
export declare const spacing: {
    0: number;
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
    6: number;
    8: number;
    10: number;
    12: number;
    16: number;
    20: number;
    24: number;
};
export declare const radii: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    round: number;
};
type SemanticTokens = {
    brand: string;
    'brand-soft': string;
    action: string;
    'on-action': string;
    accent: string;
    bg: string;
    surface: string;
    'surface-alt': string;
    text: string;
    muted: string;
    border: string;
    success: string;
    warning: string;
    danger: string;
    info: string;
};
export declare function getPalette(id: string): Palette;
export declare function themeTokens(id?: ThemeName, mode?: ThemeMode): SemanticTokens;
export declare function exportTheme(id: ThemeName, mode?: ThemeMode, density?: Density): {
    name: string;
    version: string;
    theme: ThemeName;
    mode: ThemeMode;
    density: Density;
    tokens: SemanticTokens;
};
export declare function colorContrast(a: string, b: string): number;
export {};
