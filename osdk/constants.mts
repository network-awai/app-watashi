export const REPO_FULL_NAME = "network-awai/app-watashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-watashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.watashirelaynetwork" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWatashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watashi Relay Network Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Watashi decentralized relay network, modeling relay nodes, transport channels, release artifacts, and peer discovery across LAN, TLS, and WSS relay topologies." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/watashi-relay-network-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RelayNode": "entityId",
  "TransportChannel": "entityId",
  "ReleaseArtifact": "entityId",
  "PeerDiscoveryRecord": "entityId",
  "KotobaRegistryEntry": "entityId",
  "NativeHostBuild": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-relay-node": {
    "objectType": "RelayNode",
    "primaryKey": "entityId"
  },
  "probe-transport-channel": {
    "objectType": "TransportChannel",
    "primaryKey": "entityId"
  },
  "publish-release-artifact": {
    "objectType": "ReleaseArtifact",
    "primaryKey": "entityId"
  },
  "trust-discovered-peer": {
    "objectType": "PeerDiscoveryRecord",
    "primaryKey": "entityId"
  },
  "register-kotoba-concept": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "sign-native-host-build": {
    "objectType": "NativeHostBuild",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
