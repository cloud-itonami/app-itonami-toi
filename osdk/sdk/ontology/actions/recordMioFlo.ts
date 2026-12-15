import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMioFlo {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    avoidedCarbonGrams: {
      displayName: 'AvoidedCarbonGrams';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floId: {
      displayName: 'FloId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floLabel: {
      displayName: 'FloLabel';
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
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reusableHeatKwh: {
      displayName: 'ReusableHeatKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceJobId: {
      displayName: 'SourceJobId';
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
   * Create a flo ledger entry capturing avoided carbon and reusable heat from a completed routed job.
   */
  export interface Params {
    readonly avoidedCarbonGrams: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floId: ActionParam.PrimitiveType<'string'>;

    readonly floLabel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reusableHeatKwh: ActionParam.PrimitiveType<'double'>;

    readonly sourceJobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a flo ledger entry capturing avoided carbon and reusable heat from a completed routed job.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMioFlo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMioFlo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a flo ledger entry capturing avoided carbon and reusable heat from a completed routed job.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} avoidedCarbonGrams
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} floId
 * @param {ActionParam.PrimitiveType<"string">} floLabel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"double">} reusableHeatKwh
 * @param {ActionParam.PrimitiveType<"string">} [sourceJobId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMioFlo extends ActionDefinition<recordMioFlo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMioFlo';
    description: 'Create a flo ledger entry capturing avoided carbon and reusable heat from a completed routed job.';
    displayName: 'Record Mio Flo';
    modifiedEntities: {
      MioFlo: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMioFlo.ParamsDefinition;
    rid: 'ri.action.record-mio-flo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-mio-flo';

    signatures: recordMioFlo.Signatures;
  };
  apiName: 'recordMioFlo';
  type: 'action';
  unsanitizedApiName: 'record-mio-flo';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMioFlo: recordMioFlo = {
  apiName: 'recordMioFlo',
  type: 'action',
  unsanitizedApiName: 'record-mio-flo',
  osdkMetadata: $osdkMetadata,
};
