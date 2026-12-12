import type { WorkflowData, WorkflowNode, WorkflowEdge } from './advanced';
/** Validates and normalizes the supported v1 graph format. Rendering/style fields are never imported. */
export function parseWorkflowJSON(text:string):WorkflowData {
 if(text.length>2_000_000)throw new Error('O arquivo excede o limite de 2 MB.');
 const raw:unknown=JSON.parse(text);
 if(!raw||typeof raw!=='object')throw new Error('A configuração deve ser um objeto JSON.');
 const source=raw as Record<string,unknown>;
 if(source.version!==undefined&&source.version!==1)throw new Error('Versão de configuração não suportada.');
 if(!Array.isArray(source.nodes)||!Array.isArray(source.edges))throw new Error('O arquivo deve conter as listas nodes e edges.');
 if(source.nodes.length>300||source.edges.length>600)throw new Error('Use um fluxo com até 300 blocos e 600 conexões.');
 const ids=new Set<string>();const edgeIds=new Set<string>();const connections=new Set<string>();
 const nodes:WorkflowNode[]=source.nodes.map((entry:unknown)=>{
  if(!entry||typeof entry!=='object')throw new Error('Bloco inválido no arquivo.');
  const n=entry as Record<string,unknown>;const position=n.position as Record<string,unknown>|undefined;const data=n.data as Record<string,unknown>|undefined;
  if(typeof n.id!=='string'||!n.id||n.id.length>128||ids.has(n.id)||!data||typeof data.label!=='string'||data.label.length>500||!position||typeof position.x!=='number'||typeof position.y!=='number'||!Number.isFinite(position.x)||!Number.isFinite(position.y)||n.type!==undefined&&typeof n.type!=='string'||typeof n.type==='string'&&!['input','output','default'].includes(n.type))throw new Error('Bloco inválido ou identificador repetido.');
  ids.add(n.id);
  return{id:n.id,type:typeof n.type==='string'?n.type:undefined,position:{x:position.x,y:position.y},data:{label:data.label}};
 });
 const edges:WorkflowEdge[]=source.edges.map((entry:unknown)=>{
  if(!entry||typeof entry!=='object')throw new Error('Conexão inválida no arquivo.');
  const edge=entry as Record<string,unknown>;
  if(typeof edge.id!=='string'||!edge.id||edgeIds.has(edge.id)||typeof edge.source!=='string'||typeof edge.target!=='string'||!ids.has(edge.source)||!ids.has(edge.target)||edge.source===edge.target||edge.label!==undefined&&typeof edge.label!=='string')throw new Error('Conexão inválida ou referência inexistente.');
  const key=`${edge.source}\u0000${edge.target}`;if(connections.has(key))throw new Error('A configuração contém conexões repetidas.');
  edgeIds.add(edge.id);connections.add(key);
  return{id:edge.id,source:edge.source,target:edge.target,label:typeof edge.label==='string'?edge.label:undefined};
 });
 return{nodes,edges};
}
