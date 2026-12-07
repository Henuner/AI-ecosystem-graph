---
pretty_name: Cowrie SSH & Telnet Honeypot Telemetry — Anonymized Cyber Threat Intelligence
license: cc-by-nc-sa-4.0
language:
- en
size_categories:
- 100K<n<1M
task_categories:
- tabular-classification
- time-series-forecasting
- text-classification
- feature-extraction
tags:
- cybersecurity
- honeypot
- cowrie
- ssh
- telnet
- threat-intelligence
- mitre-attack
- hassh
- botnet
- intrusion-detection
- anomaly-detection
configs:
- config_name: daily_telemetry
  default: true
  data_files:
  - split: train
    path: daily_telemetry.jsonl
- config_name: actor_profiles
  data_files:
  - split: train
    path: actor_profiles.jsonl
- config_name: interactive_sessions
  data_files:
  - split: train
    path: interactive_sessions.jsonl
- config_name: shell_commands
  data_files:
  - split: train
    path: shell_commands.jsonl
- config_name: credential_patterns
  data_files:
  - split: train
    path: credential_patterns.jsonl
- config_name: ssh_fingerprints
  data_files:
  - split: train
    path: ssh_fingerprints.jsonl
- config_name: malware_artifacts
  data_files:
  - split: train
    path: malware_artifacts.jsonl
- config_name: v2_sessions
  data_files:
  - split: train
    path: v2/sessions.jsonl.gz
- config_name: v2_sft_classification
  data_files:
  - split: train
    path: v2/sft_train.jsonl
  - split: test
    path: v2/sft_eval.jsonl
- config_name: v2_triage_chat
  data_files:
  - split: train
    path: v2/triage_train.jsonl
  - split: test
    path: v2/triage_eval.jsonl
- config_name: v2_benchmark
  data_files:
  - split: test
    path: v2/benchmark.jsonl
- config_name: v2_session_features
  data_files:
  - split: train
    path: v2/session_features.parquet
- config_name: v2_sessions_ecs
  data_files:
  - split: train
    path: v2/sessions_ecs.jsonl.gz
- config_name: v2_payload_hashes
  data_files:
  - split: train
    path: v2/payload_hashes.jsonl
extra_gated_heading: Full-History Snapshot - for paying customers
extra_gated_description: 'This is the full-history dataset (all data since 2026-08-30, updated nightly). It is unlocked by the [Full-History Snapshot](https://buy.stripe.com/00w9AT8ti1b74sn7ok6g800) one-time purchase. Pay first, then submit this form with the same email as your Stripe purchase: access is granted automatically within about 5 minutes, for a 30-day download window. Only need the latest week, continuously? Subscribe to the [Rolling Weekly Threat Feed](https://buy.stripe.com/14A00jaBq7zvgb5fUQ6g801) and request access at elsiddik/cowrie-honeypot-weekly-feed.'
extra_gated_button_content: Submit access request
extra_gated_fields:
  Full name: text
  Work email (same as Stripe purchase): text
  Company / organization: text
  Job title: text
  Country: country
  Intended use:
    type: select
    options:
    - Commercial security product
    - Internal SOC / SIEM detection
    - ML / LLM training
    - Threat-intel research
    - Academic research
    - Other
  License purchased:
    type: select
    options:
    - Full-History Snapshot
    - Not yet - contact me about pricing
  I agree to the license terms and not to redistribute the data: checkbox
---

# Cowrie SSH & Telnet Honeypot Telemetry — Anonymized Cyber Threat Intelligence

An enterprise-grade, privacy-hardened **SSH and Telnet honeypot dataset** captured by a live internet-facing **Cowrie** sensor over **95 consecutive days (`2026-08-30` → `2026-12-02`)**, encompassing **1,042,683 raw telemetry events**, **138,648 network sessions**, **69,180 brute-force authentication attempts**, **302,397 post-exploitation shell commands**, **109 cryptographic HASSH client fingerprints**, and **40,282 malware payload staging events**.

