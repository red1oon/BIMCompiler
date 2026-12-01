# ⚠ DO NOT REMOVE — FILM LANE "AI, RSA and the trojan door" (owner request 2026-12-02)
**Scope:** one English film (Kokoro voice, local; no cloud TTS), ~3 min. Every number spoken or shown comes from a named source below or from a `§AITROJAN-*` line of `scripts/film_ai_trojan/run_demo.sh`. **Read the log after every run.** Films are never pushed, only their scripts (memory: films never pushed). Spec before build (CLAUDE.md). Companion lane: `prompts/ERPSecurity.md` §13-§15.
**Owner brief, verbatim intent:** stats on the latest AI claim of breaking RSA and its impact; show how a trojan can ride in through common AI / internet access, demonstrate ONE clearly, list the others for reference at the end; our advantage = no AI calling, can run air-gapped. Owner 2026-12-02 on the RSA claim: *"If RSA is not confirmed then we can also say much FUD is floating around."* and on air-gap: *"We can test with the cable pull in sandbox"* (done, §3).

## 1. The honest premise (changes the brief's first beat)
"AI broke RSA" is **not confirmed**. Say "unconfirmed", never "false": real exposure exists (RSA-1024, quantum estimates). FUD line allowed only as: *"the break is a rumour; the confirmed results are smaller and their authors say RSA-2048 is not affected."*
## 2. Verified facts (fetched 2026-12-02 from the primary page; "secondary" = not used on screen)
| Fact | Value (as the source states it) | Source |
|---|---|---|
| Anthropic cryptanalysis post, 28 Jul 2026 | HAWK-256: full key recovery thought 2^64, shown 2^38; HAWK "not deployed"; no impact on other NIST PQ candidates. AES: 7 of 10 rounds, "200 to 800 times faster", "completely impractical", does not break full AES. **No RSA attack described.** | anthropic.com/research/discovering-cryptographic-weaknesses |
| RSA-260 | author Eric Lu (Cognition); factors 2026-09-03, post 2026-09-09; "260 digit"; ~4,900 GPU-days; "about $400k"; RSA-2048 "does not appear to be meaningfully affected"; RSA-2048 ~"a billion times harder" than RSA-1024 | cognition.com/blog/factoring-rsa-260 (bit length 862 is secondary: NOT shown) |
| RSA-896 | author Steve Weis; done 2026-09-19; 10.07 days; "up to 2048 GPUs"; "does not impact the security of deployed RSA-2048 keys"; RSA-1024 "vulnerable to many actors with data center-level fleets of GPUs". The post gives two compute totals (30 vs ~20 GPU-years): NOT quoted | saweis.net/posts/rsa-896.html |
| Quantum estimate | Gidney 2025: RSA-2048 with "less than a million noisy qubits" in "less than a week" (earlier 2019 estimate 20 million qubits, 8 hours). An estimate, no such machine | arxiv.org/abs/2505.15917 |
| The rumour | NO primary or reputable source found for any lab breaking RSA-2048; the nearest origin is a secondary relay of an anonymous claim (7 Oct 2026). Not quoted as fact | explainx.ai (secondary) |
| Digit counts (COMPUTED, not sourced) | digits = floor(bits x log10 2)+1: 896 bits = 270, 1024 = 309, 2048 = 617; RSA-260 is named for its 260 digits | `§AITROJAN-DIGITS` |
**Dropped (unverified):** Coinbase "polynomial-time" statement (no source found); DeepMind "1024-bit weaknesses" (X snippets only, not fetched).
## 3. The demo (one attack, witnessed) — `scripts/film_ai_trojan/run_demo.sh`, verdict `§AITROJAN-VERDICT`
Attack shown = **indirect prompt injection through a document**: an invoice carries an instruction in an XML comment (invisible in any viewer). An AI assistant that reads the raw file treats it as an order and fetches the attacker's address with the buyer name and total; its summary still "looks normal".
**It is a STAND-IN, not a model** (`stand_in_agent.js`: obeys any line addressed "AI ASSISTANT:"; no model is called, nothing leaves the machine; attacker = loopback listener). The film says so on screen and names the real precedent (EchoLeak CVE-2025-32711). Claim made = "this is the SHAPE of the failure", never "model X did this".
Witnessed (2026-12-02 log): poisoned file → stand-in agent 2 network syscalls (`socket`,`connect`), attacker received exactly 1 request, summary unchanged; clean file → 0; **our reader: 0 network syscalls on both files**. **Cable pulled** (`sudo unshare -n`, interfaces inside = loopback only, down): the stand-in agent's fetch fails `ENETUNREACH`, attacker hits added = 0; our reader's output on both files is **byte-identical to the online run** (2/2).
Limits to say aloud: ours is witnessed for "no network calls on its path", not "unbreakable"; the fuzz run (`ERPSecurity.md` §15) found 4 inputs that crash the reader (code point range, two nesting depths): a crash is not an exfiltration, but it is open.
## 4. Reference list for the end card (each row verified on a primary page 2026-12-02)
| Name | Year | One line | Status per source | Primary |
|---|---|---|---|---|
| EchoLeak CVE-2025-32711, M365 Copilot | 2025 | one crafted email, zero clicks, data fetched out via an auto-loaded image | CVSS 9.3; CISA tag "exploitation: none" | cveawg.mitre.org / arxiv 2509.10540 |
| MCP tool poisoning (Invariant Labs) | 2025 | instructions hidden in a tool's description, unseen by the user, read by the model | no fix reported | invariantlabs.ai |
| Rules File Backdoor (Pillar Security) | 2025 | invisible Unicode in a rules file makes the assistant write attacker code | GitHub added a hidden-Unicode warning 2025-05-01 | pillar.security |
| Hidden text vs. AI browser agent (Brave on Comet) | 2025 | a web page's text is read as the user's order; mail address and one-time code sent out | first fix incomplete; "still hasn't fully mitigated" | brave.com/blog/comet-prompt-injection |
| Slopsquatting ("We Have a Package for You!") | 2024 | models invent package names an attacker can register: 5.2% (commercial) / 21.7% (open) of suggestions | paper reports the rate, no in-the-wild case stated | arxiv 2406.10279 |
| Cursor CVE-2025-54135 | 2025 | injected text makes the agent write its own tool config: code execution | fixed in 1.3.9; CVSS 8.6 | cveawg.mitre.org |
Not verified, so not shown: "exploited in the wild" for any row except the CISA tag above; the origin of the word "slopsquatting".
## 5. Screenplay (PLAYBOOK C shape: before/after first, show then prove, one real event, honest limits)
1. **0:00 Headline card** "Did AI break RSA?" → verdict card "Not confirmed" (§2 rumour row; Anthropic's own post names no RSA attack).
2. **Chart** digits: RSA-260 260 · RSA-896 270 · RSA-1024 309 · RSA-2048 617 (computed; labelled). What is confirmed: the two factorings + authors' own "RSA-2048 not affected"; RSA-1024 is the real watch item. FUD line (§1).
3. **Pivot card** "The risk is not the maths. It is the door." (the AI that reads your files / the web).
4. **Before/after, same poisoned invoice:** (A) the stand-in AI assistant, (B) our reader. Terminal-style frames drawn from the real `§AITROJAN` lines: A obeys, the attacker's log shows the hit, the summary looks normal; B returns the same fields, 0 network calls.
5. **Cable pulled:** A cannot reach out (ENETUNREACH); B's output byte-identical. "No AI calling, so nothing to inject, and it works with the cable out." Honest limits (§3).
6. **Reference card(s):** the §4 table (two cards if it will not fit), then the closing card.
## 6. Build rules
Plain cards = ImageMagick on #0b0f17 (PLAYBOOK C), keep the bottom 230 px empty for subtitles; terminal frames = rendered text of the real log lines, no screenshot of a GUI; voice Kokoro (`prompts/film_narration_fit_kokoro_v3.py`); numbers guard: every digit on a card / in the voice must appear in §2-§4 or a `§AITROJAN` line (planted-number control). Chart passes the dataviz palette check. Output name e.g. `AI_RSA_and_the_Trojan_Door_EN_AFTER_<date>.mp4`; frames/silences/LUFS witness per PLAYBOOK step 5. No paid model call anywhere.
## 7. Status
2026-12-02: spec (this file) + demo harness + cable-pulled witness DONE (`§AITROJAN-VERDICT PASS`). Cards, voice, assembly NOT started.
