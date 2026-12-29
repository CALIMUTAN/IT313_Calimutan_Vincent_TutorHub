import { TutorSession, Category } from '../types/tutoring';

// START RECORDING

export function filterSessions(
  sessions: TutorSession[],
  query: string,
  category: Category | 'All'
): TutorSession[] {
  const search = query.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesQuery =
      session.subject.toLowerCase().includes(search) ||
      session.tutor.toLowerCase().includes(search);

    const matchesCategory =
      category === 'All' || session.category === category;

    return matchesQuery && matchesCategory;
  });
}

// STOP RECORDING