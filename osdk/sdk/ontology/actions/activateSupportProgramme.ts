import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSupportProgramme {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageRatioPercent: {
      displayName: 'CoverageRatioPercent';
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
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
    incomeLimitThreshold: {
      displayName: 'IncomeLimitThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    programmeName: {
      displayName: 'ProgrammeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    programmeType: {
      displayName: 'ProgrammeType';
      multiplicity: false;
      nullable: false;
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
   * Mark a support programme as active and record the effectiveFrom timestamp.
   */
  export interface Params {
    readonly coverageRatioPercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incomeLimitThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly programmeName: ActionParam.PrimitiveType<'string'>;

    readonly programmeType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a support programme as active and record the effectiveFrom timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSupportProgramme.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSupportProgramme.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a support programme as active and record the effectiveFrom timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} coverageRatioPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [incomeLimitThreshold]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} programmeName
 * @param {ActionParam.PrimitiveType<"string">} programmeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateSupportProgramme extends ActionDefinition<activateSupportProgramme.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSupportProgramme';
    description: 'Mark a support programme as active and record the effectiveFrom timestamp.';
    displayName: 'Activate Support Programme';
    modifiedEntities: {
      SupportProgramme: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSupportProgramme.ParamsDefinition;
    rid: 'ri.action.activate-support-programme';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-support-programme';

    signatures: activateSupportProgramme.Signatures;
  };
  apiName: 'activateSupportProgramme';
  type: 'action';
  unsanitizedApiName: 'activate-support-programme';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSupportProgramme: activateSupportProgramme = {
  apiName: 'activateSupportProgramme',
  type: 'action',
  unsanitizedApiName: 'activate-support-programme',
  osdkMetadata: $osdkMetadata,
};
