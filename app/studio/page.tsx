import { notFound } from "next/navigation";
import { getChatGPTUser, requireChatGPTUser } from "@/app/chatgpt-auth";
import { CurriculumStudio } from "@/components/curriculum-studio";
import { hasProductRole } from "@/lib/auth/authorization";

export const metadata = { title: "Curriculum studio" };

export default async function StudioPage() {
  await requireChatGPTUser("/studio");
  const user = await getChatGPTUser();
  if (!user || !(await hasProductRole(user.email, ["curriculum-author", "curriculum-publisher"]))) notFound();
  return <CurriculumStudio authorName={user.displayName} />;
}

