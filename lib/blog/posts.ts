import {cache} from 'react';
import {unstable_cache} from 'next/cache';
import {prisma} from '@/lib/prisma';
import type {BlogContent} from './content';
export type BlogCard={id:string;slug:string;publishedAt:string;title:string;excerpt:string;category:string;coverUrl:string;coverAlt:string};
type BlogListRow={id:string;slug:string;publishedAt:Date;title:string|null;excerpt:string|null;category:string|null;coverUrl:string|null;coverAlt:string|null};
export const getPublishedPost=cache(async(slug:string)=>{
 const post=await prisma.blogPost.findUnique({
  where:{slug},
  select:{id:true,slug:true,published:true,publishedAt:true,publishedUpdatedAt:true},
 });
 if(!post?.publishedAt||!post.published)return null;
 return {...post,content:post.published as unknown as BlogContent};
});
const queryBlogPage=async(requested:number)=>{
 const loadRows=(page:number)=>prisma.$queryRaw<BlogListRow[]>`SELECT "id", "slug", "publishedAt", "published"->>'title' AS "title", "published"->>'excerpt' AS "excerpt", "published"->>'category' AS "category", "published"->>'coverUrl' AS "coverUrl", "published"->>'coverAlt' AS "coverAlt" FROM "BlogPost" WHERE "publishedAt" IS NOT NULL ORDER BY "publishedAt" DESC, "id" DESC OFFSET ${(page-1)*12} LIMIT 12`;
 const [total,initialRows]=await Promise.all([
  prisma.blogPost.count({where:{publishedAt:{not:null}}}),
  loadRows(requested),
 ]);
 const pages=Math.max(1,Math.ceil(total/12)),page=Math.min(requested,pages);
 const rows=page===requested?initialRows:await loadRows(page);
 const posts:BlogCard[]=rows.map(r=>({
  id:r.id,slug:r.slug,publishedAt:r.publishedAt.toISOString(),
  title:r.title??'',excerpt:r.excerpt??'',category:r.category??'',coverUrl:r.coverUrl??'',coverAlt:r.coverAlt??'',
 }));
 return {total,pages,page,posts};
};
export const getBlogPage=unstable_cache(queryBlogPage,['blog-list-page'],{tags:['blog'],revalidate:300});
// 랜딩 히어로의 저널 진입점용. DB 장애가 랜딩 렌더링을 막지 않도록 실패 시 null.
export async function getLatestPost(){
 try{
  const rows=await prisma.$queryRaw<{slug:string;title:string|null}[]>`SELECT "slug", "published"->>'title' AS "title" FROM "BlogPost" WHERE "publishedAt" IS NOT NULL ORDER BY "publishedAt" DESC, "id" DESC LIMIT 1`;
  const post=rows[0];
  return post&&post.title?{slug:post.slug,title:post.title}:null;
 }catch{return null;}
}
