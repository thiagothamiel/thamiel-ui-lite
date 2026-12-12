'use client';

import React, { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Avatar, Badge, Button, Dialog, Icon, TextField } from './core';
import './layouts.css';

export function navigateTemplate(id: string) {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('th-navigate', { detail: { type: 'templates', id } }));
}

export function useLocalState<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(initial);
  const current = useRef(value);
  useEffect(() => {
    let next = initial;
    try { const saved = window.localStorage.getItem(key); if (saved) next = JSON.parse(saved) as T; } catch { /* Keep the provided initial value if storage is unavailable. */ }
    current.current = next; setValue(next);
  }, [key]);
  const update = useCallback<React.Dispatch<React.SetStateAction<T>>>(action => {
    const next = typeof action === 'function' ? (action as (previous: T) => T)(current.current) : action;
    current.current = next;
    try { window.localStorage.setItem(key, JSON.stringify(next)); } catch { /* Local state still works without storage. */ }
    setValue(next);
  }, [key]);
  return [value, update];
}

export function downloadText(name: string, text: string, type = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a'); link.href = url; link.download = name; link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function csvText(rows: Record<string, unknown>[], columns?: string[]) {
  const keys = columns ?? Object.keys(rows[0] ?? {});
  const escape = (v: unknown) => { const raw = String(v ?? ''); const value = /^[=+@\-\t\r]/.test(raw) ? `'${raw}` : raw; return `"${value.replaceAll('"', '""')}"`; };
  return '\uFEFF' + [keys.map(escape).join(','), ...rows.map(row => keys.map(key => escape(row[key])).join(','))].join('\r\n');
}

export type AppNavItem = { id: string; label: string; icon?: string; children?: AppNavItem[]; badge?: string };
export const defaultAppNavigation: AppNavItem[] = [
  { id: 'T09', label: 'Visão geral', icon: 'house' },
  { id: 'T13', label: 'Contatos', icon: 'contact' },
  { id: 'T10', label: 'Marketing', icon: 'send', children: [
    { id: 'T10', label: 'Campanhas' }, { id: 'T15', label: 'Formulários' }, { id: 'T20', label: 'Estatísticas' }, { id: 'T11', label: 'Todas as campanhas' },
  ] },
  { id: 'T18', label: 'Automações', icon: 'workflow' },
  { id: 'T17', label: 'Conversas', icon: 'message-circle', badge: '3' },
  { id: 'T16', label: 'Biblioteca', icon: 'folder' },
  { id: 'T19', label: 'Integrações', icon: 'plug' },
  { id: 'T23', label: 'Equipe', icon: 'users' },
];

export function Brand({ compact = false, onClick, light = false }: { compact?: boolean; onClick?: () => void; light?: boolean }) {
  return <button className={`th-brand ${light ? 'th-brand-light' : ''}`} onClick={onClick ?? (() => navigateTemplate('T01'))} aria-label="Thamiel UI Lite, página inicial">
    <span className="th-brand-mark" aria-hidden="true"><i /><i /><i /></span>
    {!compact && <span>thamiel<span className="th-brand-lite">UI LITE</span></span>}
  </button>;
}

export function DemoNotice({ children }: { children?: ReactNode }) {
  return <div className="th-demo-notice"><span className="th-demo-dot" />{children ?? 'Ambiente demonstrativo. Dados fictícios e ações realizadas somente neste navegador.'}</div>;
}

export function PageHeader({ title, description, eyebrow, actions, children }: { title: string; description?: string; eyebrow?: string; actions?: ReactNode; children?: ReactNode }) {
  return <header className="th-page-header"><div>{eyebrow && <p className="th-eyebrow">{eyebrow}</p>}<h1>{title}</h1>{description && <p className="th-page-description">{description}</p>}{children}</div>{actions && <div className="th-page-actions">{actions}</div>}</header>;
}

export function Toolbar({ children, trailing }: { children: ReactNode; trailing?: ReactNode }) {
  return <div className="th-toolbar"><div className="th-toolbar-start">{children}</div>{trailing && <div className="th-toolbar-end">{trailing}</div>}</div>;
}

