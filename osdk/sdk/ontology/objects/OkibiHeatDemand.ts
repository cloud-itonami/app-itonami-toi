import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComputeSite } from './ComputeSite.js';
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

export namespace OkibiHeatDemand {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentSupplyKwh'
    | 'demandId'
    | 'demandLabel'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSatisfied'
    | 'lastUpdatedAt'
    | 'requiredHeatKwh'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly receivingDemand: $SingleLinkAccessor<ComputeSite>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentSupplyKwh'
     */
    readonly currentSupplyKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DemandId'
     */
    readonly demandId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DemandLabel'
     */
    readonly demandLabel: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSatisfied'
     */
    readonly isSatisfied: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdatedAt'
     */
    readonly lastUpdatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiredHeatKwh'
     */
    readonly requiredHeatKwh: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OkibiHeatDemand, OkibiHeatDemand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OkibiHeatDemand.Props = keyof OkibiHeatDemand.Props,
  > = $Osdk.Instance<OkibiHeatDemand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OkibiHeatDemand.Props = keyof OkibiHeatDemand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OkibiHeatDemand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OkibiHeatDemand';
  primaryKeyApiName: 'demandId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OkibiHeatDemand.ObjectSet;
    props: OkibiHeatDemand.Props;
    linksType: OkibiHeatDemand.Links;
    strictProps: OkibiHeatDemand.StrictProps;
    requiredProps: 'demandId';
    apiName: 'OkibiHeatDemand';
    description: 'A thermal demand node that receives waste heat from compute sites, converting compute waste into useful thermal energy.';
    displayName: 'Okibi Heat Demand';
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
      receivingDemand: $ObjectMetadata.Link<ComputeSite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'demandId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentSupplyKwh'
       */
      currentSupplyKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DemandId'
       */
      demandId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DemandLabel'
       */
      demandLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSatisfied'
       */
      isSatisfied: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdatedAt'
       */
      lastUpdatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiredHeatKwh'
       */
      requiredHeatKwh: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.OkibiHeatDemand';
    status: 'ACTIVE';
    titleProperty: 'demandId';
    type: 'object';
    visibility: undefined;
  };
}

export const OkibiHeatDemand = {
  type: 'object',
  apiName: 'OkibiHeatDemand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'demandId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OkibiHeatDemand',
  },
} satisfies OkibiHeatDemand & { internalDoNotUseMetadata: { rid: string } } as OkibiHeatDemand;
