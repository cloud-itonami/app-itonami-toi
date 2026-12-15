export const REPO_FULL_NAME = "cloud-itonami/app-itonami-toi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-toi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toicomputerouting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiToi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toi Compute Routing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the Energy Order Protocol's compute leg: scoring sites, routing movable jobs, and tracking carbon and heat savings as flo." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/toi-compute-routing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComputeSite": "siteId",
  "MovableJob": "jobId",
  "OkibiHeatDemand": "demandId",
  "MioFlo": "floId",
  "RoutingDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "score-compute-site": {
    "objectType": "ComputeSite",
    "primaryKey": "siteId"
  },
  "route-movable-job": {
    "objectType": "MovableJob",
    "primaryKey": "jobId"
  },
  "record-mio-flo": {
    "objectType": "MioFlo",
    "primaryKey": "floId"
  },
  "reconcile-okibi-demand": {
    "objectType": "OkibiHeatDemand",
    "primaryKey": "demandId"
  },
  "deactivate-compute-site": {
    "objectType": "ComputeSite",
    "primaryKey": "siteId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
