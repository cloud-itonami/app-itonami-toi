import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objComputeSite = defineObject({
  apiName: "ComputeSite",
  displayName: "Compute Site",
  pluralDisplayName: "Compute Sites",
  description: "A physical location hosting compute capacity, scored on carbon, renewable surplus, cooling, heat-sink, and transparency factors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    carbonFactor: dbl(),
    surplusRenewable: dbl(),
    coolingFactor: dbl(),
    heatSinkBonus: dbl(),
    transparency: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMovableJob = defineObject({
  apiName: "MovableJob",
  displayName: "Movable Job",
  pluralDisplayName: "Movable Jobs",
  description: "A deferrable compute workload that can be routed across sites as an energy-flow valve.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobName: str(),
    energyBudgetKwh: dbl(),
    isLatencyBound: bool(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOkibiHeatDemand = defineObject({
  apiName: "OkibiHeatDemand",
  displayName: "Okibi Heat Demand",
  pluralDisplayName: "Okibi Heat Demands",
  description: "A thermal demand record that receives waste heat from compute sites via the Energy Order Protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    demandName: str(),
    requiredHeatKwh: dbl(),
    fulfilledHeatKwh: dbl(),
    reconciliationStatus: str(),
    lastReconciledAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoutingDecision = defineObject({
  apiName: "RoutingDecision",
  displayName: "Routing Decision",
  pluralDisplayName: "Routing Decisions",
  description: "An immutable record of where a movable job was routed and the score that drove the decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compositeScore: dbl(),
    decisionRationale: str(),
    decidedAt: ts(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMioFlo = defineObject({
  apiName: "MioFlo",
  displayName: "Mio Flo",
  pluralDisplayName: "Mio Flos",
  description: "A flow record tracking energy and heat movement between compute sites and okibi demands.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowType: str(),
    volumeKwh: dbl(),
    recordedAt: ts(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJobRoutedToSite = defineLink({
  apiName: "jobRoutedToSite",
  one: {
    object: objMovableJob,
    metadata: {
      apiName: "routedJobs",
      displayName: "routedJobs",
      pluralDisplayName: "routedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeSite,
    metadata: {
      apiName: "routingSite",
      displayName: "routingSite",
      pluralDisplayName: "routingSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteFeedsHeatToDemand = defineLink({
  apiName: "siteFeedsHeatToDemand",
  one: {
    object: objComputeSite,
    metadata: {
      apiName: "fedDemands",
      displayName: "fedDemands",
      pluralDisplayName: "fedDemands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOkibiHeatDemand,
    metadata: {
      apiName: "feedingSite",
      displayName: "feedingSite",
      pluralDisplayName: "feedingSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionForJob = defineLink({
  apiName: "decisionForJob",
  one: {
    object: objRoutingDecision,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMovableJob,
    metadata: {
      apiName: "decisionJob",
      displayName: "decisionJob",
      pluralDisplayName: "decisionJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionAtSite = defineLink({
  apiName: "decisionAtSite",
  one: {
    object: objRoutingDecision,
    metadata: {
      apiName: "siteDecisions",
      displayName: "siteDecisions",
      pluralDisplayName: "siteDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeSite,
    metadata: {
      apiName: "decisionSite",
      displayName: "decisionSite",
      pluralDisplayName: "decisionSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlowFromSiteToDemand = defineLink({
  apiName: "flowFromSiteToDemand",
  one: {
    object: objMioFlo,
    metadata: {
      apiName: "targetDemands",
      displayName: "targetDemands",
      pluralDisplayName: "targetDemands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOkibiHeatDemand,
    metadata: {
      apiName: "sourceFlow",
      displayName: "sourceFlow",
      pluralDisplayName: "sourceFlow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "toiComputeThermalRoutingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "toiComputeThermalRoutingGovernedRecords",
      displayName: "toiComputeThermalRoutingGovernedRecords",
      pluralDisplayName: "toiComputeThermalRoutingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeSite,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "toiComputeThermalRoutingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "toiComputeThermalRoutingDomainItems",
      displayName: "toiComputeThermalRoutingDomainItems",
      pluralDisplayName: "toiComputeThermalRoutingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeSite,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionScoreComputeSite = defineCreateObjectAction({
  objectType: objComputeSite,
  apiName: "score-compute-site",
  displayName: "Score Compute Site",
  description: "Recompute the composite site score using carbon-factor, surplus-renewable, cooling-factor, heat-sink-bonus, and transparency weights.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
  description: "Route a deferrable job to the highest-scoring eligible compute site and create a RoutingDecision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobName: reqStr(),
    energyBudgetKwh: reqDbl(),
    isLatencyBound: reqBool(),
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
  description: "Reconcile fulfilled heat against required heat for an okibi demand record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    demandName: reqStr(),
    requiredHeatKwh: reqDbl(),
    fulfilledHeatKwh: reqDbl(),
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
  description: "Record an energy or heat flow event between a compute site and an okibi heat demand.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowType: reqStr(),
    volumeKwh: reqDbl(),
    recordedAt: reqTs(),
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
  description: "Mark a compute site as inactive, preventing new job routing to it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
