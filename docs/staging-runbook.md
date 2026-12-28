# Staging runbook (execution service on Azure)

Repeatable steps to deploy `main` to the staging VM and check it. Run on the VM, from `backend/` (the compose file lives there). No secrets belong in this file: the real settings live in `backend/.env.staging` on the VM only (git-ignored).

Facts about the VM (names, schedule, network rules) are in [`infra/staging.md`](../infra/staging.md).

## 0. Make sure the VM is on
It auto-starts at 9:00 AM IST on weekdays and shuts down at 12:00 AM IST every day. To start it by hand:

```bash
az vm start -g rg-edoc-staging -n vm-edoc-staging
```

## 1. Connect
SSH only works from allow-listed IPs (see `infra/staging.md`). To add your current IP for a short time, create a named rule and delete it afterwards:

```bash
MYIP=$(curl -s https://api.ipify.org)
az network nsg rule create -g rg-edoc-staging --nsg-name nsg-edoc-staging \
  -n TEMP-<your-name>-ssh --priority 130 --access Allow --direction Inbound \
  --protocol Tcp --destination-port-ranges 22 --source-address-prefixes $MYIP/32 \
  --description "TEMPORARY - delete when done"
ssh -i ~/.ssh/edoc-staging azureuser@<VM public IP>
# when finished:
az network nsg rule delete -g rg-edoc-staging --nsg-name nsg-edoc-staging -n TEMP-<your-name>-ssh
```

## 2. Deploy main
```bash
cd ~/edoc && git pull --ff-only
cd backend
docker compose -f docker-compose.staging.yml --env-file .env.staging up -d --build
```

## 3. Check it
```bash
docker compose -f docker-compose.staging.yml --env-file .env.staging exec -T backend python -c \
  "import urllib.request; r=urllib.request.urlopen('http://localhost:8000/health/ready'); print(r.status, r.read().decode())"
```
Expect status `200` with `"piston":"ok"`, `"python_version":"3.10.0"` and `"encounters":100` (this count changes when encounters are added). A `503` names the reason: `unreachable` or `python_missing` (see DEPLOYMENT.md section 10, step 5).

From outside, `curl https://<EDOC_DOMAIN>/health/ready` should give the same.

## 4. Tidy up (monthly)
```bash
docker builder prune -af      # old build cache
docker image prune -f         # untagged images
sudo journalctl --vacuum-time=14d
```
Do not run `docker volume prune` or `docker system prune --volumes` on a stopped stack: `backend_piston_data` holds the installed Python runtime.
