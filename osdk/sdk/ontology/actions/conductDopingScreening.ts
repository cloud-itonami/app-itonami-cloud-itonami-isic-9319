import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductDopingScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainOfCustodyId: {
      displayName: 'ChainOfCustodyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    labCertificationLevel: {
      displayName: 'LabCertificationLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleType: {
      displayName: 'SampleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    substanceDetected: {
      displayName: 'SubstanceDetected';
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
  };

  /**
   * Record an anti-doping screening result linked to a participant, enforcing chain-of-custody integrity.
   */
  export interface Params {
    readonly chainOfCustodyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly labCertificationLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleType: ActionParam.PrimitiveType<'string'>;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly substanceDetected: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an anti-doping screening result linked to a participant, enforcing chain-of-custody integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductDopingScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductDopingScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an anti-doping screening result linked to a participant, enforcing chain-of-custody integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [chainOfCustodyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [labCertificationLevel]
 * @param {ActionParam.PrimitiveType<"string">} sampleType
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"boolean">} substanceDetected
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductDopingScreening extends ActionDefinition<conductDopingScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductDopingScreening';
    description: 'Record an anti-doping screening result linked to a participant, enforcing chain-of-custody integrity.';
    displayName: 'Conduct Anti-Doping Screening';
    modifiedEntities: {
      AntiDopingScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductDopingScreening.ParamsDefinition;
    rid: 'ri.action.conduct-doping-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-doping-screening';

    signatures: conductDopingScreening.Signatures;
  };
  apiName: 'conductDopingScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-doping-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductDopingScreening: conductDopingScreening = {
  apiName: 'conductDopingScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-doping-screening',
  osdkMetadata: $osdkMetadata,
};
