import {cache} from 'react';
import {sessionAccessWhere,type StudyViewer} from './study-access';
import {prisma} from '@/lib/prisma';

const findRunningSession=cache(async(userId:string,isAdmin:boolean)=>{
  const viewer:StudyViewer={id:userId,roles:isAdmin?['admin']:[]};
  return prisma.studySession.findFirst({
    where:{OR:[{status:'running'},{activityStatus:'open'}],...sessionAccessWhere(viewer)},
    orderBy:{date:'asc'},
    select:{
      id:true,studyId:true,weekNo:true,status:true,activityStatus:true,
      sharingOpen:true,deckPath:true,recordingState:true,
      study:{select:{name:true}},
      _count:{select:{materials:true}},
    },
  });
});

export function getRunningSession(user:StudyViewer){
  return findRunningSession(user.id,!!user.roles?.includes('admin'));
}

export async function getLiveStateWithAttendance(user:StudyViewer){
  const session=await prisma.studySession.findFirst({
    where:{OR:[{status:'running'},{activityStatus:'open'}],...sessionAccessWhere(user)},
    orderBy:{date:'asc'},
    select:{
      id:true,weekNo:true,sharingOpen:true,recordingState:true,
      study:{select:{name:true}},
      attendances:{where:{userId:user.id},take:1,select:{id:true}},
    },
  });
  return {
    state:{
      serverTime:new Date().toISOString(),sessionId:session?.id??null,weekNo:session?.weekNo??null,
      studyName:session?.study.name??null,
      recordingState:session?.recordingState??'idle',sharingOpen:session?.sharingOpen??false,
      route:'/routes/home',
    },
    hasAttendance:(session?.attendances.length??0)>0,
  };
}

export async function getLiveState(user:StudyViewer){
  return (await getLiveStateWithAttendance(user)).state;
}
