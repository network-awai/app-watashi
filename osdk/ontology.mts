import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNativeHostBuild = defineObject({
  apiName: "NativeHostBuild",
  displayName: "Native Host Build",
  pluralDisplayName: "Native Host Builds",
  description: "A signed Rust/WASM native host build artifact produced by the watashi-host crate, tracked through its build pipeline and provenance chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildId: str(),
    targetTriple: str(),
    buildTimestamp: ts(),
    isSigned: bool(),
    sbomDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRelayNode = defineObject({
  apiName: "RelayNode",
  displayName: "Relay Node",
  pluralDisplayName: "Relay Nodes",
  description: "A relay server instance in the Watashi network, managed via Cloudflare Workers or standalone relay processes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    relayUrl: str(),
    capacity: int(),
    isOperational: bool(),
    lastHeartbeat: ts(),
    regionCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransportChannel = defineObject({
  apiName: "TransportChannel",
  displayName: "Transport Channel",
  pluralDisplayName: "Transport Channels",
  description: "An active transport channel between two peers, supporting direct TLS, LAN UDP, or relay WSS modes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelMode: str(),
    latencyMs: dbl(),
    bandwidthKbps: dbl(),
    isActive: bool(),
    establishedAt: ts(),
    probeCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPeerDiscoveryRecord = defineObject({
  apiName: "PeerDiscoveryRecord",
  displayName: "Peer Discovery Record",
  pluralDisplayName: "Peer Discovery Records",
  description: "A record of a discovered peer on the Watashi network, including trust state and discovery method.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    peerId: str(),
    discoveryMethod: str(),
    isTrusted: bool(),
    firstSeenAt: ts(),
    lastSeenAt: ts(),
    signalStrengthDbm: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReleaseArtifact = defineObject({
  apiName: "ReleaseArtifact",
  displayName: "Release Artifact",
  pluralDisplayName: "Release Artifacts",
  description: "A published release artifact (WASM, native binary, or app bundle) with provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    version: str(),
    publishedAt: ts(),
    isPublic: bool(),
    provenanceDigest: str(),
    publicationDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A registered Kotoba S-form concept in the Watashi ontology registry, used for domain governance and invariant enforcement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    roleDescription: str(),
    invariantText: str(),
    isRegistered: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostBuildsRelayNode = defineLink({
  apiName: "hostBuildsRelayNode",
  one: {
    object: objNativeHostBuild,
    metadata: {
      apiName: "relayNodes",
      displayName: "relayNodes",
      pluralDisplayName: "relayNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRelayNode,
    metadata: {
      apiName: "hostBuilds",
      displayName: "hostBuilds",
      pluralDisplayName: "hostBuilds",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRelayNodeTransportChannel = defineLink({
  apiName: "relayNodeTransportChannel",
  one: {
    object: objRelayNode,
    metadata: {
      apiName: "transportChannels",
      displayName: "transportChannels",
      pluralDisplayName: "transportChannels",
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

export const linkPeerDiscoveryTransportChannel = defineLink({
  apiName: "peerDiscoveryTransportChannel",
  one: {
    object: objPeerDiscoveryRecord,
    metadata: {
      apiName: "transportChannels",
      displayName: "transportChannels",
      pluralDisplayName: "transportChannels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransportChannel,
    metadata: {
      apiName: "peerDiscoveryRecord",
      displayName: "peerDiscoveryRecord",
      pluralDisplayName: "peerDiscoveryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleaseArtifactNativeHostBuild = defineLink({
  apiName: "releaseArtifactNativeHostBuild",
  one: {
    object: objReleaseArtifact,
    metadata: {
      apiName: "nativeHostBuilds",
      displayName: "nativeHostBuilds",
      pluralDisplayName: "nativeHostBuilds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeHostBuild,
    metadata: {
      apiName: "releaseArtifact",
      displayName: "releaseArtifact",
      pluralDisplayName: "releaseArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaRegistryEntryReleaseArtifact = defineLink({
  apiName: "kotobaRegistryEntryReleaseArtifact",
  one: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "releaseArtifacts",
      displayName: "releaseArtifacts",
      pluralDisplayName: "releaseArtifacts",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "watashiRelayNetworkToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "watashiRelayNetworkGovernedRecords",
      displayName: "watashiRelayNetworkGovernedRecords",
      pluralDisplayName: "watashiRelayNetworkGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeHostBuild,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "watashiRelayNetworkToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "watashiRelayNetworkDomainItems",
      displayName: "watashiRelayNetworkDomainItems",
      pluralDisplayName: "watashiRelayNetworkDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeHostBuild,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProbeTransportChannel = defineCreateObjectAction({
  objectType: objTransportChannel,
  apiName: "probe-transport-channel",
  displayName: "Probe Transport Channel",
  description: "Initiates a latency and bandwidth probe on an active transport channel, updating latencyMs, bandwidthKbps, and probeCount.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    channelMode: reqStr(),
    latencyMs: reqDbl(),
    bandwidthKbps: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteRelayNode = defineCreateObjectAction({
  objectType: objRelayNode,
  apiName: "promote-relay-node",
  displayName: "Promote Relay Node",
  description: "Promotes a relay node to operational status, setting isOperational to true and recording the promotion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeId: reqStr(),
    relayUrl: reqStr(),
    capacity: reqInt(),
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
  description: "Publishes a release artifact by computing provenance and publication digests and setting isPublic and publishedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    version: reqStr(),
    publishedAt: reqTs(),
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
  description: "Registers a new Kotoba S-form concept in the ontology registry, setting isRegistered to true and recording registeredAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptName: reqStr(),
    roleDescription: reqStr(),
    invariantText: reqStr(),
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
  description: "Applies a cryptographic signature to a native host build artifact, setting isSigned to true and computing the validationDigest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildId: reqStr(),
    targetTriple: reqStr(),
    buildTimestamp: reqTs(),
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
  description: "Marks a discovered peer as trusted, setting isTrusted to true and recording the trust decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    peerId: reqStr(),
    discoveryMethod: reqStr(),
    isTrusted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
