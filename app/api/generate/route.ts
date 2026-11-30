import { NextResponse } from 'next/server';
export async function POST(req:Request){
 try{
  const {text,title}=await req.json();
  if(typeof text!=='string'||text.trim().length<20)return NextResponse.json({error:'Adicione pelo menos 20 caracteres de conteúdo.'},{status:400});
  const key=process.env.OPENAI_API_KEY;
  if(!key)return NextResponse.json({cards:localCards(text),source:'local'});
  const completion=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${key}`},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',temperature:0.4,response_format:{type:'json_object'},messages:[{role:'system',content:'Você é um tutor especialista em aprendizagem. Gere de 5 a 10 flashcards precisos em português brasileiro, com perguntas claras e respostas concisas baseadas somente no material enviado. Retorne JSON com a propriedade cards, um array de objetos {q, a}.'},{role:'user',content:`Assunto: ${title||'Estudo'}\n\nMaterial:\n${text.slice(0,24000)}`} ]})});
  const data=await completion.json();if(!completion.ok)throw new Error(data?.error?.message||'Falha ao consultar o serviço de IA.');
  const parsed=JSON.parse(data.choices?.[0]?.message?.content||'{}');const cards=Array.isArray(parsed.cards)?parsed.cards.filter((c:any)=>c.q&&c.a).slice(0,10):[];
  if(!cards.length)throw new Error('A IA não conseguiu montar cards deste material.');
  return NextResponse.json({cards,source:'openai'});
 }catch(e:any){return NextResponse.json({error:e.message||'Não foi possível gerar os cards.'},{status:500})}
}
function localCards(text:string){const sentences=text.split(/[.!?\n]+/).map((s:string)=>s.trim()).filter((s:string)=>s.length>25).slice(0,8);return sentences.map((s:string,i:number)=>({q:`Qual é a ideia importante neste trecho (${i+1})?`,a:s}));}
