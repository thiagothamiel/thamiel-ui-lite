import React from 'react';
import { type RichTextEditorProps, type CodeEditorProps, type MarkdownEditorProps } from './advanced';
export declare function RichTextEditorImpl({ value, onChange, label, placeholder }: RichTextEditorProps): React.JSX.Element;
export declare function CodeEditorImpl({ value, onChange, language, height, readOnly, label }: CodeEditorProps): React.JSX.Element;
export declare function MarkdownEditorImpl({ value, onChange, label }: MarkdownEditorProps): React.JSX.Element;
