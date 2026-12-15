import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9319 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objParticipantIntake = defineObject({
  apiName: "ParticipantIntake",
  displayName: "Participant Intake Record",
  pluralDisplayName: "Participant Intake Records",
  description: "A registered participant entry for a sports event, capturing identity, eligibility, and consent state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    participantName: str(),
    registrationDate: ts(),
    eligibilityScore: dbl(),
    consentGranted: bool(),
    jurisdictionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOfficiatingAssessment = defineObject({
  apiName: "OfficiatingAssessment",
  displayName: "Officiating Assessment",
  pluralDisplayName: "Officiating Assessments",
  description: "Per-jurisdiction sports-officiating and anti-doping regulatory assessment record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    regulatoryStatus: str(),
    violationCount: int(),
    riskIndex: dbl(),
    assessmentNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAntiDopingScreening = defineObject({
  apiName: "AntiDopingScreening",
  displayName: "Anti-Doping Screening",
  pluralDisplayName: "Anti-Doping Screenings",
  description: "Anti-doping control screening result for a participant at a given event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningDate: ts(),
    sampleType: str(),
    substanceDetected: bool(),
    chainOfCustodyId: str(),
    labCertificationLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOfficialRuling = defineObject({
  apiName: "OfficialRuling",
  displayName: "Official Ruling",
  pluralDisplayName: "Official Rulings",
  description: "Finalized official ruling or result for a sports event or participant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rulingDate: ts(),
    rulingOutcome: str(),
    appealWindowDays: int(),
    finalized: bool(),
    governingBodyCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventRegistry = defineObject({
  apiName: "EventRegistry",
  displayName: "Event Registry Entry",
  pluralDisplayName: "Event Registry Entrys",
  description: "Registry entry for a sports event within the ISIC 9319 domain, tracking lifecycle and governance state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    eventDate: ts(),
    venueLocation: str(),
    participantCount: int(),
    governancePhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit trail entry recording state transitions and governance actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionTimestamp: ts(),
    actorIdentity: str(),
    actionType: str(),
    ledgerHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEventHasParticipant = defineLink({
  apiName: "eventHasParticipant",
  one: {
    object: objEventRegistry,
    metadata: {
      apiName: "participantIntakes",
      displayName: "participantIntakes",
      pluralDisplayName: "participantIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipantIntake,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipantHasScreening = defineLink({
  apiName: "participantHasScreening",
  one: {
    object: objParticipantIntake,
    metadata: {
      apiName: "antiDopingScreenings",
      displayName: "antiDopingScreenings",
      pluralDisplayName: "antiDopingScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAntiDopingScreening,
    metadata: {
      apiName: "parentParticipant",
      displayName: "parentParticipant",
      pluralDisplayName: "parentParticipant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipantHasAssessment = defineLink({
  apiName: "participantHasAssessment",
  one: {
    object: objParticipantIntake,
    metadata: {
      apiName: "officiatingAssessments",
      displayName: "officiatingAssessments",
      pluralDisplayName: "officiatingAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfficiatingAssessment,
    metadata: {
      apiName: "parentParticipant",
      displayName: "parentParticipant",
      pluralDisplayName: "parentParticipant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventHasRuling = defineLink({
  apiName: "eventHasRuling",
  one: {
    object: objEventRegistry,
    metadata: {
      apiName: "officialRulings",
      displayName: "officialRulings",
      pluralDisplayName: "officialRulings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfficialRuling,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRulingHasLedgerEntry = defineLink({
  apiName: "rulingHasLedgerEntry",
  one: {
    object: objOfficialRuling,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "parentRuling",
      displayName: "parentRuling",
      pluralDisplayName: "parentRuling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterParticipant = defineCreateObjectAction({
  objectType: objParticipantIntake,
  apiName: "register-participant",
  displayName: "Register Participant",
  description: "Create a new participant intake record with eligibility validation and consent capture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    participantName: reqStr(),
    registrationDate: reqTs(),
    eligibilityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductDopingScreening = defineCreateObjectAction({
  objectType: objAntiDopingScreening,
  apiName: "conduct-doping-screening",
  displayName: "Conduct Anti-Doping Screening",
  description: "Record an anti-doping screening result linked to a participant, enforcing chain-of-custody integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningDate: reqTs(),
    sampleType: reqStr(),
    substanceDetected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueOfficialRuling = defineCreateObjectAction({
  objectType: objOfficialRuling,
  apiName: "issue-official-ruling",
  displayName: "Issue Official Ruling",
  description: "Finalize an official ruling for an event or participant, setting the appeal window and governing body.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rulingDate: reqTs(),
    rulingOutcome: reqStr(),
    appealWindowDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeEventRegistry = defineCreateObjectAction({
  objectType: objEventRegistry,
  apiName: "finalize-event-registry",
  displayName: "Finalize Event Registry",
  description: "Transition an event registry entry to finalized governance phase, locking further participant modifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    eventDate: reqTs(),
    venueLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Mark an audit ledger entry as immutable, computing and verifying its cryptographic hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionTimestamp: reqTs(),
    actorIdentity: reqStr(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
