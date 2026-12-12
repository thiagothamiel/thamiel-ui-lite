import React, { type ReactNode } from 'react';
import './templates.css';
export declare function MarketingPage({ children, announcement }: {
    children: ReactNode;
    announcement?: boolean;
}): React.JSX.Element;
export declare function InstitutionalHome(): React.JSX.Element;
export declare function ProductLanding(): React.JSX.Element;
export declare function PricingPage(): React.JSX.Element;
export declare function PublicIntegrationsPage(): React.JSX.Element;
export declare function EditorialPortal(): React.JSX.Element;
export declare function ArticlePage(): React.JSX.Element;
export declare function TechnicalIntegrationsPage(): React.JSX.Element;
export declare function OperationsPage(): React.JSX.Element;
export declare function DeveloperPortal(): React.JSX.Element;
export declare const templateNames: Record<string, string>;
export declare function TemplateDemo({ id }: {
    id: string;
}): React.JSX.Element;
