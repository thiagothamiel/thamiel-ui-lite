// Smoke coverage checks real React trees. No component implementations are mocked.
// JSDOM setup supplies browser-only APIs (ResizeObserver, pointer capture, Object URLs).
import React, { useEffect, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../packages/ui/src/theme';
import { MarketingDemo } from '../packages/ui/src/marketing';
import { PatternDemo, Inbox, FormBuilder } from '../packages/ui/src/patterns';
import { TemplateDemo } from '../packages/ui/src/templates';

let reactErrors:string[]=[];
beforeEach(()=>{
 localStorage.clear();sessionStorage.clear();reactErrors=[];
 vi.spyOn(console,'error').mockImplementation((...args:unknown[])=>{reactErrors.push(args.map(arg=>arg instanceof Error?arg.message:String(arg)).join(' '));});
});
afterEach(()=>{cleanup();vi.restoreAllMocks();});
const ids=(prefix:string,count:number)=>Array.from({length:count},(_,index)=>prefix+String(index+1).padStart(2,'0'));
function mount(content:React.ReactNode){return render(<ThemeProvider persist={false}>{content}</ThemeProvider>);}
async function finishMount(){
 await act(async()=>{await Promise.resolve();});
 await waitFor(()=>expect(screen.queryByText('Carregando ferramenta…')).toBeNull(),{timeout:15000});
 expect(reactErrors,reactErrors.join('\n')).toEqual([]);
}

describe('25 blocos de marketing: montagem real',()=>{
 it.each(ids('M',25))('%s renderiza sem falha React',async id=>{
  const view=mount(<MarketingDemo id={id}/>);await finishMount();
  expect(view.container.querySelector('.th-marketing-scope')?.textContent?.trim().length).toBeGreaterThan(10);
 });
});
describe('25 padrões de plataforma: montagem real',()=>{
 it.each(ids('P',25))('%s renderiza sem falha React',async id=>{
  const view=mount(<PatternDemo id={id}/>);await finishMount();
  expect(view.container.querySelector('.th-pattern-scope')?.textContent?.trim().length).toBeGreaterThan(10);
 });
});
describe('24 modelos: montagem real',()=>{
 it.each(ids('T',24))('%s renderiza sem falha React',async id=>{
  const view=mount(<TemplateDemo id={id}/>);await finishMount();
  expect(view.container.querySelector('.th-template-scope')?.textContent?.trim().length).toBeGreaterThan(10);
 });
});

// Uses the same navigation event contract as the showcase, without replacing templates.
function NavigationHarness(){
 const [id,setId]=useState('T13');
 useEffect(()=>{const onNavigate=(event:Event)=>setId((event as CustomEvent<{id:string}>).detail.id);window.addEventListener('th-navigate',onNavigate);return()=>window.removeEventListener('th-navigate',onNavigate);},[]);
 return <TemplateDemo id={id}/>;
}

describe('Fluxos centrais com dados e componentes reais',()=>{
 it('vai da lista ao contato, salva uma edição e reencontra o registro atualizado',async()=>{
  const user=userEvent.setup();mount(<NavigationHarness/>);
  await user.click(screen.getByRole('button',{name:'Ver Marina Oliveira'}));
  expect(screen.getByRole('heading',{name:'Marina Oliveira'})).toBeTruthy();
  await user.click(screen.getByRole('button',{name:'Editar'}));
  const dialog=screen.getByRole('dialog',{name:'Editar contato'});
  fireEvent.change(within(dialog).getByRole('textbox',{name:'Nome'}),{target:{value:'Marina Atualizada'}});
  await user.click(within(dialog).getByRole('button',{name:'Salvar alterações'}));
  expect(screen.getByRole('heading',{name:'Marina Atualizada'})).toBeTruthy();
  const saved=JSON.parse(localStorage.getItem('th-demo-contacts')??'[]');expect(saved.find((row:{id:string})=>row.id==='ct1').name).toBe('Marina Atualizada');
  await user.click(screen.getByRole('button',{name:'Todos os contatos'}));
  expect(screen.getByRole('button',{name:'Ver Marina Atualizada'})).toBeTruthy();
  expect(reactErrors,reactErrors.join('\n')).toEqual([]);
 });
 it('responde em outra conversa e adiciona uma nota sem alterar a conversa anterior',async()=>{
  const user=userEvent.setup();const view=mount(<Inbox/>);
  await user.click(screen.getByRole('button',{name:/Gabriel Mendes/}));
  fireEvent.change(screen.getByRole('textbox',{name:'Escrever resposta'}),{target:{value:'Resposta local para Gabriel.'}});
  await user.click(screen.getByRole('button',{name:'Responder no demo'}));
  const messages=within(view.container.querySelector('.th-chat-messages') as HTMLElement);expect(messages.getByText('Resposta local para Gabriel.')).toBeTruthy();
  await user.click(screen.getByRole('button',{name:'Nota interna'}));
  fireEvent.change(screen.getByRole('textbox',{name:'Escrever nota interna'}),{target:{value:'Confirmar o contexto com a equipe.'}});
  await user.click(screen.getByRole('button',{name:'Adicionar nota'}));
  const conversations=JSON.parse(localStorage.getItem('th-demo-conversations')??'[]');
  const current=conversations.find((conversation:{id:string})=>conversation.id==='cv2');
  expect(current.messages.at(-2).text).toBe('Resposta local para Gabriel.');expect(current.messages.at(-1).direction).toBe('note');expect(current.messages.at(-1).text).toBe('Confirmar o contexto com a equipe.');
  expect(conversations.find((conversation:{id:string})=>conversation.id==='cv1').messages).toHaveLength(3);
  expect(reactErrors,reactErrors.join('\n')).toEqual([]);
 });
 it('adiciona, configura e reordena um campo e usa o schema no envio de teste',async()=>{
  const user=userEvent.setup();const view=mount(<FormBuilder/>);
  await user.click(screen.getByRole('button',{name:'Texto'}));
  fireEvent.change(screen.getByRole('textbox',{name:'Rótulo'}),{target:{value:'Empresa'}});
  fireEvent.change(screen.getByRole('textbox',{name:'Identificador'}),{target:{value:'company'}});
  await user.click(screen.getByRole('checkbox',{name:'Campo obrigatório'}));
  await user.click(screen.getByRole('button',{name:'Mover Empresa para cima'}));
  const saved=JSON.parse(localStorage.getItem('th-demo-form-schema')??'{}');expect(saved.fields.map((field:{key:string})=>field.key)).toEqual(['name','email','company','consent']);expect(saved.fields.find((field:{key:string})=>field.key==='company').required).toBe(true);
  await user.click(screen.getByRole('button',{name:'Testar formulário'}));
  fireEvent.change(screen.getByRole('textbox',{name:'Seu nome'}),{target:{value:'Pessoa de Teste'}});
  fireEvent.change(screen.getByRole('textbox',{name:'Seu email'}),{target:{value:'teste@exemplo.test'}});
  fireEvent.change(screen.getByRole('textbox',{name:'Empresa'}),{target:{value:'Estúdio de Teste'}});
  await user.click(screen.getByRole('checkbox',{name:/Quero receber novidades/}));
  await user.click(screen.getByRole('button',{name:'Quero fazer parte'}));
  expect(screen.getByText('Formulário validado')).toBeTruthy();
  const payload=JSON.parse(view.container.querySelector('.th-form-submission pre')?.textContent??'{}');expect(payload).toEqual({name:'Pessoa de Teste',email:'teste@exemplo.test',company:'Estúdio de Teste',consent:'on'});
  expect(reactErrors,reactErrors.join('\n')).toEqual([]);
 });
});
