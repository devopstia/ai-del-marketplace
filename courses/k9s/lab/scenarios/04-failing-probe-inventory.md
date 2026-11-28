# 4 · Failing health check: inventory

**Symptom.** `:pods broken`: `inventory-…` is **Running** but READY is **0/1**. `:svc broken`, select `inventory`,
`enter`: the Service has no ready pods behind it.

**Investigate in K9s**
1. Select the pod, `d` (describe): the **Unhealthy** events say
   `Readiness probe failed: HTTP probe failed with statuscode: 404`, and the probe line shows `http-get http://:http/healthz`.
2. `l` (logs): nginx logs `"GET /healthz HTTP/1.1" 404` every five seconds. The app is up; the probe asks for a page
   it doesn't serve.

**Fix.** `:deploy broken`, select `inventory`, `e` (edit) and change `readinessProbe.httpGet.path` from `/healthz` to `/`.
kubectl equivalent:
`kubectl -n broken patch deploy inventory --type=json -p='[{"op":"replace","path":"/spec/template/spec/containers/0/readinessProbe/httpGet/path","value":"/"}]'`

**Verify.** The new pod becomes **1/1**; the logs show `"GET / HTTP/1.1" 200`.
