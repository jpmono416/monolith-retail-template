# Operational decisions

## Decision

Use a handcrafted single-business implementation approach for the first production validation website.

### Date

2026-05-27

### Context

The first implementation needed to validate:

- perceived website quality
- delivery speed
- operational simplicity
- AI-assisted implementation workflows

There was a risk of prematurely building reusable ecommerce or multi-business infrastructure before validating real operational needs.

### Decision

The implementation will:

- remain intentionally scoped to The Enchanted Labyrinth website
- use static TypeScript content
- avoid databases initially
- avoid CMS systems
- avoid reusable ecommerce abstractions
- prioritise believable delivery over platform sophistication

### Tradeoffs

- reduced configurability
- intentionally limited scalability
- duplicated future implementation effort may temporarily exist

### Why this approach was chosen

The current validation goals prioritise:

- fast delivery
- implementation predictability
- low operational burden
- maintainability
- low cognitive overhead

The implementation is validating whether the Monolith workflow can support fast, believable, operationally simple website delivery under real-world conditions.

### Alternatives considered

- generic ecommerce platform foundation
- reusable website-builder architecture
- CMS-backed implementation
- multi-business architecture

### Revisit conditions

Reconsider if:

- multiple future implementations reveal repeated stable patterns
- operational pain repeatedly emerges
- maintenance workflows become difficult to sustain
- content management becomes a repeated operational problem

