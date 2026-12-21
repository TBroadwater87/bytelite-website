export type EvidenceStatus =
  | 'research-concept'
  | 'active-development'
  | 'implemented-unverified'
  | 'internally-tested'
  | 'internally-validated'
  | 'separately-reproduced'
  | 'independently-verified'
  | 'production-qualified'
  | 'not-yet-demonstrated'
  | 'blocked-under-review';

export type EvidenceScope = 'none' | 'internal' | 'independent';

export type StatusTone = 'neutral' | 'progress' | 'tested' | 'verified' | 'caution';

export interface EvidenceStatusDefinition {
  status: EvidenceStatus;
  label: string;
  meaning: string;
  tone: StatusTone;
  evidenceScopeCeiling: EvidenceScope;
}

/**
 * The public evidence vocabulary. Labels are short; meanings are exact.
 * "Separately reproduced" is a repeat of a recorded result by a separate engineering review
 * commissioned by ByteLite LLC. It is not an outside audit and never counts as external evaluation.
 */
export const EVIDENCE_STATUS_DEFINITIONS: readonly EvidenceStatusDefinition[] = [
  {
    status: 'research-concept',
    label: 'Research objective',
    meaning: 'A defined question or intended capability. Nothing has been built for it yet.',
    tone: 'neutral',
    evidenceScopeCeiling: 'none',
  },
  {
    status: 'not-yet-demonstrated',
    label: 'Not yet demonstrated',
    meaning: 'A goal that has not been shown to work. Any partial internal results are listed with it.',
    tone: 'neutral',
    evidenceScopeCeiling: 'internal',
  },
  {
    status: 'active-development',
    label: 'In development',
    meaning: 'Engineering is under way. Internal results so far are listed; the milestone is not complete.',
    tone: 'progress',
    evidenceScopeCeiling: 'internal',
  },
  {
    status: 'implemented-unverified',
    label: 'Prototype',
    meaning: 'Software exists, but its required checks have not yet been completed and accepted.',
    tone: 'progress',
    evidenceScopeCeiling: 'internal',
  },
  {
    status: 'internally-tested',
    label: 'Internally tested',
    meaning: 'Automated tests written by ByteLite LLC pass for the stated scope. Nobody outside the company has checked it.',
    tone: 'tested',
    evidenceScopeCeiling: 'internal',
  },
  {
    status: 'internally-validated',
    label: 'Internally validated',
    meaning: 'Tested, and reviewed against written acceptance criteria inside the company. Still not independent.',
    tone: 'tested',
    evidenceScopeCeiling: 'internal',
  },
  {
    status: 'separately-reproduced',
    label: 'Separately reproduced',
    meaning: 'A separate engineering review repeated the recorded result for the stated scope. It is not an outside audit or an external evaluation.',
    tone: 'tested',
    evidenceScopeCeiling: 'internal',
  },
  {
    status: 'independently-verified',
    label: 'Externally evaluated',
    meaning: 'Someone outside ByteLite LLC reproduced the result under conditions they controlled.',
    tone: 'verified',
    evidenceScopeCeiling: 'independent',
  },
  {
    status: 'production-qualified',
    label: 'Production validated',
    meaning: 'Shown to be dependable enough to run real workloads for real users.',
    tone: 'verified',
    evidenceScopeCeiling: 'independent',
  },
  {
    status: 'blocked-under-review',
    label: 'Paused for review',
    meaning: 'Work is paused until an open engineering, governance or business decision is resolved.',
    tone: 'caution',
    evidenceScopeCeiling: 'none',
  },
];

export function definitionOf(status: EvidenceStatus): EvidenceStatusDefinition {
  const definition = EVIDENCE_STATUS_DEFINITIONS.find((candidate) => candidate.status === status);
  if (!definition) throw new Error(`Unknown evidence status: ${status}`);
  return definition;
}

export interface ClaimClass {
  label: string;
  meaning: string;
}

export const DEMONSTRATED_CLAIM_CLASS: ClaimClass = {
  label: 'Shown so far',
  meaning: 'Measured in our own tests, within the stated scope.',
};

export const DESIGN_POSSIBILITY_CLAIM_CLASS: ClaimClass = {
  label: 'Possible by design',
  meaning: 'What the architecture is meant to allow. It has not been shown, so it is not a result.',
};

export const FUTURE_WORK_CLAIM_CLASS: ClaimClass = {
  label: 'Future work',
  meaning: 'The next steps and what they must show. None of this is a result yet.',
};

export const CLAIM_CLASSES: readonly ClaimClass[] = [DEMONSTRATED_CLAIM_CLASS, DESIGN_POSSIBILITY_CLAIM_CLASS, FUTURE_WORK_CLAIM_CLASS];

export const EVIDENCE_SCOPE_LABEL: Record<EvidenceScope, string> = {
  none: 'No evidence claimed',
  internal: 'ByteLite LLC evidence only',
  independent: 'Outside evidence',
};
