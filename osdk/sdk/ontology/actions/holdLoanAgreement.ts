import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace holdLoanAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    borrowerId: {
      displayName: 'BorrowerId';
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
    disbursementTimestamp: {
      displayName: 'DisbursementTimestamp';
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
    interestRate: {
      displayName: 'InterestRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    maturityTimestamp: {
      displayName: 'MaturityTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    principalAmount: {
      displayName: 'PrincipalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    termDays: {
      displayName: 'TermDays';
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
   * Place a loan agreement on hold when a hard invariant is triggered, preventing disbursement until resolved.
   */
  export interface Params {
    readonly borrowerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disbursementTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interestRate: ActionParam.PrimitiveType<'double'>;

    readonly maturityTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly principalAmount: ActionParam.PrimitiveType<'double'>;

    readonly termDays: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Place a loan agreement on hold when a hard invariant is triggered, preventing disbursement until resolved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: holdLoanAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<holdLoanAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Place a loan agreement on hold when a hard invariant is triggered, preventing disbursement until resolved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [borrowerId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [disbursementTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} interestRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [maturityTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} principalAmount
 * @param {ActionParam.PrimitiveType<"integer">} termDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface holdLoanAgreement extends ActionDefinition<holdLoanAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'holdLoanAgreement';
    description: 'Place a loan agreement on hold when a hard invariant is triggered, preventing disbursement until resolved.';
    displayName: 'Hold Loan Agreement';
    modifiedEntities: {
      LoanAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: holdLoanAgreement.ParamsDefinition;
    rid: 'ri.action.hold-loan-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'hold-loan-agreement';

    signatures: holdLoanAgreement.Signatures;
  };
  apiName: 'holdLoanAgreement';
  type: 'action';
  unsanitizedApiName: 'hold-loan-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const holdLoanAgreement: holdLoanAgreement = {
  apiName: 'holdLoanAgreement',
  type: 'action',
  unsanitizedApiName: 'hold-loan-agreement',
  osdkMetadata: $osdkMetadata,
};
