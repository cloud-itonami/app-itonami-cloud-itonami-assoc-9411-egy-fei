export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-egy-fei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.egyfeiindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411EgyFe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Egyptian Industries Federation Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Federation of Egyptian Industries (FEI) industry self-regulatory rule catalog aligned to ISIC 9411, tracking membership, rules, compliance events, and audit history." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/egy-fei-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryAssociation": "entityId",
  "RegulatoryRule": "entityId",
  "MemberOrganization": "entityId",
  "ComplianceEvent": "entityId",
  "AuditLedgerEntry": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-member-organization": {
    "objectType": "MemberOrganization",
    "primaryKey": "entityId"
  },
  "publish-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "record-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "adopt-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "entityId"
  },
  "revoke-member-membership": {
    "objectType": "MemberOrganization",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
