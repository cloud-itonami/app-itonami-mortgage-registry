export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mortgage-registry" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mortgage-registry-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mortgageregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMortgageRegistry" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mortgage Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "A jurisdiction-keyed catalog of how a loan secured on real property is taken out and perfected, which public support programmes that jurisdiction operates, and which organizations own each of those." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mortgage-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Jurisdiction": "entityId",
  "MortgageProcedure": "entityId",
  "SupportProgramme": "entityId",
  "Organization": "entityId",
  "ProcedureStep": "entityId",
  "EligibilityCriterion": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-jurisdiction-catalog": {
    "objectType": "Jurisdiction",
    "primaryKey": "entityId"
  },
  "activate-support-programme": {
    "objectType": "SupportProgramme",
    "primaryKey": "entityId"
  },
  "deactivate-support-programme": {
    "objectType": "SupportProgramme",
    "primaryKey": "entityId"
  },
  "register-procedure-step": {
    "objectType": "ProcedureStep",
    "primaryKey": "entityId"
  },
  "verify-eligibility-criterion": {
    "objectType": "EligibilityCriterion",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
