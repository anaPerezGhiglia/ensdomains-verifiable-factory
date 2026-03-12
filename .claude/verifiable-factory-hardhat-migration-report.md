# Hardhat 3 Migration Report: ensdomains-verifiable-factory

**Hardhat version installed:** `^3.1.12`
**Migration date:** 2026-03-12
**Foundry analysis:** [Foundry analysis](verifiable-factory-foundry-migration-analysis.md)

---

**Verdict:** ✅ **Successful**

No blockers. No gaps affecting this project.

## 1. Test Count Comparison

| Metric | Count |
|---|---|
| `function test*` declarations in `.t.sol` files | 23 |
| Hardhat tests executed | 23 |
| Hardhat tests passing | 23 |

Full parity — no discrepancy.

## 2. Feature Parity

### Gaps, bugs & partial support

No gaps, bugs, or partial support issues affect this project.

### Full parity

These features work equivalently in Hardhat 3:

- Solidity compilation (`forge build` → `npx hardhat compile`)
- Solidity optimizer (enabled, 1 run)
- forge-std cheatcodes (`vm.prank`, `vm.expectRevert`, `vm.expectEmit`, `vm.startPrank`, `vm.stopPrank`, `vm.label`, `makeAddr`)
- Fuzz testing (`testFuzz_VerifyContract` — 256 runs)
- Remappings (`remappings.txt` — `@openzeppelin/contracts/`, `@openzeppelin/contracts-upgradeable/`, `forge-std/`)
- Source path configuration (`src/`)

**Features not used by this project:**
- Network configuration / RPC endpoints — no `[rpc_endpoints]` in `foundry.toml`
- Etherscan verification — no `[etherscan]` section
- Invariant testing — no invariant tests
- FFI — not enabled
- Gas snapshots — not used
- Deployment scripts (`forge script` / `.s.sol`) — `script/VerifiableFactory.s.sol` exists but is a Forge-only deployment script; no Hardhat equivalent needed for test migration
- Build profiles — only `[profile.default]` exists
- Inline test config (`forge-config:`) — not used

## 3. Workarounds Applied

- **Added `forge-std/` remapping to `remappings.txt`**: forge-std is a git submodule at `lib/forge-std/`, not an npm package. Hardhat's special allowlist for forge-std only applies to npm-installed copies. Added `forge-std/=lib/forge-std/src/` to enable resolution.
- **Added `artifacts/` to `.gitignore`**: Hardhat outputs to `artifacts/` instead of Forge's `out/`. `cache/` was already ignored.

No patches, overrides, import rewrites, or disabled scripts were needed.

## 4. Next Steps

1. **Verify deployment scripts** — `script/VerifiableFactory.s.sol` uses `forge script` and has no Hardhat equivalent. If Hardhat-based deployments are needed, consider using [Hardhat Ignition](https://hardhat.org/ignition) or a TypeScript deployment script.
2. **Add Hardhat scripts to `package.json`** — Currently no `scripts` section exists. When adding build/test scripts, include both Forge and Hardhat variants (e.g., `"test": "forge test"`, `"test-hardhat": "npx hardhat test solidity"`).
3. **Consider OpenZeppelin version alignment** — OZ contracts (5.1.0) and OZ upgradeable (5.2.0) are on slightly different versions. Not causing issues currently but worth aligning.
