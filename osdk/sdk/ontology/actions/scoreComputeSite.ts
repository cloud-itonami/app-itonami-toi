import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scoreComputeSite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    carbonFactor: {
      displayName: 'CarbonFactor';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    coolingFactor: {
      displayName: 'CoolingFactor';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    heatSinkBonus: {
      displayName: 'HeatSinkBonus';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surplusRenewable: {
      displayName: 'SurplusRenewable';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transparency: {
      displayName: 'Transparency';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Recompute the composite site score using carbon-factor, surplus-renewable, cooling-factor, heat-sink-bonus, and transparency weights.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly carbonFactor: ActionParam.PrimitiveType<'double'>;

    readonly coolingFactor?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heatSinkBonus?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly surplusRenewable: ActionParam.PrimitiveType<'double'>;

    readonly transparency?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the composite site score using carbon-factor, surplus-renewable, cooling-factor, heat-sink-bonus, and transparency weights.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scoreComputeSite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scoreComputeSite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the composite site score using carbon-factor, surplus-renewable, cooling-factor, heat-sink-bonus, and transparency weights.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} carbonFactor
 * @param {ActionParam.PrimitiveType<"double">} [coolingFactor]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [heatSinkBonus]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"double">} surplusRenewable
 * @param {ActionParam.PrimitiveType<"double">} [transparency]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scoreComputeSite extends ActionDefinition<scoreComputeSite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scoreComputeSite';
    description: 'Recompute the composite site score using carbon-factor, surplus-renewable, cooling-factor, heat-sink-bonus, and transparency weights.';
    displayName: 'Score Compute Site';
    modifiedEntities: {
      ComputeSite: {
        created: true;
        modified: false;
      };
    };
    parameters: scoreComputeSite.ParamsDefinition;
    rid: 'ri.action.score-compute-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'score-compute-site';

    signatures: scoreComputeSite.Signatures;
  };
  apiName: 'scoreComputeSite';
  type: 'action';
  unsanitizedApiName: 'score-compute-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const scoreComputeSite: scoreComputeSite = {
  apiName: 'scoreComputeSite',
  type: 'action',
  unsanitizedApiName: 'score-compute-site',
  osdkMetadata: $osdkMetadata,
};
