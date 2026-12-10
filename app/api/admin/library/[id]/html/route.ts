import {requireAdmin} from '@/lib/auth';
import {prisma} from '@/lib/prisma';
import {DECK_CSP,streamMedia,validDeckPath} from '@/lib/storage';
export async function GET(req:Request,{params}:{params:Promise<{id:string}>}){
 if(!await requireAdmin())return new Response('forbidden',{status:403});
 const {id}=await params;
 const v=await prisma.libraryVersion.findUnique({where:{id},select:{assetId:true,path:true}});
 if(!v||!validDeckPath(v.path,`library/${v.assetId}`))return new Response('not found',{status:404});
 const etag=`"lib-${id}"`;
 if(req.headers.get('if-none-match')===etag)return new Response(null,{status:304,headers:{ETag:etag,'Cache-Control':'private, no-cache'}});
 try{const stream=await streamMedia(v.path);return new Response(stream,{headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':DECK_CSP,'Cache-Control':'private, no-cache',ETag:etag,'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});}catch{return new Response('자료를 읽지 못했습니다.',{status:502});}
}
