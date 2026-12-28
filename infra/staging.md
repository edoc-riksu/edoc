# Staging infrastructure (Azure)

Facts only, no secrets, keys or passwords. Subscription `fe72fd46-0131-4d95-992c-832f9542ac21`, resource group `rg-edoc-staging`, region Central India.

| Resource | Type | Purpose | Approx. cost / month (before 18% GST) |
| --- | --- | --- | --- |
| `vm-edoc-staging` | VM `Standard_B2s`, Ubuntu | Runs Caddy, the backend and Piston in Docker | about 1,300 on the schedule below (about 2,930 if left on 24/7) |
| `vm-edoc-staging_OsDisk_1_...` | Standard SSD, 32 GB | VM disk (about 5.5 GB used) | about 270 |
| `pip-edoc-staging` | Standard static public IP | Public address of the VM | about 330 (billed all day, even when the VM is off) |
| `nsg-edoc-staging`, VNet, NIC | Network | Firewall and networking | 0 |
| `alert-edoc-vm-unavailable` + `ag-edoc-staging-email` | Metric alert + email action group | Emails the owner when the VM is unavailable | about 10 |
| `aa-edoc-staging` | Automation account (free allowance of 500 job-minutes a month) | Starts the VM on weekday mornings | 0 |

## Firewall (`nsg-edoc-staging`)
| Rule | Port | Source |
| --- | --- | --- |
| `allow-http` | 80 | anyone (Caddy, certificate challenge and redirect) |
| `allow-https` | 443 | anyone (the API) |
| `allow-ssh-admin`, `allow-ssh-admin2` | 22 | two named admin IPs only |

Temporary SSH rules are named `TEMP-...` and must be deleted after use. Piston (2000) and the backend (8000) are never published.

## Schedule
- **Shutdown:** every day at 12:00 AM IST (18:30 UTC), Azure auto-shutdown `shutdown-computevm-vm-edoc-staging`, no notification.
- **Start:** weekdays 9:00 AM IST, Automation runbook `start-edoc-vm` on schedule `weekdays-0900-ist`. It uses the account's managed identity, which has the Virtual Machine Contributor role on this one VM only.
- **Weekends:** the VM stays off. Start it by hand when needed (see `docs/staging-runbook.md`).
- **Alerts:** processing rules `quiet-edoc-nightly` (11:55 PM to 9:30 AM IST) and `quiet-edoc-weekend` (Saturday, Sunday) mute the VM-unavailable email during planned downtime. Unplanned downtime in working hours still emails.

## Sizing (14-day measurement, 2026-12-28)
CPU averaged 0.8% (busiest hour 40%). At least 3.1 GB of 3.9 GB memory was free (the stack uses under 0.8 GB). `Standard_B1ms` (1 vCPU, 2 GB) would fit and costs about half, but on 2026-12-28 it was unavailable in Central India (capacity restriction). `Standard_B2als_v2` (2 vCPU, 4 GB, about 45% cheaper) needs a quota of 2 cores in family `standardBasv2Family`, which is currently 0. Decision: stay on `Standard_B2s`; retry B1ms or request the quota later.

## Deploying
See [`docs/staging-runbook.md`](../docs/staging-runbook.md) and DEPLOYMENT.md section 10.