export function Section({ title, description, action, children, className = '' }: { title?: string; description?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return <section className={`th-section ${className}`}>{(title || action) && <header className="th-section-header"><div>{title && <h2>{title}</h2>}{description && <p>{description}</p>}</div>{action}</header>}{children}</section>;
}

export function AppShell({ children, title = 'Visão geral', active = 'T09', navigation = defaultAppNavigation, onNavigate = navigateTemplate, workspace = 'Estúdio Aurora', compact = false }: {
  children: ReactNode; title?: string; active?: string; navigation?: AppNavItem[]; onNavigate?: (id: string) => void; workspace?: string; compact?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(compact);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [unread, setUnread] = useState(true);
  const [accountOpen, setAccountOpen] = useState(false);
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const measure = () => setIsNarrow((shell.clientWidth || window.innerWidth) <= 760);
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(measure);
    observer?.observe(shell);
    window.addEventListener('resize', measure);
    return () => { observer?.disconnect(); window.removeEventListener('resize', measure); };
  }, []);
  useEffect(() => { if (!isNarrow) setMobileOpen(false); }, [isNarrow]);
  const closeMobile = () => {
    setMobileOpen(false);
    window.requestAnimationFrame(() => menuTriggerRef.current?.focus());
  };
  useEffect(() => {
    const sidebar = sidebarRef.current;
    if (!isNarrow || !mobileOpen || !sidebar) return;
    const focusable = () => Array.from(sidebar.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'));
    (focusable()[0] ?? sidebar).focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); closeMobile(); return; }
      if (event.key !== 'Tab') return;
      const elements = focusable();
      const first = elements[0], last = elements[elements.length - 1];
      if (!first) { event.preventDefault(); sidebar.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    sidebar.addEventListener('keydown', handleKey);
    return () => sidebar.removeEventListener('keydown', handleKey);
  }, [isNarrow, mobileOpen]);
  useEffect(() => { const shortcut = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setMobileOpen(false); setSearchOpen(true); } }; window.addEventListener('keydown', shortcut); return () => window.removeEventListener('keydown', shortcut); }, []);
  const isCollapsed = collapsed && !isNarrow;
  const routes = [...navigation.flatMap(item => [item, ...(item.children ?? [])]), { id: 'T22', label: 'Configurações' }, { id: 'T21', label: 'Plano e consumo' }];
  const choose = (id: string) => { onNavigate(id); if (mobileOpen) closeMobile(); setSearchOpen(false); };
  return <div ref={shellRef} className={`th-app-shell ${isCollapsed ? 'th-app-collapsed' : ''} ${mobileOpen ? 'th-app-menu-open' : ''}`}>
    {mobileOpen && <button className="th-app-scrim" aria-label="Fechar navegação" tabIndex={-1} aria-hidden="true" onClick={closeMobile} />}
    <aside ref={sidebarRef} className="th-app-sidebar" aria-label="Navegação da aplicação" aria-hidden={isNarrow && !mobileOpen || undefined} inert={isNarrow && !mobileOpen} role={isNarrow && mobileOpen ? 'dialog' : undefined} aria-modal={isNarrow && mobileOpen || undefined} tabIndex={-1}>
      <div className="th-app-brand-row"><Brand compact={isCollapsed} onClick={() => choose('T09')} /><Button variant="ghost" size="sm" aria-label={isNarrow ? 'Fechar navegação' : isCollapsed ? 'Expandir menu' : 'Recolher menu'} onClick={() => isNarrow ? closeMobile() : setCollapsed(!collapsed)}><Icon name={isNarrow ? 'x' : 'panel-left'} size={17} /></Button></div>
      <nav className="th-app-nav">{navigation.map((item, index) => <div key={`${item.label}-${index}`} className="th-app-nav-group">
        <button className={`th-app-nav-item ${active === item.id && !item.children ? 'th-active' : ''}`} title={isCollapsed ? item.label : undefined} onClick={() => choose(item.id)} aria-current={active === item.id && !item.children ? 'page' : undefined}>
          <Icon name={item.icon ?? 'circle'} size={19} /><span>{item.label}</span>{item.badge && <Badge tone="brand">{item.badge}</Badge>}
        </button>
        {item.children && !isCollapsed && <div className="th-app-subnav">{item.children.map(child => <button key={child.id} className={`th-app-nav-item ${active === child.id ? 'th-active' : ''}`} aria-current={active === child.id ? 'page' : undefined} onClick={() => choose(child.id)}><span>{child.label}</span>{child.badge && <Badge>{child.badge}</Badge>}</button>)}</div>}
      </div>)}</nav>
      <div className="th-app-sidebar-bottom"><button className={`th-app-nav-item ${active === 'T22' ? 'th-active' : ''}`} title={isCollapsed ? 'Configurações' : undefined} onClick={() => choose('T22')}><Icon name="settings" size={19} /><span>Configurações</span></button><button className="th-account-switch" onClick={() => { setMobileOpen(false); setAccountOpen(true); }} aria-label={`Conta ${workspace}`}><Avatar name={workspace} size="sm" /><span>{workspace}<small>Espaço demonstrativo</small></span><Icon name="chevrons-up-down" size={15} /></button></div>
    </aside>
    <div className="th-app-main" inert={isNarrow && mobileOpen}><div className="th-app-topbar"><div className="th-app-topbar-context"><Button ref={menuTriggerRef} variant="ghost" size="sm" className="th-app-mobile-toggle" aria-label="Abrir navegação" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><Icon name="menu" size={20} /></Button><span>{title}</span></div><div className="th-app-topbar-tools"><Button variant="ghost" size="sm" aria-label="Buscar na aplicação" onClick={() => setSearchOpen(true)}><Icon name="search" size={18} /><span className="th-app-search-label">Buscar</span><kbd>⌘ K</kbd></Button><Button variant="ghost" size="sm" className="th-app-plan-action" onClick={() => choose('T21')}><Icon name="activity" size={17} />Consumo e plano</Button><Button variant="ghost" size="sm" aria-label="Central de ajuda" onClick={() => setHelpOpen(true)}><Icon name="circle-help" size={19} /></Button><Button variant="ghost" size="sm" aria-label={unread ? 'Notificações, 2 não lidas' : 'Notificações'} className="th-notification-button" onClick={() => setNotificationsOpen(true)}><Icon name="bell" size={19} />{unread && <span className="th-unread-dot" />}</Button></div></div>
      <main className="th-app-content">{children}</main>
      <div className="th-app-footnote">Thamiel UI Lite <span>•</span> Experiência de demonstração</div>
    </div>
    <Dialog open={searchOpen} onOpenChange={setSearchOpen} title="Encontrar uma página"><TextField label="Buscar na aplicação" value={search} onChange={e => setSearch(e.target.value)} placeholder="Contatos, campanhas, configurações..." /><div className="th-search-results">{routes.filter((item, i, all) => all.findIndex(x => x.id === item.id) === i).filter(item => item.label.toLowerCase().includes(search.toLowerCase())).map(item => <button key={item.id} onClick={() => choose(item.id)}><Icon name={item.icon ?? 'fileText'} size={18} /><span>{item.label}</span></button>)}</div></Dialog>
    <Dialog open={helpOpen} onOpenChange={setHelpOpen} title="Como podemos ajudar?" description="Este ambiente demonstra os padrões de uma central de ajuda."><div className="th-help-choices"><button onClick={() => { setHelpOpen(false); choose('T24'); }}><Icon name="book-open" /><span><strong>Guias e documentação</strong><small>Veja como começar e integrar sua aplicação.</small></span></button><button onClick={() => { setHelpOpen(false); choose('T17'); }}><Icon name="message-circle" /><span><strong>Conversar com a equipe</strong><small>Abra uma conversa demonstrativa.</small></span></button></div></Dialog>
    <Dialog open={notificationsOpen} onOpenChange={setNotificationsOpen} title="Suas notificações" footer={<Button variant="secondary" onClick={() => setUnread(false)}>Marcar todas como lidas</Button>}><div className="th-notification-list"><div><Badge tone={unread ? 'brand' : 'neutral'}>{unread ? 'Nova' : 'Lida'}</Badge><strong>A importação terminou</strong><p>Seus 24 contatos demonstrativos estão organizados.</p><small>Há 12 minutos</small></div><div><Badge tone={unread ? 'brand' : 'neutral'}>{unread ? 'Nova' : 'Lida'}</Badge><strong>Seu resumo está pronto</strong><p>Confira os indicadores da sua operação de exemplo.</p><Button variant="ghost" size="sm" onClick={() => { setNotificationsOpen(false); choose('T20'); }}>Ver relatório </Button></div></div></Dialog>
    <Dialog open={accountOpen} onOpenChange={setAccountOpen} title="Seu espaço de trabalho"><div className="th-account-summary"><Avatar name={workspace} /><div><strong>{workspace}</strong><p>Marina Costa • Administradora</p></div><Badge tone="brand">Demo</Badge></div><Button variant="secondary" onClick={() => { setAccountOpen(false); choose('T22'); }}>Configurar organização</Button></Dialog>
  </div>;
}
