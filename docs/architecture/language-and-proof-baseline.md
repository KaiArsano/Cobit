# Cobit Language and Proof-Tool Baseline

| Field | Value |
|---|---|
| Document ID | COBIT-ARCH-LANG-001 |
| Version | 0.1.0 |
| Status | Proposed |
| Owner | Architecture authority |
| Approver | Project maintainer |
| Scope | Cobit-owned source languages, database language and formal verification |

## 1. Decision summary

The proposed core baseline is:

**Rust + TypeScript + SQL + Dafny**

The baseline is intentionally small. It does not require every subsystem to use every language. The MVP should start with the simplest architecture that meets its requirements: a TypeScript portal/BFF, PostgreSQL, and selected upstream services. Rust services are introduced only when a measured technical or isolation need justifies a separate component.

## 2. Language allocation

| Technology | Chosen responsibility | Not intended for |
|---|---|---|
| Rust | Selected bounded backend services, workers and components where predictable resource use, performance or a clear isolation boundary justifies it | Rewriting Forgejo or splitting every feature into microservices |
| TypeScript | Portal, client application, BFF/API, Discover, Community and News UI, ordinary integration adapters | Replacing a specialised upstream service without a reason |
| SQL (PostgreSQL dialect) | Persistent schema, migrations, constraints, indexes, views and reviewed queries | Duplicating business rules across ad hoc database scripts |
| Dafny | Machine-checked models, contracts, invariants and proofs for selected Cobit-owned policies and state machines | Proving the entire hosted platform or automatically proving unrelated Rust/TypeScript code |

## 3. Why this combination

### Rust

Rust provides a strong fit for bounded systems components where memory/resource discipline, throughput or a small privileged execution surface matters. It is not a mandate to write the entire platform in Rust. The initial portal/BFF remains TypeScript to keep the browser/API product surface in one language and to avoid premature multi-service operations.

### TypeScript

TypeScript is the authored language for the web application and initial BFF. The official TypeScript project describes it as JavaScript with syntax for types and explains that it emits JavaScript for browser and server runtimes. This gives Cobit a typed application codebase without treating JavaScript as a second authored language.

### SQL

SQL is a required database language, not a general application language. Cobit uses PostgreSQL as the primary database and records schema changes as reviewed migrations. Referential integrity, uniqueness, tenant constraints and suitable indexes should be expressed in the database where appropriate, with application authorization enforced separately.

### Dafny

Dafny is selected because Cobit already defines policy-level assurance targets in Dafny. Dafny is a verification-aware programming language with a static verifier and support for specifications, preconditions, postconditions and invariants. In Cobit documents it should be called the formal verification language/tool, not described as a complete proof of the deployed platform.

Dafny artifacts are maintained separately from production Rust/TypeScript source. A verified Dafny model does not by itself prove that a separately implemented service refines that model. Every accepted proof obligation must have an explicit model-to-code argument, tests and integration evidence.

## 4. Explicitly not selected for Cobit's core

- **Python:** optional for a justified specialised integration, data/ML task or an adopted upstream component. It is not required for Cobit's core application or BFF.
- **Java:** not selected for Cobit-owned application source. It may be present inside an adopted upstream dependency, but that does not change Cobit's core baseline.
- **Plain JavaScript:** not a separately authored core language. TypeScript source is compiled/transpiled to JavaScript for supported runtimes; generated output is not a second source-language commitment.
- **Go:** Forgejo remains a separate upstream service. Cobit integrates it through supported interfaces and does not adopt Go just to match the forge's implementation language.

The language used by an integrated upstream project is an external dependency decision, not automatically a Cobit source-language decision.

## 5. Initial implementation sequence

1. Build the portal and BFF in TypeScript with strict type checking and versioned API contracts.
2. Use PostgreSQL with reviewed SQL migrations and tested integrity constraints.
3. Keep Forgejo and the selected community/chat service as independently operated upstream components behind adapters.
4. Add Rust only for a clearly bounded service/worker with an approved requirement and operational owner.
5. Maintain Dafny models for the critical policies from the assurance plan and verify them in CI.
6. Require contract, security, integration and failure-mode tests regardless of language.

## 6. Governance rule

A new language for Cobit-owned core code requires a decision record containing: the concrete unmet requirement; why the existing four-part baseline is insufficient; library/tooling and security impact; build, test and deployment cost; cross-language interface design; maintenance ownership; and a migration/exit plan.

Shell, YAML, TOML, HTML and CSS may appear for build, configuration and presentation. They do not constitute permission to add another general-purpose application language.

## 7. Related documents

- [Technical specification](../software-specification/05-technical-specification.md)
- [Architecture](../software-specification/04-architecture-and-system-design-specification.md)
- [Dafny assurance plan](../verification/dafny-assurance-plan.md)
- [OSS selection matrix](oss-selection-matrix.md)

## 8. References

- TypeScript official site: https://www.typescriptlang.org/
- Dafny official site: https://dafny.org/
- Dafny reference manual: https://dafny.org/latest/DafnyRef/DafnyRef

## 9. Change history

| Version | Date | Author | Summary | Approval |
|---|---|---|---|---|
| 0.1.0 | 2026-12-30 | Project maintainer | Initial Rust, TypeScript, SQL and Dafny baseline | Proposed |
