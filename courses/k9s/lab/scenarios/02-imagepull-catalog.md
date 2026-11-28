# 2 · ImagePullBackOff: catalog

**Symptom.** `:pods broken`: `catalog-…` shows **ImagePullBackOff** (or **ErrImagePull**), READY 0/1.

**Investigate in K9s**
1. Select the pod, `d` (describe): the events say `Failed to pull image "nginx:1.27-alpinee" … manifest unknown`.
   The tag has a typo: `alpinee`.
2. `:events broken` lists the same pull failures for the whole namespace, newest first.

**Fix.** `:deploy broken`, select `catalog`, `i` (**Set Image**), change the image to `nginx:1.27-alpine`, OK.
`i` has no hint in the key list at the top of the Deployments view; press `?` to see it under the view's actions.
kubectl equivalent: `kubectl -n broken set image deploy/catalog catalog=nginx:1.27-alpine`

**Verify.** The new `catalog-…` pod is **Running 1/1** within a few seconds.
