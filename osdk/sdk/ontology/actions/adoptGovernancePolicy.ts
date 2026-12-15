import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adoptGovernancePolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adoptedDate: {
      displayName: 'AdoptedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    enforcementEnabled: {
      displayName: 'EnforcementEnabled';
      multiplicity: false;
      nullable: true;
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
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyScope: {
      displayName: 'PolicyScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewIntervalDays: {
      displayName: 'ReviewIntervalDays';
      multiplicity: false;
      nullable: true;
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
   * Formally adopts a new governance policy for an industry association, setting review intervals and enforcement parameters.
   */
  export interface Params {
    readonly adoptedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly policyScope: ActionParam.PrimitiveType<'string'>;

    readonly reviewIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally adopts a new governance policy for an industry association, setting review intervals and enforcement parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adoptGovernancePolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adoptGovernancePolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally adopts a new governance policy for an industry association, setting review intervals and enforcement parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} adoptedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [enforcementEnabled]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"string">} policyScope
 * @param {ActionParam.PrimitiveType<"integer">} [reviewIntervalDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adoptGovernancePolicy extends ActionDefinition<adoptGovernancePolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adoptGovernancePolicy';
    description: 'Formally adopts a new governance policy for an industry association, setting review intervals and enforcement parameters.';
    displayName: 'Adopt Governance Policy';
    modifiedEntities: {
      GovernancePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: adoptGovernancePolicy.ParamsDefinition;
    rid: 'ri.action.adopt-governance-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adopt-governance-policy';

    signatures: adoptGovernancePolicy.Signatures;
  };
  apiName: 'adoptGovernancePolicy';
  type: 'action';
  unsanitizedApiName: 'adopt-governance-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const adoptGovernancePolicy: adoptGovernancePolicy = {
  apiName: 'adoptGovernancePolicy',
  type: 'action',
  unsanitizedApiName: 'adopt-governance-policy',
  osdkMetadata: $osdkMetadata,
};
