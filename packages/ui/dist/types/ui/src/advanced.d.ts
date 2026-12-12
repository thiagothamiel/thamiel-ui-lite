import React from 'react';
import './advanced.css';
export declare function downloadFile(name: string, content: string, type?: string): void;
export declare function AdvancedButton({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>): React.JSX.Element;
export interface DataColumn<T> {
    key: keyof T | string;
    label: string;
    render?: (row: T) => React.ReactNode;
    sortable?: boolean;
    width?: string;
}
export interface DataTableProps<T extends {
    id: string;
}> {
    data: T[];
    columns: DataColumn<T>[];
    title?: string;
    searchable?: boolean;
    pageSize?: number;
    onRowClick?: (row: T) => void;
    onSelectionChange?: (ids: string[]) => void;
    onDataChange?: (rows: T[]) => void;
    editable?: boolean;
    actions?: React.ReactNode;
    emptyMessage?: string;
}
export declare function DataTable<T extends {
    id: string;
}>({ data, columns, title, searchable, pageSize, onRowClick, onSelectionChange, onDataChange, editable, actions, emptyMessage }: DataTableProps<T>): React.JSX.Element;
export declare function DescriptionList({ items, columns }: {
    items: {
        label: string;
        value: React.ReactNode;
    }[];
    columns?: 1 | 2 | 3;
}): React.JSX.Element;
export interface ListItem {
    id: string;
    title: string;
    description?: string;
    meta?: React.ReactNode;
    group?: string;
    icon?: React.ReactNode;
}
export declare function List({ items, selectable, onSelect, onAction, actionLabel, maxHeight }: {
    items: ListItem[];
    selectable?: boolean;
    onSelect?: (ids: string[]) => void;
    onAction?: (item: ListItem) => void;
    actionLabel?: string;
    maxHeight?: number;
}): React.JSX.Element;
export interface TimelineItem {
    id: string;
    title: string;
    description?: string;
    time?: string;
    status?: 'success' | 'warning' | 'danger' | 'neutral';
    icon?: React.ReactNode;
}
export declare function Timeline({ items }: {
    items: TimelineItem[];
}): React.JSX.Element;
export declare function Metric({ label, value, change, trend, description, sentiment }: {
    label: string;
    value: React.ReactNode;
    change?: string | number;
    trend?: number[] | 'up' | 'down' | 'flat';
    description?: string;
    sentiment?: 'positive' | 'negative' | 'neutral';
}): React.JSX.Element;
export interface ChartDatum {
    label: string;
    value: number;
    secondary?: number;
    [key: string]: string | number | undefined;
}
export declare function Chart({ type, data, title, height, series }: {
    type?: 'line' | 'area' | 'bar' | 'stacked' | 'donut' | 'distribution';
    data: ChartDatum[];
    title?: string;
    height?: number;
    series?: {
        key: string;
        label: string;
    }[];
}): React.JSX.Element;
export interface CalendarEvent {
    id: string;
    title: string;
    date: string;
    time?: string;
    endDate?: string;
    endTime?: string;
    color?: string;
}
export declare function Calendar({ events, onChange, initialDate }: {
    events?: CalendarEvent[];
    onChange?: (events: CalendarEvent[]) => void;
    initialDate?: string;
}): React.JSX.Element;
export interface KanbanColumn {
    id: string;
    title: string;
    limit?: number;
}
export interface KanbanCard {
    id: string;
    columnId: string;
    title: string;
    description?: string;
    tag?: string;
    assignee?: string;
}
export declare function Kanban({ columns, cards, onChange }: {
    columns?: KanbanColumn[];
    cards?: KanbanCard[];
    onChange?: (cards: KanbanCard[]) => void;
}): React.JSX.Element;
export declare function JSONViewer({ value, title }: {
    value: unknown;
    title?: string;
}): React.JSX.Element;
export declare function CodeBlock({ code, language, title, wrap: initialWrap }: {
    code: string;
    language?: string;
    title?: string;
    wrap?: boolean;
}): React.JSX.Element;
export declare function Image({ src, alt, caption, aspectRatio, className, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & {
    caption?: string;
    aspectRatio?: string;
}): React.JSX.Element;
export declare function Carousel({ slides, children, label }: {
    slides?: {
        src: string;
        alt: string;
        caption?: string;
    }[];
    children?: React.ReactNode;
    label?: string;
}): React.JSX.Element;
export declare function VideoPlayer({ src, poster, caption, tracks }: {
    src?: string;
    poster?: string;
    caption?: string;
    tracks?: {
        src: string;
        label: string;
        srcLang: string;
    }[];
}): React.JSX.Element;
export declare function AudioPlayer({ src, title, transcript }: {
    src?: string;
    title?: string;
    transcript?: string;
}): React.JSX.Element;
export interface PDFViewerProps {
    src?: string;
    title?: string;
    initialPage?: number;
    workerSrc?: string;
}
export declare function PDFViewer(props: PDFViewerProps): React.JSX.Element;
export interface RichTextEditorProps {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    label?: string;
}
export interface CodeEditorProps {
    value?: string;
    onChange?: (value: string) => void;
    language?: 'json' | 'javascript' | 'typescript' | 'css' | 'text';
    height?: string;
    readOnly?: boolean;
    label?: string;
}
export interface MarkdownEditorProps {
    value?: string;
    onChange?: (value: string) => void;
    label?: string;
}
export declare function RichTextEditor(props: RichTextEditorProps): React.JSX.Element;
export declare function CodeEditor(props: CodeEditorProps): React.JSX.Element;
export declare function MarkdownEditor(props: MarkdownEditorProps): React.JSX.Element;
export declare function DiffViewer({ before, after, mode: initialMode }: {
    before: string;
    after: string;
    mode?: 'split' | 'unified';
}): React.JSX.Element;
export interface FilterRule {
    id: string;
    field: string;
    operator: 'contains' | 'equals' | 'notEquals' | 'greater' | 'less' | 'empty';
    value: string;
}
export interface FilterGroup {
    id: string;
    condition: 'and' | 'or';
    rules: (FilterRule | FilterGroup)[];
}
export interface FilterField {
    key: string;
    label: string;
    type?: 'text' | 'number' | 'date';
}
export declare function evaluateFilter(group: FilterGroup, row: Record<string, unknown>): boolean;
export declare function FilterBuilder({ value, onChange, fields, onApply }: {
    value?: FilterGroup;
    onChange?: (value: FilterGroup) => void;
    fields?: FilterField[];
    onApply?: (value: FilterGroup) => void;
}): React.JSX.Element;
export interface WorkflowNode {
    id: string;
    type?: string;
    position: {
        x: number;
        y: number;
    };
    data: {
        label: string;
        [key: string]: unknown;
    };
}
export interface WorkflowEdge {
    id: string;
    source: string;
    target: string;
    label?: string;
}
export interface WorkflowData {
    nodes: WorkflowNode[];
    edges: WorkflowEdge[];
}
export interface WorkflowCanvasProps {
    value?: WorkflowData;
    onChange?: (value: WorkflowData) => void;
}
export declare function WorkflowCanvas(props: WorkflowCanvasProps): React.JSX.Element;
export declare function ResizablePanels({ left, right, initialSize, minSize, maxSize }: {
    left: React.ReactNode;
    right: React.ReactNode;
    initialSize?: number;
    minSize?: number;
    maxSize?: number;
}): React.JSX.Element;
export interface ExplorerItem {
    id: string;
    name: string;
    kind: 'folder' | 'image' | 'document' | 'video' | 'audio';
    parentId?: string | null;
    size?: number;
    modified?: string;
    url?: string;
}
export declare function FileExplorer({ items, onChange }: {
    items?: ExplorerItem[];
    onChange?: (items: ExplorerItem[]) => void;
}): React.JSX.Element;
