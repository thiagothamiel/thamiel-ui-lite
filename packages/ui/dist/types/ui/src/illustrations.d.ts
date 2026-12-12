export type IllustrationName = 'mail' | 'contacts' | 'data' | 'files' | 'automation' | 'integrations' | 'forms' | 'team' | 'security' | 'usage' | 'reports' | 'start';
export declare const illustrationNames: IllustrationName[];
export declare function Illustration({ name, size, className, label }: {
    name?: IllustrationName;
    size?: number;
    className?: string;
    label?: string;
}): import("react").JSX.Element;
