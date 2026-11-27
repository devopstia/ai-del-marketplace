# Training domain for lessons (owner 2026-11-28)

Lessons that need a real domain (AI website development, custom domains and HTTPS, Terraform lesson 11.6) use
**`labs.devopseasylearningacademy.com`**, a delegated Route 53 zone in the same AWS account (788210522308).

| | |
|---|---|
| Lab zone | `labs.devopseasylearningacademy.com` — hosted zone `Z06897021JKQ5UMCJH8T3` (Terraform: `infra/terraform/training-domain.tf`) |
| Parent zone | `devopseasylearningacademy.com` (`Z04948689PT9BR508LXC`) — **not managed by lessons**. Its apex and `www` records point at another system (the Insurance Hub server); only the `labs` NS delegation was added. |
| Registration | Route 53 Domains, auto-renew on, expires 2027-04-14 |

## Rules for lessons and agents
- Create records **only in the lab zone**, named per lesson/run, e.g. `mysite.labs.devopseasylearningacademy.com`,
  `api-<run>.labs.devopseasylearningacademy.com`. Never write to the parent zone, never touch its apex or `www`.
- Certificates: ACM with DNS validation in the lab zone (or Let's Encrypt via DNS-01 there).
- Every record and certificate a lesson creates is destroyed after recording (estimate, log, destroy; `CLOUD_BUDGET.md`).
- The zone itself stays (about $0.50/month); `force_destroy = false`.
- Videos show the lab names only; nothing about the parent zone's other records.
