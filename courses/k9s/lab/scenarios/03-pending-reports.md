# 3 · Pending: reports

**Symptom.** `:pods broken`: `reports-…` stays **Pending**; it has no NODE and no IP.

**Investigate in K9s**
1. Select the pod, `d` (describe): the **FailedScheduling** event says `0/1 nodes are available: 1 Insufficient cpu`.
2. `y` (YAML) on the pod: `resources.requests.cpu: "100"`, a hundred CPUs. `:nodes` then `d` on the node shows what
   the node can actually offer (Allocatable).

**Fix.** `:deploy broken`, select `reports`, `e` (edit) and set the container's resources to:
```yaml
          resources:
            requests: { cpu: 100m, memory: 32Mi }
            limits: { cpu: 200m, memory: 64Mi }
```
kubectl equivalent: `kubectl -n broken set resources deploy/reports --requests=cpu=100m --limits=cpu=200m`

**Verify.** The new `reports-…` pod is scheduled (NODE filled in) and **Running 1/1**.
