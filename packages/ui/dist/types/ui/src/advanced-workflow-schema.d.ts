import type { WorkflowData } from './advanced';
/** Validates and normalizes the supported v1 graph format. Rendering/style fields are never imported. */
export declare function parseWorkflowJSON(text: string): WorkflowData;
