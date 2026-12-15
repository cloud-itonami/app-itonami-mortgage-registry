import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProcedureStep {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedDurationHours: {
      displayName: 'EstimatedDurationHours';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requiredDocumentCount: {
      displayName: 'RequiredDocumentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    stepDescription: {
      displayName: 'StepDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepOrder: {
      displayName: 'StepOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Add or update a procedure step within a mortgage procedure, enforcing sequential ordering.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory: ActionParam.PrimitiveType<'boolean'>;

    readonly requiredDocumentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly stepDescription: ActionParam.PrimitiveType<'string'>;

    readonly stepOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add or update a procedure step within a mortgage procedure, enforcing sequential ordering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProcedureStep.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProcedureStep.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add or update a procedure step within a mortgage procedure, enforcing sequential ordering.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedDurationHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMandatory
 * @param {ActionParam.PrimitiveType<"integer">} [requiredDocumentCount]
 * @param {ActionParam.PrimitiveType<"string">} stepDescription
 * @param {ActionParam.PrimitiveType<"integer">} stepOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProcedureStep extends ActionDefinition<registerProcedureStep.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProcedureStep';
    description: 'Add or update a procedure step within a mortgage procedure, enforcing sequential ordering.';
    displayName: 'Register Procedure Step';
    modifiedEntities: {
      ProcedureStep: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProcedureStep.ParamsDefinition;
    rid: 'ri.action.register-procedure-step';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-procedure-step';

    signatures: registerProcedureStep.Signatures;
  };
  apiName: 'registerProcedureStep';
  type: 'action';
  unsanitizedApiName: 'register-procedure-step';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProcedureStep: registerProcedureStep = {
  apiName: 'registerProcedureStep',
  type: 'action',
  unsanitizedApiName: 'register-procedure-step',
  osdkMetadata: $osdkMetadata,
};
