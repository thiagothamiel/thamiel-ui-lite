import React, { type ReactNode } from 'react';
import './layouts.css';
export declare function navigateTemplate(id: string): void;
export declare function useLocalState<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>];
export declare function downloadText(name: string, text: string, type?: string): void;
export declare function csvText(rows: Record<string, unknown>[], columns?: string[]): string;
export type AppNavItem = {
    id: string;
    label: string;
    icon?: string;
    children?: AppNavItem[];
    badge?: string;
};
export declare const defaultAppNavigation: AppNavItem[];
export declare function Brand({ compact, onClick, light }: {
    compact?: boolean;
    onClick?: () => void;
    light?: boolean;
}): React.JSX.Element;
export declare function DemoNotice({ children }: {
    children?: ReactNode;
}): React.JSX.Element;
export declare function PageHeader({ title, description, eyebrow, actions, children }: {
    title: string;
    description?: string;
    eyebrow?: string;
    actions?: ReactNode;
    children?: ReactNode;
}): React.JSX.Element;
export declare function Toolbar({ children, trailing }: {
    children: ReactNode;
    trailing?: ReactNode;
}): React.JSX.Element;
export declare function Section({ title, description, action, children, className }: {
    title?: string;
    description?: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function AppShell({ children, title, active, navigation, onNavigate, workspace, compact }: {
    children: ReactNode;
    title?: string;
    active?: string;
    navigation?: AppNavItem[];
    onNavigate?: (id: string) => void;
    workspace?: string;
    compact?: boolean;
}): React.JSX.Element;
