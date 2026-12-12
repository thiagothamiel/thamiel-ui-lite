import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, Button, TextField, Card, DataTable } from '@thamiel/ui-lite';
import '@thamiel/ui-lite/styles.css';
function App(){const [name,setName]=useState('');const [people,setPeople]=useState([{id:'1',name:'Marina Costa',email:'marina@example.com'}]);return <ThemeProvider initialTheme="oceano"><main style={{padding:32,maxWidth:960,margin:'auto'}}><h1>Meu próximo produto</h1><p>Esta aplicação importa o pacote gerado, sem copiar seus componentes.</p><Card><form onSubmit={e=>{e.preventDefault();if(name.trim()){setPeople([...people,{id:crypto.randomUUID(),name,email:'demo@example.com'}]);setName('');}}}><TextField label="Nome do contato" value={name} required onChange={e=>setName(e.target.value)}/><Button type="submit">Adicionar contato</Button></form></Card><DataTable columns={[{key:'name',label:'Nome'},{key:'email',label:'E-mail'}]} data={people}/></main></ThemeProvider>}
createRoot(document.getElementById('root')!).render(<App/>);
