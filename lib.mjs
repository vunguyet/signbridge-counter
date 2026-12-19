export const MODELS=['iris.5.glimpse','iris.5.glance','iris.5.view','iris.5.gaze'];
export function normalizePrediction(data){
 const rows=data?.prediction?.flat?.(2)||data?.prediction||[];
 const flat=[]; const walk=x=>{if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object')flat.push(x)};
 walk(rows);
 return flat.filter(r=>r.prediction||r.text).map(r=>({text:String(r.prediction||r.text),confidence:r.confidence!=null?Math.exp(Number(r.confidence)):null,start:r.timestamp_start_sec??null,end:r.timestamp_end_sec??null,finished:r.finished!==false,feedbackId:r.feedback_id||null}));
}
export function urgency(text=''){const t=text.toLowerCase();if(/(chest pain|can't breathe|cannot breathe|bleeding|emergency|911|allergic|severe pain)/.test(t))return 'urgent';if(/(pain|fever|dizzy|vomit|hurt|sick)/.test(t))return 'attention';return 'routine'}
export function mockTranslate(name='clip'){return {mode:'mock',model:'iris.5.view',prediction:[{prediction:'I have pain here and need help today.',confidence:Math.log(.91),timestamp_start_sec:0,timestamp_end_sec:3.2,finished:true,feedback_id:'mock-'+name}],note:'MOCK DEMO — no Sign-Speak API key configured; this is not a real translation.'}}
export function transcriptText(items){return items.map(i=>`[${i.time}] ${i.speaker}: ${i.text}`).join('\n')}
