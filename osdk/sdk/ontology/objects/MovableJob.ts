import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComputeSite } from './ComputeSite.js';
import type { MioFlo } from './MioFlo.js';
import type { RoutingDecision } from './RoutingDecision.js';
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

export namespace MovableJob {
  export type PropertyKeys =
    | 'carbonSavingsGrams'
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'energyBudgetKwh'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMovable'
    | 'isPinned'
    | 'jobId'
    | 'jobLabel'
    | 'latencyBound'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly decisionSubject: $SingleLinkAccessor<RoutingDecision>;
    readonly generatedFlos: MioFlo.ObjectSet;
    readonly hostingSite: $SingleLinkAccessor<ComputeSite>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CarbonSavingsGrams'
     */
    readonly carbonSavingsGrams: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnergyBudgetKwh'
     */
    readonly energyBudgetKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsMovable'
     */
    readonly isMovable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPinned'
     */
    readonly isPinned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'JobLabel'
     */
    readonly jobLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LatencyBound'
     */
    readonly latencyBound: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MovableJob, MovableJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MovableJob.Props = keyof MovableJob.Props,
  > = $Osdk.Instance<MovableJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MovableJob.Props = keyof MovableJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MovableJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MovableJob';
  primaryKeyApiName: 'jobId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MovableJob.ObjectSet;
    props: MovableJob.Props;
    linksType: MovableJob.Links;
    strictProps: MovableJob.StrictProps;
    requiredProps: 'jobId';
    apiName: 'MovableJob';
    description: 'A deferrable compute workload that can be routed to any site with sufficient capacity; never coerced if latency-bound or pinned.';
    displayName: 'Movable Job';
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
      decisionSubject: $ObjectMetadata.Link<RoutingDecision, false>;
      generatedFlos: $ObjectMetadata.Link<MioFlo, true>;
      hostingSite: $ObjectMetadata.Link<ComputeSite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jobId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CarbonSavingsGrams'
       */
      carbonSavingsGrams: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnergyBudgetKwh'
       */
      energyBudgetKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsMovable'
       */
      isMovable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPinned'
       */
      isPinned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobLabel'
       */
      jobLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LatencyBound'
       */
      latencyBound: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MovableJob';
    status: 'ACTIVE';
    titleProperty: 'jobId';
    type: 'object';
    visibility: undefined;
  };
}

export const MovableJob = {
  type: 'object',
  apiName: 'MovableJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jobId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MovableJob',
  },
} satisfies MovableJob & { internalDoNotUseMetadata: { rid: string } } as MovableJob;
