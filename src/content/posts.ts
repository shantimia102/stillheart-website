// src/content/posts.ts
export type BlogPost = {
  slug: string;
  title: string;
  subtitle?: string;
  dateISO?: string;
  excerpt: string;
  heroImage: {
    src: string;
    alt: string;
  };
  featuredOrder?: number;
  imagePosition?: 'float-right' | 'float-left' | 'block';
  customQuote?: {
    text: string;
    author?: string;
    position: number; // insert after this content block index
  };
  seo: {
    title: string;
    description: string;
  };
  content: Array<
    | { type: "p"; text: string }
    | { type: "h2"; text: string }
    | { type: "ul"; items: string[] }
    | { type: "pullquote"; text: string }
  >;
};

export const WRITINGS_INTRO = {
  pageTitle: "Notes from Practice",
  pageIntro:
    "Reflections and invitations to help you understand your inner world and meet yourself with greater presence and care.",
  banner: {
    src: "/writings/banner-ocean.webp",
    alt: "Soft ocean shoreline at dawn in warm, gentle light.",
  },
};

export const posts: BlogPost[] = [
  {
    slug: "triggers-are-invitations",
    title: "Triggers Are Invitations, Not Proof You're Broken",
    excerpt:
      "Triggers are not signs of weakness. They are signals that something tender inside is being touched, and an invitation to turn inward with clarity and care.",
    heroImage: {
      src: "/writings/trigger.webp",
      alt: "Watercolour painting of a hand touching water surface, revealing depths beneath.",
    },
    featuredOrder: 1,
    imagePosition: 'float-right',
    customQuote: {
      text: "What feels overwhelming is often something tender asking to be met.",
      position: 11, // after "outside world as information" section
    },
    seo: {
      title: "Triggers Are Invitations | Still Heart Psychology",
      description:
        "A trauma-informed view of triggers as signals of tender, unhealed places inside, with an invitation to turn inward with clarity and care.",
    },
    content: [
      {
        type: "p",
        text:
          "If you've ever found yourself reacting more strongly than you expected, you're not alone. Many thoughtful, self-aware people struggle with this and feel confused or frustrated by how intense their reactions can be.",
      },
      {
        type: "p",
        text:
          "There is nothing wrong with you for responding the way you did. Strong emotional reactions are not signs of failure. They are signals.",
      },
      { type: "h2", text: "What a trigger actually is" },
      {
        type: "p",
        text:
          "A trigger is not the situation itself. It is your nervous system responding to something familiar.",
      },
      {
        type: "p",
        text:
          "When an experience in the present echoes an earlier time when your needs were not met, your body reacts quickly, often before conscious thought is available. This can show up as anger, anxiety, shutdown, people-pleasing, or overwhelm. You might notice this when part of you knows ‘this isn’t a big deal’, but your body is tight, your heart is racing, or you can’t seem to settle again.",
      },
      {
        type: "pullquote",
        text:
          "The reaction is not caused by weakness. It is a sign that an unhealed emotional wound has been touched.",
      },
      { type: "h2", text: "A simple way to understand this" },
      {
        type: "p",
        text:
          "Imagine your partner is running late and does not reply to your message. On the surface, it is a small delay. Inside, though, your chest tightens, your thoughts race, and a familiar fear of being unimportant or abandoned comes alive. The intensity of your reaction belongs not just to this moment, but to earlier times when you were left waiting and did not feel like you mattered.",
      },
      {
        type: "p",
        text:
          "If someone presses on a part of your body that is healthy, you might notice it and move away if needed. There is awareness and choice.",
      },
      {
        type: "p",
        text:
          "If someone presses on a place that is already injured, the reaction is very different. There is pain, urgency, and much less capacity to respond calmly.",
      },
      {
        type: "p",
        text:
          "Emotionally, the same principle applies. When an unhealed place is activated, the nervous system moves into protection. Regulation becomes harder, and reactions such as fight, flight, freeze, or fawn are more likely.",
      },
      {
        type: "p",
        text:
          "This does not mean something is wrong with you. It means there is a place inside that needs care.",
      },
      { type: "h2", text: "The outside world as information" },
      {
        type: "p",
        text:
          "Life will always bring challenges. People will misunderstand us. Relationships will test us. Work will create pressure.",
      },
      {
        type: "p",
        text:
          "If peace depended on the outside world behaving differently, peace would always be fragile. Triggers offer information. They show us where something inside still needs healing. When we turn towards that inner experience, rather than focusing only on what someone else did, real change becomes possible.",
      },
      {
        type: "p",
        text:
          "This is not about blame. It is about clarity.",
      },
      {
        type: "p",
        text:
          "You don't need to resolve any of this right now. Simply noticing what has been stirred is already a meaningful step.",
      },
      {
        type: "p",
        text:
          "For a moment, you might let yourself pause. Nothing to fix. Nothing to manage. Just a quiet place to rest, breathe, and be present to what is. And if it feels hard to sit with what comes up on your own, that is also understandable.",
      },
    ],
  },

  {
    slug: "coping-and-regulation",
    title: "Coping and Regulation: Staying Safe and Grounded When You Feel Overwhelmed.",
    excerpt:
      "Why coping skills come first in trauma-informed therapy, and how to recognise when to stay present versus when to ground and stabilise.",
    heroImage: {
      src: "/writings/dive.webp",
      alt: "Watercolour figure peacefully beneath turbulent water, finding calm in the depths.",
    },
    featuredOrder: 2,
    imagePosition: 'float-right',
    customQuote: {
      text: "Safety comes before insight. Without it, nothing deeper can unfold.",
      position: 8, // after "knowing when to stay" section
    },
    seo: {
      title: "Coping and Regulation | Still Heart Psychology",
      description:
        "A trauma-informed guide to coping and regulation, including how to recognise overwhelm and choose grounding before going deeper.",
    },
    content: [
      { type: "p", text: "Many people come to therapy already doing a great deal to cope. They are reflective, capable, and often very good at getting themselves through painful or overwhelming moments." },
      { type: "p", text: "If this is you, it makes sense. Coping strategies are not signs of weakness. They are often intelligent, adaptive responses that helped you survive situations you could not change." },
      { type: "p", text: "In trauma-focused therapy, coping comes first." },
      { type: "h2", text: "Why coping skills matter" },
      { type: "p", text: "The first step of trauma-informed work is learning how to regulate your nervous system, so your body and mind feel safe enough to do deeper work." },
      { type: "p", text: "This means developing skills that help you:" },
      {
        type: "ul",
        items: [
          "recognise when you are becoming overwhelmed",
          "return to a steadier state",
          "tell when it’s okay to stay with an experience, and when it’s kinder to step back",
        ],
      },
      { type: "p", text: "In some approaches, such as Dialectical Behaviour Therapy (DBT), these are often called as distress tolerance and emotion regulation skills. They are not about avoiding emotions. They are about staying safe and resourced enough to work with them." },
      { type: "p", text: "Without this foundation, asking someone to 'sit with' difficult feelings can be overwhelming or even re-traumatising." },
      { type: "h2", text: "Knowing when to stay, and when to ground" },
      { type: "p", text: "A helpful way to think about this is to imagine being in the ocean." },
      { type: "p", text: "Sometimes a wave is small enough that you can go over the top of it. You can stay present, breathe, soften, and let the experience move through you." },
      { type: "p", text: "Other times, the wave is too big. If you try to stay on the surface, it will knock you over and carry you away. In those moments, the wisest response is to dive under, stabilise, and wait until it passes." },
      { 
        type: "pullquote", 
        text: "Coping and grounding skills are how you dive under the wave. This is not avoidance; it is protection and care." 
      },
      { type: "h2", text: "What coping and grounding can look like" },
      { type: "p", text: "Coping and grounding strategies look different for different people." },
      { type: "p", text: "They might include:" },
      {
        type: "ul",
        items: [
          "stepping away from a situation or conversation",
          "orienting to your surroundings or physical sensations",
          "using movement, temperature, or rest to help the body settle",
          "doing something familiar or containing (like a routine task, a favourite show, or a grounding object",
          "reaching out for support",
          "setting boundaries when something feels too much",
        ],
      },
      { type: "p", text: "These responses help bring your nervous system back into a range where choice becomes possible again." },
      { type: "h2", text: "How this looks in therapy" },
      { type: "p", text: "In therapy, the same principle applies: safety comes first." },
      { type: "p", text: "Sometimes it is helpful to talk about what has happened or what you are feeling. Other times, the nervous system is not yet ready for words." },
      { type: "p", text: "When something feels too activating, we may slow things down, focus on grounding, or simply notice what is present without needing to explain it. There is no requirement to speak before you feel safe enough to do so." },
      { type: "p", text: "Healing does not come from talking about everything as quickly as possible. It comes from working at a pace your nervous system can tolerate." },
      { type: "h2", text: "A bridge forward" },
      { type: "p", text: "Once you know how to recognise overwhelm and return to safety, a different kind of work becomes possible. Not instead of coping, but alongside it." },
      { type: "p", text: "That is where healing comes in: understanding what has happened, tending to old pain, and allowing new ways of responding to grow." },
    ],
  },

  {
    slug: "coping-vs-healing",
    title: "Coping vs Healing: Why Managing Isn't the Same as Resolving",
    excerpt:
      "Coping strategies matter, but healing works at the root. Here is how to hold both with discernment and care.",
    heroImage: {
      src: "/writings/self.webp",
      alt: "Watercolour of adult reaching toward child self through water's surface.",
    },
    featuredOrder: 3,
    imagePosition: 'float-right',
    customQuote: {
      text: "What needs healing is not the reaction, but the part of you that learned it.",
      position: 5, // after "what healing does differently" section
    },
    seo: {
      title: "Coping vs Healing | Still Heart Psychology",
      description:
        "A trauma-informed distinction between coping and healing, with a focus on pacing, consent, and discernment.",
    },
    content: [
      { type: "p", text: "This piece builds on an important foundation: safety and regulation come first. If coping strategies are what you need right now, that is not a problem to solve. It is a form of care." },
      { type: "p", text: "At the same time, many people notice that even with good coping skills, the same emotional reactions keep returning." },
      { type: "p", text: "This can feel confusing or discouraging, especially when you are doing everything you have been told should help." },
      { type: "h2", text: "Why coping only goes so far" },
      { type: "p", text: "Coping strategies are designed to help you manage distress in the moment. They can calm, distract, or contain difficult emotions." },
      { type: "p", text: "But coping does not always change the underlying pattern." },
      { type: "p", text: "It can reduce how intensely you feel something, without changing why your nervous system reacts that way in the first place. If the original wound remains untouched, similar reactions tend to repeat, even if they show up more quietly or in different forms." },
      { type: "h2", text: "What healing does differently" },
      { type: "p", text: "Healing involves turning towards the source of the reaction, gently and at your own pace." },
      { 
        type: "pullquote", 
        text: "Rather than asking, 'How do I make this feeling go away?' The question becomes, 'What inside me needs care, understanding, or protection?'" 
      },
      { type: "p", text: "This shifts the focus from control to relationship." },
      { type: "p", text: "Healing works at the level of unmet needs, early experiences, and the ways you learnt to relate to yourself in order to stay safe. It addresses the root, rather than trimming what is visible above the surface." },
      { type: "p", text: "When change happens at this level, emotional reactions often soften naturally. There is less effort involved, because there is less that needs managing." },
      { type: "h2", text: "What the next step can look like" },
      { type: "p", text: "When there is enough steadiness, healing often involves a different quality of attention." },
      { type: "p", text: "This might look like:" },
      {
        type: "ul",
        items: [
          "staying present with an emotion and noticing where it lives in the body",
          "meeting a feeling with curiosity rather than urgency",
          "recognising a younger, wounded part of yourself and offering it care",
          "listening inwardly for what feels unmet or needed",
          "allowing emotion to move through without pushing it away",
        ],
      },
      { type: "p", text: "This work happens slowly and in small doses. It is not about forcing insight or staying with pain for longer than feels safe." },
      { type: "p", text: "Sometimes healing happens through words. Sometimes it happens quietly, before anything can be spoken." },
      { type: "h2", text: "Discernment is the work" },
      { type: "p", text: "If you can stay present with what you feel without becoming overwhelmed, presence can be healing." },
      { type: "p", text: "If what you feel is too big, too painful, or too activating to stay with, that is important information. In those moments, grounding and coping are not avoidance. They are care." },
      { type: "p", text: "Healing is not about choosing presence over coping. It is about learning which response is needed, in which moment." },
      { type: "h2", text: "A quiet closing" },
      { type: "p", text: "You don't need to arrive anywhere else. Simply noticing the difference between coping and healing is already meaningful." },
      { type: "p", text: "For a moment, you might allow yourself to rest, breathe, and be present to what is." },
    ],
  },

  {
    slug: "relationship-with-self",
    title: "The Relationship That Changes Everything: How You Meet Yourself",
    excerpt:
      "Healing is not only what happens to you, but how you learn to relate to yourself when life is difficult.",
    heroImage: {
      src: "/writings/journey-home.webp",
      alt: "Watercolour of two figures walking together through misty light, suggesting companionship with self.",
    },
    featuredOrder: 4,
    imagePosition: 'float-right',
    customQuote: {
      text: "Healing begins where self-abandonment ends.",
      position: 3, // early in article, after pull quote section
    },
    seo: {
      title: "The Relationship With Yourself | Still Heart Psychology",
      description:
        "A gentle exploration of why the inner relationship matters, and how presence and care change everything.",
    },
    content: [
      { type: "p", text: "Most of us were never explicitly taught how to relate to our inner world. We learnt instead through experience." },
      { type: "p", text: "If emotions were dismissed, we learnt to dismiss them. If needs felt inconvenient, we learnt to minimise them. If closeness felt unpredictable, we learnt to protect or perform." },
      { type: "p", text: "Over time, these adaptations become internal. They shape the relationship we have with ourselves." },
      { type: "h2", text: "Why this inner relationship matters" },
      { type: "p", text: "When emotions arise, many people respond automatically by pushing them away, judging themselves, or trying to fix what they're feeling." },
      { type: "p", text: "Although understandable, this creates inner tension and keeps the nervous system in a state of vigilance." },
      { 
        type: "pullquote", 
        text: "Pushing emotions away is a form of self-abandonment. It repeats, internally, the very experiences that often created the original wound. Healing begins when the relationship with yourself changes." 
      },
      { type: "h2", text: "Learning to stay with yourself" },
      { type: "p", text: "When you learn to remain present with your experience, even when it is uncomfortable, something important shifts." },
      { type: "p", text: "The nervous system begins to register that it is safe to stay." },
      { type: "p", text: "Over time, this increases your capacity for emotion, lowers baseline stress and anxiety, and reduces the need for fight, flight, freeze, or fawn responses. You begin to trust yourself to navigate what arises." },
      { type: "p", text: "This is not about suppressing feelings or endlessly processing them. It is about developing a steady, attentive, and compassionate inner stance." },
      { type: "h2", text: "Where steadiness comes from" },
      { type: "p", text: "Life will continue to change. People will continue to be imperfect. Much of what happens will remain outside your control." },
      { type: "p", text: "Steadiness does not come from managing life more tightly. It comes from the way you meet what is happening inside you." },
      { type: "p", text: "When you can watch, witness, and hold space for yourself, clarity returns. Choice returns. And healing can unfold in its own time." },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsForLanding(): BlogPost[] {
  return [...posts].sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999));
}