import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signNativeHostBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildId: {
      displayName: 'BuildId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sbomDigest: {
      displayName: 'SbomDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetTriple: {
      displayName: 'TargetTriple';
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
   * Applies a cryptographic signature to a native host build artifact, setting isSigned to true and computing the validationDigest.
   */
  export interface Params {
    readonly buildId: ActionParam.PrimitiveType<'string'>;

    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sbomDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetTriple: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies a cryptographic signature to a native host build artifact, setting isSigned to true and computing the validationDigest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signNativeHostBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signNativeHostBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a cryptographic signature to a native host build artifact, setting isSigned to true and computing the validationDigest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildId
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSigned]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sbomDigest]
 * @param {ActionParam.PrimitiveType<"string">} targetTriple
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signNativeHostBuild extends ActionDefinition<signNativeHostBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signNativeHostBuild';
    description: 'Applies a cryptographic signature to a native host build artifact, setting isSigned to true and computing the validationDigest.';
    displayName: 'Sign Native Host Build';
    modifiedEntities: {
      NativeHostBuild: {
        created: true;
        modified: false;
      };
    };
    parameters: signNativeHostBuild.ParamsDefinition;
    rid: 'ri.action.sign-native-host-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-native-host-build';

    signatures: signNativeHostBuild.Signatures;
  };
  apiName: 'signNativeHostBuild';
  type: 'action';
  unsanitizedApiName: 'sign-native-host-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const signNativeHostBuild: signNativeHostBuild = {
  apiName: 'signNativeHostBuild',
  type: 'action',
  unsanitizedApiName: 'sign-native-host-build',
  osdkMetadata: $osdkMetadata,
};
