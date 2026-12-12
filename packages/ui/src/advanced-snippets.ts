/** Ready to copy examples using public exports and actual component contracts. */
export const advancedSnippets:Record<string,string>={
 C47:`import { DataTable, Badge } from '@thamiel/ui-lite';

const contacts = [
  { id: '1', name: 'Marina Costa', email: 'marina@exemplo.com', active: true },
  { id: '2', name: 'Lucas Martins', email: 'lucas@exemplo.com', active: false },
];

export default function Example() {
  return <DataTable title="Contatos" data={contacts} pageSize={5} columns={[
    { key: 'name', label: 'Nome' },
    { key: 'email', label: 'E-mail' },
    { key: 'active', label: 'Status', render: row =>
      <Badge tone={row.active ? 'success' : 'neutral'}>
        {row.active ? 'Ativo' : 'Inativo'}
      </Badge> },
  ]} />;
}`,
 C48:`import { DescriptionList, Badge } from '@thamiel/ui-lite';

export default function Example() {
  return <DescriptionList columns={2} items={[
    { label: 'Nome', value: 'Marina Costa' },
    { label: 'E-mail', value: 'marina@exemplo.com' },
    { label: 'Organização', value: 'Estúdio Aurora' },
    { label: 'Status', value: <Badge tone="success">Ativo</Badge> },
  ]} />;
}`,
 C49:`import { useState } from 'react';
import { List } from '@thamiel/ui-lite';

export default function Example() {
  const [selected, setSelected] = useState<string[]>([]);
  return <>
    <List selectable onSelect={setSelected} items={[
      { id: '1', title: 'Relatório mensal', description: 'Atualizado hoje', group: 'Documentos' },
      { id: '2', title: 'Marina Costa', description: 'Administradora', group: 'Equipe' },
    ]} />
    <p>{selected.length} itens selecionados</p>
  </>;
}`,
 C51:`import { Timeline } from '@thamiel/ui-lite';

export default function Example() {
  return <Timeline items={[
    { id: '1', title: 'Contato cadastrado', description: 'Adicionado à lista de clientes.', time: 'Hoje, 09:42', status: 'success' },
    { id: '2', title: 'Perfil atualizado', time: 'Hoje, 10:15', status: 'neutral' },
    { id: '3', title: 'Aguardando resposta', time: 'Há 15 minutos', status: 'warning' },
  ]} />;
}`,
 C52:`import { Metric } from '@thamiel/ui-lite';

export default function Example() {
  return <Metric
    label="Contatos ativos"
    value="12.840"
    change="12,4%"
    trend={[12, 24, 21, 33, 39, 35, 49, 59]}
    sentiment="positive"
    description="em relação ao mês anterior"
  />;
}`,
 C53:`import { Chart } from '@thamiel/ui-lite';

export default function Example() {
  return <Chart type="area" title="Interações na semana" data={[
    { label: 'Seg', value: 1280, secondary: 820 },
    { label: 'Ter', value: 1690, secondary: 1010 },
    { label: 'Qua', value: 1420, secondary: 920 },
    { label: 'Qui', value: 2130, secondary: 1320 },
    { label: 'Sex', value: 1940, secondary: 1210 },
  ]} />;
}`,
 C54:`import { useState } from 'react';
import { Calendar, type CalendarEvent } from '@thamiel/ui-lite';

export default function Example() {
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: '1', title: 'Reunião de produto', date: '2026-12-12', time: '14:00', endTime: '15:00' },
    { id: '2', title: 'Planejamento', date: '2026-12-16', endDate: '2026-12-17' },
  ]);
  return <Calendar initialDate="2026-12-12" events={events} onChange={setEvents} />;
}`,
 C55:`import { useState } from 'react';
import { Kanban, type KanbanCard } from '@thamiel/ui-lite';

export default function Example() {
  const [cards, setCards] = useState<KanbanCard[]>([
    { id: '1', columnId: 'todo', title: 'Preparar campanha', tag: 'Marketing', assignee: 'Marina Costa' },
    { id: '2', columnId: 'doing', title: 'Revisar conteúdo', description: 'Conferir os textos finais.' },
  ]);
  return <Kanban cards={cards} onChange={setCards} columns={[
    { id: 'todo', title: 'A fazer' },
    { id: 'doing', title: 'Em andamento', limit: 3 },
    { id: 'done', title: 'Concluído' },
  ]} />;
}`,
 C56:`import { JSONViewer } from '@thamiel/ui-lite';

export default function Example() {
  return <JSONViewer title="Resposta da API" value={{
    id: 'contact_01',
    name: 'Marina Costa',
    active: true,
    tags: ['cliente', 'newsletter'],
    organization: { name: 'Estúdio Aurora', plan: 'Profissional' },
  }} />;
}`,
 C57:`import { CodeBlock } from '@thamiel/ui-lite';

export default function Example() {
  return <CodeBlock
    title="config.ts"
    language="typescript"
    code={'const theme = "citrus";\\nconst density = "comfortable";'}
  />;
}`,
 C58:`import { Image } from '@thamiel/ui-lite';

export default function Example() {
  // Forneça um arquivo da sua aplicação. Falhas exibem o fallback.
  return <Image src="/images/produto.webp"
    alt="Visão geral da plataforma com indicadores e lista de contatos"
    aspectRatio="16/9"
    caption="Uma interface consistente em todos os projetos."
  />;
}`,
 C59:`import { Carousel } from '@thamiel/ui-lite';

export default function Example() {
  return <Carousel label="Benefícios da plataforma">
    <article style={{ padding: 32, background: 'var(--th-brand-soft)' }}>
      <h2>Uma base consistente</h2><p>Componentes compartilhados entre os projetos.</p>
    </article>
    <article style={{ padding: 32, background: 'var(--th-surface-alt)' }}>
      <h2>Sua identidade em um só lugar</h2><p>Troque o tema e preserve a composição.</p>
    </article>
  </Carousel>;
}`,
 C60:`import { VideoPlayer } from '@thamiel/ui-lite';

export default function Example() {
  // Os caminhos abaixo existem no showcase; forneça os ativos do seu projeto.
  return <VideoPlayer src="/demo-video.webm"
    caption="Vídeo demonstrativo da plataforma"
    tracks={[{ src: '/demo-captions.vtt', label: 'Português', srcLang: 'pt-BR' }]}
  />;
}`,
 C61:`import { AudioPlayer } from '@thamiel/ui-lite';

export default function Example() {
  return <AudioPlayer src="/demo-audio.wav"
    title="Áudio de demonstração"
    transcript="Som sintético para testar os controles. Este arquivo não contém fala."
  />;
}`,
 C62:`import { PDFViewer } from '@thamiel/ui-lite';

export default function Example() {
  return <PDFViewer src="/demo.pdf"
    title="Relatório demonstrativo"
    initialPage={1}
  />;
}`,
 C63:`import { useState } from 'react';
import { RichTextEditor } from '@thamiel/ui-lite';

export default function Example() {
  const [html, setHtml] = useState('<h2>Olá, Marina!</h2><p>Temos novidades para você.</p>');
  return <RichTextEditor label="Conteúdo da mensagem" value={html} onChange={setHtml} />;
}`,
 C64:`import { DiffViewer } from '@thamiel/ui-lite';

export default function Example() {
  return <DiffViewer mode="split"
    before={'tema: citrus\\nregistros: 10\\nnotificações: não'}
    after={'tema: oceano\\nregistros: 25\\nnotificações: sim'}
  />;
}`,
 C65:`import { useState } from 'react';
import { FilterBuilder, evaluateFilter, type FilterGroup } from '@thamiel/ui-lite';

const initial: FilterGroup = {
  id: 'root', condition: 'and', rules: [
    { id: 'r1', field: 'score', operator: 'greater', value: '70' },
  ],
};
const contacts = [{ name: 'Marina', score: 85 }, { name: 'Lucas', score: 60 }];

export default function Example() {
  const [draft, setDraft] = useState(initial);
  const [applied, setApplied] = useState(initial);
  const matches = contacts.filter(contact => evaluateFilter(applied, contact));
  return <>
    <FilterBuilder value={draft} onChange={setDraft} onApply={setApplied}
      fields={[{ key: 'name', label: 'Nome' }, { key: 'score', label: 'Pontuação', type: 'number' }]}
    />
    <p>{matches.length} contatos encontrados</p>
  </>;
}`,
 C66:`import { useState } from 'react';
import { WorkflowCanvas, type WorkflowData } from '@thamiel/ui-lite';

export default function Example() {
  const [flow, setFlow] = useState<WorkflowData>({
    nodes: [
      { id: 'start', type: 'input', position: { x: 180, y: 40 }, data: { label: 'Contato cadastrado' } },
      { id: 'end', type: 'output', position: { x: 180, y: 180 }, data: { label: 'Concluir jornada' } },
    ],
    edges: [{ id: 'e1', source: 'start', target: 'end' }],
  });
  return <WorkflowCanvas value={flow} onChange={setFlow} />;
}`,
 C67:`import { ResizablePanels } from '@thamiel/ui-lite';

export default function Example() {
  return <ResizablePanels initialSize={35} minSize={20} maxSize={70}
    left={<nav aria-label="Pastas"><h3>Biblioteca</h3><p>Documentos e imagens</p></nav>}
    right={<article><h2>Área de conteúdo</h2><p>Arraste o divisor ou use as setas do teclado.</p></article>}
  />;
}`,
 C68:`import { useState } from 'react';
import { FileExplorer, type ExplorerItem } from '@thamiel/ui-lite';

export default function Example() {
  const [items, setItems] = useState<ExplorerItem[]>([
    { id: 'folder', name: 'Relatórios', kind: 'folder' },
    { id: 'report', name: 'Resultado.pdf', kind: 'document', parentId: 'folder', url: '/demo.pdf', size: 91279 },
  ]);
  return <FileExplorer items={items} onChange={setItems} />;
}`,
 C69:`import { useState } from 'react';
import { CodeEditor } from '@thamiel/ui-lite';

export default function Example() {
  const [code, setCode] = useState('{\\n  "theme": "citrus",\\n  "active": true\\n}');
  return <CodeEditor language="json" label="Configuração do tema"
    value={code} onChange={setCode} height="280px"
  />;
}`,
 C70:`import { useState } from 'react';
import { MarkdownEditor } from '@thamiel/ui-lite';

export default function Example() {
  const [markdown, setMarkdown] = useState('# Uma base para criar melhor\\n\\n**Consistência** em cada projeto.');
  return <MarkdownEditor label="Documentação do produto" value={markdown} onChange={setMarkdown} />;
}`,
};
