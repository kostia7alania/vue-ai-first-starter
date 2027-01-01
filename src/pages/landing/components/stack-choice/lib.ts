export type ProjectKind = 'content' | 'application' | 'hybrid';
export type StackChoice = { title: string; rationale: string };

export const choices = {
  content: {
    title: 'Astro',
    rationale:
      'Pre-render public pages. Ship only the interaction needed on each page.',
  },
  application: {
    title: 'Vue + Vite',
    rationale:
      'Use a stateful SPA for dashboards, workflows, and shared client state.',
  },
  hybrid: {
    title: 'Astro + Vue',
    rationale:
      'Keep the public shell static; hydrate a Vue island for complex interaction.',
  },
} satisfies Record<ProjectKind, StackChoice>;

export function recommend(kind: string): StackChoice | undefined {
  if (kind === 'content' || kind === 'application' || kind === 'hybrid') {
    return choices[kind];
  }
  return undefined;
}
