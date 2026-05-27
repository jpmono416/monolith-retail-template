# Approved deviations

## Deviation

Use Resend for transactional email delivery.

### Date

2026-05-27

### Category

- infrastructure

### Reason

The project requires lightweight transactional email delivery for:

- customer mock checkout confirmations

- store notification emails

Resend provides a low-friction operational solution with minimal infrastructure complexity and aligns with the platform goal of maintaining fast predictable delivery.

### Approved by

Initial product validation approval

### Operational impact

- introduces external email provider dependency

- minimal environment configuration required

- low ongoing operational burden

### Complexity impact

- low

### Revisit conditions

Reconsider if:

- operational email requirements become significantly more complex

- multi-provider delivery becomes necessary

- advanced email workflows emerge repeatedly