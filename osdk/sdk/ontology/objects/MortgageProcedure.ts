import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Jurisdiction } from './Jurisdiction.js';
import type { ProcedureStep } from './ProcedureStep.js';
import type { Organization } from './Organization.js';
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

export namespace MortgageProcedure {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedDurationDays'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPubliclyRegisterable'
    | 'mandatoryStepCount'
    | 'procedureName'
    | 'procedurePhase'
    | 'requiresNotary'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly jurisdiction: $SingleLinkAccessor<Jurisdiction>;
    readonly operatingOrganization: $SingleLinkAccessor<Organization>;
    readonly steps: ProcedureStep.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationDays'
     */
    readonly estimatedDurationDays: $PropType['integer'] | undefined;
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
     *   display name: 'IsPubliclyRegisterable'
     */
    readonly isPubliclyRegisterable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MandatoryStepCount'
     */
    readonly mandatoryStepCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureName'
     */
    readonly procedureName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedurePhase'
     */
    readonly procedurePhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresNotary'
     */
    readonly requiresNotary: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MortgageProcedure, MortgageProcedure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MortgageProcedure.Props = keyof MortgageProcedure.Props,
  > = $Osdk.Instance<MortgageProcedure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MortgageProcedure.Props = keyof MortgageProcedure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MortgageProcedure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MortgageProcedure';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MortgageProcedure.ObjectSet;
    props: MortgageProcedure.Props;
    linksType: MortgageProcedure.Links;
    strictProps: MortgageProcedure.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MortgageProcedure';
    description: 'A documented step-by-step procedure for originating, securing, or perfecting a mortgage loan within a jurisdiction.';
    displayName: 'Mortgage Procedure';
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
      jurisdiction: $ObjectMetadata.Link<Jurisdiction, false>;
      operatingOrganization: $ObjectMetadata.Link<Organization, false>;
      steps: $ObjectMetadata.Link<ProcedureStep, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationDays'
       */
      estimatedDurationDays: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsPubliclyRegisterable'
       */
      isPubliclyRegisterable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MandatoryStepCount'
       */
      mandatoryStepCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureName'
       */
      procedureName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedurePhase'
       */
      procedurePhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresNotary'
       */
      requiresNotary: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.MortgageProcedure';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MortgageProcedure = {
  type: 'object',
  apiName: 'MortgageProcedure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MortgageProcedure',
  },
} satisfies MortgageProcedure & { internalDoNotUseMetadata: { rid: string } } as MortgageProcedure;
