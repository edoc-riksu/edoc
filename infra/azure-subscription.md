# Azure subscription overview (as of 2026-12-29)

No secrets here. Costs are approximate, in INR per month, before 18% GST.

| Resource | What it is | ~Cost | Notes |
|---|---|---|---|
| vm-edoc-staging (+disk, IP) | Edoc staging VM | 1,920 | Auto-off 12:00 am IST, weekday start 9:00 am IST |
| riksu-website-plan (B1) | riksu-website, riksu-card, rk-motocult-demo | 1,110 | Memory 75% avg, 97% peak: full |
| shc-plan (B1, Southeast Asia) | shc-dashboard-api | 1,110 | Live: ~8,000 requests/day |
| dishar-vm (B2ts v2, +IP, disk) | DishAR API host | 1,250 | CPU 0.5% avg, only ~190 MB free RAM |
| dishar-db-riksu (Postgres B1ms) | DishAR database | 805 | ~6,700 connections/day; no firewall rules |
| riksu-biz-pg (Postgres B1ms) | Riksu Biz production DB | 805 | Keep. 7-day backups |
| riksubizacr (ACR Basic) | Container registry | 430 | Already the cheapest tier |
| riksu-biz-api (Container App) | Riksu Biz API | ~0-700 | Scales to zero |

Budget: `riksu-monthly`, Rs 8,000, alerts at 50%, 80%, 100% (actual) and 100% (forecast).

Open security items: `dishar-vmNSG` allows SSH (22) from any address; restrict it to known deploy
sources once the deploy path is confirmed.
