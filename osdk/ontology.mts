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
  description: "Common governed interface for cloud-itonami/app-itonami-toi under ADR-2608130100 and ADR-0093.",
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

export const objComputeSite = defineObject({
  apiName: "ComputeSite",
  displayName: "Compute Site",
  pluralDisplayName: "Compute Sites",
  description: "A physical or logical location where compute jobs can execute, scored by carbon, cooling, heat-sink, and transparency factors.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    carbonFactor: dbl(),
    surplusRenewable: dbl(),
    coolingFactor: dbl(),
    heatSinkBonus: dbl(),
    transparency: dbl(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMovableJob = defineObject({
  apiName: "MovableJob",
  displayName: "Movable Job",
  pluralDisplayName: "Movable Jobs",
  description: "A deferrable compute workload that can be routed to any site with sufficient capacity; never coerced if latency-bound or pinned.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    jobLabel: str(),
    isMovable: bool(),
    isPinned: bool(),
    latencyBound: bool(),
    energyBudgetKwh: dbl(),
    carbonSavingsGrams: dbl(),
    siteId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOkibiHeatDemand = defineObject({
  apiName: "OkibiHeatDemand",
  displayName: "Okibi Heat Demand",
  pluralDisplayName: "Okibi Heat Demands",
  description: "A thermal demand node that receives waste heat from compute sites, converting compute waste into useful thermal energy.",
  primaryKeyPropertyApiName: "demandId",
  titlePropertyApiName: "demandId",
  implementsInterfaces: interfaceMapping,
  properties: {
    demandId: str(),
    demandLabel: str(),
    requiredHeatKwh: dbl(),
    currentSupplyKwh: dbl(),
    isSatisfied: bool(),
    lastUpdatedAt: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMioFlo = defineObject({
  apiName: "MioFlo",
  displayName: "Mio Flo",
  pluralDisplayName: "Mio Flos",
  description: "A unit of routed savings representing avoided carbon and reusable heat, tracked as a cumulative ledger entry.",
  primaryKeyPropertyApiName: "floId",
  titlePropertyApiName: "floId",
  implementsInterfaces: interfaceMapping,
  properties: {
    floId: str(),
    floLabel: str(),
    avoidedCarbonGrams: dbl(),
    reusableHeatKwh: dbl(),
    sourceJobId: str(),
    recordedAt: ts(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoutingDecision = defineObject({
  apiName: "RoutingDecision",
  displayName: "Routing Decision",
  pluralDisplayName: "Routing Decisions",
  description: "An immutable record of a site-selection decision made by the toi scoring engine for a movable job.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    selectedSiteId: str(),
    decisionScore: dbl(),
    wasCoerced: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteAssignedJobs = defineLink({
  apiName: "siteAssignedJobs",
  one: {
    object: objComputeSite,
    metadata: {
      apiName: "assignedJobs",
      displayName: "assignedJobs",
      pluralDisplayName: "assignedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMovableJob,
    metadata: {
      apiName: "hostingSite",
      displayName: "hostingSite",
      pluralDisplayName: "hostingSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkJobGeneratedFlo = defineLink({
  apiName: "jobGeneratedFlo",
  one: {
    object: objMovableJob,
    metadata: {
      apiName: "generatedFlos",
      displayName: "generatedFlos",
      pluralDisplayName: "generatedFlos",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMioFlo,
    metadata: {
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkSiteFeedsOkibi = defineLink({
  apiName: "siteFeedsOkibi",
  one: {
    object: objComputeSite,
    metadata: {
      apiName: "feedsDemands",
      displayName: "feedsDemands",
      pluralDisplayName: "feedsDemands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOkibiHeatDemand,
    metadata: {
      apiName: "receivingDemand",
      displayName: "receivingDemand",
      pluralDisplayName: "receivingDemand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkDecisionSelectedSite = defineLink({
  apiName: "decisionSelectedSite",
  one: {
    object: objRoutingDecision,
    metadata: {
      apiName: "selectedByDecisions",
      displayName: "selectedByDecisions",
      pluralDisplayName: "selectedByDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeSite,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkDecisionForJob = defineLink({
  apiName: "decisionForJob",
  one: {
    object: objRoutingDecision,
    metadata: {
      apiName: "decisionsForJobs",
      displayName: "decisionsForJobs",
      pluralDisplayName: "decisionsForJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMovableJob,
    metadata: {
      apiName: "decisionSubject",
      displayName: "decisionSubject",
      pluralDisplayName: "decisionSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionScoreComputeSite = defineCreateObjectAction({
  objectType: objComputeSite,
  apiName: "score-compute-site",
  displayName: "Score Compute Site",
  description: "Recompute the composite site score using the weighted formula (carbon, renewable, cooling, heat-sink, transparency) and update lastScoredAt.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    carbonFactor: reqDbl(),
    surplusRenewable: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRouteMovableJob = defineCreateObjectAction({
  objectType: objMovableJob,
  apiName: "route-movable-job",
  displayName: "Route Movable Job",
  description: "Select the highest-scoring eligible ComputeSite for a movable job, create a RoutingDecision, and link the job to the site. Refuses to route pinned or latency-bound jobs.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    jobLabel: reqStr(),
    isMovable: reqBool(),
    isPinned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMioFlo = defineCreateObjectAction({
  objectType: objMioFlo,
  apiName: "record-mio-flo",
  displayName: "Record Mio Flo",
  description: "Create a flo ledger entry capturing avoided carbon and reusable heat from a completed routed job.",
  status: "active",
  parameterConfiguration: {
    floId: reqStr(),
    floLabel: reqStr(),
    avoidedCarbonGrams: reqDbl(),
    reusableHeatKwh: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileOkibiDemand = defineCreateObjectAction({
  objectType: objOkibiHeatDemand,
  apiName: "reconcile-okibi-demand",
  displayName: "Reconcile Okibi Demand",
  description: "Update currentSupplyKwh and isSatisfied based on active heat-sink links from ComputeSites.",
  status: "active",
  parameterConfiguration: {
    demandId: reqStr(),
    demandLabel: reqStr(),
    requiredHeatKwh: reqDbl(),
    currentSupplyKwh: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateComputeSite = defineCreateObjectAction({
  objectType: objComputeSite,
  apiName: "deactivate-compute-site",
  displayName: "Deactivate Compute Site",
  description: "Set isActive to false, preventing new job routing to this site while preserving existing assignments.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    carbonFactor: reqDbl(),
    surplusRenewable: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
