import { passages } from './narrative.js'
const bosses={C1Resultado:'A Pressa',C2Resultado:'A Alucinação',C3Resultado:'O Plágio Disfarçado',N28:'A Opacidade'}
export const initial=()=>({noAtual:'Inicio',xp:0,integridade:100,tempo:100,reputacao:50,boss:100,vencidos:0,bossesDerrotados:[],insignias:[],usouIA:false,copiou:false,validou:false,compreendeu:false,incompleto:false,pediu:false,apoiou:false,aprendeu:false,declarou:false,ocultou:false,corrigiu:false,falsa:false,culpou:false,documentou:false,plagio:false,autoria:false,confessou:false,notice:''})
export function advance(s,c){
 if(!passages[s.noAtual](s).choices.some(x=>x.label===c.label&&x.next===c.next))throw Error('Escolha inválida');
 const before=s.boss;c.apply(s);s.notice='';if(s.boss<before)s.xp+=10;
 for(const k of ['integridade','tempo','reputacao','boss'])s[k]=Math.max(0,Math.min(100,s[k]));
 s.noAtual=c.next;
 if(bosses[c.next]){if(s.boss===0){s.vencidos++;s.bossesDerrotados.push(bosses[c.next]);s.xp+=60;s.reputacao=Math.min(100,s.reputacao+5);s.notice='Boss derrotado: '+bosses[c.next]+' (+60 XP).'}else s.notice='O risco mantém influência.'}
 for(const [id,ok] of [['detetor',s.validou&&!s.falsa&&s.noAtual==='C2Resultado'],['transparente',s.declarou&&!s.ocultou],['apoio',s.apoiou&&s.aprendeu]])if(ok&&!s.insignias.includes(id))s.insignias.push(id);
}
