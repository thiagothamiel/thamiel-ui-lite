import React from 'react';
import { describe, test, expect, afterEach, vi } from 'vitest';
import { render, screen, cleanup, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CoreDemo } from '../packages/ui/src/core-demos';
import { ThemeProvider } from '../packages/ui/src/theme';
import { OTPInput, Combobox } from '../packages/ui/src/core';
afterEach(cleanup);
Element.prototype.scrollIntoView = vi.fn();
window.matchMedia = vi.fn().mockReturnValue({matches:false,addEventListener:vi.fn(),removeEventListener:vi.fn()});
window.requestAnimationFrame = callback => window.setTimeout(() => callback(0), 0);
globalThis.requestAnimationFrame = window.requestAnimationFrame;
function Wrapper({children}: {children: React.ReactNode}) { return <ThemeProvider initialTheme="oceano" initialMode="dark">{children}</ThemeProvider>; }
describe('core render', () => {
 for(let i=1;i<=46;i++) test(`C${String(i).padStart(2,'0')} mounts`, () => { const {container}=render(<CoreDemo id={`C${String(i).padStart(2,'0')}`} />, {wrapper:Wrapper}); expect(container.textContent?.length).toBeGreaterThan(0); });
});
test('OTP paste distributes the full code and completes once',async()=>{const user=userEvent.setup();const complete=vi.fn();render(<OTPInput onComplete={complete}/>);await user.click(screen.getByLabelText('Dígito 1 de 6'));await user.paste('123456');expect((screen.getByLabelText('Dígito 6 de 6') as HTMLInputElement).value).toBe('6');expect(complete).toHaveBeenCalledWith('123456');});
test('dialog restores trigger focus, preserves scoped theme and closes by escape',async()=>{const user=userEvent.setup();render(<CoreDemo id="C40"/>,{wrapper:Wrapper});const trigger=screen.getByRole('button',{name:'Criar uma lista'});await user.click(trigger);const dialog=screen.getByRole('dialog');expect(dialog.getAttribute('data-theme')).toBe('oceano');expect(dialog.getAttribute('data-mode')).toBe('dark');expect(dialog.getAttribute('aria-describedby')).toBeTruthy();await user.keyboard('{Escape}');await waitFor(()=>expect(screen.queryByRole('dialog')).toBeNull());await waitFor(()=>expect(document.activeElement).toBe(trigger));});
test('transfer list actually moves selected contacts',async()=>{const user=userEvent.setup();render(<CoreDemo id="C34"/>);await user.click(screen.getByLabelText('Bruno Costa'));await user.click(screen.getByRole('button',{name:'Adicionar selecionados à lista'}));expect(screen.getByText(/Participantes:/).textContent).toContain('Bruno Costa');});
test('required form produces validation and then local success',async()=>{const user=userEvent.setup();render(<CoreDemo id="C17"/>);await user.click(screen.getByRole('button',{name:/Validar formulário/}));expect(screen.getByRole('alert').textContent).toContain('preencha este campo');await user.type(screen.getByLabelText('Nome completo'),'Ana Oliveira');await user.type(screen.getByLabelText('E-mail profissional'),'ana@example.com');await user.click(screen.getByLabelText('Aceito receber atualizações desta demonstração'));await user.click(screen.getByRole('button',{name:/Validar formulário/}));expect(screen.queryByRole('alert')).toBeNull();expect(screen.getByText(/Cadastro validado:/)).toBeTruthy();});
test('combobox supports keyboard search and selection',async()=>{const user=userEvent.setup();const change=vi.fn();render(<Combobox options={[{value:'a',label:'Ana'},{value:'b',label:'Bruno'}]} label="Pessoa" onValueChange={change}/>);await user.click(screen.getByRole('combobox'));await user.type(screen.getByRole('combobox'),'Bruno');await user.keyboard('{Enter}');expect(change).toHaveBeenCalledWith('b');expect(screen.queryByRole('listbox')).toBeNull();});
import axe from 'axe-core';
test('core examples have no detectable structural WCAG A/AA violations',async()=>{const findings: string[]=[];for(let i=1;i<=46;i++){const id=`C${String(i).padStart(2,'0')}`;const {container}=render(<CoreDemo id={id}/>,{wrapper:Wrapper});const result=await axe.run(container,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']},rules:{'color-contrast':{enabled:false}}});for(const item of result.violations)findings.push(`${id}: ${item.id}: ${item.nodes.map(n=>n.target.join(' ')).join(', ')}`);cleanup();}expect(findings).toEqual([]);},30000);
