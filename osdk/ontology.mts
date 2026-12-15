import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-watashi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRelayNode = defineObject({
  apiName: "RelayNode",
  displayName: "Relay Node",
  pluralDisplayName: "Relay Nodes",
  description: "A relay server instance that routes and forwards ATProto XRPC requests between peers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    relayUrl: str(),
    regionCode: str(),
    isOperational: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransportChannel = defineObject({
  apiName: "TransportChannel",
  displayName: "Transport Channel",
  pluralDisplayName: "Transport Channels",
  description: "A communication channel between a Watashi host and a relay node, supporting direct TLS, LAN UDP, or relay WSS modes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelMode: str(),
    bandwidthKbps: int(),
    latencyMs: dbl(),
    isActive: bool(),
    lastProbedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReleaseArtifact = defineObject({
  apiName: "ReleaseArtifact",
  displayName: "Release Artifact",
  pluralDisplayName: "Release Artifacts",
  description: "A versioned build artifact (WASM, JS bundle, or native binary) produced by the Watashi release pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactFormat: str(),
    versionTag: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPeerDiscoveryRecord = defineObject({
  apiName: "PeerDiscoveryRecord",
  displayName: "Peer Discovery Record",
  pluralDisplayName: "Peer Discovery Records",
  description: "A record of a discovered peer on the local network or via relay advertisement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    peerDid: str(),
    discoveryMethod: str(),
    signalStrengthDbm: dbl(),
    isTrusted: bool(),
    discoveredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "An entry in the Kotoba S-form registry mapping domain concepts to ontology classes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    className: str(),
    registryVersion: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNativeHostBuild = defineObject({
  apiName: "NativeHostBuild",
  displayName: "Native Host Build",
  pluralDisplayName: "Native Host Builds",
  description: "A build of the Watashi native host binary targeting a specific platform and architecture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetPlatform: str(),
    buildNumber: int(),
    sbomHash: str(),
    isEnterprise: bool(),
    builtAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRoutesThroughChannel = defineLink({
  apiName: "routesThroughChannel",
  one: {
    object: objRelayNode,
    metadata: {
      apiName: "channels",
      displayName: "channels",
      pluralDisplayName: "channels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransportChannel,
    metadata: {
      apiName: "relayNode",
      displayName: "relayNode",
      pluralDisplayName: "relayNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiscoveredPeer = defineLink({
  apiName: "discoveredPeer",
  one: {
    object: objRelayNode,
    metadata: {
      apiName: "discoveredPeers",
      displayName: "discoveredPeers",
      pluralDisplayName: "discoveredPeers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerDiscoveryRecord,
    metadata: {
      apiName: "relayNode",
      displayName: "relayNode",
      pluralDisplayName: "relayNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublishesArtifact = defineLink({
  apiName: "publishesArtifact",
  one: {
    object: objNativeHostBuild,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseArtifact,
    metadata: {
      apiName: "nativeHostBuild",
      displayName: "nativeHostBuild",
      pluralDisplayName: "nativeHostBuild",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistersConcept = defineLink({
  apiName: "registersConcept",
  one: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "registeredArtifacts",
      displayName: "registeredArtifacts",
      pluralDisplayName: "registeredArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseArtifact,
    metadata: {
      apiName: "kotobaRegistryEntry",
      displayName: "kotobaRegistryEntry",
      pluralDisplayName: "kotobaRegistryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConnectsToPeer = defineLink({
  apiName: "connectsToPeer",
  one: {
    object: objTransportChannel,
    metadata: {
      apiName: "connectedPeers",
      displayName: "connectedPeers",
      pluralDisplayName: "connectedPeers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerDiscoveryRecord,
    metadata: {
      apiName: "transportChannel",
      displayName: "transportChannel",
      pluralDisplayName: "transportChannel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromoteRelayNode = defineCreateObjectAction({
  objectType: objRelayNode,
  apiName: "promote-relay-node",
  displayName: "Promote Relay Node",
  description: "Marks a relay node as operational and begins accepting peer connections.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeLabel: reqStr(),
    relayUrl: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProbeTransportChannel = defineCreateObjectAction({
  objectType: objTransportChannel,
  apiName: "probe-transport-channel",
  displayName: "Probe Transport Channel",
  description: "Initiates a connectivity probe against the transport channel and updates latency and bandwidth metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    channelMode: reqStr(),
    bandwidthKbps: reqInt(),
    latencyMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishReleaseArtifact = defineCreateObjectAction({
  objectType: objReleaseArtifact,
  apiName: "publish-release-artifact",
  displayName: "Publish Release Artifact",
  description: "Publishes a release artifact to the registry and records the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    artifactFormat: reqStr(),
    versionTag: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTrustDiscoveredPeer = defineCreateObjectAction({
  objectType: objPeerDiscoveryRecord,
  apiName: "trust-discovered-peer",
  displayName: "Trust Discovered Peer",
  description: "Marks a discovered peer as trusted for automatic channel establishment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    peerDid: reqStr(),
    discoveryMethod: reqStr(),
    signalStrengthDbm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaConcept = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "register-kotoba-concept",
  displayName: "Register Kotoba Concept",
  description: "Adds a new Kotoba S-form concept mapping to the registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptName: reqStr(),
    className: reqStr(),
    registryVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignNativeHostBuild = defineCreateObjectAction({
  objectType: objNativeHostBuild,
  apiName: "sign-native-host-build",
  displayName: "Sign Native Host Build",
  description: "Applies enterprise code-signing to a native host build and updates the SBOM hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetPlatform: reqStr(),
    buildNumber: reqInt(),
    sbomHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
