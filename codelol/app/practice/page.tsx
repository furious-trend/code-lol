// agent-notes: { ctx: "LeetCode/HackerRank-style DSA & SQL Practice Arena route (/practice)", deps: ["./PracticeArenaClient"], state: "active", last: "antigravity@2026-12-10" }
import PracticeArenaClient from './PracticeArenaClient';

export const metadata = {
  title: 'DSA & SQL Arena | CodeLOL',
  description:
    'Learn Data Structures, Algorithms, and SQL Database concepts and solve template-based problems with real test cases.',
};

export default function PracticeArenaPage() {
  return <PracticeArenaClient />;
}
