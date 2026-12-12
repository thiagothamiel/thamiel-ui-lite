import React, { type CSSProperties, type ReactNode } from 'react';
import './core.css';
export declare const cx: (...values: Array<string | false | null | undefined>) => string;
export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'brand' | 'info';
export declare function Icon({ name, size, label, className, ...props }: {
    name: string;
    size?: number;
    label?: string;
    className?: string;
} & Omit<React.SVGProps<SVGSVGElement>, 'ref'>): React.JSX.Element;
export declare function Typography({ as, variant, children, className, ...props }: {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'label' | 'code';
    variant?: 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'small' | 'caption' | 'label' | 'code';
    children?: ReactNode;
} & React.HTMLAttributes<HTMLElement>): React.DetailedReactHTMLElement<{
    className: string;
    defaultChecked?: boolean | undefined;
    defaultValue?: string | number | readonly string[] | undefined;
    suppressContentEditableWarning?: boolean | undefined;
    suppressHydrationWarning?: boolean | undefined;
    accessKey?: string | undefined;
    autoCapitalize?: "off" | "none" | "on" | "sentences" | "words" | "characters" | undefined | (string & {});
    autoFocus?: boolean | undefined;
    contentEditable?: (boolean | "true" | "false") | "inherit" | "plaintext-only" | undefined;
    contextMenu?: string | undefined;
    dir?: string | undefined;
    draggable?: (boolean | "true" | "false") | undefined;
    enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send" | undefined;
    hidden?: boolean | undefined;
    id?: string | undefined;
    lang?: string | undefined;
    nonce?: string | undefined;
    slot?: string | undefined;
    spellCheck?: (boolean | "true" | "false") | undefined;
    style?: CSSProperties | undefined;
    tabIndex?: number | undefined;
    title?: string | undefined;
    translate?: "yes" | "no" | undefined;
    radioGroup?: string | undefined;
    role?: React.AriaRole | undefined;
    about?: string | undefined;
    content?: string | undefined;
    datatype?: string | undefined;
    inlist?: any;
    prefix?: string | undefined;
    property?: string | undefined;
    rel?: string | undefined;
    resource?: string | undefined;
    rev?: string | undefined;
    typeof?: string | undefined;
    vocab?: string | undefined;
    autoCorrect?: string | undefined;
    autoSave?: string | undefined;
    color?: string | undefined;
    itemProp?: string | undefined;
    itemScope?: boolean | undefined;
    itemType?: string | undefined;
    itemID?: string | undefined;
    itemRef?: string | undefined;
    results?: number | undefined;
    security?: string | undefined;
    unselectable?: "on" | "off" | undefined;
    popover?: "" | "auto" | "manual" | "hint" | undefined;
    popoverTargetAction?: "toggle" | "show" | "hide" | undefined;
    popoverTarget?: string | undefined;
    inert?: boolean | undefined;
    inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search" | undefined;
    is?: string | undefined;
    exportparts?: string | undefined;
    part?: string | undefined;
    "aria-activedescendant"?: string | undefined;
    "aria-atomic"?: (boolean | "true" | "false") | undefined;
    "aria-autocomplete"?: "none" | "inline" | "list" | "both" | undefined;
    "aria-braillelabel"?: string | undefined;
    "aria-brailleroledescription"?: string | undefined;
    "aria-busy"?: (boolean | "true" | "false") | undefined;
    "aria-checked"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-colcount"?: number | undefined;
    "aria-colindex"?: number | undefined;
    "aria-colindextext"?: string | undefined;
    "aria-colspan"?: number | undefined;
    "aria-controls"?: string | undefined;
    "aria-current"?: boolean | "false" | "true" | "page" | "step" | "location" | "date" | "time" | undefined;
    "aria-describedby"?: string | undefined;
    "aria-description"?: string | undefined;
    "aria-details"?: string | undefined;
    "aria-disabled"?: (boolean | "true" | "false") | undefined;
    "aria-dropeffect"?: "none" | "copy" | "execute" | "link" | "move" | "popup" | undefined;
    "aria-errormessage"?: string | undefined;
    "aria-expanded"?: (boolean | "true" | "false") | undefined;
    "aria-flowto"?: string | undefined;
    "aria-grabbed"?: (boolean | "true" | "false") | undefined;
    "aria-haspopup"?: boolean | "false" | "true" | "menu" | "listbox" | "tree" | "grid" | "dialog" | undefined;
    "aria-hidden"?: (boolean | "true" | "false") | undefined;
    "aria-invalid"?: boolean | "false" | "true" | "grammar" | "spelling" | undefined;
    "aria-keyshortcuts"?: string | undefined;
    "aria-label"?: string | undefined;
    "aria-labelledby"?: string | undefined;
    "aria-level"?: number | undefined;
    "aria-live"?: "off" | "assertive" | "polite" | undefined;
    "aria-modal"?: (boolean | "true" | "false") | undefined;
    "aria-multiline"?: (boolean | "true" | "false") | undefined;
    "aria-multiselectable"?: (boolean | "true" | "false") | undefined;
    "aria-orientation"?: "horizontal" | "vertical" | undefined;
    "aria-owns"?: string | undefined;
    "aria-placeholder"?: string | undefined;
    "aria-posinset"?: number | undefined;
    "aria-pressed"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-readonly"?: (boolean | "true" | "false") | undefined;
    "aria-relevant"?: "additions" | "additions removals" | "additions text" | "all" | "removals" | "removals additions" | "removals text" | "text" | "text additions" | "text removals" | undefined;
    "aria-required"?: (boolean | "true" | "false") | undefined;
    "aria-roledescription"?: string | undefined;
    "aria-rowcount"?: number | undefined;
    "aria-rowindex"?: number | undefined;
    "aria-rowindextext"?: string | undefined;
    "aria-rowspan"?: number | undefined;
    "aria-selected"?: (boolean | "true" | "false") | undefined;
    "aria-setsize"?: number | undefined;
    "aria-sort"?: "none" | "ascending" | "descending" | "other" | undefined;
    "aria-valuemax"?: number | undefined;
    "aria-valuemin"?: number | undefined;
    "aria-valuenow"?: number | undefined;
    "aria-valuetext"?: string | undefined;
    dangerouslySetInnerHTML?: {
        __html: string | TrustedHTML;
    } | undefined;
    onCopy?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onCopyCapture?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onCut?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onCutCapture?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onPaste?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onPasteCapture?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onCompositionEnd?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionEndCapture?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionStart?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionStartCapture?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionUpdate?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionUpdateCapture?: React.CompositionEventHandler<HTMLElement> | undefined;
    onFocus?: React.FocusEventHandler<HTMLElement> | undefined;
    onFocusCapture?: React.FocusEventHandler<HTMLElement> | undefined;
    onBlur?: React.FocusEventHandler<HTMLElement> | undefined;
    onBlurCapture?: React.FocusEventHandler<HTMLElement> | undefined;
    onChange?: React.ChangeEventHandler<HTMLElement, Element> | undefined;
    onChangeCapture?: React.ChangeEventHandler<HTMLElement, Element> | undefined;
    onBeforeInput?: React.InputEventHandler<HTMLElement> | undefined;
    onBeforeInputCapture?: React.InputEventHandler<HTMLElement> | undefined;
    onInput?: React.InputEventHandler<HTMLElement> | undefined;
    onInputCapture?: React.InputEventHandler<HTMLElement> | undefined;
    onReset?: React.ReactEventHandler<HTMLElement> | undefined;
    onResetCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onSubmit?: React.SubmitEventHandler<HTMLElement> | undefined;
    onSubmitCapture?: React.SubmitEventHandler<HTMLElement> | undefined;
    onInvalid?: React.ReactEventHandler<HTMLElement> | undefined;
    onInvalidCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoad?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onError?: React.ReactEventHandler<HTMLElement> | undefined;
    onErrorCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onKeyDown?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyDownCapture?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyPress?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyPressCapture?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyUp?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyUpCapture?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onAbort?: React.ReactEventHandler<HTMLElement> | undefined;
    onAbortCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onCanPlay?: React.ReactEventHandler<HTMLElement> | undefined;
    onCanPlayCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onCanPlayThrough?: React.ReactEventHandler<HTMLElement> | undefined;
    onCanPlayThroughCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onDurationChange?: React.ReactEventHandler<HTMLElement> | undefined;
    onDurationChangeCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onEmptied?: React.ReactEventHandler<HTMLElement> | undefined;
    onEmptiedCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onEncrypted?: React.ReactEventHandler<HTMLElement> | undefined;
    onEncryptedCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onEnded?: React.ReactEventHandler<HTMLElement> | undefined;
    onEndedCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadedData?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadedDataCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadedMetadata?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadedMetadataCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadStart?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadStartCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onPause?: React.ReactEventHandler<HTMLElement> | undefined;
    onPauseCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onPlay?: React.ReactEventHandler<HTMLElement> | undefined;
    onPlayCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onPlaying?: React.ReactEventHandler<HTMLElement> | undefined;
    onPlayingCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onProgress?: React.ReactEventHandler<HTMLElement> | undefined;
    onProgressCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onRateChange?: React.ReactEventHandler<HTMLElement> | undefined;
    onRateChangeCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onSeeked?: React.ReactEventHandler<HTMLElement> | undefined;
    onSeekedCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onSeeking?: React.ReactEventHandler<HTMLElement> | undefined;
    onSeekingCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onStalled?: React.ReactEventHandler<HTMLElement> | undefined;
    onStalledCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onSuspend?: React.ReactEventHandler<HTMLElement> | undefined;
    onSuspendCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onTimeUpdate?: React.ReactEventHandler<HTMLElement> | undefined;
    onTimeUpdateCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onVolumeChange?: React.ReactEventHandler<HTMLElement> | undefined;
    onVolumeChangeCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onWaiting?: React.ReactEventHandler<HTMLElement> | undefined;
    onWaitingCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onAuxClick?: React.MouseEventHandler<HTMLElement> | undefined;
    onAuxClickCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onClick?: React.MouseEventHandler<HTMLElement> | undefined;
    onClickCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onContextMenu?: React.MouseEventHandler<HTMLElement> | undefined;
    onContextMenuCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onDoubleClick?: React.MouseEventHandler<HTMLElement> | undefined;
    onDoubleClickCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onDrag?: React.DragEventHandler<HTMLElement> | undefined;
    onDragCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragEnd?: React.DragEventHandler<HTMLElement> | undefined;
    onDragEndCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragEnter?: React.DragEventHandler<HTMLElement> | undefined;
    onDragEnterCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragExit?: React.DragEventHandler<HTMLElement> | undefined;
    onDragExitCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragLeave?: React.DragEventHandler<HTMLElement> | undefined;
    onDragLeaveCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragOver?: React.DragEventHandler<HTMLElement> | undefined;
    onDragOverCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragStart?: React.DragEventHandler<HTMLElement> | undefined;
    onDragStartCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDrop?: React.DragEventHandler<HTMLElement> | undefined;
    onDropCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onMouseDown?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseDownCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseEnter?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseLeave?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseMove?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseMoveCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseOut?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseOutCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseOver?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseOverCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseUp?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseUpCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onSelect?: React.ReactEventHandler<HTMLElement> | undefined;
    onSelectCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onTouchCancel?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchCancelCapture?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchEnd?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchEndCapture?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchMove?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchMoveCapture?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchStart?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchStartCapture?: React.TouchEventHandler<HTMLElement> | undefined;
    onPointerDown?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerDownCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerMove?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerMoveCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerUp?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerUpCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerCancel?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerCancelCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerEnter?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerLeave?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerOver?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerOverCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerOut?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerOutCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onGotPointerCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onGotPointerCaptureCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onLostPointerCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onLostPointerCaptureCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onScroll?: React.UIEventHandler<HTMLElement> | undefined;
    onScrollCapture?: React.UIEventHandler<HTMLElement> | undefined;
    onScrollEnd?: React.UIEventHandler<HTMLElement> | undefined;
    onScrollEndCapture?: React.UIEventHandler<HTMLElement> | undefined;
    onWheel?: React.WheelEventHandler<HTMLElement> | undefined;
    onWheelCapture?: React.WheelEventHandler<HTMLElement> | undefined;
    onAnimationStart?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationStartCapture?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationEnd?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationEndCapture?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationIteration?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationIterationCapture?: React.AnimationEventHandler<HTMLElement> | undefined;
    onToggle?: React.ToggleEventHandler<HTMLElement> | undefined;
    onBeforeToggle?: React.ToggleEventHandler<HTMLElement> | undefined;
    onTransitionCancel?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionCancelCapture?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionEnd?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionEndCapture?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionRun?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionRunCapture?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionStart?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionStartCapture?: React.TransitionEventHandler<HTMLElement> | undefined;
}, HTMLElement>;
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    icon?: ReactNode;
}
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
export declare function ButtonGroup({ children, label, className }: {
    children: ReactNode;
    label?: string;
    className?: string;
}): React.JSX.Element;
export declare function Link({ external, disabled, children, className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    external?: boolean;
    disabled?: boolean;
}): React.JSX.Element;
export declare function Badge({ children, tone, dot, className }: {
    children: ReactNode;
    tone?: Tone;
    dot?: boolean;
    className?: string;
}): React.JSX.Element;
export declare function Avatar({ name, src, size, className }: {
    name: string;
    src?: string;
    size?: 'sm' | 'md' | 'lg' | number;
    className?: string;
}): React.JSX.Element;
export declare function AvatarGroup({ people, max }: {
    people: Array<{
        name: string;
        src?: string;
    }>;
    max?: number;
}): React.JSX.Element;
export declare function Card({ children, className, selected, ...props }: React.HTMLAttributes<HTMLDivElement> & {
    selected?: boolean;
}): React.JSX.Element;
export declare function Divider({ label, vertical }: {
    label?: string;
    vertical?: boolean;
}): React.JSX.Element;
export interface BreadcrumbItem {
    label: string;
    href?: string;
    onClick?: () => void;
}
export declare function Breadcrumb({ items, maxItems }: {
    items: BreadcrumbItem[];
    maxItems?: number;
}): React.JSX.Element;
export interface TabItem {
    value: string;
    label: string;
    content?: ReactNode;
    icon?: ReactNode;
    count?: number;
    disabled?: boolean;
}
export declare function Tabs({ items, value, defaultValue, onValueChange, label, className }: {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    label?: string;
    className?: string;
}): React.JSX.Element;
export declare function SegmentedControl({ options, value, defaultValue, onValueChange, label }: {
    options: Array<{
        value: string;
        label: string;
        icon?: ReactNode;
        disabled?: boolean;
    }>;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    label?: string;
}): React.JSX.Element;
export declare function Pagination({ page, total, pageSize, onPageChange, onPageSizeChange, pageSizes }: {
    page: number;
    total: number;
    pageSize?: number;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (size: number) => void;
    pageSizes?: number[];
}): React.JSX.Element;
export interface MenuItem {
    label: string;
    value?: string;
    onSelect?: () => void;
    icon?: ReactNode;
    shortcut?: string;
    disabled?: boolean;
    danger?: boolean;
    separator?: boolean;
    children?: MenuItem[];
}
export declare function Menu({ trigger, items, label, context }: {
    trigger?: ReactNode;
    items: MenuItem[];
    label?: string;
    context?: boolean;
}): React.JSX.Element;
export interface CommandItem {
    id: string;
    label: string;
    group?: string;
    shortcut?: string;
    icon?: ReactNode;
    onSelect?: () => void;
}
export declare function CommandPalette({ open, onOpenChange, items, placeholder }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    items: CommandItem[];
    placeholder?: string;
}): React.JSX.Element;
export declare function Stepper({ steps, current, onStepChange }: {
    steps: Array<{
        title: string;
        description?: string;
        error?: boolean;
    }>;
    current?: number;
    onStepChange?: (step: number) => void;
}): React.JSX.Element;
export interface TreeNode {
    id: string;
    label: string;
    children?: TreeNode[];
    icon?: ReactNode;
}
export declare function TreeView({ nodes, value, defaultValue, onValueChange, defaultExpanded, label }: {
    nodes: TreeNode[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (id: string) => void;
    defaultExpanded?: string[];
    label?: string;
}): React.JSX.Element;
export type FormValues = Record<string, FormDataEntryValue | FormDataEntryValue[]>;
export interface FormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
    onSubmit?: (values: FormValues, event: React.FormEvent<HTMLFormElement>) => void;
    validate?: (values: FormValues) => Record<string, string>;
}
export declare function Form({ onSubmit, validate, children, className, ...props }: FormProps): React.JSX.Element;
export type InputMask = 'cpf' | 'cnpj' | 'phone' | 'currency' | ((value: string) => string);
export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    hint?: string;
    error?: string;
    icon?: ReactNode;
    trailing?: ReactNode;
    mask?: InputMask;
}
export declare const TextField: React.ForwardRefExoticComponent<TextFieldProps & React.RefAttributes<HTMLInputElement>>;
export declare const TextArea: React.ForwardRefExoticComponent<React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    hint?: string;
    error?: string;
    showCount?: boolean;
    autoGrow?: boolean;
} & React.RefAttributes<HTMLTextAreaElement>>;
export declare function NumberInput({ label, value, defaultValue, onValueChange, min, max, step, disabled, ...props }: {
    label?: string;
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    name?: string;
    hint?: string;
}): React.JSX.Element;
export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
    group?: string;
}
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    hint?: string;
    error?: string;
    options: SelectOption[];
    placeholder?: string;
}
export declare const Select: React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLSelectElement>>;
export interface ComboboxProps {
    options: SelectOption[];
    label?: string;
    placeholder?: string;
    multiple?: boolean;
    value?: string | string[];
    defaultValue?: string | string[];
    onValueChange?: (value: string | string[]) => void;
    loading?: boolean;
    disabled?: boolean;
    onSearchChange?: (query: string) => void;
}
export declare function Combobox({ options, label, placeholder, multiple, value, defaultValue, onValueChange, loading, disabled, onSearchChange }: ComboboxProps): React.JSX.Element;
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: ReactNode;
    description?: string;
    indeterminate?: boolean;
}
export declare function Checkbox({ label, description, indeterminate, className, ...props }: CheckboxProps): React.JSX.Element;
export declare function RadioGroup({ label, options, value, defaultValue, onValueChange, cards, name }: {
    label: string;
    options: Array<{
        value: string;
        label: string;
        description?: string;
        disabled?: boolean;
    }>;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    cards?: boolean;
    name?: string;
}): React.JSX.Element;
export declare function Switch({ label, description, checked, defaultChecked, onCheckedChange, disabled, name }: {
    label: string;
    description?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    disabled?: boolean;
    name?: string;
}): React.JSX.Element;
export declare function Slider({ label, value, defaultValue, onValueChange, min, max, step, marks, disabled, formatValue }: {
    label: string;
    value?: number | [number, number];
    defaultValue?: number | [number, number];
    onValueChange?: (value: number | [number, number]) => void;
    min?: number;
    max?: number;
    step?: number;
    marks?: number[];
    disabled?: boolean;
    formatValue?: (value: number) => string;
}): React.JSX.Element;
export declare function DatePicker({ label, value, defaultValue, onValueChange, range, endValue, onEndValueChange, min, max, disabled, includeTime }: {
    label?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    range?: boolean;
    endValue?: string;
    onEndValueChange?: (value: string) => void;
    min?: string;
    max?: string;
    disabled?: boolean;
    includeTime?: boolean;
}): React.JSX.Element;
export declare function TimePicker({ label, value, defaultValue, onValueChange, timezone, min, max, step, disabled }: {
    label?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    timezone?: string;
    min?: string;
    max?: string;
    step?: number;
    disabled?: boolean;
}): React.JSX.Element;
export declare function TagInput({ label, value, defaultValue, onValueChange, suggestions, validate, max, placeholder }: {
    label?: string;
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    suggestions?: string[];
    validate?: (value: string) => string | undefined;
    max?: number;
    placeholder?: string;
}): React.JSX.Element;
export declare function FileUpload({ label, files, onFilesChange, multiple, accept, maxSizeMB, maxFiles, disabled }: {
    label?: string;
    files?: File[];
    onFilesChange?: (files: File[]) => void;
    multiple?: boolean;
    accept?: string;
    maxSizeMB?: number;
    maxFiles?: number;
    disabled?: boolean;
}): React.JSX.Element;
export declare function OTPInput({ label, length, value, defaultValue, onValueChange, onComplete, disabled }: {
    label?: string;
    length?: number;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    onComplete?: (value: string) => void;
    disabled?: boolean;
}): React.JSX.Element;
export declare function ColorPicker({ label, value, defaultValue, onValueChange, swatches }: {
    label?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (color: string) => void;
    swatches?: string[];
}): React.JSX.Element;
export declare function Rating({ label, value, defaultValue, onValueChange, max, readOnly }: {
    label?: string;
    value?: number;
    defaultValue?: number;
    onValueChange?: (rating: number) => void;
    max?: number;
    readOnly?: boolean;
}): React.JSX.Element;
export declare function TransferList({ options, value, defaultValue, onValueChange, labels }: {
    options: SelectOption[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    labels?: [string, string];
}): React.JSX.Element;
export declare function InlineEdit({ value, onSave, label, validate }: {
    value: string;
    onSave: (value: string) => void | Promise<void>;
    label?: string;
    validate?: (value: string) => string | undefined;
}): React.JSX.Element;
export declare function Alert({ title, children, tone, action, onClose, className }: {
    title?: string;
    children?: ReactNode;
    tone?: Tone;
    action?: ReactNode;
    onClose?: () => void;
    className?: string;
}): React.JSX.Element;
export interface ToastProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: string;
    tone?: Tone;
    duration?: number;
    action?: {
        label: string;
        onClick: () => void;
    };
}
export declare function Toast({ open, onOpenChange, title, description, tone, duration, action }: ToastProps): React.JSX.Element;
type ToastInput = Omit<ToastProps, 'open' | 'onOpenChange'>;
export declare function ToastProvider({ children }: {
    children: ReactNode;
}): React.JSX.Element;
export declare const useToast: () => (toast: ToastInput) => void;
export declare function Tooltip({ children, content, side }: {
    children: ReactNode;
    content: ReactNode;
    side?: 'top' | 'right' | 'bottom' | 'left';
}): React.JSX.Element;
export declare function Popover({ trigger, children, title, open, onOpenChange, align }: {
    trigger: ReactNode;
    children: ReactNode;
    title?: string;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    align?: 'start' | 'center' | 'end';
}): React.JSX.Element;
export interface DialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: string;
    children?: ReactNode;
    footer?: ReactNode;
    className?: string;
}
export declare function Dialog({ open, onOpenChange, title, description, children, footer, className }: DialogProps): React.JSX.Element;
export declare function Drawer({ open, onOpenChange, title, description, children, footer, className }: DialogProps): React.JSX.Element;
export declare function Progress({ value, label, tone, showValue }: {
    value?: number;
    label?: string;
    tone?: Tone;
    showValue?: boolean;
}): React.JSX.Element;
export declare function Spinner({ size, label }: {
    size?: number;
    label?: string;
}): React.JSX.Element;
export declare function Skeleton({ width, height, circle, className }: {
    width?: CSSProperties['width'];
    height?: CSSProperties['height'];
    circle?: boolean;
    className?: string;
}): React.JSX.Element;
export declare function EmptyState({ title, description, icon, action, compact, className }: {
    title: string;
    description?: string;
    icon?: ReactNode;
    action?: ReactNode;
    compact?: boolean;
    className?: string;
}): React.JSX.Element;
export interface TourStep {
    target: string;
    title: string;
    description: string;
}
export declare function GuidedTour({ steps, open, onOpenChange, onComplete }: {
    steps: TourStep[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onComplete?: () => void;
}): React.JSX.Element | null;
export declare function Accordion({ items, multiple, defaultValue, value, onValueChange }: {
    items: Array<{
        id: string;
        title: string;
        content: ReactNode;
        disabled?: boolean;
    }>;
    multiple?: boolean;
    defaultValue?: string | string[];
    value?: string | string[];
    onValueChange?: (value: string | string[]) => void;
}): React.JSX.Element;
export {};
