export const REPO_FULL_NAME = "network-awai/app-watashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-watashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.watashirelaynetwork" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWatashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watashi Relay Network Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Watashi peer-to-peer relay network, covering native host builds, relay nodes, transport channels, peer discovery, release artifacts, and Kotoba registry entries." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "watashiRelayNetworkToRepositoryAnchor",
    "fromObject": "NativeHostBuild",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "watashiRelayNetworkToCanonicalParent",
    "fromObject": "NativeHostBuild",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/watashi-relay-network-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NativeHostBuild": "entityId",
  "RelayNode": "entityId",
  "TransportChannel": "entityId",
  "PeerDiscoveryRecord": "entityId",
  "ReleaseArtifact": "entityId",
  "KotobaRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "probe-transport-channel": {
    "objectType": "TransportChannel",
    "primaryKey": "entityId"
  },
  "promote-relay-node": {
    "objectType": "RelayNode",
    "primaryKey": "entityId"
  },
  "publish-release-artifact": {
    "objectType": "ReleaseArtifact",
    "primaryKey": "entityId"
  },
  "register-kotoba-concept": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "sign-native-host-build": {
    "objectType": "NativeHostBuild",
    "primaryKey": "entityId"
  },
  "trust-discovered-peer": {
    "objectType": "PeerDiscoveryRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
