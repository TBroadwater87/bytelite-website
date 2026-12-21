import type { ResearchProgramId } from './research-programs';
import type { EvidenceStatus } from './evidence-status';

/**
 * The single authoritative list of public research results ("evidence records").
 * Every figure the site prints comes from here; pages never restate one inline.
 * Each record keeps its own build date, classification and reviewer relationship, so a result
 * from one build is never read as a statement about a newer build.
 */
export interface EstablishedCapability {
  id: string;
  programId: ResearchProgramId;
  milestoneId: string;
  featuredOnHomePage: boolean;
  /** The plain question this result speaks to. */
  question: string;
  figure: string;
  figureUnit: string;
  headline: string;
  statement: string;
  /** Why the result matters, in one sentence. */
  whyItMatters: string;
  /** Exact scope: build, machine, inputs and what the result does not cover. */
  scope: string;
  classification: EvidenceStatus;
  /** Human-readable date of the build or review the result belongs to. */
  dateLabel: string;
  /** ISO date used for sorting; month precision where the day is not public. */
  dateSort: string;
  reviewRelationship: string;
  nextExperiment: string;
}

export const ESTABLISHED_CAPABILITIES: readonly EstablishedCapability[] = [
  {
    id: 'vision-binary-sweep',
    programId: 'vision',
    milestoneId: 'vision-binary-sweep-reproduction',
    featuredOnHomePage: true,
    question: 'If a tiny image has 16 squares, each black or white, can every possible image be measured the same way twice?',
    figure: '65,536',
    figureUnit: 'possible 4 x 4 images, results reproduced',
    headline: 'Every 4 x 4 black-and-white image, measured and reproduced.',
    statement:
      'A separate engineering review reproduced the recorded results for specific calculations across all 65,536 possible 4 x 4 black-and-white images.',
    whyItMatters: 'A small world where every case can be counted is where repeatability can be checked completely.',
    scope:
      'Specific calculations on small synthetic inputs. Not an outside audit, and not a test of object recognition.',
    classification: 'separately-reproduced',
    dateLabel: 'December 2026',
    dateSort: '2026-12',
    reviewRelationship: 'Separate engineering review engaged by ByteLite LLC. Not an outside institution.',
    nextExperiment: 'Unfamiliar images and look-alikes, connected to a traceable answer or an explicit "insufficient evidence".',
  },
  {
    id: 'vision-reference-comparison',
    programId: 'vision',
    milestoneId: 'vision-binary-sweep-reproduction',
    featuredOnHomePage: false,
    question: 'Does Vision agree with a separately written reference implementation?',
    figure: '48,492',
    figureUnit: 'test runs compared with a reference',
    headline: 'No disagreements on the scored cases.',
    statement:
      'A second engineering check compared Vision with a separately implemented reference on 48,492 test runs, with no disagreements on the scored cases. Tested grayscale shapes kept the same identifier when moved to new positions.',
    whyItMatters: 'Two separately written implementations agreeing is stronger evidence than one implementation passing its own tests.',
    scope: 'Scored synthetic cases only. Identity across reflections is not claimed, and nothing here concerns photographs.',
    classification: 'separately-reproduced',
    dateLabel: 'December 2026',
    dateSort: '2026-12',
    reviewRelationship: 'Separate engineering check engaged by ByteLite LLC. Not an outside institution.',
    nextExperiment: 'Extend the comparison to look-alike images that current comparison methods treat as identical.',
  },
  {
    id: 'representation-exact-rebuilds',
    programId: 'data-representation',
    milestoneId: 'representation-exact-reconstruction',
    featuredOnHomePage: true,
    question: 'Did decoding reproduce the original input, byte for byte?',
    figure: '4,515 / 4,515',
    figureUnit: 'byte-exact rebuilds',
    headline: 'Every test encoding rebuilt exactly.',
    statement:
      'Each of 4,515 encodings, made from 301 small test inputs, was decoded and matched to its original byte for byte before it was accepted. Separate 8 MiB and 64 MiB files also rebuilt exactly.',
    whyItMatters: 'Exactness comes first: a representation that loses a single byte is not a representation of the original.',
    scope:
      'Compression internal build of 12 October 2026, one machine, 301 small test inputs. Exact rebuilding is not compression. Net size reduction has not been demonstrated.',
    classification: 'internally-tested',
    dateLabel: '12 October 2026',
    dateSort: '2026-10-12',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'A complete representation measurably smaller than its input on a declared test collection.',
  },
  {
    id: 'representation-certified-test-run',
    programId: 'data-representation',
    milestoneId: 'representation-determinism',
    featuredOnHomePage: false,
    question: 'Does the same input always give the same output?',
    figure: '83,332',
    figureUnit: 'checks passed, zero failed',
    headline: 'Same input, same output.',
    statement: '34 of 34 test suites passed in the recorded internal test run, including every check that the same input gives the same output.',
    whyItMatters: 'If output changes from run to run, nobody else can check it.',
    scope: 'Compression internal build of 12 October 2026, one machine. Identical output across separate machines is not yet shown.',
    classification: 'internally-tested',
    dateLabel: '12 October 2026',
    dateSort: '2026-10-12',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'Determinism confirmed across separate machines by an outside party.',
  },
  {
    id: 'cognition-no-guessing',
    programId: 'machine-cognition',
    milestoneId: 'cognition-missing-knowledge',
    featuredOnHomePage: false,
    question: 'When the system knows nothing about a concept, does it say so?',
    figure: 'By design',
    figureUnit: 'gaps reported, not filled',
    headline: 'Designed to say what it does not know.',
    statement:
      'When nothing is on record about a concept, the system replies that it does not know and asks for more information rather than inventing an answer. This holds in the cases our tests cover.',
    whyItMatters: 'Saying "I do not know" is the first step toward stating exactly what is missing.',
    scope:
      'Tested cases only, cognition internal build of 15 October 2026. Not yet shown for every phrasing; ambiguous input and the grounding of claims in replies are still being completed. A precise account of what is missing, and why a task needs it, is not yet demonstrated.',
    classification: 'internally-tested',
    dateLabel: '15 October 2026',
    dateSort: '2026-10-15',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'Structured reports of exactly which knowledge a task is missing, and why the task needs it.',
  },
  {
    id: 'cognition-sourced-answers',
    programId: 'machine-cognition',
    milestoneId: 'cognition-knowledge-records',
    featuredOnHomePage: true,
    question: 'Does an answer carry the record it came from?',
    figure: '39 / 39',
    figureUnit: 'trace checks passed',
    headline: 'Designed so answers carry their source.',
    statement:
      'Answers drawn from knowledge are built to carry the record they came from, its stated source and its status, and each request runs against one fixed, recorded knowledge version.',
    whyItMatters: 'An answer you can trace is an answer you can challenge.',
    scope:
      'Cognition internal build of 15 October 2026, 39 trace checks. Sources are recorded as supplied; how sources are trusted and matched to claims is still being tightened, so traceability is not yet shown for every answer.',
    classification: 'internally-tested',
    dateLabel: '15 October 2026',
    dateSort: '2026-10-15',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'The same behavior confirmed under a broader internal test set.',
  },
  {
    id: 'cognition-certified-test-run',
    programId: 'machine-cognition',
    milestoneId: 'cognition-governed-input',
    featuredOnHomePage: false,
    question: 'Did one recorded build pass all of its own automated checks?',
    figure: '4,758 / 4,758',
    figureUnit: 'automated checks passed',
    headline: 'An internal test run of one build.',
    statement:
      'In the recorded internal test run, all 103 test suites passed, including all 4,758 checks. A second build configuration also passed 103 of 103 suites; its check count is not claimed here.',
    whyItMatters: 'A passing suite shows the build does what its tests ask. It does not, on its own, show what a person can ask.',
    scope:
      'Cognition internal build of 15 October 2026, build and automatic tests only, one machine. Newer internal work has not yet been tested in the same way. Tests that need large language collections were not exercised.',
    classification: 'internally-tested',
    dateLabel: '15 October 2026',
    dateSort: '2026-10-15',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'Complete governance demonstrated and accepted under internal review.',
  },
  {
    id: 'cognition-replay-consistency',
    programId: 'machine-cognition',
    milestoneId: 'cognition-frozen-generations',
    featuredOnHomePage: false,
    question: 'Does a new version change answers without a documented reason?',
    figure: '0 of 335',
    figureUnit: 'unexplained differences',
    headline: 'Consistent from version to version.',
    statement: '335 recorded conversation turns were replayed against the new version: 274 identical, 61 changed for documented reasons, none unexplained.',
    whyItMatters: 'Every change in behavior should have a reason someone wrote down.',
    scope: 'Cognition internal build of 15 October 2026, compared with the previous internal version in the same run.',
    classification: 'internally-tested',
    dateLabel: '15 October 2026',
    dateSort: '2026-10-15',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'The newest form of knowledge generations verified internally.',
  },
  {
    id: 'visual-colour-equivalence',
    programId: 'vision',
    milestoneId: 'visual-structural-components',
    featuredOnHomePage: false,
    question: 'Do the fast computation paths match the reference for every color?',
    figure: '16,777,216',
    figureUnit: 'colors matched, six field computations',
    headline: 'Color-field paths match the reference exactly.',
    statement:
      'The color-field computation paths gave byte-identical results to the reference path for every possible 24-bit color, in each of six color-field computations.',
    whyItMatters: 'Checking every possible color leaves no untested corner.',
    scope: 'Vision internal build of 10 October 2026, one machine. Six color-field computations, not image processing in general. Synthetic and test images only.',
    classification: 'internally-tested',
    dateLabel: '10 October 2026',
    dateSort: '2026-10-10',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'The remaining defined behaviors implemented and tested.',
  },
  {
    id: 'visual-certified-test-run',
    programId: 'vision',
    milestoneId: 'visual-structural-components',
    featuredOnHomePage: false,
    question: 'Do the image-structure components pass in full?',
    figure: '573 / 573',
    figureUnit: 'image checks passed',
    headline: 'Image-structure components pass in full.',
    statement: '25 of 25 test suites passed in the recorded internal test run, and three image styles reproduce their reference outputs byte for byte.',
    whyItMatters: 'Byte-identical output is what lets a second party check the same result.',
    scope: 'Vision internal build of 10 October 2026. Not yet evaluated on real photographs.',
    classification: 'internally-tested',
    dateLabel: '10 October 2026',
    dateSort: '2026-10-10',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'Results on real-world images.',
  },
  {
    id: 'audio-certified-test-run',
    programId: 'audio',
    milestoneId: 'audio-architecture',
    featuredOnHomePage: false,
    question: 'Does the early audio architecture hold together under its own tests?',
    figure: '213 / 213',
    figureUnit: 'architecture-level tests passed',
    headline: 'Early audio architecture passes its tests.',
    statement: 'The audio research architecture passed all 213 of its structural tests.',
    whyItMatters: 'A tested skeleton is the starting point for measurement, not a measurement itself.',
    scope: 'Audio architecture internal build of 10 October 2026. Architecture-level testing only: no speech, music or audio analysis yet.',
    classification: 'internally-tested',
    dateLabel: '10 October 2026',
    dateSort: '2026-10-10',
    reviewRelationship: 'In-house automated test run.',
    nextExperiment: 'The remaining parts of the architecture specified, then the first audio measurements.',
  },
];

export const HOME_PAGE_CAPABILITIES = ESTABLISHED_CAPABILITIES.filter((capability) => capability.featuredOnHomePage);

export function establishedCapabilitiesFor(programId: ResearchProgramId): readonly EstablishedCapability[] {
  return ESTABLISHED_CAPABILITIES.filter((capability) => capability.programId === programId);
}

export function evidenceRecord(id: string): EstablishedCapability {
  const record = ESTABLISHED_CAPABILITIES.find((candidate) => candidate.id === id);
  if (!record) throw new Error(`Unknown evidence record: ${id}`);
  return record;
}
