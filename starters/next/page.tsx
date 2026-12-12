'use client';
import {ThemeProvider, Button} from '@thamiel/ui-lite';
export default function Page(){return <ThemeProvider initialTheme="citrus"><main><h1>Meu produto</h1><Button onClick={()=>window.alert('Ação local de exemplo.')}>Começar</Button></main></ThemeProvider>;}
