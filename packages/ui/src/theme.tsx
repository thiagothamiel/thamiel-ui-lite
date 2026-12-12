import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getPalette, exportTheme, type ThemeName, type ThemeMode, type Density } from '../../tokens/src';
type ThemeContextValue={theme:ThemeName;mode:ThemeMode;density:Density;setTheme:(theme:ThemeName)=>void;setMode:(mode:ThemeMode)=>void;setDensity:(density:Density)=>void;};
const ThemeContext=createContext<ThemeContextValue>({theme:'citrus',mode:'light',density:'comfortable',setTheme:()=>{},setMode:()=>{},setDensity:()=>{}});
const storageKey='thamiel-ui-lite:appearance';
function stored(){try{return JSON.parse(localStorage.getItem(storageKey)??'{}');}catch{return {};}}
export function ThemeProvider({children,initialTheme='citrus',initialMode='light',initialDensity='comfortable',persist=false}:{children:ReactNode;initialTheme?:ThemeName;initialMode?:ThemeMode;initialDensity?:Density;persist?:boolean}){
 const initial=useMemo(()=>persist?stored():{},[persist]);
 const [theme,setTheme]=useState<ThemeName>(getPalette(initial.theme??initialTheme).id);
 const [mode,setMode]=useState<ThemeMode>(initial.mode==='dark'?'dark':initialMode);
 const [density,setDensity]=useState<Density>(initial.density==='compact'?'compact':initialDensity);
 useEffect(()=>{if(persist)try{localStorage.setItem(storageKey,JSON.stringify({theme,mode,density}));}catch{}},[persist,theme,mode,density]);
 const value=useMemo(()=>({theme,mode,density,setTheme,setMode,setDensity}),[theme,mode,density]);
 return <ThemeContext.Provider value={value}><div data-th-ui="lite" data-theme={theme} data-mode={mode} data-density={density} className="th-theme-root">{children}</div></ThemeContext.Provider>;
}
export const useTheme=()=>useContext(ThemeContext);
export function useThemeAttributes(){const {theme,mode,density}=useTheme();return {'data-th-ui':'lite','data-theme':theme,'data-mode':mode,'data-density':density} as const;}
export function ThemeScope({children,className=''}:{children:ReactNode;className?:string}){const attributes=useThemeAttributes();return <div {...attributes} className={className}>{children}</div>;}
export function downloadTheme(theme:ThemeName,mode:ThemeMode,density:Density){const blob=new Blob([JSON.stringify(exportTheme(theme,mode,density),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`thamiel-ui-lite-${theme}.json`;a.click();URL.revokeObjectURL(url);}
