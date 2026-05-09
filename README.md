# Azure Support Ops Dashboard

An Azure-style operations project combining infrastructure, backend logic, and a visual dashboard for support metrics.

## What It Does

- Models deployment with Bicep
- Includes function-style Python API logic for SLA metrics
- Presents support KPIs, queue health, and trend views in a browser dashboard

## Project Structure

- `infra/main.bicep` - Azure resource definition
- `api/sla_metrics.py` - computes support metrics
- `dashboard/` - static dashboard UI

## Run

```bash
python3 api/sla_metrics.py
```

Open `dashboard/index.html` in a browser to view the UI.
