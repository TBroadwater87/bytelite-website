import type { EvidenceStatus } from './evidence-status';

export type ResearchProgramId = 'machine-cognition' | 'data-representation' | 'vision' | 'audio';

export interface ResearchProgram {
  id: ResearchProgramId;
  name: string;
  href: string;
  /** Level 1: the question in plain words. */
  question: string;
  /** Level 1: one plain sentence a non-specialist can follow. */
  plain: string;
  pitch: string;
  summary: string;
  overallStatus: EvidenceStatus;
  furthestStatusReached: EvidenceStatus;
  demonstratedSoFar: string;
  designPossibility: string;
  nextObservableResult: string;
  notYetDemonstrated: string;
  /** Motif used by the hero field and the program accent. */
  motif: 'lattice' | 'network' | 'plane' | 'wave';
}

export const RESEARCH_PROGRAMS: readonly ResearchProgram[] = [
  {
    id: 'machine-cognition',
    name: 'Machine Cognition',
    href: '/research/machine-cognition',
    question: 'Can a computer explain how it reached a conclusion, and recognize when information is missing?',
    plain: 'Software that answers from knowledge it can point to, and says plainly when it does not know.',
    pitch: 'Building software designed to answer only from knowledge it can point to, and to say "I don\'t know" rather than guess.',
    summary:
      'Explicit knowledge records with their sources, fixed knowledge versions, and checks at defined points in every request.',
    overallStatus: 'active-development',
    furthestStatusReached: 'internally-tested',
    demonstratedSoFar: 'Governed request handling, sourced knowledge records, fixed knowledge versions and operator-only teaching.',
    designPossibility: 'A system that answers only from knowledge it can trace, and states exactly what a task still needs.',
    nextObservableResult: 'Understanding how the parts of a request relate, then matching them to established knowledge.',
    notYetDemonstrated:
      'The full chain from a request to its concepts, relationships, missing knowledge and a supported answer has not been demonstrated end to end.',
    motif: 'network',
  },
  {
    id: 'data-representation',
    name: 'Data Representation',
    href: '/research/data-representation',
    question: 'Can information be represented more efficiently while preserving every original byte?',
    plain: 'New ways to describe data so it always rebuilds exactly, with every byte accounted for.',
    pitch: 'Representing data so it rebuilds exactly, byte for byte, every time, with every byte accounted for.',
    summary:
      'The original ByteLite research program: deterministic lossless representation, aiming at exact reconstruction, complete accounting and, where the data allows, a smaller result.',
    overallStatus: 'active-development',
    furthestStatusReached: 'internally-tested',
    demonstratedSoFar: 'Exact byte-for-byte reconstruction and identical output on repeated runs.',
    designPossibility: 'Complete representations smaller than their input, where the data and the complete representation permit it.',
    nextObservableResult: 'A complete representation measurably smaller than its input on a declared test collection.',
    notYetDemonstrated: 'Net size reduction has not been demonstrated. The current development representation is larger than its input.',
    motif: 'lattice',
  },
  {
    id: 'vision',
    name: 'Vision',
    href: '/research/vision',
    question: 'Can a computer identify the structure of an image through exact mathematical relationships?',
    plain: 'Describing images by their structure, the same way every time, so results can be checked.',
    pitch: 'Describing the structure of images in exact, repeatable terms that can be checked and reproduced.',
    summary: 'Deterministic image-structure research, tested first on small synthetic images where every possible case can be counted.',
    overallStatus: 'active-development',
    furthestStatusReached: 'separately-reproduced',
    demonstratedSoFar:
      'Deterministic image-structure components on synthetic test images, and a separately reproduced sweep of every possible 4 x 4 black-and-white image.',
    designPossibility: 'Image descriptions repeatable enough for other systems to rely on.',
    nextObservableResult: 'Unfamiliar images and look-alikes, connected to a traceable answer or an explicit statement that the evidence is insufficient.',
    notYetDemonstrated: 'No general visual understanding or recognition of objects in photographs is claimed.',
    motif: 'plane',
  },
  {
    id: 'audio',
    name: 'Audio',
    href: '/research/audio',
    question: 'Can sound be understood through its underlying structure?',
    plain: 'Early research into describing sound by its structure, repeatably.',
    pitch: 'Early research into structured, repeatable descriptions of sound.',
    summary: 'An early research architecture for sound. Most behavior is not yet defined.',
    overallStatus: 'active-development',
    furthestStatusReached: 'internally-tested',
    demonstratedSoFar: 'An architectural skeleton that passes its structural tests.',
    designPossibility: 'Sound described in structured forms that can be repeated exactly.',
    nextObservableResult: 'The remaining parts of the architecture specified, then the first audio measurements.',
    notYetDemonstrated: 'No speech recognition, speech comprehension, music analysis or audio analysis capability is claimed.',
    motif: 'wave',
  },
];

export function researchProgram(id: ResearchProgramId): ResearchProgram {
  const program = RESEARCH_PROGRAMS.find((candidate) => candidate.id === id);
  if (!program) throw new Error(`Unknown research program: ${id}`);
  return program;
}
