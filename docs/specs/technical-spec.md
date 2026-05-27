# Technical Spec: The Enchanted Labyrinth demo website

> **Status:** draft  
> **Product spec:** [2026-05-27-enchanted-labyrinth-product.md](http://2026-05-27-enchanted-labyrinth-product.md)  
> **Owner:** Engineering  
> **Last updated:** 2026-05-27

## Summary

Build a lightweight branded demo website for The Enchanted Labyrinth using the existing Monolith platform structure. The implementation validates both the commercial viability of AI-assisted local-business websites and the operational effectiveness of the Monolith AI-native delivery workflow.

The implementation intentionally remains operationally constrained and avoids introducing infrastructure or abstractions that are not justified by the current validation goals.

## Scope

### In scope

- Landing page implementation
- Static business content
- Embedded Google Maps view
- Static catalogue implementation
- Frontend basket interactions
- Mock checkout flow
- Transactional email sending
- Responsive design
- Lightweight API endpoints for checkout flow

### Out of scope

- Database persistence
- CMS systems
- Admin tooling
- Payment processing
- Authentication
- Queue systems
- Reusable ecommerce infrastructure
- Multi-business abstractions
- Advanced inventory management
- Analytics systems

## Architecture impact


| Layer                  | Change                                         |
| ---------------------- | ---------------------------------------------- |
| `@monolith/types`      | checkout request/response types                |
| `apps/api` feature     | `features/checkout/`                           |
| `apps/web`             | landing page, catalogue, basket, checkout flow |
| `apps/mobile`          | none                                           |
| `prisma/schema.prisma` | no changes                                     |
| Queues                 | none                                           |
| Infra / env            | email provider configuration                   |


## Data model

No persistent database models are required for this implementation.

The project intentionally uses:

- static TypeScript content
- local product arrays
- colocated business content

This is a deliberate operational decision to minimise:

- infrastructure burden
- implementation complexity
- modelling overhead
- operational maintenance

Complexity should emerge only from repeated proven operational need.

## API contract

Base path: `/api/checkout`


| Method | Path          | Auth | Request              | Response         | Notes                                        |
| ------ | ------------- | ---- | -------------------- | ---------------- | -------------------------------------------- |
| POST   | `/mock-order` | none | email + basket items | success response | Sends customer and store confirmation emails |


Shared types should be defined before implementation.

## DTOs & validation


| DTO                  | Fields       | Rules           |
| -------------------- | ------------ | --------------- |
| `CreateMockOrderDto` | email, items | class-validator |


Validation requirements:

- valid email format
- non-empty items array
- quantity greater than zero

## Service logic

Core responsibilities:

- validate payload
- calculate totals server-side
- generate lightweight mock order summary
- send customer confirmation email
- send store notification email

No persistence layer required.

No asynchronous processing required.

No queue infrastructure required.

## Async / queues


| Queue | Job name | Payload | Retries | Idempotent |
| ----- | -------- | ------- | ------- | ---------- |
| none  | —        | —       | —       | —          |


The project intentionally avoids queue infrastructure because the current operational requirements do not justify the additional complexity.

## Web / mobile

Routes:

- homepage
- basket / checkout flow

Implementation expectations:

- Server Components by default
- Client components only for interactive basket behaviour
- Simple local state management only
- No global state infrastructure

Suggested content structure:

```
content/
  business.ts
  products.ts
  reviews.ts
```

The implementation should help validate:

- repository navigability  
- AI-agent execution consistency  
- implementation readability  
- smallest-correct-diff maintainability  
- low cognitive overhead structure

## Security

- Validate checkout payloads server-side  
- No secrets exposed to client bundle  
- Basic request validation only  
- No authentication required

## Observability

Lightweight structured logging only:

- checkout request received  
- email sent successfully  
- email delivery failure

The project does not require production-grade observability systems.

## Testing plan


| Layer            | What to test                      |
| ---------------- | --------------------------------- |
| API service      | mock checkout happy/failure paths |
| Web interactions | basket behaviour                  |
| E2E              | mock checkout flow                |


Testing should remain lightweight and operationally focused.

## Rollout

- Feature flag: no  
- Migration order: deploy API → deploy web  
- Rollback plan: revert deployment

Deployment should help validate:

- environment consistency  
- deployment simplicity  
- operational predictability

## Operational review checkpoints

After each implementation slice, perform a lightweight review covering:

- implementation predictability  
- AI-agent alignment quality  
- repository clarity  
- governance usefulness  
- unnecessary abstraction emergence  
- deployment simplicity  
- adherence to smallest-correct-diff principles

These reviews exist to improve future Monolith operational workflows, not to introduce additional process overhead.

## Future standardisation observations

The implementation may reveal reusable patterns around:

- local-business landing structures  
- lightweight catalogue composition  
- mock checkout flows  
- transactional email workflows  
- branding/content structures

These observations should:

- be documented briefly  
- inform future platform evolution discussions  
- remain implementation-local initially

These observations must NOT automatically trigger abstractions or shared infrastructure creation.

Abstraction remains governed by repeated proven operational value. 

## Open questions

- Final email provider selection  
- Final catalogue size  
- Final hosting/domain setup  
- Whether mock checkout messaging should explicitly mention non-payment flow