> **Edition & Access:** This is the **full-history** dataset (all data since 2026-08-30, updated nightly), unlocked by the Full-History Snapshot purchase. The latest 7 days are also sold as a subscription in [elsiddik/cowrie-honeypot-weekly-feed](https://huggingface.co/datasets/elsiddik/cowrie-honeypot-weekly-feed), and a free, frozen sample is at [elsiddik/cowrie-honeypot-ai-sample](https://huggingface.co/datasets/elsiddik/cowrie-honeypot-ai-sample).
>
> | | **Free Sample** | **Rolling Weekly Threat Feed** | **Full-History Snapshot** |
> |---|---|---|---|
> | Data | Small frozen sample | Latest 7 days, refreshed nightly | Everything since 2026-08-30 |
> | Updates | None (frozen) | Every night while subscribed | Included during your 30-day download window |
> | Price | Free | [Subscribe via Stripe](https://buy.stripe.com/14A00jaBq7zvgb5fUQ6g801) | [One-time purchase via Stripe](https://buy.stripe.com/00w9AT8ti1b74sn7ok6g800) |
> | Dataset | [elsiddik/cowrie-honeypot-ai-sample](https://huggingface.co/datasets/elsiddik/cowrie-honeypot-ai-sample) | [elsiddik/cowrie-honeypot-weekly-feed](https://huggingface.co/datasets/elsiddik/cowrie-honeypot-weekly-feed) | [elsiddik/cowrie-ssh-telnet-honeypot-telemetry](https://huggingface.co/datasets/elsiddik/cowrie-ssh-telnet-honeypot-telemetry) |
>
> **How to get access:** 1) Buy on Stripe: the [Full-History Snapshot](https://buy.stripe.com/00w9AT8ti1b74sn7ok6g800) (one payment, unlocks [elsiddik/cowrie-ssh-telnet-honeypot-telemetry](https://huggingface.co/datasets/elsiddik/cowrie-ssh-telnet-honeypot-telemetry)) or the [Rolling Weekly Threat Feed](https://buy.stripe.com/14A00jaBq7zvgb5fUQ6g801) (subscription, unlocks [elsiddik/cowrie-honeypot-weekly-feed](https://huggingface.co/datasets/elsiddik/cowrie-honeypot-weekly-feed)). 2) Open the dataset you bought and click *Submit access request* while logged in to a Hugging Face account with the **same email** as your Stripe purchase (or type that email into the form). 3) Access is granted **automatically within about 5 minutes**. Snapshot access lasts 30 days (enough to download everything, including any nightly updates in that time); feed access lasts while the subscription is active. Requests without a matching Stripe payment are not approved.

---

<!-- hpds:auto:start -->
## v2 — AI-ready per-session export (auto-updated nightly)

**Last update: 2026-12-03** · Collection window **`2026-08-30` → `2026-12-02`** (95 days)

One row per attacker session with the full ordered command list, intent label, MITRE ATT&CK techniques, source country/ASN/cloud/Tor flags and payload SHA-256s, plus ready-to-train SFT and benchmark files. Same privacy policy as below: no IPs, no C2 URLs/domains, no plaintext credentials, SSH keys redacted. Free preview: [elsiddik/cowrie-honeypot-ai-sample](https://huggingface.co/datasets/elsiddik/cowrie-honeypot-ai-sample).

| Metric | Value |
| :--- | ---: |
| Raw Cowrie events | 2,920,613 |
| Attacker sessions (noise removed) | 139,863 |
| Unique command sequences (normalised dedup) | 1,692 |
| SFT train / test | 1,538 / 154 |
| Held-out benchmark items | 154 |
| Payload SHA-256 hashes | 414 |

| Label | Sessions | Unique sequences |
| :--- | ---: | ---: |
| `Botnet propagation` | 48,851 | 847 |
| `Reconnaissance` | 43,629 | 262 |
| `Credential brute force (login only)` | 32,860 | 0 |
| `Proxy / tunnel abuse` | 9,281 | 0 |
| `Persistence setup` | 4,197 | 539 |
| `Unclassified` | 673 | 38 |
| `Defense evasion` | 223 | 2 |
| `Payload drop` | 149 | 4 |

| Config | File(s) | Use |
| :--- | :--- | :--- |
| `v2_sessions` | `v2/sessions.jsonl.gz` | Readable per-session records (commands, label, ATT&CK, enrichment, features). |
| `v2_sft_classification` | `v2/sft_train.jsonl`, `v2/sft_eval.jsonl` | `prompt` → `completion` intent classification. |
| `v2_triage_chat` | `v2/triage_train.jsonl`, `v2/triage_eval.jsonl` | Chat `messages`: session log → analyst triage with ATT&CK + IOCs. |
| `v2_benchmark` | `v2/benchmark.jsonl` | Held-out evaluation set (no overlap with SFT train). |
| `v2_session_features` | `v2/session_features.parquet` | Tabular ML features per session. |
| `v2_sessions_ecs` | `v2/sessions_ecs.jsonl.gz` | Elastic Common Schema records for SIEM / ELK ingestion. |
| `v2_payload_hashes` | `v2/payload_hashes.jsonl` | Payload SHA-256, size, file type, prevalence, VT/MalwareBazaar links. |

```python
from datasets import load_dataset
sessions = load_dataset("elsiddik/cowrie-ssh-telnet-honeypot-telemetry", "v2_sessions", split="train")
sft = load_dataset("elsiddik/cowrie-ssh-telnet-honeypot-telemetry", "v2_sft_classification")
bench = load_dataset("elsiddik/cowrie-ssh-telnet-honeypot-telemetry", "v2_benchmark", split="test")
```

Labels are produced by deterministic rules (`label_source: "rules"`), not hand-reviewed.
<!-- hpds:auto:end -->

## Commercial License, Full History & Rolling Threat Feed

Using this dataset to train commercial AI/ML models, power a security product, or feed production SIEM/IDS detection rules? The **Commercial Edition** includes:

- **Full history with no delay** (since `2026-08-30`, updated every night — see the live counts above), including the latest attacker commands, HASSH fingerprints and malware staging events.
- **Production-ready formats:** Snappy-compressed **Apache Parquet** alongside JSONL and CSV, plus `MANIFEST.json` and `SHA256SUMS.txt`.
- **Commercial License:** Grants internal commercial use, proprietary ML/LLM training, and SIEM/SOAR detection rule engineering.

- **Commercial Full-History Snapshot (One-Time):** https://buy.stripe.com/00w9AT8ti1b74sn7ok6g800 — one payment, all history since 2026-08-30 in this dataset, 30-day download window.
- **Rolling Weekly Threat Feed (Subscription):** https://buy.stripe.com/14A00jaBq7zvgb5fUQ6g801 — the latest 7 days, refreshed nightly, in [elsiddik/cowrie-honeypot-weekly-feed](https://huggingface.co/datasets/elsiddik/cowrie-honeypot-weekly-feed), while the subscription is active.

---

## Privacy, Ethics & Zero-Credential Guarantee

This dataset is engineered for defensive cybersecurity research, intrusion detection (IDS/SIEM), botnet profiling, and LLM security benchmarks while enforcing a **strict zero-PII / zero-credential / zero-IP security policy**:

1. **Zero IP Addresses (`0` IPv4 / IPv6):**
   - Source IP addresses are transformed via **256-bit HMAC-SHA256** (`actor_<12-hex>`) using a private secret salt that is never exported. This allows researchers to correlate multi-day campaigns by the same threat actor while making rainbow-table reversal to raw IPv4 addresses mathematically impossible.
   - Any IP addresses embedded inside attacker shell commands (`wget`, `curl`, `scp`) are scrubbed to `[REDACTED_IP]`.
2. **Zero Plaintext Passwords or Usernames:**
   - Plaintext credentials are never exported. Instead, each credential pair is represented by irreversible HMAC tokens (`usr_<10-hex>`, `pwd_<10-hex>`) alongside rich structural features: character length, character-set class (`numeric`, `alpha_lower`, `alpha_mixed`, `alphanumeric`, `complex`), and **Shannon entropy in bits** (`pwd_entropy_bits`).
   - Inline credentials (`chpasswd`, `passwd`, `curl -u`), home directory paths (`/home/[USER]`), and injected SSH keys (`authorized_keys`) inside shell commands are replaced with `[REDACTED_CREDENTIAL]`, `/home/[USER]`, and `[REDACTED_SSH_KEY]`.
3. **Zero Active C2 URLs, Domains, or API Tokens:**
   - All URLs, domains, email addresses, and tokens inside commands are scrubbed (`[REDACTED_URL]`, `[REDACTED_DOMAIN]`, `[REDACTED_TOKEN]`), while preserving full shell command syntax, flags, target directories (`/tmp`, `/dev/shm`, `/var/tmp`), and **MITRE ATT&CK** technique mappings.

---

## Dataset Snapshot

| Metric | Value |
| :--- | :--- |
| **Collection Window** | `2026-08-30` → `2026-12-02` (95 days, updated nightly) |
| **Total Raw Telemetry Events Parsed** | `1,042,683` events |
| **Total Network Sessions (SSH + Telnet)** | `138,648` sessions |
| **Unique Anonymized Threat Actors** | `11,230` actors |
| **Total Authentication Attempts** | `69,180` (`67,452` authenticated) |
| **Unique Anonymized Credential Pairs** | `20,743` `(usr_hash, pwd_hash)` pairs |
| **Unique SSH Client / HASSH Fingerprints** | `109` cryptographic profiles |
| **Aggregated Session Behavioral Groups** | `1,883` daily session cohorts |
| **Post-Exploitation Shell Commands** | `302,397` total executions (`8,937` distinct daily command patterns) |
| **Captured Malware Staging Events** | `40,282` total transfers (`1,706` distinct daily payload records) |
| **License** | `CC-BY-NC-SA-4.0` (Commercial license available) |

---

## Dataset Architecture (7 Relational Tables)

Every table is provided in both **CSV** (for Kaggle, Pandas, DuckDB, and R) and **JSON Lines (`.jsonl`)** (for Hugging Face `datasets`, Spark, and LLM pipelines).

| Table / Config | Files | Rows | Primary Key | Research Use Cases |
| :--- | :--- | ---: | :--- | :--- |
| **`daily_telemetry`** *(default)* | `daily_telemetry.csv`<br>`daily_telemetry.jsonl` | `54` | `date` | Time-series forecasting, attack wave detection, SSH vs. Telnet volume analysis. |
| **`actor_profiles`** | `actor_profiles.csv`<br>`actor_profiles.jsonl` | `11,230` | `actor_id` | Threat actor clustering, botnet vs. scanner classification, campaign persistence. |
| **`interactive_sessions`** | `interactive_sessions.csv`<br>`interactive_sessions.jsonl` | `1,883` | `(date, protocol, hassh, attack_stage)` | Session-level intrusion detection, kill-chain stage modeling, dwell-time analysis. |
| **`shell_commands`** | `shell_commands.csv`<br>`shell_commands.jsonl` | `8,937` | `(date, protocol, command_sanitized)` | Malicious command NLP classification, MITRE ATT&CK technique tagging, sequence modeling. |
| **`credential_patterns`** | `credential_patterns.csv`<br>`credential_patterns.jsonl` | `20,743` | `(usr_hash, pwd_hash)` | Password complexity/entropy analysis, dictionary reuse across botnet nodes. |
| **`ssh_fingerprints`** | `ssh_fingerprints.csv`<br>`ssh_fingerprints.jsonl` | `109` | `(hassh, client_version)` | HASSH cryptographic fingerprinting, identifying Go/libssh/AsyncSSH botnet tooling. |
| **`malware_artifacts`** | `malware_artifacts.csv`<br>`malware_artifacts.jsonl` | `1,706` | `(date, sha256, filename_sanitized, dest_dir)` | Malware family analysis, ELF/script dropper staging, SHA-256 threat intelligence. |

---

## Highlighted Malware Campaigns Captured

During the collection window, 4 primary post-exploitation payload families were captured and fingerprinted by SHA-256:

1. **Mirai / IoT MIPS Botnet Dropper (`36694a48ebfc9aa0fb2ebdfbcfe5ba5befa5fda8a9fd4ad9d9ce9ff2d8b2a58c`):**
   - **Type:** ELF 32-bit MSB executable, MIPS, statically linked (`95,120` bytes).
   - **Behavior:** Downloaded to `/tmp/.d`, made executable via `chmod +x .d`, and launched to recruit embedded devices into a DDoS/propagation mesh.
2. **Automated System Profiler & Exfiltration Script (`e528b29ff1efaa5ba4eb3b60d1fa19f88e3dc92fd50e0e9f76b48275b56bc41a`):**
   - **Type:** POSIX shell script (`1,334` bytes).
   - **Behavior:** Enumerates CPU cores, RAM, disk space, and GPU presence (`nvidia-smi`), changes account credentials via `chpasswd`, and reports host specs to an external notification API.
3. **UPX-Packed x86-64 Crypto-Miner / Botnet Payload (`8ab7fe3c37bc8ad4180cd3bb52ff07abbd491bfebcd1e0eb458c166a35eb367a`):**
   - **Type:** ELF 64-bit LSB executable, x86-64, UPX-packed (`419,656` bytes).
   - **Behavior:** Dropped into `/tmp/w0d9d` alongside a persistence script that locks `/root/.ssh/authorized_keys` and wipes bash history.
4. **Lateral SSH Brute-Force Worm (`6c4bfef1c0b35bf107dc0e88961306cb3e2ca1461bd8df3cd3b0d5cc50ca23fb`):**
   - **Type:** ELF 64-bit LSB executable, x86-64, statically linked (`2,248,668` bytes).
   - **Behavior:** Attempts to turn compromised hosts into active outbound SSH scanners (`sex.sh`).

---

## Quickstart Usage

### Python (`datasets` — Hugging Face)
```python
from datasets import load_dataset

# 1. Load daily time-series telemetry (default config)
daily = load_dataset("elsiddik/cowrie-ssh-telnet-honeypot-telemetry", "daily_telemetry", split="train").to_pandas()
print(daily.tail())

# 2. Load sanitized post-exploitation shell commands with MITRE ATT&CK labels
cmds = load_dataset("elsiddik/cowrie-ssh-telnet-honeypot-telemetry", "shell_commands", split="train").to_pandas()
print(cmds[["date", "execution_count", "command_category", "mitre_technique", "command_sanitized"]].head(10))

# 3. Load threat actor behavioral profiles
actors = load_dataset("elsiddik/cowrie-ssh-telnet-honeypot-telemetry", "actor_profiles", split="train").to_pandas()
print(actors["behavior_class"].value_counts())
```

### Python (`pandas` — Kaggle / Local CSV)
```python
import pandas as pd

actors = pd.read_csv("actor_profiles.csv")
sessions = pd.read_csv("interactive_sessions.csv")
commands = pd.read_csv("shell_commands.csv")
fps = pd.read_csv("ssh_fingerprints.csv")

# Top HASSH fingerprints used in post-exploitation command execution
print(fps.sort_values("commands_executed", ascending=False).head(10))
```

---

## Data Dictionary

### 1. `daily_telemetry`
- `date`: UTC date (`YYYY-MM-DD`).
- `total_connections`, `ssh_connections`, `telnet_connections`: Daily session counts by protocol.
- `unique_actors`: Distinct anonymized `actor_id` count active on that date.
- `unique_hassh_fingerprints`: Distinct SSH HASSH client fingerprints observed.
- `auth_attempts`, `auth_successes`: Total login attempts and successful honeypot authentications.
- `unique_username_hashes`, `unique_password_hashes`: Distinct anonymized usernames and passwords tried.
- `commands_executed`, `unique_commands`, `malware_downloads`: Post-auth command and file transfer counts.
- `top_client_version`, `top_hassh`: Most frequent SSH client banner and HASSH fingerprint of the day.

### 2. `actor_profiles`
- `actor_id`: Irreversible HMAC-SHA256 pseudonym (`actor_<12hex>`).
- `first_seen`, `last_seen`, `days`: Campaign longevity metrics.
- `sessions`, `ssh`, `telnet`: Connection counts by protocol.
- `client_version`, `hassh_count`, `sample_hassh`: Client software and cryptographic diversity.
- `auth_attempts`, `auth_ok`, `uniq_users`, `uniq_pwds`: Brute-force intensity.
- `pwd_charset`, `avg_pwd_len`: Structural characteristics of passwords tested by this actor.
- `commands`, `downloads`: Post-exploitation activity counts.
- `mitre_tactics`, `behavior_class`: Pipe-delimited tactics and high-level classification (`malware_dropper`, `interactive_operator_or_bot`, `credential_bruteforcer`, `ssh_kex_scanner`, `tcp_recon_scanner`).

### 3. `interactive_sessions`
- `date`, `first_start_time`, `last_start_time`, `sample_session_id`, `sample_actor_id`, `protocol`, `dst_port`: Session cohort metadata (`dst_port` normalized to standard `22`/`23`).
- `client_version`, `hassh`, `kex_algs`, `enc_cs`: SSH banner and key-exchange negotiation parameters.
- `session_count`, `unique_actors`, `total_duration_s`, `avg_duration_s`, `total_login_attempts`, `login_success`, `total_commands`, `total_downloads`: Aggregated activity metrics per daily session profile.
- `mitre_tactics`, `attack_stage`: Kill-chain stage (`payload_delivery`, `post_exploitation_shell`, `authenticated_probe`, `credential_brute_force`).

### 4. `shell_commands`
- `date`, `first_timestamp`, `last_timestamp`, `sample_session_id`, `sample_actor_id`, `protocol`: Execution context.
- `command_sanitized`: Shell command with all IPs, URLs, domains, SSH keys, `/home/[USER]` paths, and credentials scrubbed.
- `command_category`: `discovery_recon`, `execution`, `persistence`, `payload_staging`, `defense_evasion`, `cryptomining`, or `general_shell`.
- `mitre_technique`: Mapped MITRE ATT&CK technique ID and name.
- `failed`, `execution_count`, `unique_actors`, `unique_sessions`: Whether the command failed, total executions on that day, distinct actor count, and distinct session count.

### 5. `credential_patterns`
- `usr_hash`, `pwd_hash`: Irreversible HMAC-SHA256 identifiers (`usr_<10hex>`, `pwd_<10hex>`).
- `usr_len`, `usr_charset`, `pwd_len`, `pwd_charset`, `pwd_entropy_bits`: Complexity and entropy metrics without exposing plaintext strings.
- `attempts`, `actors`, `successes`, `first_seen`, `last_seen`: Global prevalence across the honeypot.

### 6. `ssh_fingerprints`
- `hassh`, `client_version`: MD5 HASSH fingerprint and SSH protocol banner.
- `kex_algorithms`, `encryption_ciphers`, `mac_algorithms`, `compression`: Negotiated cryptographic suites.
- `session_count`, `unique_actors`, `auth_attempts`, `commands_executed`, `first_seen`, `last_seen`: Prevalence and threat correlation.

### 7. `malware_artifacts`
- `date`, `first_timestamp`, `last_timestamp`, `sample_session_id`, `sample_actor_id`, `direction`: Transfer metadata (`download` or `upload`).
- `filename_sanitized`, `dest_dir`: Target filename and directory inside the honeypot.
- `sha256`, `size_bytes`, `file_type`, `malware_family`, `mitre_technique`: Payload cryptographic hash and classification.
- `transfer_count`, `unique_actors`, `unique_sessions`: Number of times staged on that date, distinct actors, and distinct sessions.
