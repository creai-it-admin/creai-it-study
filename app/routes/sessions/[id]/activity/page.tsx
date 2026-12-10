import {notFound,redirect} from 'next/navigation';
import {requireUser} from '@/lib/auth';
import {ActivityError,readActivity} from '@/lib/activity/service';
import {Header} from '@/components/Header';
import {ActivityWorkspace} from '@/components/activity/ActivityWorkspace';
export const dynamic='force-dynamic';
export default async function ActivityPage({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{review?:string}>}){
 const user=await requireUser();if(!user)redirect('/routes/login');
 const [{id},{review}]=await Promise.all([params,searchParams]);
 const [header,initialData]=await Promise.all([
  Header(),
  readActivity(id,user).catch(e=>{if(e instanceof ActivityError&&e.status===404)notFound();throw e;}),
 ]);
 return <>{header}<main className="mx-auto max-w-4xl px-5 py-8"><ActivityWorkspace key={id} id={id} reviewUser={typeof review==='string'?review:undefined} initialData={initialData}/></main></>;
}
