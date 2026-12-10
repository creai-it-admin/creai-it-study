import { prisma } from "@/lib/prisma";
import { sessionVisibilityWhere } from "@/lib/study-access";

export function getMySubmissions(userId: string, roles: readonly string[] = []) {
  return prisma.submission.findMany({
    where: { userId, status: "submitted", formDef: { session: { status: "closed", ...sessionVisibilityWhere({roles}) } } },
    orderBy: [{ formDef: { session: { date: "asc" } } }, { submittedAt: "asc" }],
    select: {
      id: true, status: true, submittedAt: true,
      answers: { select: { formFieldId: true, text: true } },
      formDef: {
        select: {
          fields: { orderBy: { order: "asc" }, select: { id: true, order: true, question: true } },
          session: { select: { id: true, weekNo: true, date: true, study: { select: { name: true } } } },
        },
      },
    },
  });
}

export function getClosedSessionResults(studyId?:string) {
  return prisma.studySession.findMany({
    where: { status: "closed", ...(studyId?{studyId}:{}) }, orderBy: [{ date: "asc" }, { weekNo: "asc" }],
    select: {
      id: true, weekNo: true, startedAt: true, endedAt: true,
      study: { select: { name: true } },
      attendances: { select: { userId: true, state: true, firstSeenAt: true, user: { select: { id: true, name: true, email: true } } } },
      formDef: { select: { submissions: {
        select: { userId: true, status: true, submittedAt: true, user: { select: { id: true, name: true, email: true } } },
      } } },
    },
  });
}

export const sessionTitle = (weekNo: number) => weekNo === 0 ? "리허설" : `${weekNo}주차`;
export function formatDate(date: Date | null) {
  return date ? date.toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }) : "—";
}
export function elapsedSeconds(start: Date | null, end: Date | null) {
  if (!start || !end || end < start) return null;
  return Math.floor((end.getTime() - start.getTime()) / 1000);
}
export function duration(seconds: number) {
  return `${Math.floor(seconds / 60)}분 ${seconds % 60}초`;
}
