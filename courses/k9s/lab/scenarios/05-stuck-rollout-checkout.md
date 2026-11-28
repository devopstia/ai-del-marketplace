# 5 · Failed deployment (stuck rollout): checkout

**Symptom.** `:deploy broken`: `checkout` shows READY **2/2** but UP-TO-DATE **1**: the old pods still serve, the new
version never becomes ready. `:pods broken` shows one `checkout-…` pod in **ImagePullBackOff** next to two healthy ones.

**Investigate in K9s**
1. Select `checkout`, `d` (describe): condition **Progressing False, ProgressDeadlineExceeded**.
2. `z` (**ReplicaSets**): two ReplicaSets: the old one (2 ready) and the new one (0 ready). `d` on the new one shows the
   image `nginx:1.99-alpine`, a version that doesn't exist.

**Fix: roll back.** In the ReplicaSets view (`z`), select the **old** ReplicaSet (2 ready, image `nginx:1.27-alpine`) and
press `ctrl-l` (**Rollback**), confirm. kubectl equivalent: `kubectl -n broken rollout undo deploy/checkout`

**Verify.** `:deploy broken`: `checkout` is **2/2**, UP-TO-DATE 2; the failing pod is gone.
