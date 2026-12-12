import { type ReactNode } from 'react';
import { type ThemeName, type ThemeMode, type Density } from '../../tokens/src';
type ThemeContextValue = {
    theme: ThemeName;
    mode: ThemeMode;
    density: Density;
    setTheme: (theme: ThemeName) => void;
    setMode: (mode: ThemeMode) => void;
    setDensity: (density: Density) => void;
};
export declare function ThemeProvider({ children, initialTheme, initialMode, initialDensity, persist }: {
    children: ReactNode;
    initialTheme?: ThemeName;
    initialMode?: ThemeMode;
    initialDensity?: Density;
    persist?: boolean;
}): import("react").JSX.Element;
export declare const useTheme: () => ThemeContextValue;
export declare function useThemeAttributes(): {
    readonly 'data-th-ui': "lite";
    readonly 'data-theme': ThemeName;
    readonly 'data-mode': ThemeMode;
    readonly 'data-density': Density;
};
export declare function ThemeScope({ children, className }: {
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function downloadTheme(theme: ThemeName, mode: ThemeMode, density: Density): void;
export {};
