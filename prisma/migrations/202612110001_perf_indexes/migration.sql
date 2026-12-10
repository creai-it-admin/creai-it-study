-- CreateIndex
CREATE INDEX IF NOT EXISTS "Attendance_userId_idx" ON "Attendance"("userId");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "BlogPost_updatedAt_id_idx" ON "BlogPost"("updatedAt", "id");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "LibraryAsset_cohortNo_weekNo_createdAt_idx" ON "LibraryAsset"("cohortNo", "weekNo", "createdAt");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "StudySession_activityStatus_idx" ON "StudySession"("activityStatus");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "Submission_userId_updatedAt_idx" ON "Submission"("userId", "updatedAt");
