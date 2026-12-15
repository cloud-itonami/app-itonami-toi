import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileOkibiDemand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentSupplyKwh: {
      displayName: 'CurrentSupplyKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    demandId: {
      displayName: 'DemandId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    demandLabel: {
      displayName: 'DemandLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isSatisfied: {
      displayName: 'IsSatisfied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdatedAt: {
      displayName: 'LastUpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requiredHeatKwh: {
      displayName: 'RequiredHeatKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Update currentSupplyKwh and isSatisfied based on active heat-sink links from ComputeSites.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentSupplyKwh: ActionParam.PrimitiveType<'double'>;

    readonly demandId: ActionParam.PrimitiveType<'string'>;

    readonly demandLabel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSatisfied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiredHeatKwh: ActionParam.PrimitiveType<'double'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update currentSupplyKwh and isSatisfied based on active heat-sink links from ComputeSites.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileOkibiDemand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileOkibiDemand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update currentSupplyKwh and isSatisfied based on active heat-sink links from ComputeSites.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentSupplyKwh
 * @param {ActionParam.PrimitiveType<"string">} demandId
 * @param {ActionParam.PrimitiveType<"string">} demandLabel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSatisfied]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdatedAt]
 * @param {ActionParam.PrimitiveType<"double">} requiredHeatKwh
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileOkibiDemand extends ActionDefinition<reconcileOkibiDemand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileOkibiDemand';
    description: 'Update currentSupplyKwh and isSatisfied based on active heat-sink links from ComputeSites.';
    displayName: 'Reconcile Okibi Demand';
    modifiedEntities: {
      OkibiHeatDemand: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileOkibiDemand.ParamsDefinition;
    rid: 'ri.action.reconcile-okibi-demand';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-okibi-demand';

    signatures: reconcileOkibiDemand.Signatures;
  };
  apiName: 'reconcileOkibiDemand';
  type: 'action';
  unsanitizedApiName: 'reconcile-okibi-demand';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileOkibiDemand: reconcileOkibiDemand = {
  apiName: 'reconcileOkibiDemand',
  type: 'action',
  unsanitizedApiName: 'reconcile-okibi-demand',
  osdkMetadata: $osdkMetadata,
};
