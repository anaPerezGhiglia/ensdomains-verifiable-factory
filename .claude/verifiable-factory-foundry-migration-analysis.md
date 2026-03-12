# Foundry Migration Analysis: ensdomains-verifiable-factory

## foundry.toml settings

### [profile.default]
| Setting | Value |
|---|---|
| `src` | `"src"` |
| `out` | `"out"` |
| `libs` | `["lib"]` |
| `optimizer` | `true` |
| `optimizer_runs` | `1` |

No other profiles. No `[fuzz]`, `[invariant]`, `[etherscan]`, `[rpc_endpoints]`, `[fmt]`, `[lint]`, `[bind_json]` sections.

## Remappings (remappings.txt)
```
@openzeppelin/contracts/=lib/openzeppelin-contracts/contracts/
@openzeppelin/contracts-upgradeable/=lib/openzeppelin-contracts-upgradeable/contracts/
```

## Git submodules (lib/)
| Submodule | Version |
|---|---|
| `forge-std` | 1.9.4 |
| `openzeppelin-contracts` | 5.1.0 |
| `openzeppelin-contracts-upgradeable` | 5.2.0 |

All submodules initialized.

## Source directory: `src/`
Files: `VerifiableFactory.sol`, `UUPSProxy.sol`, `IVerifiableFactory.sol`, `IUUPSProxy.sol`, `IProxyAuthorization.sol`, `mock/`

## Test directory: `test/`
Files: `VerifiableFactory.t.sol` (14 tests), `UUPSProxy.t.sol` (9 tests) — **23 test functions total**

## Script directory: `script/`
Files: `VerifiableFactory.s.sol` (deployment script)

## Absolute imports
None found — all imports use relative paths or package-style (`@openzeppelin/...`, `forge-std/...`).

## Inline test config (`forge-config:`)
Not used (only found in lib/ submodules, not project test files).

## package.json scripts
No `package.json` exists — no Forge-dependent scripts to migrate.

## zkSync
Not used — no zkSync profiles or contracts.

## Package manager
No lockfile found. Using **pnpm** as default.
