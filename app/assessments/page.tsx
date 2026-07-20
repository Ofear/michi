import { notFound } from "next/navigation";
import { getChatGPTUser, requireChatGPTUser } from "@/app/chatgpt-auth";
import { AssessorWorkspace } from "@/components/assessor-workspace";
import { getAssessmentQueue } from "@/lib/assessment/queue";
import { hasProductRole } from "@/lib/auth/authorization";

export const metadata = { title: "Assessment review" };

export default async function AssessmentsPage() {
  await requireChatGPTUser("/assessments");
  const user = await getChatGPTUser();
  if (!user || !(await hasProductRole(user.email, ["assessor"]))) notFound();
  return <AssessorWorkspace assessorName={user.displayName} initialSubmissions={await getAssessmentQueue()} />;
}
