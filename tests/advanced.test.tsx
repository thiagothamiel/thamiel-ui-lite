// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { Calendar, DataTable, FilterBuilder, Kanban, evaluateFilter, type FilterGroup } from '../packages/ui/src/advanced';
import { parseWorkflowJSON } from '../packages/ui/src/advanced-workflow-schema';
import { sanitizeMarkdown } from '../packages/ui/src/advanced-sanitize';
afterEach(cleanup);

describe('DataTable: contratos de dados e seleção',()=>{
 const data=[{id:'1',name:'Bruno',score:5},{id:'2',name:'Ana',score:30},{id:'3',name:'Clara',score:20}];
 const columns=[{key:'name',label:'Nome'},{key:'score',label:'Pontuação'}];
 it('ordena, pagina, filtra e seleciona somente os registros visíveis',()=>{
  const selected=vi.fn();render(<DataTable data={data} columns={columns} pageSize={2} onSelectionChange={selected}/>);
  fireEvent.click(screen.getByRole('button',{name:'Nome'}));
  const rows=within(screen.getByRole('table')).getAllByRole('row');expect(rows[1].textContent).toContain('Ana');expect(rows[2].textContent).toContain('Bruno');
  fireEvent.click(screen.getByRole('button',{name:'Próxima página'}));expect(screen.getByRole('cell',{name:'Clara'})).toBeTruthy();
  fireEvent.change(screen.getByRole('textbox',{name:'Buscar registros'}),{target:{value:'Ana'}});expect(screen.getByRole('cell',{name:'Ana'})).toBeTruthy();expect(screen.queryByRole('cell',{name:'Clara'})).toBeNull();
  fireEvent.click(screen.getByRole('checkbox',{name:'Selecionar esta página'}));expect(selected).toHaveBeenLastCalledWith(['2']);
 });
 it('entrega alterações de valor ao consumidor sem mudar o tipo numérico',()=>{
  const changed=vi.fn();render(<DataTable data={data} columns={columns} editable onDataChange={changed}/>);
  fireEvent.click(screen.getByRole('button',{name:'Editar'}));fireEvent.change(screen.getByRole('textbox',{name:'Pontuação, registro 1'}),{target:{value:'42'}});
  expect(changed.mock.calls.at(-1)?.[0][0].score).toBe(42);
 });
});

describe('Kanban: movimentação e limites',()=>{
 it('bloqueia uma coluna cheia e permite movimentação pelo seletor acessível',()=>{
  const change=vi.fn();render(<Kanban columns={[{id:'todo',title:'A fazer'},{id:'doing',title:'Em andamento',limit:1},{id:'done',title:'Concluído'}]} cards={[{id:'a',title:'Preparar',columnId:'todo'},{id:'b',title:'Revisar',columnId:'doing'}]} onChange={change}/>);
  fireEvent.change(screen.getByRole('combobox',{name:'Mover Preparar para'}),{target:{value:'doing'}});expect(change).not.toHaveBeenCalled();expect(screen.getByRole('status').textContent).toContain('limite de 1');
  fireEvent.change(screen.getByRole('combobox',{name:'Mover Preparar para'}),{target:{value:'done'}});expect(change.mock.calls.at(-1)?.[0].find((item:{id:string})=>item.id==='a').columnId).toBe('done');
 });
});

describe('FilterBuilder: configuração aplicável',()=>{
 it('avalia grupos aninhados, comparação numérica e campos vazios',()=>{
  const group:FilterGroup={id:'root',condition:'and',rules:[{id:'r1',field:'score',operator:'greater',value:'70'},{id:'g1',condition:'or',rules:[{id:'r2',field:'city',operator:'equals',value:'Atibaia'},{id:'r3',field:'city',operator:'empty',value:''}]}]};
  expect(evaluateFilter(group,{score:85,city:'atibaia'})).toBe(true);expect(evaluateFilter(group,{score:85,city:null})).toBe(true);expect(evaluateFilter(group,{score:50,city:'Atibaia'})).toBe(false);expect(evaluateFilter(group,{score:90,city:'Santos'})).toBe(false);
  expect(evaluateFilter({id:'dates',condition:'and',rules:[{id:'date',field:'created',operator:'greater',value:'2026-12-10'}]},{created:'2026-12-12'})).toBe(true);
 });
 it('impede aplicação de condição sem valor',()=>{
  const applied=vi.fn();render(<FilterBuilder value={{id:'root',condition:'and',rules:[{id:'r',field:'name',operator:'equals',value:''}]}} onApply={applied}/>);
  fireEvent.click(screen.getByRole('button',{name:'Aplicar filtros'}));expect(applied).not.toHaveBeenCalled();expect(screen.getByRole('status').textContent).toContain('Preencha todos os valores');
 });
});

