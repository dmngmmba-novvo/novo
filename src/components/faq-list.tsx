import { FaqShowcase, type FaqEntry } from "@/components/faq-showcase";
import { faqs } from "@/lib/content";

const items: FaqEntry[] = faqs.map((item) => ({ ...item, topic: "General" }));

export function FaqList() {
  return (
    <FaqShowcase
      eyebrow="Common questions"
      title="What families usually ask first."
      copy="Search a topic, or open a question to read the answer."
      items={items}
    />
  );
}
