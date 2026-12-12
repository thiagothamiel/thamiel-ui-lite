import { marked } from 'marked';
import DOMPurify from 'dompurify';
/** Preview only: raw Markdown is kept as author content; rendered HTML is always sanitized. */
export function sanitizeMarkdown(source:string):string {
 return DOMPurify.sanitize(marked.parse(source,{async:false,gfm:true}) as string);
}
