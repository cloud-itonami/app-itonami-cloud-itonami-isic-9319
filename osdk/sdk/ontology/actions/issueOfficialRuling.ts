import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueOfficialRuling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealWindowDays: {
      displayName: 'AppealWindowDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    finalized: {
      displayName: 'Finalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governingBodyCode: {
      displayName: 'GoverningBodyCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rulingDate: {
      displayName: 'RulingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rulingOutcome: {
      displayName: 'RulingOutcome';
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
   * Finalize an official ruling for an event or participant, setting the appeal window and governing body.
   */
  export interface Params {
    readonly appealWindowDays: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governingBodyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly rulingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly rulingOutcome: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize an official ruling for an event or participant, setting the appeal window and governing body.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueOfficialRuling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueOfficialRuling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize an official ruling for an event or participant, setting the appeal window and governing body.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} appealWindowDays
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [finalized]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governingBodyCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} rulingDate
 * @param {ActionParam.PrimitiveType<"string">} rulingOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueOfficialRuling extends ActionDefinition<issueOfficialRuling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueOfficialRuling';
    description: 'Finalize an official ruling for an event or participant, setting the appeal window and governing body.';
    displayName: 'Issue Official Ruling';
    modifiedEntities: {
      OfficialRuling: {
        created: true;
        modified: false;
      };
    };
    parameters: issueOfficialRuling.ParamsDefinition;
    rid: 'ri.action.issue-official-ruling';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-official-ruling';

    signatures: issueOfficialRuling.Signatures;
  };
  apiName: 'issueOfficialRuling';
  type: 'action';
  unsanitizedApiName: 'issue-official-ruling';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueOfficialRuling: issueOfficialRuling = {
  apiName: 'issueOfficialRuling',
  type: 'action',
  unsanitizedApiName: 'issue-official-ruling',
  osdkMetadata: $osdkMetadata,
};
