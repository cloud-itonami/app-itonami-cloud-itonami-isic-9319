import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerParticipant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentGranted: {
      displayName: 'ConsentGranted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    eligibilityScore: {
      displayName: 'EligibilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    participantName: {
      displayName: 'ParticipantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Create a new participant intake record with eligibility validation and consent capture.
   */
  export interface Params {
    readonly consentGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityScore: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly participantName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new participant intake record with eligibility validation and consent capture.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerParticipant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerParticipant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new participant intake record with eligibility validation and consent capture.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [consentGranted]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} eligibilityScore
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionCode]
 * @param {ActionParam.PrimitiveType<"string">} participantName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerParticipant extends ActionDefinition<registerParticipant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerParticipant';
    description: 'Create a new participant intake record with eligibility validation and consent capture.';
    displayName: 'Register Participant';
    modifiedEntities: {
      ParticipantIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerParticipant.ParamsDefinition;
    rid: 'ri.action.register-participant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-participant';

    signatures: registerParticipant.Signatures;
  };
  apiName: 'registerParticipant';
  type: 'action';
  unsanitizedApiName: 'register-participant';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerParticipant: registerParticipant = {
  apiName: 'registerParticipant',
  type: 'action',
  unsanitizedApiName: 'register-participant',
  osdkMetadata: $osdkMetadata,
};
