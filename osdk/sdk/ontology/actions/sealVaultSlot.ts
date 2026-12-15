import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealVaultSlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityUnits: {
      displayName: 'CapacityUnits';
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
    currentOccupancy: {
      displayName: 'CurrentOccupancy';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAccessTimestamp: {
      displayName: 'LastAccessTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    slotLabel: {
      displayName: 'SlotLabel';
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
   * Seal a vault slot after item placement, restricting access until an authorized retrieval is initiated.
   */
  export interface Params {
    readonly capacityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentOccupancy: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAccessTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly slotLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seal a vault slot after item placement, restricting access until an authorized retrieval is initiated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealVaultSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealVaultSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seal a vault slot after item placement, restricting access until an authorized retrieval is initiated.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentOccupancy
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAccessTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} slotLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealVaultSlot extends ActionDefinition<sealVaultSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealVaultSlot';
    description: 'Seal a vault slot after item placement, restricting access until an authorized retrieval is initiated.';
    displayName: 'Seal Vault Slot';
    modifiedEntities: {
      VaultSlot: {
        created: true;
        modified: false;
      };
    };
    parameters: sealVaultSlot.ParamsDefinition;
    rid: 'ri.action.seal-vault-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-vault-slot';

    signatures: sealVaultSlot.Signatures;
  };
  apiName: 'sealVaultSlot';
  type: 'action';
  unsanitizedApiName: 'seal-vault-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealVaultSlot: sealVaultSlot = {
  apiName: 'sealVaultSlot',
  type: 'action',
  unsanitizedApiName: 'seal-vault-slot',
  osdkMetadata: $osdkMetadata,
};
