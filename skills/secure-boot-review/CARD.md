# secure-boot-review (built in)

- **What:** Review checklist for verified boot, firmware images, updates and keys in embeddedos-org: eBoot (two-stage C11 bootloader: Ed25519, A/B slots, anti-rollback, AES-256-GCM updates, UART recovery), eFirmware (156-byte image container, SHA-256, `efwtool`), eSec (planned crypto/keys/attestation), eIPC (HMAC, capability tokens, TLS).
- **Use for:** A diff touching `core/` of eBoot, the image header, signing tools, key handling, update or recovery paths; a board port's boot path.
- **Not for:** General C defects (use `embedded-c-review` too). Disclosing a vulnerability: follow `SECURITY.md` (private email `security@embeddedos.org`), never a public issue.

## Status to keep in mind (eBoot README, 2026-12-16)

Experimental. 83 board ports, most only a memory map; 13 implement `jump`, 3 implement `flash_write`; `stm32f4` alone has OTP, a monotonic counter, debug lock and write protection; nothing in `docs/board-ops-status.md` has run on hardware. Never describe a port as supported or secure because it exists.

## Checklist

1. **Verify before use:** signature over header + payload + TLVs is checked before any byte is executed, decrypted into place or trusted; the verified bytes are the bytes that run (no re-read from flash after verification: TOCTOU).
2. **Parser safety:** header and TLV lengths bounded before use; total size ≤ slot size; offsets cannot overflow; fuzz the parser after any change (`fuzzing`).
3. **No bypass:** signature and recovery-command checks cannot be compiled out (eBoot guarantees this; keep it so); debug/test paths gated by build type.
4. **Keys:** release builds need `EBLDR_PRODUCTION_KEY`; the RFC 8032 test key appears only in `Debug`/bring-up; `EBLDR_ALLOW_DEV_KEY=ON` only for CI cross-compiles that never reach a device; no private key in the repo (run `gitleaks`).
5. **Rollback:** evaluated only after the signature passes (eBoot ADR-020, Proposed); version compared to a monotonic counter; counter advanced only after the new image boots successfully; no counter ⇒ verification fails closed unless the build explicitly opts out (and the PR says why).
6. **A/B and recovery:** a failed or unconfirmed image falls back to the other slot; the boot control block survives power loss mid-update; recovery commands authenticated, except `INFO`, which stays open by design (eBoot ADR-021, Proposed); `LOG` stays authenticated.
7. **Updates:** AES-GCM tag verified before plaintext is used or written as final; nonce never reused per key; streaming decrypt does not expose unauthenticated plaintext.
8. **Comparisons and secrets:** digest/MAC/tag compares are constant time; key material zeroized after use; no secret in logs.
9. **Layout parity:** eFirmware's header keeps eBoot's field offsets (`efw_abi` pins the layout); a change to one needs the other.
10. **Board ports:** `python3 tools/board_ops_status.py --check` and `python3 tools/board_memory_map.py --check` pass (eBoot), and slots do not overlap.

## Evidence for the PR

eBoot host tests (see `embedded-c-review` "Run"), the two board checks above, `efwtool verify <image>` for image changes (eFirmware), and a statement of what was **not** run on hardware.
