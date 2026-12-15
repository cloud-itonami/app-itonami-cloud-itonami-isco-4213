export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4213" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-421-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pawnbrokingisco4213" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4213" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Pawnbroking & Small-Loan Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 4213 pawnbroking practice where a governor-gated actor manages collateral intake, appraisal, vault handling, and loan lifecycle under hard physical-AI invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pawnbroking-isco-4213-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PledgedItem": "entityId",
  "LoanAgreement": "entityId",
  "BorrowerRecord": "entityId",
  "VaultSlot": "entityId",
  "GovernorDecision": "entityId",
  "AppraisalReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-pledged-item": {
    "objectType": "PledgedItem",
    "primaryKey": "entityId"
  },
  "approve-loan-agreement": {
    "objectType": "LoanAgreement",
    "primaryKey": "entityId"
  },
  "hold-loan-agreement": {
    "objectType": "LoanAgreement",
    "primaryKey": "entityId"
  },
  "redeem-pledged-item": {
    "objectType": "PledgedItem",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "seal-vault-slot": {
    "objectType": "VaultSlot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
