/** Copyable TSX examples using the same public components as the live catalogue. */
function example(imports: string, body: string, hooks = '') {
  return `'use client';\n\n${hooks ? `import { ${hooks} } from 'react';\n` : ''}import { ${imports} } from '@thamiel/ui-lite';\n\nexport default function Example() {\n${body}\n}\n`;
}

export const coreSnippets: Record<string, string> = {
  C01: example('Typography', `  return <div>
    <Typography as="h1" variant="display">Boas ideias. Grandes conversas.</Typography>
    <Typography variant="body">Organize sua operação com clareza.</Typography>
    <Typography variant="caption">Atualizado agora</Typography>
  </div>;`),
  C02: example('Icon', `  return <div style={{ display: 'flex', gap: 16 }}>
    <Icon name="mail" size={24} label="E-mail" />
    <Icon name="users" size={24} label="Contatos" />
    <Icon name="arrow-right" size={20} />
  </div>;`),
  C03: example('Button, Badge, Icon', `  const [count, setCount] = useState(0);
  return <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <Button icon={<Icon name="plus" size={16} />} onClick={() => setCount(count + 1)}>Adicionar item</Button>
    <Button variant="secondary" disabled={count === 0} onClick={() => setCount(0)}>Limpar</Button>
    <Badge>{count} itens</Badge>
  </div>;`, 'useState'),
  C04: example('Link', `  return <div>
    <Link href="#link-example">Ver conteúdo</Link>
    <p id="link-example">Esta é a seção de destino.</p>
    <Link href="https://www.brevo.com/" external>Referência visual</Link>
  </div>;`),
  C05: example('Badge', `  return <div style={{ display: 'flex', gap: 8 }}>
    <Badge tone="success" dot>Ativo</Badge>
    <Badge tone="warning">Em revisão</Badge>
    <Badge tone="danger">Falha</Badge>
    <Badge tone="brand">PRO</Badge>
  </div>;`),
  C06: example('Avatar, AvatarGroup', `  return <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
    <Avatar name="Ana Oliveira" size="lg" />
    <AvatarGroup max={2} people={[
      { name: 'Ana Oliveira' }, { name: 'Bruno Costa' }, { name: 'Carla Martins' },
    ]} />
  </div>;`),
  C07: example('Card, Button, Icon', `  const [selected, setSelected] = useState(false);
  return <Card selected={selected}>
    <Icon name="mail" size={28} />
    <h2>Campanhas de e-mail</h2>
    <p>Crie conversas que aproximam sua marca das pessoas.</p>
    <Button onClick={() => setSelected(!selected)}>{selected ? 'Selecionado' : 'Selecionar canal'}</Button>
  </Card>;`, 'useState'),
  C08: example('Divider', `  return <div>
    <p>Dados da organização</p>
    <Divider />
    <p>Preferências de comunicação</p>
    <Divider label="ou continue com" />
    <div style={{ display: 'flex', alignItems: 'center' }}>E-mail<Divider vertical />WhatsApp</div>
  </div>;`),
  C09: example('Breadcrumb', `  const [section, setSection] = useState('Ana Oliveira');
  return <div>
    <Breadcrumb items={[
      { label: 'Início', onClick: () => setSection('Início') },
      { label: 'Contatos', onClick: () => setSection('Contatos') },
      { label: 'Ana Oliveira' },
    ]} />
    <p aria-live="polite">Seção selecionada: {section}</p>
  </div>;`, 'useState'),
  C10: example('Tabs', `  return <Tabs label="Detalhes do contato" items={[
    { value: 'overview', label: 'Visão geral', content: <p>Dados principais do contato.</p> },
    { value: 'history', label: 'Histórico', count: 8, content: <p>Atividades recentes.</p> },
    { value: 'notes', label: 'Notas', content: <p>Observações da sua equipe.</p> },
  ]} />;`),
  C11: example('SegmentedControl, Icon', `  const [view, setView] = useState('list');
  return <div>
    <SegmentedControl label="Formato" value={view} onValueChange={setView} options={[
      { value: 'list', label: 'Lista', icon: <Icon name="list" size={16} /> },
      { value: 'grid', label: 'Grade', icon: <Icon name="grid" size={16} /> },
    ]} />
    <p aria-live="polite">Visualização atual: {view === 'list' ? 'Lista' : 'Grade'}</p>
  </div>;`, 'useState'),
  C12: example('Pagination', `  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const contacts = Array.from({ length: 48 }, (_, index) => 'Contato ' + (index + 1));
  const visible = contacts.slice((page - 1) * pageSize, page * pageSize);
  return <div>
    <ul>{visible.map(name => <li key={name}>{name}</li>)}</ul>
    <Pagination page={page} total={contacts.length} pageSize={pageSize}
      onPageChange={setPage} onPageSizeChange={setPageSize} />
  </div>;`, 'useState'),
  C13: example('Menu, Button, Icon', `  const [result, setResult] = useState('');
  return <div>
    <Menu trigger={<Button variant="secondary">Ações<Icon name="chevron-down" size={16} /></Button>}
      items={[
        { label: 'Editar', icon: <Icon name="pencil" />, onSelect: () => setResult('Edição selecionada') },
        { label: 'Exportar', children: [
          { label: 'CSV', onSelect: () => setResult('Formato CSV selecionado') },
          { label: 'JSON', onSelect: () => setResult('Formato JSON selecionado') },
        ] },
        { label: 'Excluir', danger: true, separator: true, onSelect: () => setResult('Exclusão demonstrativa') },
      ]} />
    <p aria-live="polite">{result}</p>
  </div>;`, 'useState'),
  C14: example('CommandPalette, Button, Icon', `  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return <>
    <Button variant="secondary" onClick={() => setOpen(true)} icon={<Icon name="search" />}>Buscar ações</Button>
    <CommandPalette open={open} onOpenChange={setOpen} items={[
      { id: 'contacts', label: 'Abrir contatos', group: 'Páginas', onSelect: () => setResult('Contatos') },
      { id: 'create', label: 'Criar campanha', group: 'Ações', onSelect: () => setResult('Nova campanha') },
    ]} />
    <p aria-live="polite">{result}</p>
  </>;`, 'useState'),
  C15: example('Stepper, Button', `  const [step, setStep] = useState(0);
  const steps = [{ title: 'Dados' }, { title: 'Conteúdo' }, { title: 'Revisão' }];
  return <div>
    <Stepper steps={steps} current={step} onStepChange={setStep} />
    <p>Etapa atual: {steps[step].title}</p>
    <Button disabled={step === 2} onClick={() => setStep(step + 1)}>Continuar</Button>
  </div>;`, 'useState'),
  C16: example('TreeView', `  const [selected, setSelected] = useState('campaigns');
  return <div>
    <TreeView label="Conteúdo" value={selected} onValueChange={setSelected}
      defaultExpanded={['campaigns']} nodes={[
        { id: 'campaigns', label: 'Campanhas', children: [
          { id: 'welcome', label: 'Boas-vindas.html' }, { id: 'news', label: 'Novidades.html' },
        ] },
        { id: 'guide', label: 'Guia de marca.pdf' },
      ]} />
    <p aria-live="polite">Selecionado: {selected}</p>
  </div>;`, 'useState'),
  C17: example('Form, TextField, Button, Alert', `  const [result, setResult] = useState('');
  return <>
    <Form validate={(values): Record<string, string> => String(values.name ?? '').trim().length < 3
      ? { name: 'Informe pelo menos três caracteres.' } : {}}
      onSubmit={values => setResult('Cadastro local: ' + String(values.name))}>
      <TextField label="Nome" name="name" required />
      <TextField label="E-mail" name="email" type="email" required />
      <Button type="submit">Salvar</Button>
    </Form>
    {result && <Alert tone="success">{result}</Alert>}
  </>;`, 'useState'),
  C18: example('TextField', `  const [phone, setPhone] = useState('');
  return <div style={{ display: 'grid', gap: 16 }}>
    <TextField label="Telefone" value={phone} onChange={event => setPhone(event.target.value)}
      mask="phone" inputMode="tel" placeholder="(11) 99999-9999" hint="Formato brasileiro, até 11 dígitos." />
    <TextField label="CPF" mask="cpf" inputMode="numeric" placeholder="000.000.000-00" />
    <TextField label="Senha" type="password" autoComplete="new-password" />
  </div>;`, 'useState'),
  C19: example('TextArea', `  const [message, setMessage] = useState('');
  return <TextArea label="Sua mensagem" value={message} onChange={event => setMessage(event.target.value)}
    placeholder="O que você gostaria de compartilhar?" maxLength={280} showCount autoGrow />;`, 'useState'),
  C20: example('NumberInput', `  const [quantity, setQuantity] = useState(100);
  return <NumberInput label="Quantidade de contatos" value={quantity} onValueChange={setQuantity}
    min={0} max={1000} step={10} hint="Limite de 1.000 contatos por lote." />;`, 'useState'),
  C21: example('Select', `  const [channel, setChannel] = useState('email');
  return <Select label="Canal" value={channel} onChange={event => setChannel(event.target.value)} options={[
    { value: 'email', label: 'E-mail', group: 'Mensagens' },
    { value: 'sms', label: 'SMS', group: 'Mensagens' },
    { value: 'push', label: 'Push', group: 'Em breve', disabled: true },
  ]} />;`, 'useState'),
  C22: example('Combobox', `  const [selected, setSelected] = useState<string[]>(['ana']);
  return <Combobox label="Pessoas da equipe" multiple value={selected}
    onValueChange={next => setSelected(Array.isArray(next) ? next : [next])}
    options={[
      { value: 'ana', label: 'Ana Oliveira' }, { value: 'bruno', label: 'Bruno Costa' },
      { value: 'carla', label: 'Carla Martins' },
    ]} />;`, 'useState'),
  C23: example('Checkbox', `  const [checked, setChecked] = useState(false);
  return <Checkbox label="Receber resumo semanal" description="Uma visão dos resultados toda segunda-feira."
    checked={checked} onChange={event => setChecked(event.target.checked)} />;`, 'useState'),
  C24: example('RadioGroup', `  const [type, setType] = useState('regular');
  return <RadioGroup label="Tipo de campanha" cards value={type} onValueChange={setType} options={[
    { value: 'regular', label: 'Regular', description: 'Uma mensagem para o público escolhido.' },
    { value: 'ab', label: 'Teste A/B', description: 'Compare duas versões.' },
  ]} />;`, 'useState'),
  C25: example('Switch', `  const [enabled, setEnabled] = useState(true);
  return <Switch label="Notificações por e-mail" description="Receba avisos sobre campanhas e sua conta."
    checked={enabled} onCheckedChange={setEnabled} />;`, 'useState'),
  C26: example('Slider', `  const [range, setRange] = useState<number | [number, number]>([200, 800]);
  return <Slider label="Faixa de orçamento" value={range} onValueChange={setRange}
    min={0} max={1000} step={50} marks={[0, 500, 1000]} formatValue={value => 'R$ ' + value} />;`, 'useState'),
  C27: example('DatePicker', `  const [start, setStart] = useState('2026-12-12');
  const [end, setEnd] = useState('2026-12-20');
  return <DatePicker label="Período" range value={start} onValueChange={setStart}
    endValue={end} onEndValueChange={setEnd} min="2026-12-01" max="2027-12-31" />;`, 'useState'),
  C28: example('TimePicker', `  const [time, setTime] = useState('09:30');
  return <TimePicker label="Horário do envio" value={time} onValueChange={setTime}
    timezone="America/Sao_Paulo" min="08:00" max="18:00" step={900} />;`, 'useState'),
  C29: example('TagInput', `  const [tags, setTags] = useState(['Clientes ativos']);
  return <TagInput label="Marcadores" value={tags} onValueChange={setTags} max={6}
    suggestions={['Clientes ativos', 'Novos contatos', 'Eventos']}
    validate={tag => tag.length < 3 ? 'Use pelo menos três caracteres.' : undefined} />;`, 'useState'),
  C30: example('FileUpload', `  const [files, setFiles] = useState<File[]>([]);
  return <div>
    <FileUpload label="Arquivos da campanha" files={files} onFilesChange={setFiles}
      accept="image/*,.pdf,.csv" multiple maxFiles={5} maxSizeMB={5} />
    <p>{files.length} arquivo(s) selecionado(s) localmente. Nenhum envio foi realizado.</p>
  </div>;`, 'useState'),
  C31: example('OTPInput, Alert', `  const [code, setCode] = useState('');
  const [complete, setComplete] = useState(false);
  return <div>
    <OTPInput label="Código de verificação" length={6} value={code}
      onValueChange={next => { setCode(next); setComplete(false); }} onComplete={() => setComplete(true)} />
    {complete && <Alert tone="success">Código completo. Conecte a verificação à sua API.</Alert>}
  </div>;`, 'useState'),
  C32: example('ColorPicker', `  const [color, setColor] = useState('#6358de');
  return <ColorPicker label="Cor da campanha" value={color} onValueChange={setColor}
    swatches={['#6358de', '#17734d', '#1d4ed8', '#be185d', '#1b1b1b']} />;`, 'useState'),
  C33: example('Rating', `  const [rating, setRating] = useState(4);
  return <div>
    <Rating label="Como foi a experiência?" value={rating} onValueChange={setRating} />
    <p aria-live="polite">Sua avaliação: {rating} de 5.</p>
  </div>;`, 'useState'),
  C34: example('TransferList', `  const [selected, setSelected] = useState(['ana']);
  return <TransferList value={selected} onValueChange={setSelected} labels={['Equipe', 'Participantes']}
    options={[
      { value: 'ana', label: 'Ana Oliveira' }, { value: 'bruno', label: 'Bruno Costa' },
      { value: 'carla', label: 'Carla Martins' }, { value: 'daniel', label: 'Daniel Lima' },
    ]} />;`, 'useState'),
  C35: example('InlineEdit', `  const [name, setName] = useState('Campanha de boas-vindas');
  return <InlineEdit label="Nome da campanha" value={name} onSave={setName}
    validate={next => next.trim().length < 3 ? 'Use pelo menos três caracteres.' : undefined} />;`, 'useState'),
  C36: example('Alert, Button', `  const [visible, setVisible] = useState(true);
  return visible
    ? <Alert title="Domínio configurado" tone="success" onClose={() => setVisible(false)}>
        As informações desta demonstração foram verificadas.
      </Alert>
    : <Button variant="secondary" onClick={() => setVisible(true)}>Mostrar aviso</Button>;`, 'useState'),
  C37: example('Toast, Button', `  const [open, setOpen] = useState(false);
  const [removed, setRemoved] = useState(false);
  return <>
    <Button variant="secondary" onClick={() => { setRemoved(true); setOpen(true); }}>Remover item local</Button>
    <p>{removed ? 'Item removido' : 'Item na lista'}</p>
    <Toast open={open} onOpenChange={setOpen} title="Item removido" duration={5000}
      action={{ label: 'Desfazer', onClick: () => setRemoved(false) }} />
  </>;`, 'useState'),
  C38: example('Tooltip, Button, Icon', `  const [copied, setCopied] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText('campaign_demo_001'); setCopied(true); }
    catch { setCopied(false); }
  }
  return <div>
    <Tooltip content="Copiar o identificador da campanha">
      <Button variant="secondary" aria-label="Copiar identificador" icon={<Icon name="copy" />} onClick={copy} />
    </Tooltip>
    <p aria-live="polite">{copied ? 'Identificador copiado.' : 'campaign_demo_001'}</p>
  </div>;`, 'useState'),
  C39: example('Popover, Button, Select', `  const [status, setStatus] = useState('all');
  return <Popover title="Filtrar contatos" trigger={<Button variant="secondary">Filtros</Button>}>
    <Select label="Status" value={status} onChange={event => setStatus(event.target.value)} options={[
      { value: 'all', label: 'Todos' }, { value: 'active', label: 'Ativos' },
      { value: 'inactive', label: 'Inativos' },
    ]} />
  </Popover>;`, 'useState'),
  C40: example('Dialog, Button, TextField', `  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [saved, setSaved] = useState('');
  return <>
    <Button onClick={() => setOpen(true)}>Criar lista</Button>
    <Dialog open={open} onOpenChange={setOpen} title="Nova lista" description="Escolha um nome para sua equipe."
      footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancelar</Button>
        <Button disabled={!name.trim()} onClick={() => { setSaved(name); setOpen(false); }}>Criar</Button></>}>
      <TextField label="Nome da lista" value={name} onChange={event => setName(event.target.value)} />
    </Dialog>
    {saved && <p aria-live="polite">Lista local criada: {saved}</p>}
  </>;`, 'useState'),
  C41: example('Drawer, Button, Checkbox', `  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState(true);
  return <>
    <Button variant="secondary" onClick={() => setOpen(true)}>Configurar colunas</Button>
    <Drawer open={open} onOpenChange={setOpen} title="Colunas da lista"
      description="Escolha as informações que deseja consultar."
      footer={<Button onClick={() => setOpen(false)}>Concluir</Button>}>
      <Checkbox label="Nome" defaultChecked disabled />
      <Checkbox label="E-mail" checked={email} onChange={event => setEmail(event.target.checked)} />
    </Drawer>
  </>;`, 'useState'),
  C42: example('Progress, Button', `  const [progress, setProgress] = useState(30);
  return <div style={{ display: 'grid', gap: 16 }}>
    <Progress label="Processamento demonstrativo" value={progress} tone={progress === 100 ? 'success' : 'brand'} />
    <Button disabled={progress === 100} onClick={() => setProgress(Math.min(100, progress + 10))}>Avançar</Button>
    <Progress label="Aguardando resposta…" />
  </div>;`, 'useState'),
  C43: example('Spinner', `  return <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <Spinner size={24} label="Carregando prévia" />
    <span>Preparando a prévia da campanha.</span>
  </div>;`),
  C44: example('Skeleton, Card', `  return <Card aria-busy="true" aria-label="Carregando contato">
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Skeleton circle width={44} height={44} />
      <div style={{ display: 'grid', gap: 8, flex: 1 }}>
        <Skeleton width="70%" height={16} />
        <Skeleton width="45%" height={12} />
      </div>
    </div>
  </Card>;`),
  C45: example('EmptyState, Button, Icon, Card', `  const [created, setCreated] = useState(false);
  return created ? <Card>Primeira campanha criada localmente.</Card> : <EmptyState
    title="Sua primeira campanha começa aqui." description="Escolha uma boa ideia e prepare sua mensagem."
    icon={<Icon name="mail" size={34} />}
    action={<Button onClick={() => setCreated(true)}>Criar campanha</Button>} />;`, 'useState'),
  C46: example('GuidedTour, Button, Card', `  const [open, setOpen] = useState(false);
  return <div>
    <Button onClick={() => setOpen(true)}>Conhecer esta área</Button>
    <Card id="tour-contacts"><h2>Contatos</h2><p>As pessoas da sua operação.</p></Card>
    <Card id="tour-campaigns"><h2>Campanhas</h2><p>Uma boa mensagem faz a diferença.</p></Card>
    <GuidedTour open={open} onOpenChange={setOpen} steps={[
      { target: '#tour-contacts', title: 'Comece pelas pessoas', description: 'Organize seus contatos aqui.' },
      { target: '#tour-campaigns', title: 'Prepare sua mensagem', description: 'Escolha o canal e crie uma campanha.' },
    ]} />
  </div>;`, 'useState'),
  C50: example('Accordion', `  const [expanded, setExpanded] = useState<string[]>(['privacy']);
  return <Accordion multiple value={expanded}
    onValueChange={next => setExpanded(Array.isArray(next) ? next : [next])} items={[
      { id: 'privacy', title: 'Como os dados são usados?', content: <p>Consulte a política do produto consumidor.</p> },
      { id: 'access', title: 'Quem pode acessar?', content: <p>As permissões são definidas pela sua organização.</p> },
    ]} />;`, 'useState'),
};
