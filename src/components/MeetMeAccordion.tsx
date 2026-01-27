import React, { useState } from "react";

const AccordionItem = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-[#E3D9D5] last:border-b">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-5 text-left text-[#595643] font-medium text-base md:text-lg focus:outline-none"
      >
        <span>{title}</span>
        <span
          className={`text-[#A98786] text-xl transition-transform duration-700 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          {isOpen ? "–" : "+"}
        </span>
      </button>

      <ul
  className={`overflow-hidden pl-4 text-[#595643] list-disc space-y-1
    transition-[max-height] duration-[2600ms]
    ease-[cubic-bezier(0.12,0,0.39,0)]
    ${isOpen ? "max-h-[3000px]" : "max-h-0"}`}
>
  {children}
</ul>
    </div>
  );
};

const MeetMeAccordion = () => {
  return (
    <section className="py-10 md:py-16 bg-[#FAF9F6]">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-3xl">
        <AccordionItem title="Areas of Support">
          <li>Anxiety, worry, or panic</li>
          <li>Low mood or depression</li>
          <li>Post-traumatic stress and trauma memories</li>
          <li>Difficulties in relationships and communication</li>
          <li>Life transitions and uncertainty</li>
          <li>Challenges with habits, compulsions, or addiction</li>
          <li>Perfectionism, self-criticism, or low self-esteem</li>
          <li>Emotion regulation and overwhelm</li>
          <li>Family or intergenerational patterns</li>
          <li>Meaning, purpose, or existential questions</li>
          <li>Integrating mindful awareness, yoga and contemplative practices into daily life</li>
        </AccordionItem>

        <AccordionItem title="Modalities">
          <li>Cognitive Behavioural Therapy (CBT)</li>
          <li>Compassion-Focused Therapy (CFT)</li>
          <li>Schema Therapy</li>
          <li>Imagery Rescripting</li>
          <li>Mindfulness, breathwork, and guided imagery</li>
          <li>EMDR (Eye Movement Desensitisation and Reprocessing)</li>
        </AccordionItem>
      </div>
    </section>
  );
};

export default MeetMeAccordion;
