# Cobit — Software Specification

**Status:** Draft 0.1 | **Purpose:** Product and system specification for a privacy-oriented, Git-compatible developer collaboration platform.

## Specification map
- [01 Product vision](01-product-vision.md)
- [02 Functional requirements](02-functional-requirements.md)
- [03 Architecture and OSS integration](03-architecture.md)
- [04 Security and trust](04-security-and-trust.md)
- [05 Dafny formalisation](05-formal-methods.md)
- [06 Roadmap and acceptance](06-roadmap.md)

The terms MUST, MUST NOT, SHOULD, SHOULD NOT, and MAY express requirement strength. Requirements remain draft until maintainer approval. This specification does not claim unimplemented controls already exist.

## Principles
- Preserve Git interoperability and familiar collaboration workflows.
- Prefer proven, maintained components over rebuilding risky infrastructure.
- Keep integrations replaceable and vendor-neutral.
- Make privacy, accessibility, user control, and safe defaults first-class.
- Make the product understandable to people new to software development.
- Formally specify selected high-assurance state transitions in Dafny.
- Never treat one scanner, antivirus product, or AI assistant as a complete security boundary.
