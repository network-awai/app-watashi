<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-watashi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-watashi-v1`
- **Display Name**: Watashi Relay Network Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `watashiRelayNetworkToRepositoryAnchor` -> `gov.RepositoryAnchor`, `watashiRelayNetworkToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `NativeHostBuild` (PK: `entityId`) — A signed Rust/WASM native host build artifact produced by the watashi-host crate, tracked through its build pipeline and provenance chain.
- `RelayNode` (PK: `entityId`) — A relay server instance in the Watashi network, managed via Cloudflare Workers or standalone relay processes.
- `TransportChannel` (PK: `entityId`) — An active transport channel between two peers, supporting direct TLS, LAN UDP, or relay WSS modes.
- `PeerDiscoveryRecord` (PK: `entityId`) — A record of a discovered peer on the Watashi network, including trust state and discovery method.
- `ReleaseArtifact` (PK: `entityId`) — A published release artifact (WASM, native binary, or app bundle) with provenance and publication metadata.
- `KotobaRegistryEntry` (PK: `entityId`) — A registered Kotoba S-form concept in the Watashi ontology registry, used for domain governance and invariant enforcement.
