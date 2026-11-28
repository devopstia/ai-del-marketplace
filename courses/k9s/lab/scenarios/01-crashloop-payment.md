# 1 · CrashLoopBackOff: payment

**Symptom.** `:pods` in namespace `broken` (`:pods broken`): `payment-…` shows **CrashLoopBackOff**, RESTARTS climbing.

**Investigate in K9s**
1. Select the pod, `l` for logs: the last lines say `FATAL: DB_HOST is not set`. If the container has just restarted
   and the log is empty, press `p` (**Logs Previous**) to read the run that crashed.
2. `d` (describe): *Last State: Terminated, Reason: Error, Exit Code: 1* and the **BackOff** events at the bottom.

**Fix.** `:deploy broken`, select `payment`, `e` (edit) and add under the container:
```yaml
          env:
            - name: DB_HOST
              value: redis.shop.svc.cluster.local
```
Save and quit the editor. kubectl equivalent:
`kubectl -n broken set env deploy/payment DB_HOST=redis.shop.svc.cluster.local`

**Verify.** `:pods broken`: a new `payment-…` pod is **Running 1/1**; `l` shows `connected to redis.shop.svc.cluster.local`.
