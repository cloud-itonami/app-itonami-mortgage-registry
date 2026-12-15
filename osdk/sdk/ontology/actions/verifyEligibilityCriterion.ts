import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyEligibilityCriterion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    criterionCategory: {
      displayName: 'CriterionCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    criterionDescription: {
      displayName: 'CriterionDescription';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Confirm an eligibility criterion against official documentation and update the verificationDate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly criterionCategory: ActionParam.PrimitiveType<'string'>;

    readonly criterionDescription: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm an eligibility criterion against official documentation and update the verificationDate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyEligibilityCriterion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyEligibilityCriterion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirm an eligibility criterion against official documentation and update the verificationDate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} criterionCategory
 * @param {ActionParam.PrimitiveType<"string">} criterionDescription
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationDate]
 */
export interface verifyEligibilityCriterion extends ActionDefinition<verifyEligibilityCriterion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyEligibilityCriterion';
    description: 'Confirm an eligibility criterion against official documentation and update the verificationDate.';
    displayName: 'Verify Eligibility Criterion';
    modifiedEntities: {
      EligibilityCriterion: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyEligibilityCriterion.ParamsDefinition;
    rid: 'ri.action.verify-eligibility-criterion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-eligibility-criterion';

    signatures: verifyEligibilityCriterion.Signatures;
  };
  apiName: 'verifyEligibilityCriterion';
  type: 'action';
  unsanitizedApiName: 'verify-eligibility-criterion';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyEligibilityCriterion: verifyEligibilityCriterion = {
  apiName: 'verifyEligibilityCriterion',
  type: 'action',
  unsanitizedApiName: 'verify-eligibility-criterion',
  osdkMetadata: $osdkMetadata,
};
