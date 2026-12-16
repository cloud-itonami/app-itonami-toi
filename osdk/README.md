<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-toi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-toi-v1`
- **Display Name**: Toi Compute Thermal Routing
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `toiComputeThermalRoutingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `toiComputeThermalRoutingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ComputeSite` (PK: `entityId`) — A physical location hosting compute capacity, scored on carbon, renewable surplus, cooling, heat-sink, and transparency factors.
- `MovableJob` (PK: `entityId`) — A deferrable compute workload that can be routed across sites as an energy-flow valve.
- `OkibiHeatDemand` (PK: `entityId`) — A thermal demand record that receives waste heat from compute sites via the Energy Order Protocol.
- `RoutingDecision` (PK: `entityId`) — An immutable record of where a movable job was routed and the score that drove the decision.
- `MioFlo` (PK: `entityId`) — A flow record tracking energy and heat movement between compute sites and okibi demands.
