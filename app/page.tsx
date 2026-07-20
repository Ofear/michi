import { getChatGPTUser } from "@/app/chatgpt-auth";
import { MichiApp } from "@/components/michi-app";
import type { LearnerStateResponse } from "@/domain/types";
import { getLearnerState } from "@/lib/learner/state";

export default async function Home() {
  const user = await getChatGPTUser();
  const initialLearnerState: LearnerStateResponse = user
    ? await getLearnerState(user.email, user.displayName)
    : { state: "uninitialized" };
  return <MichiApp initialLearnerState={initialLearnerState} />;
}
