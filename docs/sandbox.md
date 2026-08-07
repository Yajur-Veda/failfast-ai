# Sandbox Requirements

**FailFast.ai — AI Agent Crash Test**

## Isolation Principles

FailFast.ai **never executes arbitrary submitted code on the main web server**. All agent code runs in isolated sandboxes.

## Container Requirements

| Property | Requirement |
|----------|-------------|
| Runtime | Docker or equivalent (gVisor, Firecracker) |
| Memory | 512MB default, configurable per challenge |
| CPU | 1 core default |
| Disk | 1GB ephemeral, read-only base image |
| Network | Restricted — no outbound except package registries |
| Timeout | 5 min per level, 30 min total |
| Processes | Max 50 processes |

## Execution Flow

1. Clone agent repository into sandbox
2. Install dependencies (cached layers when possible)
3. Run agent against Level 1 requirement
4. Execute test suite
5. Apply adversarial module for Level 2
6. Re-run tests
7. Repeat for all levels
8. Collect artifacts and destroy sandbox

## Artifact Collection

After each level, the sandbox exports:

- Test results (JUnit/xUnit format)
- Application logs
- File system snapshot (for hallucination detection)
- Agent conversation/activity log
- Performance metrics

## Security

- No privileged containers
- No host filesystem mounts
- Secrets injected via environment, never persisted
- Network egress logged and restricted
- Sandboxes destroyed immediately after completion

## Future Providers

Planned sandbox providers:

- Docker (local development)
- AWS Fargate (production)
- Fly.io Machines (alternative)

## Author

Shubhransh Gupta
