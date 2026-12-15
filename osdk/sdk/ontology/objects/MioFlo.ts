import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MovableJob } from './MovableJob.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MioFlo {
  export type PropertyKeys =
    | 'avoidedCarbonGrams'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'floId'
    | 'floLabel'
    | 'governanceStatus'
    | 'jobId'
    | 'recordedAt'
    | 'reusableHeatKwh'
    | 'sourceJobId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceJob: $SingleLinkAccessor<MovableJob>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AvoidedCarbonGrams'
     */
    readonly avoidedCarbonGrams: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FloId'
     */
    readonly floId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FloLabel'
     */
    readonly floLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReusableHeatKwh'
     */
    readonly reusableHeatKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceJobId'
     */
    readonly sourceJobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MioFlo, MioFlo.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MioFlo.Props = keyof MioFlo.Props,
  > = $Osdk.Instance<MioFlo, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MioFlo.Props = keyof MioFlo.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MioFlo extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MioFlo';
  primaryKeyApiName: 'floId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MioFlo.ObjectSet;
    props: MioFlo.Props;
    linksType: MioFlo.Links;
    strictProps: MioFlo.StrictProps;
    requiredProps: 'floId';
    apiName: 'MioFlo';
    description: 'A unit of routed savings representing avoided carbon and reusable heat, tracked as a cumulative ledger entry.';
    displayName: 'Mio Flo';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceJob: $ObjectMetadata.Link<MovableJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'floId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AvoidedCarbonGrams'
       */
      avoidedCarbonGrams: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FloId'
       */
      floId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FloLabel'
       */
      floLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReusableHeatKwh'
       */
      reusableHeatKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceJobId'
       */
      sourceJobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MioFlo';
    status: 'ACTIVE';
    titleProperty: 'floId';
    type: 'object';
    visibility: undefined;
  };
}

export const MioFlo = {
  type: 'object',
  apiName: 'MioFlo',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'floId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MioFlo',
  },
} satisfies MioFlo & { internalDoNotUseMetadata: { rid: string } } as MioFlo;
