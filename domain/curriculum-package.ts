import { z } from "zod";
import { curriculumVersionSchema } from "@/domain/curriculum";
import { lessonDefinitionSchema } from "@/domain/lesson";
import { assessmentDefinitionSchema, versionedConversationScenarioSchema } from "@/domain/authored-content";

export const curriculumPackageSchema = z.object({
  curriculum: curriculumVersionSchema,
  lessons: z.array(lessonDefinitionSchema).min(1),
  scenarios: z.array(versionedConversationScenarioSchema).min(1),
  assessments: z.array(assessmentDefinitionSchema).min(1),
});

export type CurriculumPackage = z.infer<typeof curriculumPackageSchema>;
