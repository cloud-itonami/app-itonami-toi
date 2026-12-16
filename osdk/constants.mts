export const REPO_FULL_NAME = "cloud-itonami/app-itonami-toi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-toi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toicomputethermalrouting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiToi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toi Compute Thermal Routing" as const;
export const ONTOLOGY_SUMMARY = "Ontology for routing deferrable compute jobs to energy-optimal sites and feeding waste heat to okibi demand." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "toiComputeThermalRoutingToRepositoryAnchor",
    "fromObject": "ComputeSite",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "toiComputeThermalRoutingToCanonicalParent",
    "fromObject": "ComputeSite",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/toi-compute-thermal-routing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComputeSite": "entityId",
  "MovableJob": "entityId",
  "OkibiHeatDemand": "entityId",
  "RoutingDecision": "entityId",
  "MioFlo": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "score-compute-site": {
    "objectType": "ComputeSite",
    "primaryKey": "entityId"
  },
  "route-movable-job": {
    "objectType": "MovableJob",
    "primaryKey": "entityId"
  },
  "reconcile-okibi-demand": {
    "objectType": "OkibiHeatDemand",
    "primaryKey": "entityId"
  },
  "record-mio-flo": {
    "objectType": "MioFlo",
    "primaryKey": "entityId"
  },
  "deactivate-compute-site": {
    "objectType": "ComputeSite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
