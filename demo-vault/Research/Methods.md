---
tags: [research, method]
status: review
created: 2026-11-20
---
# Methods

## Setup

1. Place three probes at 5, 15 and 30 cm.
2. Log every 2 minutes for one hour after watering.
3. Repeat on three dry days.

## Data table

| Probe | Depth | Start | After 40 min |
|---|---|---|---|
| A | 5 cm | 12 % | 31 % |
| B | 15 cm | 14 % | 22 % |
| C | 30 cm | 15 % | 16 % |

> [!note]
> Readings are made up for this demo.

```python
def spread_rate(before, after, minutes):
    return (after - before) / minutes
```
