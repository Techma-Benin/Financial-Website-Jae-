import planning from '../assets/photos/planning.webp';
import architecture from '../assets/photos/architecture.webp';
import consultation from '../assets/photos/consultation.webp';

export const conversationTopics = [
  {
    id: 'planning',
    photo: planning,
    label: 'Financial planning',
    title: 'Give your priorities an order',
    summary: 'You have several things to plan for, and some are competing for the same time and money.',
    detail: 'Start with what matters most, when it needs attention, and which assumptions deserve a closer look. Putting those pieces together can reveal which parts of a plan need a decision now and which can wait.',
    prompts: [
      'What needs attention in the next year?',
      'Which goals have a firm date, and which have room to move?',
      'What change would make you revisit the plan?',
    ],
    article: 'what-a-plan-needs-to-answer',
  },
  {
    id: 'decisions',
    photo: architecture,
    label: 'Major decisions',
    title: 'Make the trade-offs visible',
    summary: 'A change at work, at home, or in your family is bringing a financial decision forward.',
    detail: 'Describe the decision in one sentence. Compare the options using the same assumptions, then identify what you still need to know. It helps to distinguish the deadline for a decision from the date it would take effect.',
    prompts: [
      'Which options are realistically available?',
      'What depends on conditions you cannot yet verify?',
      'What could you revisit later, and what would be difficult to reverse?',
    ],
    article: 'before-a-big-financial-decision',
  },
  {
    id: 'coordination',
    photo: consultation,
    label: 'Coordination',
    title: 'Keep everyone working from the same facts',
    summary: 'Several people are involved and a decision depends on information that lives in different places.',
    detail: 'A short shared summary can clarify which information is current, who can verify each open question, and what needs to happen first. A clear record also makes the next conversation easier to pick up.',
    prompts: [
      'Who needs to be involved in the decision?',
      'What should each person review or confirm?',
      'Which next step depends on someone else?',
    ],
    article: 'a-better-conversation-with-your-advisers',
  },
] as const;
