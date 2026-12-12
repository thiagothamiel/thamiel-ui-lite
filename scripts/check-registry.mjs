import { readFile, access } from 'node:fs/promises';
const manifest=JSON.parse(await readFile('docs/component_registry.json','utf8'));
const expected={C:70,M:25,P:25,T:24};
for(const [prefix,total] of Object.entries(expected)){
 const rows=manifest.items.filter(item=>item.id.startsWith(prefix));
 if(rows.length!==total)throw new Error(`Catálogo ${prefix}: ${rows.length}/${total}`);
 for(let i=1;i<=total;i++){const id=`${prefix}${String(i).padStart(2,'0')}`;const row=rows.find(r=>r.id===id);if(!row)throw new Error(`Falta ${id}`);await access(row.source);}
}
if(new Set(manifest.items.map(i=>i.id)).size!==144)throw new Error('IDs duplicados.');
console.log('144 entradas, caminhos de origem e sequência do catálogo verificados.');
