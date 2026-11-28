import { TOPICS_MOD_1_2 } from "./topics-mod1-2";
import { TOPICS_MOD_3_5 } from "./topics-mod3-5";
import { Topic } from "../types/content";

export const TOPICS: Topic[] = [...TOPICS_MOD_1_2, ...TOPICS_MOD_3_5];

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}

export function getTopicsByModule(moduleId: string): Topic[] {
  return TOPICS.filter((t) => t.moduleId === moduleId);
}
