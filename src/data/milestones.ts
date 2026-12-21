import type { EvidenceScope, EvidenceStatus } from './evidence-status';
import type { ResearchProgramId } from './research-programs';

export interface PublicMilestone {
  id: string;
  programId: ResearchProgramId;
  title: string;
  explanation: string;
  status: EvidenceStatus;
  evidenceScope: EvidenceScope;
  demonstrated: readonly string[];
  notDemonstrated: readonly string[];
  nextObservableResult: string;
  limitations: readonly string[];
  lastReviewed: string;
}

/** The date the public milestone record was first published in its current form. */
export const MILESTONE_REVIEW_DATE = '2026-10-20';

/** The date the separately reproduced Vision result was added to the public record. */
export const VISION_REPRODUCTION_REVIEW_DATE = '2026-12-14';

/** A dated, append-only summary of changes to the public record. Newest first. */
export const LEDGER_CHANGES: readonly { date: string; summary: string }[] = [
  {
    date: '2026-12-20',
    summary:
      'Records consolidated into one structured source. Vision and Audio now have their own pages, and every record carries its own review date. No existing status was changed; the Vision reproduction already published on 14 December now has its own milestone entry.',
  },
  {
    date: '2026-12-14',
    summary:
      'Added the separately reproduced Vision sweep of all 65,536 possible 4 x 4 black-and-white images, and the 48,492-run reference comparison.',
  },
  {
    date: '2026-10-20',
    summary: 'Public milestone record published, with internal results from builds of 10 to 15 October 2026.',
  },
];

export const LEDGER_LAST_UPDATED = LEDGER_CHANGES[0]!.date;

export const MILESTONE_UPDATE_POLICY = [
  'A milestone changes only through a separately approved evidence-status update. Internal engineering changes never advance a public milestone on their own.',
  'Every milestone records what has been demonstrated and what has not. Neither list may be empty.',
  'There are no percentage-complete figures. Progress is shown as observable gates that are either met or not met.',
  'Internal evidence is labeled internal. Only a reproduction by someone outside ByteLite LLC may be labeled independent.',
] as const;

