import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace routeMovableJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carbonSavingsGrams: {
      displayName: 'CarbonSavingsGrams';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    energyBudgetKwh: {
      displayName: 'EnergyBudgetKwh';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMovable: {
      displayName: 'IsMovable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isPinned: {
      displayName: 'IsPinned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jobLabel: {
      displayName: 'JobLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    latencyBound: {
      displayName: 'LatencyBound';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Select the highest-scoring eligible ComputeSite for a movable job, create a RoutingDecision, and link the job to the site. Refuses to route pinned or latency-bound jobs.
   */
  export interface Params {
    readonly carbonSavingsGrams?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyBudgetKwh?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMovable: ActionParam.PrimitiveType<'boolean'>;

    readonly isPinned: ActionParam.PrimitiveType<'boolean'>;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly jobLabel: ActionParam.PrimitiveType<'string'>;

    readonly latencyBound?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Select the highest-scoring eligible ComputeSite for a movable job, create a RoutingDecision, and link the job to the site. Refuses to route pinned or latency-bound jobs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: routeMovableJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<routeMovableJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Select the highest-scoring eligible ComputeSite for a movable job, create a RoutingDecision, and link the job to the site. Refuses to route pinned or latency-bound jobs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [carbonSavingsGrams]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [energyBudgetKwh]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMovable
 * @param {ActionParam.PrimitiveType<"boolean">} isPinned
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"string">} jobLabel
 * @param {ActionParam.PrimitiveType<"boolean">} [latencyBound]
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface routeMovableJob extends ActionDefinition<routeMovableJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'routeMovableJob';
    description: 'Select the highest-scoring eligible ComputeSite for a movable job, create a RoutingDecision, and link the job to the site. Refuses to route pinned or latency-bound jobs.';
    displayName: 'Route Movable Job';
    modifiedEntities: {
      MovableJob: {
        created: true;
        modified: false;
      };
    };
    parameters: routeMovableJob.ParamsDefinition;
    rid: 'ri.action.route-movable-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'route-movable-job';

    signatures: routeMovableJob.Signatures;
  };
  apiName: 'routeMovableJob';
  type: 'action';
  unsanitizedApiName: 'route-movable-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const routeMovableJob: routeMovableJob = {
  apiName: 'routeMovableJob',
  type: 'action',
  unsanitizedApiName: 'route-movable-job',
  osdkMetadata: $osdkMetadata,
};
