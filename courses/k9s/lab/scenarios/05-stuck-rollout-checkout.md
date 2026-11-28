# 5 · Failed deployment (stuck rollout): checkout

**Symptom.** `:deploy broken`: `checkout` shows READY **2/2** but UP-TO-DATE **1**: the old pods still serve, the new
version never becomes ready. `:pods broken` shows one `checkout-…` pod in **ImagePullBackOff** next to two healthy ones.

**Investigate in K9s**
1. Select `checkout`, `d` (describe): condition **Progressing False, ProgressDeadlineExceeded**.
2. `z` (**ReplicaSets**): two ReplicaSets: the old one (2 ready) and the new one (0 ready). `d` on the new one shows the
   image `nginx:1.99-alpine`, a version that doesn't exist.

**Fix: put the working image back.** `:deploy broken`, select `checkout`, `i` (**Set Image**; it isn't in the key hints
at the top, but `?` lists it), replace `nginx:1.99-alpine` with `nginx:1.27-alpine`, OK. The Deployment's template
now matches the old ReplicaSet again, so Kubernetes scales the failed one to 0.
kubectl equivalent: `kubectl -n broken rollout undo deploy/checkout`

**Why not `ctrl-l` (Rollback) in the ReplicaSets view?** K9s v0.51.0 only rolls back to a ReplicaSet that has no
pods. In a stuck rollout the old ReplicaSet is still serving its 2 pods, so K9s refuses with
`can not rollback current replica`. Rollback with `ctrl-l` is for going back to an older, scaled-down revision after
a rollout has completed.

**Verify.** `:deploy broken`: `checkout` is **2/2**, UP-TO-DATE 2; the failing pod is gone.