export const PUBLIC_MILESTONES: readonly PublicMilestone[] = [
  {
    id: 'cognition-governed-input',
    programId: 'machine-cognition',
    title: 'Governed request handling',
    explanation: 'Requests are handled through a governed path, with checks at defined points.',
    status: 'internally-tested',
    evidenceScope: 'internal',
    demonstrated: ['Governed request handling passes internal automated tests.'],
    notDemonstrated: ['Complete governance. It has not been demonstrated, and it is not presented as complete.'],
    nextObservableResult: 'Complete governance demonstrated and accepted under internal review.',
    limitations: ['Internal tests only.', 'Not available to the public.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-knowledge-records',
    programId: 'machine-cognition',
    title: 'Canonical knowledge record handling',
    explanation: 'Knowledge is held as explicit records that each carry a record of their stated source.',
    status: 'internally-tested',
    evidenceScope: 'internal',
    demonstrated: ['Knowledge records keep their stated source under internal automated tests.'],
    notDemonstrated: ['Final rules for how stated sources are trusted.', 'Operation at public scale.', 'Independent review.'],
    nextObservableResult: 'The same behavior confirmed under a broader internal test set.',
    limitations: ['Internal tests only.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-frozen-generations',
    programId: 'machine-cognition',
    title: 'Frozen knowledge generations',
    explanation:
      'Knowledge is captured in fixed, versioned generations, and each request is handled against one fixed generation.',
    status: 'internally-tested',
    evidenceScope: 'internal',
    demonstrated: ['Versioned knowledge snapshots pass internal automated tests.'],
    notDemonstrated: ['Full verification of the newest form of these generations.'],
    nextObservableResult: 'The newest form of knowledge generations verified internally.',
    limitations: ['Internal tests only.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-explicit-teaching',
    programId: 'machine-cognition',
    title: 'Explicit operator teaching',
    explanation: 'New knowledge is added through explicit operator steps, never from conversation.',
    status: 'internally-tested',
    evidenceScope: 'internal',
    demonstrated: ['Explicit operator teaching passes internal automated tests.'],
    notDemonstrated: ['Conversational teaching.', 'Verification that taught knowledge is understood rather than merely stored.', 'Final rules for which knowledge sources are trusted.'],
    nextObservableResult: 'A defined acceptance test for taught knowledge, passed internally.',
    limitations: ['The public cannot teach the system.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-task-input-representation',
    programId: 'machine-cognition',
    title: 'Task-scoped conceptual representation',
    explanation: 'Research into representing the concepts involved in each individual request. This work is under development.',
    status: 'implemented-unverified',
    evidenceScope: 'internal',
    demonstrated: ['A first version has been implemented. It is not yet verified.'],
    notDemonstrated: ['Accepted verification of that first version.', 'Relational understanding of a request.', 'Use of the representation to answer questions.'],
    nextObservableResult: 'The first version verified and accepted internally.',
    limitations: ['Recent work. Not verified.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-structural-relationships',
    programId: 'machine-cognition',
    title: 'Structural input relationships',
    explanation: 'Identifying how the parts of a request relate to one another.',
    status: 'not-yet-demonstrated',
    evidenceScope: 'none',
    demonstrated: ['Not demonstrated. This is the next stage of the input work.'],
    notDemonstrated: ['Relationships extracted from a request and used by the system.'],
    nextObservableResult: 'Relationships within a request identified and checked by tests.',
    limitations: ['Planned.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-knowledge-correspondence',
    programId: 'machine-cognition',
    title: 'Canonical knowledge correspondence',
    explanation:
      'Matching what a request refers to against established knowledge, and showing where no justified match exists.',
    status: 'not-yet-demonstrated',
    evidenceScope: 'none',
    demonstrated: ['Not demonstrated. This is a stated objective.'],
    notDemonstrated: ['Correspondence between a request and established knowledge.'],
    nextObservableResult: 'A request whose referenced concepts are matched, or reported as unmatched, under test.',
    limitations: ['Depends on the structural input relationships milestone.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-missing-knowledge',
    programId: 'machine-cognition',
    title: 'Precise missing-knowledge discovery',
    explanation: 'Determining exactly which knowledge a task needs that the system does not yet have, instead of guessing.',
    status: 'not-yet-demonstrated',
    evidenceScope: 'internal',
    demonstrated: ['In tested cases, the system states plainly when it does not know about a concept.'],
    notDemonstrated: ['A precise, structured account of what is missing and why the task needs it.'],
    nextObservableResult: 'Structured missing-knowledge reports produced for test tasks.',
    limitations: ['Only basic missing-knowledge reporting exists today.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-dependency-completion',
    programId: 'machine-cognition',
    title: 'Task-dependent dependency completion',
    explanation: 'Working out the full set of supporting knowledge a task depends on.',
    status: 'research-concept',
    evidenceScope: 'none',
    demonstrated: ['Not demonstrated. This is a research objective.'],
    notDemonstrated: ['Any working implementation.'],
    nextObservableResult: 'A first implementation demonstrated on a small test task.',
    limitations: ['Research stage.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-governed-acquisition',
    programId: 'machine-cognition',
    title: 'Governed continuing knowledge acquisition',
    explanation: 'Adding knowledge over time without losing the record of where each piece came from and who approved it.',
    status: 'active-development',
    evidenceScope: 'internal',
    demonstrated: ['Distribution of knowledge packages is internally tested.'],
    notDemonstrated: ['Continuing acquisition of new knowledge under complete governance.'],
    nextObservableResult: 'Governed acquisition demonstrated end to end under internal tests.',
    limitations: ['The system does not learn from conversations.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-multimodal-integration',
    programId: 'machine-cognition',
    title: 'Multimodal conceptual integration',
    explanation: 'Connecting concepts derived from text, images and sound into one consistent body of knowledge.',
    status: 'research-concept',
    evidenceScope: 'none',
    demonstrated: ['Not demonstrated. This is a long-term objective.'],
    notDemonstrated: ['Any integration between the cognition research and the visual or audio research.'],
    nextObservableResult: 'A defined, testable exchange between one sensory program and the cognition program.',
    limitations: ['The visual and audio programs are at early stages.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'cognition-independent-evaluation',
    programId: 'machine-cognition',
    title: 'Independent evaluation and production qualification',
    explanation: 'Evaluation by people outside ByteLite LLC, followed by qualification for real use.',
    status: 'not-yet-demonstrated',
    evidenceScope: 'none',
    demonstrated: ['Not demonstrated.'],
    notDemonstrated: ['Any external evaluation.', 'Production validation.', 'Public availability.'],
    nextObservableResult: 'A documented evaluation plan agreed with an outside evaluator.',
    limitations: ['Public-facing use stays disabled until governance has been externally evaluated.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'representation-exact-reconstruction',
    programId: 'data-representation',
    title: 'Exact reconstruction',
    explanation: 'The original data is rebuilt byte for byte from its representation.',
    status: 'internally-tested',
    evidenceScope: 'internal',
    demonstrated: [
      'Every case in the internal test set is decoded and compared with the original byte for byte before the representation is accepted.',
    ],
    notDemonstrated: [
      'Exact reconstruction verified by anyone outside ByteLite LLC.',
      'Detection of corruption that happens to a representation after it was created.',
    ],
    nextObservableResult: 'The same check repeated on a broad public test collection.',
    limitations: ['Internal test set only.', 'Exactness is checked when a representation is created.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'representation-complete-accounting',
    programId: 'data-representation',
    title: 'Complete artifact accounting',
    explanation: 'Every size figure should count the complete representation, including everything needed to rebuild the original.',
    status: 'implemented-unverified',
    evidenceScope: 'internal',
    demonstrated: ['For the current single-round format, reported sizes are measured from the complete artifact file.'],
    notDemonstrated: ['Complete accounting for every output form.', 'Independent audit of the accounting.'],
    nextObservableResult: 'Accounting rules published in a form an outside reviewer can check.',
    limitations: ['Internal evidence only.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'representation-determinism',
    programId: 'data-representation',
    title: 'Deterministic operation',
    explanation: 'The same input and the same software always produce the same representation.',
    status: 'internally-tested',
    evidenceScope: 'internal',
    demonstrated: ['Repeated runs on one machine produce identical output in internal tests.'],
    notDemonstrated: ['Identical output across separate machines.', 'Independent confirmation.'],
    nextObservableResult: 'Determinism confirmed across separate machines by an outside party.',
    limitations: ['Internal evidence only.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'representation-net-reduction',
    programId: 'data-representation',
    title: 'Measured net size reduction',
    explanation:
      'A complete, self-contained representation that is smaller than the original for real inputs, measured and reported per input.',
    status: 'not-yet-demonstrated',
    evidenceScope: 'none',
    demonstrated: ['Not demonstrated. The current development representation is larger than its input.'],
    notDemonstrated: ['Net reduction on any input class.', 'Any compression ratio.'],
    nextObservableResult: 'A measured, complete representation smaller than its input on a declared test collection.',
    limitations: ['No reduction figure is claimed anywhere on this site.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'representation-independent-evaluation',
    programId: 'data-representation',
    title: 'Independent evaluation and production qualification',
    explanation: 'Reproduction of results by an outside party, followed by qualification for real workloads.',
    status: 'not-yet-demonstrated',
    evidenceScope: 'none',
    demonstrated: ['Not demonstrated.'],
    notDemonstrated: ['Independent reproduction.', 'Production qualification.'],
    nextObservableResult: 'An agreed evaluation protocol with an outside reviewer.',
    limitations: ['Depends on measured net reduction first.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'visual-structural-components',
    programId: 'vision',
    title: 'Deterministic image-structure components',
    explanation: 'Software components that describe the structure of an image in a repeatable, deterministic way.',
    status: 'internally-tested',
    evidenceScope: 'internal',
    demonstrated: [
      'Core components pass internal automated tests on synthetic test images.',
      'A deterministic image stylization component passes internal tests.',
    ],
    notDemonstrated: ['Visual understanding of any kind.', 'Results on real-world image collections.'],
    nextObservableResult: 'The remaining defined behaviors implemented and tested.',
    limitations: ['Internal tests on synthetic inputs only.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
  {
    id: 'vision-binary-sweep-reproduction',
    programId: 'vision',
    title: 'Every 4 x 4 binary image, reproduced',
    explanation:
      'A sweep of all 65,536 possible 4 x 4 black-and-white images, with the recorded results repeated by a separate engineering review.',
    status: 'separately-reproduced',
    evidenceScope: 'internal',
    demonstrated: [
      'A separate engineering review reproduced the recorded results for specific calculations across all 65,536 possible 4 x 4 black-and-white images.',
      'A second engineering check compared Vision with a separately implemented reference on 48,492 test runs, with no disagreements on the scored cases.',
      'Tested grayscale shapes kept the same identifier when moved to new positions.',
    ],
    notDemonstrated: [
      'An outside audit or external evaluation.',
      'Identity of shapes across reflections.',
      'Recognition of objects in photographs, or general object recognition.',
    ],
    nextObservableResult:
      'Unfamiliar images and look-alikes tested, each observation connected to a traceable answer or an explicit statement that the evidence is insufficient.',
    limitations: ['Small synthetic inputs only.', 'The review was engaged by ByteLite LLC. It is not an outside institution.'],
    lastReviewed: VISION_REPRODUCTION_REVIEW_DATE,
  },
  {
    id: 'audio-architecture',
    programId: 'audio',
    title: 'Audio and speech research architecture',
    explanation: 'The defined structure of a future audio and speech research system.',
    status: 'active-development',
    evidenceScope: 'internal',
    demonstrated: ['An architectural skeleton exists and passes internal structural tests.'],
    notDemonstrated: ['Speech recognition or comprehension of any kind.', 'Audio analysis results.'],
    nextObservableResult: 'The remaining undefined parts of the architecture specified.',
    limitations: ['Early stage. Most behavior is not yet defined.'],
    lastReviewed: MILESTONE_REVIEW_DATE,
  },
];

export function milestonesFor(programId: ResearchProgramId): readonly PublicMilestone[] {
  return PUBLIC_MILESTONES.filter((milestone) => milestone.programId === programId);
}
