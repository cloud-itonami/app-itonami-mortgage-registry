<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mortgage-registry — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mortgage-registry-v1`
- **Display Name**: Mortgage Procedure & Support Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mortgageRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mortgageRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Jurisdiction` (PK: `entityId`) — A legal jurisdiction (country, state, or sub-national region) for which mortgage procedures, support programmes, and organizations are catalogued.
- `MortgageProcedure` (PK: `entityId`) — A documented procedure for originating, perfecting, or discharging a mortgage within a specific jurisdiction.
- `ProcedureStep` (PK: `entityId`) — An individual step within a mortgage procedure, ordered sequentially, with eligibility criteria and documentation requirements.
- `EligibilityCriterion` (PK: `entityId`) — A rule or condition that must be satisfied for a borrower or procedure step to qualify under a jurisdiction's mortgage framework.
- `SupportProgramme` (PK: `entityId`) — A public or quasi-public programme offering financial assistance, guarantees, or subsidies related to mortgage origination within a jurisdiction.
- `Organization` (PK: `entityId`) — A legal entity (bank, notary office, registry authority, public body) that owns or operates mortgage procedures, support programmes, or eligibility criteria within a jurisdiction.