describe('Calendar: edição local',()=>{
 it('valida início e término antes de salvar o evento',()=>{
  const changed=vi.fn();render(<Calendar onChange={changed}/>);fireEvent.click(screen.getByRole('button',{name:'Evento'}));
  fireEvent.change(screen.getByRole('textbox',{name:'Título'}),{target:{value:'Reunião'}});fireEvent.change(screen.getByLabelText('Horário de término'),{target:{value:'08:00'}});
  fireEvent.click(screen.getByRole('button',{name:'Salvar evento'}));expect(changed).not.toHaveBeenCalled();expect(screen.getByRole('status').textContent).toContain('término');
  fireEvent.change(screen.getByLabelText('Horário de término'),{target:{value:'10:00'}});fireEvent.click(screen.getByRole('button',{name:'Salvar evento'}));expect(changed.mock.calls.at(-1)?.[0][0].endTime).toBe('10:00');
 });
 it('cria e preserva um evento ao receber novamente os mesmos dados iniciais',()=>{
  const events=[{id:'existing',title:'Revisão',date:'2026-12-10',time:'10:00'}];const changed=vi.fn();const {rerender}=render(<Calendar events={events} onChange={changed}/>);
  fireEvent.click(screen.getByRole('button',{name:'Evento'}));fireEvent.change(screen.getByRole('textbox',{name:'Título'}),{target:{value:'Planejamento'}});fireEvent.click(screen.getByRole('button',{name:'Salvar evento'}));
  expect(changed.mock.calls.at(-1)?.[0]).toHaveLength(2);expect(screen.getByRole('button',{name:/Planejamento/})).toBeTruthy();
  rerender(<Calendar events={[...events]} onChange={changed}/>);expect(screen.getByRole('button',{name:/Planejamento/})).toBeTruthy();
 });
});


describe('WorkflowCanvas: formato de importação',()=>{
 const valid={version:1,nodes:[{id:'a',type:'input',position:{x:0,y:0},data:{label:'Entrada'}},{id:'b',type:'output',position:{x:0,y:100},data:{label:'Saída'}}],edges:[{id:'e',source:'a',target:'b'}]};
 it('aceita o formato v1 e remove propriedades externas à representação suportada',()=>{
  const imported={...valid,nodes:valid.nodes.map(node=>({...node,style:{backgroundImage:'url(https://exemplo.com/rastrear)'}}))};
  const result=parseWorkflowJSON(JSON.stringify(imported));expect(result.nodes).toHaveLength(2);expect(result.nodes[0]).not.toHaveProperty('style');expect(result.edges[0].target).toBe('b');
 });
 it('rejeita referências inexistentes, IDs repetidos e versões desconhecidas',()=>{
  expect(()=>parseWorkflowJSON(JSON.stringify({...valid,edges:[{id:'e',source:'a',target:'missing'}]}))).toThrow(/referência/);
  expect(()=>parseWorkflowJSON(JSON.stringify({...valid,nodes:[valid.nodes[0],valid.nodes[0]]}))).toThrow(/repetido/);
  expect(()=>parseWorkflowJSON(JSON.stringify({...valid,version:2}))).toThrow(/Versão/);
 });
});

describe('MarkdownEditor: prévia segura',()=>{
 it('preserva formatação e remove scripts, eventos HTML e URLs executáveis',()=>{
  const output=sanitizeMarkdown('# Conteúdo\n\n**Importante**\n\n<script>alert(1)</script><img src="x" onerror="alert(1)"><a href="javascript:alert(1)">link</a>');
  const container=document.createElement('div');container.innerHTML=output;
  expect(container.querySelector('h1')?.textContent).toBe('Conteúdo');expect(container.querySelector('strong')?.textContent).toBe('Importante');expect(container.querySelector('script')).toBeNull();expect(container.querySelector('img')?.hasAttribute('onerror')).toBe(false);expect(container.querySelector('a')?.getAttribute('href')).toBeNull();
 });
});
