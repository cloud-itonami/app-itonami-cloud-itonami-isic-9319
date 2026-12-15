export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9319" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-931-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.othersportsactivities" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9319" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 9319 Other Sports Activities Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for participant intake, sports-officiating assessment, anti-doping screening, and official-ruling finalization across licensed operators of other sports activities (ISIC Rev.5 9319)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/other-sports-activities-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ParticipantIntake": "entityId",
  "OfficiatingAssessment": "entityId",
  "AntiDopingScreening": "entityId",
  "OfficialRuling": "entityId",
  "EventRegistry": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-participant": {
    "objectType": "ParticipantIntake",
    "primaryKey": "entityId"
  },
  "conduct-doping-screening": {
    "objectType": "AntiDopingScreening",
    "primaryKey": "entityId"
  },
  "issue-official-ruling": {
    "objectType": "OfficialRuling",
    "primaryKey": "entityId"
  },
  "finalize-event-registry": {
    "objectType": "EventRegistry",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
