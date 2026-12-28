const cp=require('child_process'),fs=require('fs');const p=cp.spawn(process.execPath,['/tmp/wt-ootb-mcp2/modeller/tools/bim_mcp.js'],{stdio:['pipe','pipe','pipe']});
let buf='',n=0,err='';const w={},log=[];p.stderr.on('data',d=>err+=d);
p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const m=JSON.parse(buf.slice(0,i));buf=buf.slice(i+1);w[m.id]&&w[m.id](m);}});
const rpc=(method,params)=>new Promise((ok,no)=>{const id=++n;const t=setTimeout(()=>no(new Error('timeout '+err.slice(-600))),280000);w[id]=m=>{clearTimeout(t);ok(m)};p.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n');});
(async()=>{await rpc('initialize',{protocolVersion:'2025-06-18'});const tools=(await rpc('tools/list',{})).result.tools;console.log('§TOOLS '+tools.map(t=>t.name+'('+Object.keys(t.inputSchema.properties).join(',')+')').join(' '));
 const call=async(name,args)=>{const r=(await rpc('tools/call',{name,arguments:args})).result;const text=r.content.map(c=>c.text).join('\n');log.push({name,args,isError:r.isError,text});console.log('§CALL '+name+' '+JSON.stringify(args)+' err='+r.isError+'\n§REPLY '+text.slice(0,1500));return text;};
 await call('bim_lines',{building:'HospitalGarage'});
 await call('bim_try_shift',{building:'HospitalGarage',line:'gx6',move:1.824});
 fs.writeFileSync(process.argv[2],JSON.stringify({tools,log},null,1));p.kill();process.exit(0);})().catch(e=>{console.log('§ERR '+e.message);p.kill();process.exit(1);});
