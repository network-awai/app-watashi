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
    buildNumber: {
      displayName: 'BuildNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: true;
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
    isEnterprise: {
      displayName: 'IsEnterprise';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sbomHash: {
      displayName: 'SbomHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetPlatform: {
      displayName: 'TargetPlatform';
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
   * Applies enterprise code-signing to a native host build and updates the SBOM hash.
   */
  export interface Params {
    readonly buildNumber: ActionParam.PrimitiveType<'integer'>;

    readonly builtAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnterprise?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sbomHash: ActionParam.PrimitiveType<'string'>;

    readonly targetPlatform: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies enterprise code-signing to a native host build and updates the SBOM hash.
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
 * Applies enterprise code-signing to a native host build and updates the SBOM hash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} buildNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [builtAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnterprise]
 * @param {ActionParam.PrimitiveType<"string">} sbomHash
 * @param {ActionParam.PrimitiveType<"string">} targetPlatform
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signNativeHostBuild extends ActionDefinition<signNativeHostBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signNativeHostBuild';
    description: 'Applies enterprise code-signing to a native host build and updates the SBOM hash.';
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
