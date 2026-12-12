import React, { type ReactNode } from 'react';
import './templates.css';
export declare function PatternFeedback({ children }: {
    children?: ReactNode;
}): React.JSX.Element | null;
export declare const campaignChannels: ({
    id: string;
    name: string;
    description: string;
    illustration: "start";
    color: string;
    premium?: undefined;
} | {
    id: string;
    name: string;
    description: string;
    illustration: "mail";
    color: string;
    premium?: undefined;
} | {
    id: string;
    name: string;
    description: string;
    illustration: "contacts";
    color: string;
    premium?: undefined;
} | {
    id: string;
    name: string;
    description: string;
    illustration: "team";
    color: string;
    premium: boolean;
} | {
    id: string;
    name: string;
    description: string;
    illustration: "reports";
    color: string;
    premium: boolean;
} | {
    id: string;
    name: string;
    description: string;
    illustration: "forms";
    color: string;
    premium?: undefined;
})[];
export declare function CampaignStart({ onChoose, title, showHeader }: {
    onChoose?: (channel: string) => void;
    title?: string;
    showHeader?: boolean;
}): React.JSX.Element;
export type CampaignRecord = {
    id: string;
    name: string;
    channel: string;
    status: string;
    audience: number;
    opens: string;
    date: string;
    [key: string]: unknown;
};
export declare const initialCampaigns: CampaignRecord[];
export declare function CampaignList({ campaigns: provided, onChange, onCreate }: {
    campaigns?: CampaignRecord[];
    onChange?: (value: CampaignRecord[]) => void;
    onCreate?: () => void;
}): React.JSX.Element;
export declare function MessageComposer({ value, onChange, onSubmit }: {
    value?: string;
    onChange?: (value: string) => void;
    onSubmit?: (value: string) => void;
}): React.JSX.Element;
export declare function CampaignEditor({ onComplete }: {
    onComplete?: (campaign: CampaignRecord) => void;
}): React.JSX.Element;
export type ContactRecord = {
    id: string;
    name: string;
    email: string;
    company: string;
    status: string;
    tags: string;
    source: string;
    date: string;
    phone: string;
    [key: string]: unknown;
};
export declare const initialContacts: ContactRecord[];
export declare function ContactList({ contacts: provided, onChange, onSelect }: {
    contacts?: ContactRecord[];
    onChange?: (contacts: ContactRecord[]) => void;
    onSelect?: (contact: ContactRecord) => void;
}): React.JSX.Element;
export declare function ContactDetail({ contact: provided, onChange }: {
    contact?: ContactRecord;
    onChange?: (contact: ContactRecord) => void;
}): React.JSX.Element;
export declare function RecordList(): React.JSX.Element;
export declare function Dashboard(): React.JSX.Element;
export declare function AuthFlow({ onSuccess }: {
    onSuccess?: () => void;
}): React.JSX.Element;
export declare function OnboardingFlow({ onComplete }: {
    onComplete?: () => void;
}): React.JSX.Element;
export declare function SettingsPanel({ onSave }: {
    onSave?: (settings: Record<string, unknown>) => void;
}): React.JSX.Element;
type TeamMember = {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
};
export declare function TeamAccess({ members: provided, onChange }: {
    members?: TeamMember[];
    onChange?: (value: TeamMember[]) => void;
}): React.JSX.Element;
export declare function BillingPanel(): React.JSX.Element;
export declare function CredentialsPanel(): React.JSX.Element;
export declare function IntegrationsPanel(): React.JSX.Element;
export declare function WebhooksPanel(): React.JSX.Element;
export declare function AuditLog(): React.JSX.Element;
export declare function NotificationCenter(): React.JSX.Element;
type ConversationMessage = {
    id: string;
    text: string;
    direction: 'in' | 'out' | 'note';
    time: string;
    attachments?: string[];
};
type DemoConversation = {
    id: string;
    name: string;
    company: string;
    email: string;
    channel: string;
    status: string;
    unread: number;
    messages: ConversationMessage[];
};
export declare function Inbox({ conversations: provided, onChange }: {
    conversations?: DemoConversation[];
    onChange?: (value: DemoConversation[]) => void;
}): React.JSX.Element;
export declare function ImportExport({ onImport }: {
    onImport?: (rows: Record<string, string>[]) => void;
}): React.JSX.Element;
export type DemoFormField = {
    id: string;
    key: string;
    type: 'text' | 'email' | 'textarea' | 'select' | 'checkbox';
    label: string;
    required: boolean;
    placeholder?: string;
    options?: string[];
};
export type DemoFormSchema = {
    version: 1;
    title: string;
    description: string;
    button: string;
    fields: DemoFormField[];
};
export declare function FormBuilder({ schema: provided, onChange }: {
    schema?: DemoFormSchema;
    onChange?: (value: DemoFormSchema) => void;
}): React.JSX.Element;
export declare function ContentLibrary(): React.JSX.Element;
export declare function AutomationPattern(): React.JSX.Element;
export declare function ReportsPanel(): React.JSX.Element;
export declare function ProcessingQueue(): React.JSX.Element;
export declare function ApiPlayground(): React.JSX.Element;
export declare function PatternDemo({ id }: {
    id: string;
}): React.JSX.Element;
export {};
