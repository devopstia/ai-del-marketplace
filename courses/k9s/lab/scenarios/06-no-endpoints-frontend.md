# 6 · Connectivity: frontend Service with no endpoints

**Symptom.** `:pods broken`: both `frontend-…` pods are **Running 1/1**, yet nothing reaches them through the Service.
`:svc broken`, select `frontend`, `shift-f` (Port-Forward) fails, and `enter` on the Service lists no pods.

**Investigate in K9s**
1. `:svc broken`, select `frontend`, `y` (YAML): `selector: app: frontend-web`.
2. `:pods broken`, select a frontend pod, `y`: its label is `app: frontend`. The selector matches no pod.
3. `:endpoints broken` (or `:ep`): `frontend` has no addresses.

**Fix.** `:svc broken`, select `frontend`, `e` (edit) and change the selector to `app: frontend`.
kubectl equivalent: `kubectl -n broken patch svc frontend -p '{"spec":{"selector":{"app":"frontend"}}}'`

**Verify.** `enter` on the Service now lists the two pods; `shift-f`, set the local port to e.g. 8081 (not 80:
ports below 1024 need root on Linux and macOS), open http://localhost:8081 and the nginx welcome page loads.
