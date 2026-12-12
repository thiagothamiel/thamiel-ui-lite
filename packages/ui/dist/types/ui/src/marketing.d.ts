import React, { type ReactNode } from 'react';
import './marketing.css';
export type MarketingAction = {
    label: string;
    onClick: () => void;
};
export declare function MarketingHeader({ variant, brand, onStart }: {
    variant?: 'simple' | 'mega';
    brand?: ReactNode;
    onStart?: () => void;
}): React.JSX.Element;
export declare function MarketingSection({ eyebrow, title, description, children, align, className }: {
    eyebrow?: string;
    title?: string;
    description?: string;
    children?: ReactNode;
    align?: 'center' | 'left';
    className?: string;
}): React.JSX.Element;
export declare function ProductScene({ variant, className }: {
    variant?: 'campaigns' | 'contacts' | 'automation' | 'inbox' | 'reports' | 'forms';
    className?: string;
}): React.JSX.Element;
export declare function Hero({ variant, title, description, primary, secondary, media, videoSrc, videoPoster }: {
    variant?: 'product' | 'editorial' | 'image' | 'video' | 'form';
    title?: ReactNode;
    description?: string;
    primary?: MarketingAction;
    secondary?: MarketingAction;
    media?: ReactNode;
    videoSrc?: string;
    videoPoster?: string;
}): React.JSX.Element;
export declare function BrandStrip({ brands, variant }: {
    brands?: string[];
    variant?: 'strip' | 'grid';
}): React.JSX.Element;
export type FeatureItem = {
    title: string;
    description: string;
    icon?: string;
    illustration?: 'mail' | 'contacts' | 'data' | 'files' | 'automation' | 'integrations' | 'forms' | 'team' | 'security' | 'usage' | 'reports' | 'start';
    action?: () => void;
};
export declare function Benefits({ items, variant }: {
    items?: FeatureItem[];
    variant?: 'grid' | 'editorial';
}): React.JSX.Element;
export declare function FeatureSection({ reverse, title, description, eyebrow, variant, children }: {
    reverse?: boolean;
    title?: string;
    description?: string;
    eyebrow?: string;
    variant?: 'contacts' | 'campaigns' | 'automation' | 'inbox' | 'reports' | 'forms';
    children?: ReactNode;
}): React.JSX.Element;
export declare function Comparison({ labels, rows }: {
    labels?: [string, string];
    rows?: {
        title: string;
        before: string;
        after: string;
    }[];
}): React.JSX.Element;
export declare function HowItWorks({ items }: {
    items?: FeatureItem[];
}): React.JSX.Element;
export declare function Results({ items }: {
    items?: {
        value: string;
        label: string;
        context?: string;
    }[];
}): React.JSX.Element;
export declare function ProductShowcase({ variant }: {
    variant?: 'campaigns' | 'contacts' | 'automation' | 'inbox' | 'reports' | 'forms';
}): React.JSX.Element;
export declare const demoPlans: ({
    id: string;
    name: string;
    price: number;
    description: string;
    features: string[];
    featured?: undefined;
} | {
    id: string;
    name: string;
    price: number;
    description: string;
    features: string[];
    featured: boolean;
})[];
export declare function Pricing({ onSelect, compact }: {
    onSelect?: (id: string) => void;
    compact?: boolean;
}): React.JSX.Element;
export declare function PlanComparison(): React.JSX.Element;
export declare function Testimonial({ quote, author, role, videoSrc }: {
    quote?: string;
    author?: string;
    role?: string;
    videoSrc?: string;
}): React.JSX.Element;
export declare const demoArticles: ({
    id: string;
    category: string;
    title: string;
    excerpt: string;
    time: string;
    illustration: "contacts";
} | {
    id: string;
    category: string;
    title: string;
    excerpt: string;
    time: string;
    illustration: "automation";
} | {
    id: string;
    category: string;
    title: string;
    excerpt: string;
    time: string;
    illustration: "mail";
} | {
    id: string;
    category: string;
    title: string;
    excerpt: string;
    time: string;
    illustration: "reports";
} | {
    id: string;
    category: string;
    title: string;
    excerpt: string;
    time: string;
    illustration: "team";
} | {
    id: string;
    category: string;
    title: string;
    excerpt: string;
    time: string;
    illustration: "forms";
})[];
export declare function CaseStudies(): React.JSX.Element;
export declare const integrationItems: {
    id: string;
    name: string;
    category: string;
    icon: string;
    description: string;
}[];
export declare function IntegrationCatalog({ compact }: {
    compact?: boolean;
}): React.JSX.Element;
export declare const faqItems: {
    question: string;
    answer: string;
}[];
export declare function FAQ({ items }: {
    items?: {
        question: string;
        answer: string;
    }[];
}): React.JSX.Element;
export declare function CallToAction({ title, description, action, variant }: {
    title?: string;
    description?: string;
    action?: MarketingAction;
    variant?: 'simple' | 'illustrated';
}): React.JSX.Element;
export declare function LeadForm({ compact, title, onSubmit }: {
    compact?: boolean;
    title?: string;
    onSubmit?: (data: {
        name: string;
        email: string;
        company: string;
    }) => void;
}): React.JSX.Element;
export declare function Newsletter({ variant }: {
    variant?: 'compact' | 'editorial';
}): React.JSX.Element;
export declare function ArticleGrid({ compact }: {
    compact?: boolean;
}): React.JSX.Element;
export declare function EditorialArticle({ articleId }: {
    articleId?: string;
}): React.JSX.Element;
export declare function AnnouncementBar({ message, onAction }: {
    message?: string;
    onAction?: () => void;
}): React.JSX.Element;
export declare function CompanyTeam(): React.JSX.Element;
export declare function ContactSection({ channels, location }: {
    channels?: {
        label: string;
        value: string;
    }[];
    location?: string;
}): React.JSX.Element;
export declare function MarketingFooter({ variant }: {
    variant?: 'simple' | 'extended';
}): React.JSX.Element;
export declare function CookiePreferences({ compact }: {
    compact?: boolean;
}): React.JSX.Element;
export declare function MarketingDemo({ id }: {
    id: string;
}): React.JSX.Element;
