# AI-Powered Kubernetes Masterclass: curriculum (Coming soon plan)

Owner 2026-12-01 (courses/devops-masterclasses/BRIEF.md): get the DevOps masterclasses ready as **Coming soon** only; no
videos until the owner's go-ahead. Source spec (read-only): `/home/tia/work/devops-master-class/01_Kubernetes_Masterclass_README.md`.
Plan: `courses/kubernetes-masterclass/plan.json` (slug `kubernetes-masterclass`, category `kubernetes`, folder prefix `52-kubernetes`).

## Facts

| | |
|---|---|
| Title | AI-Powered Kubernetes Masterclass: From Beginner to Advanced (60 characters) |
| Level | Technical beginner to advanced (plan `level: beginner`, like the Terraform masterclasses) |
| Size | 20 modules, 110 lessons (92 new, 8 reused recorded, 10 reused still planned in their own course) |
| Estimated video time | about 21.5 hours (lessons 5–15 min; estimates, recalculated at recording) |
| Status | Coming soon, every new lesson `planned: true`; price `null` (owner decision); cover and sharing banner not chosen |
| Free previews | the introduction, "Your first cluster: run a website on Kubernetes", and "Fix a Service with no endpoints, with AI as a checked second opinion" (the practical AI-assisted preview the spec asks for) |
| Running app | **QuickNotes**: a tiny website, an API and PostgreSQL (developer code explained at a high level, Kubernetes configuration step by step), plus the LLMOps starter chatbot for the AI modules |
| Assessments | a lesson quiz per lesson; a module assessment at the end of every module after the welcome (`52-kubernetes/assessments/module-<n>-assessment.json`); practical scenario assessments after Pods, Deployments and Services, Networking, Scheduling/scaling and Troubleshooting (`scenario-<name>.json`); `final-assessment.json` (40–60 questions) attached to the "Final assessment" lesson |
| AI strand | inside the lessons, not a separate course: AI drafts or explains, the cluster/tests/docs verify, at least one wrong AI answer caught per module; read-only scoped access, sanitised inputs, no kubeconfigs, tokens or Secrets sent to a model, a free/local model option for every lab |

## Modules and lessons

Learning order simple to advanced: foundations → working with clusters → building clusters → workloads → networking →
scheduling and scaling → security → delivery → observability → operations → EKS/AKS → AI workloads and AI operations →
troubleshooting → capstones. Every module ends with its assessment (not listed as a row).

### 0. Welcome and your Kubernetes lab

What the course builds, how to work safely, and a working local toolset.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/00-k8s-intro` | Welcome: the Kubernetes Masterclass, from first Pod to production | What you will build, from a first Pod on your laptop to clusters on EKS and AKS, how the labs, quizzes and AI strand fit together, and how to study so the skills stick. | 8 | planned (new), intro, free preview |
| `52-kubernetes/01-k8s-working-safely` | Working safely: disposable clusters, costs and AI ground rules | Why every lab runs on a cluster you can throw away, which labs cost money and how to stop them, and what never goes to an AI model: kubeconfigs, tokens, Secrets and private logs. | 7 | planned (new) |
| `52-kubernetes/02-k8s-workstation-setup` | Set up your workstation: VS Code, Docker, kubectl, kind and Minikube | Install and check every tool the local labs use on Windows (WSL), macOS or Linux, with the tested versions, the VM alternative and the hardware each lab profile needs. | 14 | planned (new) |
| `52-kubernetes/03-k8s-ai-assistants` | Your AI assistants for the labs: chat, VS Code and a CLI agent | Set up the AI tools the course uses, with a free or local option, read-only defaults and a first prompt that gives context and constraints. AI drafts; you check and decide. | 10 | planned (new) |

### 1. Kubernetes foundations

Why orchestration exists, the architecture, and a first website that heals itself.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/04-k8s-why-kubernetes` | From containers to orchestration: the problems Kubernetes solves | What breaks when you run containers by hand on several servers, and how desired state, scheduling and self-healing answer it. Includes an AI analogy that is wrong, and why. | 9 | planned (new) |
| `52-kubernetes/05-k8s-container-recap` | Container recap for Kubernetes: images, processes, logs and exit codes | The container ideas Kubernetes relies on, in one short recap: images and tags, a process per container, logs and exit codes. The Docker masterclass covers containers in depth. | 9 | planned (new) |
| `52-kubernetes/06-k8s-first-website` | Your first cluster: run a website on Kubernetes and open it in the browser | Create a local cluster, deploy the QuickNotes website, expose it and open it in the browser, then read what Kubernetes created for you. | 12 | planned (new), free preview |
| `52-kubernetes/07-k8s-reconciliation` | Self-healing in action: delete a Pod and watch Kubernetes replace it | Remove a running Pod, watch the controller replace it and follow the events that explain each step. Your first look at desired state against actual state. | 8 | planned (new) |
| `52-kubernetes/08-k8s-architecture` | Inside a cluster: API server, etcd, scheduler, controllers and kubelet | Tour the control plane and the nodes on a live cluster, see each component running and what happens to your apps when one of them stops. | 12 | planned (new) |
| `52-kubernetes/09-k8s-request-lifecycle` | Follow one request: what happens when you apply a Deployment | Trace kubectl apply through authentication, admission, etcd, the controllers, the scheduler and the kubelet, then check an AI-drawn diagram against the real events. | 11 | planned (new) |

### 2. Work with clusters: kubectl, K9s and manifests

Read any cluster quickly and write manifests that validate.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/10-k8s-kubeconfig-contexts` | kubeconfig, contexts and namespaces: always know where you are | Read a kubeconfig, switch clusters and namespaces safely and set up your prompt so a command never lands on the wrong cluster. | 10 | planned (new) |
| `52-kubernetes/11-k8s-read-a-cluster` | Read a cluster with get, describe, logs and events | The four commands you use every day, what each output means, and a plain-language question turned into read-only kubectl by AI, checked flag by flag. | 12 | planned (new) |
| `52-kubernetes/12-k8s-jsonpath-selectors` | Output formats, JSONPath, labels and selectors | Get exactly the field you need with -o wide, YAML, JSONPath and custom columns, and select resources by label. | 11 | planned (new) |
| `28-k9s/02-k9s-02-interface` | The K9s screen: command mode, help, status colours and essential keys | The layout of the K9s screen, command mode, the help menu, status colours and the keys you will use every day. From the free K9s Masterclass. | 5 | reused, recorded (k9s) |
| `28-k9s/03-k9s-03-navigation` | Jump to any resource in K9s in a few keys | Move between pods, deployments, services, StatefulSets, DaemonSets, ConfigMaps, Secrets, Jobs, nodes and events with K9s commands and aliases. From the free K9s Masterclass. | 8 | reused, recorded (k9s) |
| `52-kubernetes/13-k8s-yaml-manifests` | Anatomy of a manifest: apiVersion, kind, metadata, spec; labels and annotations | Write a Pod manifest from an empty file in VS Code, add labels, annotations and a namespace, and use kubectl explain instead of guessing fields. | 12 | planned (new) |
| `52-kubernetes/14-k8s-spec-status-validate` | spec versus status, dry-run and diff: catch AI-invented fields before they apply | Compare what you asked for with what the cluster reports, preview changes with server-side dry-run and diff, and reject an AI manifest that uses a field that does not exist. | 12 | planned (new) |

### 3. Build clusters: local, kubeadm and versions

Choose a learning cluster and build a real multi-node one.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/15-k8s-local-clusters` | kind and Minikube: multi-node local clusters and when to use which | Create single and multi-node clusters with kind and Minikube, load local images, and pick the right one for each lab. | 11 | planned (new) |
| `52-kubernetes/16-k8s-kubeadm-prepare` | Prepare three VMs for kubeadm: containerd, swap, kernel settings and ports | Set up the nodes a real cluster needs on local VMs: container runtime, kernel modules, swap, firewall ports and the package versions to pin. | 13 | planned (new) |
| `52-kubernetes/17-k8s-kubeadm-build` | Build a multi-node cluster with kubeadm, a CNI and joined workers | Initialise the control plane, install a CNI, join two workers and prove the cluster is healthy. AI reviews your checklist; the version-skew table decides. | 15 | planned (new) |
| `52-kubernetes/18-k8s-versions-plugins` | Versions, API deprecations and the plug-in points: CRI, CNI and CSI | Read the support window, find deprecated APIs before an upgrade, and inspect the container runtime, network and storage plug-ins on a node. | 11 | planned (new) |

### 4. Pods

The unit everything runs in, and how to debug it.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/19-k8s-pods` | Pods: single and multi-container, and why you rarely create them directly | Run single and multi-container Pods, share a volume and the network between containers, and see why Deployments create Pods for you. | 11 | planned (new) |
| `52-kubernetes/20-k8s-init-sidecars` | Init containers and native sidecars | Wait for a dependency with an init container and run a log shipper as a native sidecar. Then repair an init container that blocks the app from starting. | 12 | planned (new) |
| `52-kubernetes/21-k8s-pod-lifecycle` | Pod lifecycle: phases, restart policy, exit codes and termination | Follow a Pod from Pending to Succeeded or Failed, read restart counts and exit codes, and predict what each restart policy will do. | 10 | planned (new) |
| `52-kubernetes/22-k8s-debug-pods` | Debug a running Pod with kubectl debug and ephemeral containers | Attach a debug container to a minimal image, inspect processes and the network, and copy a Pod to test a fix without touching the original. | 11 | planned (new) |

### 5. Deployments and Services

Release, scale and roll back an app, and make it reachable.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/23-k8s-deployments` | Deployments and ReplicaSets: declare the app, let the controller run it | Create a Deployment for QuickNotes, read the ReplicaSet it manages and scale it up and down. | 11 | planned (new) |
| `52-kubernetes/24-k8s-rolling-updates` | Rolling updates, rollout history and rollback | Release a new version with maxSurge and maxUnavailable, read the rollout history, and roll back a release that fails. AI proposes a rollback plan; you test it. | 13 | planned (new) |
| `52-kubernetes/25-k8s-services-clusterip` | Services, ClusterIP and EndpointSlices: how traffic finds your Pods | Connect the QuickNotes website to its API through a Service, see how selectors, ports and EndpointSlices fit together, and when a headless or ExternalName Service is the right tool. | 12 | planned (new) |
| `52-kubernetes/26-k8s-nodeport-loadbalancer` | NodePort and LoadBalancer Services on a local cluster | Expose an app outside the cluster with NodePort and with a local LoadBalancer, and learn what a cloud load balancer adds. | 10 | planned (new) |
| `52-kubernetes/27-k8s-service-no-endpoints` | Fix a Service with no endpoints, with AI as a checked second opinion | The website stops answering. Inspect labels, selectors and EndpointSlices, ask AI for a hypothesis from sanitised evidence, reject its unrelated change, fix the selector and prove it in the browser. | 13 | planned (new), free preview |

### 6. Configuration and storage

Configure apps without credentials in Git, and keep data safe.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/28-k8s-configmaps` | ConfigMaps as environment variables and mounted files | Move QuickNotes settings out of the image into a ConfigMap, as variables and as files, and see which changes reach a running Pod and which need a restart. | 11 | planned (new) |
| `40-devsecops-shared/87-dso-k8s-secrets-reality` | Kubernetes Secrets: Base64, etcd encryption and RBAC | What native Secrets protect and what they do not. Read a Secret with the wrong permissions, then fix it. | 10 | reused, planned in devsecops-aws, devsecops-azure |
| `52-kubernetes/29-k8s-config-without-credentials` | Configure the app without credentials in Git: Secret references and placeholders | Connect QuickNotes to PostgreSQL with a Secret reference, keep only placeholders in Git, and reject an AI template that embeds a password. | 11 | planned (new) |
| `52-kubernetes/30-k8s-pv-pvc` | Volumes, PersistentVolumes and PersistentVolumeClaims | Give the database storage that survives a Pod restart, bind a claim to a volume and see what happens when the claim is deleted. | 12 | planned (new) |
| `52-kubernetes/31-k8s-storageclasses-csi` | StorageClasses, dynamic provisioning, CSI and access modes | Provision volumes on demand, compare access modes and reclaim policies, and diagnose a claim stuck in Pending. | 11 | planned (new) |
| `52-kubernetes/32-k8s-snapshots-persistence` | Volume snapshots and proving that data survives | Snapshot a volume, recreate the workload from it and prove with a test that the notes are still there. | 10 | planned (new) |

### 7. Stateful apps, node agents and batch jobs

The right controller for databases, per-node agents and scheduled work.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/33-k8s-statefulsets` | StatefulSets: run PostgreSQL with stable names and storage | Run the QuickNotes database as a StatefulSet, see stable identities and per-replica volumes, and learn when a managed database is the better choice. | 13 | planned (new) |
| `52-kubernetes/34-k8s-daemonsets` | DaemonSets: one agent on every node | Run a log or monitoring agent on every node, limit it to some nodes and update it safely. | 9 | planned (new) |
| `52-kubernetes/35-k8s-jobs-cronjobs` | Jobs and CronJobs: run a task once or on a schedule | Run a database backup as a Job and as a CronJob, handle retries and concurrency, and check an AI-written schedule before it runs at 3 a.m. on the wrong day. | 12 | planned (new) |

### 8. Networking, Ingress and Gateway API

How Pods talk, how names resolve, and how users reach your apps.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/36-k8s-pod-networking-cni` | Pod networking and the CNI: how every Pod gets an address | Follow traffic between Pods on the same and on different nodes, and compare what Flannel, Calico and Cilium each add. | 12 | planned (new) |
| `52-kubernetes/37-k8s-coredns` | CoreDNS and service discovery across namespaces | Resolve Services by short and full names, test DNS from inside a Pod and diagnose a cross-namespace name error. | 10 | planned (new) |
| `40-devsecops-shared/82-dso-network-policies` | NetworkPolicies and default deny | Apply default-deny and allow only the flows the app needs, with a connectivity matrix before and after. | 12 | reused, planned in devsecops-aws, devsecops-azure |
| `52-kubernetes/38-k8s-ingress` | Ingress: host and path routing to two services | Install a maintained Ingress controller and route two hostnames and two paths to the website and the API, verified in the browser. | 12 | planned (new) |
| `52-kubernetes/39-k8s-gateway-api` | Gateway API: Gateways and HTTPRoutes, the successor to Ingress | Route the same traffic with Gateway API, split it between two versions, and see why roles for platform and app teams are built in. | 13 | planned (new) |
| `40-devsecops-shared/71-dso-acme-cert-manager` | Let's Encrypt, ACME and cert-manager | Issue certificates automatically with an Issuer, a ClusterIssuer and a Certificate, using the staging ACME server. | 12 | reused, planned in devsecops-aws, devsecops-azure |
| `52-kubernetes/40-k8s-service-mesh` | Service mesh essentials: when you need one, with mTLS and a traffic split | What a mesh adds and what it costs, then Istio on a training cluster: mutual TLS between services, a 90/10 canary split, retries and timeouts. | 14 | planned (new) |

### 9. Scheduling, resources and scaling

Place and size workloads from evidence, scale them and keep them available.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/41-k8s-affinity` | Node selectors and affinity: choose where Pods run | Pin workloads to labelled nodes, prefer or require placement, and keep replicas apart with anti-affinity. Predict placement before you apply. | 11 | planned (new) |
| `52-kubernetes/42-k8s-taints-topology` | Taints, tolerations, topology spread and priority | Reserve nodes with taints, spread replicas across zones, and let important workloads pre-empt others with priority classes. | 12 | planned (new) |
| `52-kubernetes/43-k8s-requests-limits-qos` | Requests, limits and QoS: diagnose OOMKilled and size from evidence | Set CPU and memory requests and limits, read QoS classes, reproduce an OOMKilled container and choose values from measured usage, not from an AI guess. | 13 | planned (new) |
| `52-kubernetes/44-k8s-quotas-limitrange` | ResourceQuota and LimitRange: share a cluster fairly between teams | Cap what a team namespace can use, set defaults for containers that forget their limits, and see how namespaces, quotas, RBAC and policies make a cluster safe to share. | 10 | planned (new) |
| `52-kubernetes/45-k8s-hpa` | Horizontal Pod Autoscaler with metrics-server and a bounded load test | Scale QuickNotes on CPU, run a load test with a fixed ceiling and explain each scaling decision from the HPA events. | 13 | planned (new) |
| `52-kubernetes/46-k8s-vpa-keda` | VPA recommendations and KEDA event-driven scaling | Read VPA right-sizing advice without letting it restart Pods, then scale a worker on queue length with KEDA, down to zero. | 12 | planned (new) |
| `52-kubernetes/47-k8s-probes-shutdown` | Startup, readiness and liveness probes, and graceful shutdown | Add the three probes to QuickNotes, see the wrong probe restart a healthy app, and stop Pods without dropping requests. | 13 | planned (new) |
| `52-kubernetes/48-k8s-pdb-drain` | PodDisruptionBudgets: keep the app available through a node drain | Drain a node during a test, watch a PodDisruptionBudget hold the line and prove with a request loop that users saw no outage. | 11 | planned (new) |

### 10. Security: identity, policy and secrets

Least privilege for people and workloads, enforced by policy.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/49-k8s-serviceaccounts` | ServiceAccounts and tokens: identities for workloads | Give each workload its own identity, see short-lived projected tokens and turn off token mounting where it is not needed. | 10 | planned (new) |
| `40-devsecops-shared/76-dso-rbac` | Authentication, authorization and RBAC | Write least-privilege Roles and bindings and check them with kubectl auth can-i before and after. | 12 | reused, planned in devsecops-aws, devsecops-azure |
| `52-kubernetes/50-k8s-securitycontext` | SecurityContext: non-root, read-only filesystems, capabilities and seccomp | Harden the QuickNotes containers step by step, and see which settings break the app and how to fix it properly. | 12 | planned (new) |
| `40-devsecops-shared/78-dso-pod-security` | Pod Security Standards and Admission | Enforce the baseline and restricted profiles per namespace and watch a privileged Pod being rejected. | 10 | reused, planned in devsecops-aws, devsecops-azure |
| `40-devsecops-shared/94-dso-kyverno-first` | Kyverno: install and your first validate policy | Install Kyverno and enforce a validate policy: an unlabelled Deployment is rejected. | 11 | reused, planned in devsecops-aws, devsecops-azure |
| `40-devsecops-shared/90-dso-externalsecret-openbao` | ExternalSecret with OpenBao: sync, refresh and rotation | Sync a secret from OpenBao into the cluster with External Secrets Operator, rotate it and watch the Pod pick it up. | 12 | reused, planned in devsecops-aws, devsecops-azure |

### 11. Package and deliver: Helm, Kustomize and GitOps

Package the app once, promote it through environments from Git.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/51-k8s-helm-use` | Helm: install a chart, read its values and upgrade safely | Install a public chart, find and override values, upgrade, roll back and see what Helm stores in the cluster. | 12 | planned (new) |
| `52-kubernetes/52-k8s-helm-create` | Write your own Helm chart: templates, helpers and values | Turn the QuickNotes manifests into a chart, use helpers and conditionals, and lint and render an AI-drafted template before it goes near a cluster. | 15 | planned (new) |
| `52-kubernetes/53-k8s-helm-oci` | Helm dependencies, OCI registries and chart versioning | Add PostgreSQL as a dependency, push the chart to an OCI registry and version chart and app separately. | 11 | planned (new) |
| `52-kubernetes/54-k8s-kustomize` | Kustomize: one base, dev, staging and production overlays | Promote a configuration change through three environments without copying manifests, and compare the rendered output of each overlay. | 12 | planned (new) |
| `52-kubernetes/55-k8s-argocd-first-app` | Argo CD: install it and deploy the app from Git | Install Argo CD, connect the repository and deploy QuickNotes from Git, then change the app with a pull request instead of kubectl. | 13 | planned (new) |
| `52-kubernetes/56-k8s-argocd-sync-drift` | Argo CD sync, drift and self-heal | Make a manual change in the cluster, watch Argo CD report OutOfSync, and choose between alerting and self-healing. AI reviews the GitOps diff; you approve it. | 11 | planned (new) |
| `52-kubernetes/57-k8s-applicationsets-promotion` | ApplicationSets and promoting the same image digest across environments | Generate one Application per environment and promote one immutable image digest from dev to staging to production through pull requests. | 13 | planned (new) |
| `52-kubernetes/58-k8s-argo-rollouts` | Progressive delivery with Argo Rollouts: canary and automatic rollback | Release a new version to 10% of traffic, check it against metrics, and watch a bad version roll back on its own. | 13 | planned (new) |

### 12. Observability on Kubernetes

See what the cluster and the app are doing, and find the cause.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/59-k8s-prometheus` | Prometheus on Kubernetes: cluster and application metrics | Install the Prometheus stack, scrape QuickNotes with a ServiceMonitor and query CPU, memory, restarts and request rates. | 13 | planned (new) |
| `52-kubernetes/60-k8s-grafana-alerts` | Grafana dashboards and Alertmanager alerts that mean something | Build a dashboard for the app, write an alert on a real symptom and route it, then silence it properly during maintenance. | 13 | planned (new) |
| `52-kubernetes/61-k8s-logs-traces` | Logs with Fluent Bit and Loki, traces with OpenTelemetry | Collect container logs, query them by label, and follow one slow request across the website, the API and the database. | 14 | planned (new) |
| `52-kubernetes/62-k8s-diagnose-with-evidence` | Diagnose an incident from metrics, logs and traces, with AI hypotheses checked | A latency spike in a training cluster: collect evidence, let AI summarise sanitised data and propose causes, then confirm or reject each one against the signals. | 13 | planned (new) |

### 13. Cluster operations: upgrades, backup and extensions

Run a cluster over time, recover it, and extend the API.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/63-k8s-kubeadm-upgrade` | Upgrade a kubeadm cluster one minor version, node by node | Check deprecated APIs, upgrade the control plane, then drain, upgrade and return each worker. An AI-drafted runbook is tested on a disposable cluster first. | 14 | planned (new) |
| `52-kubernetes/64-k8s-etcd-backup` | etcd backup and restore, and control-plane certificates | Snapshot etcd, restore it to recover deleted resources, renew certificates before they expire, and what a highly available control plane changes. | 13 | planned (new) |
| `52-kubernetes/65-k8s-velero` | Back up and restore namespaces and volumes with Velero | Back up a namespace with its volumes, delete it and restore it, and measure how long recovery really takes. | 12 | planned (new) |
| `52-kubernetes/66-k8s-crds-operators` | Custom resources and operators: extend the API, watch a controller reconcile | Create a CustomResourceDefinition, run a small controller that reconciles it and see why operators run databases and certificates for you. | 13 | planned (new) |
| `52-kubernetes/67-k8s-admission-policies` | Admission control: ValidatingAdmissionPolicy and webhooks | Reject a bad configuration with a built-in CEL policy, see where webhooks fit, and repair a resource the policy turned away. | 12 | planned (new) |

### 14. Kubernetes on AWS: Amazon EKS

Run the same app on EKS with least privilege, then remove everything.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `41-devsecops-aws/01-dsa-training-account` | Your AWS training account, safely: budgets, MFA and cleanup | Set budgets, MFA and a cleanup habit before any cloud lab. | 8 | reused, planned in devsecops-aws, aiops-aws |
| `16-cloud-labs/01-cloud-cli-setup-live` | Set up the AWS and Azure CLI for the labs | A least-privilege user, the AWS CLI with the key stored safely, and the Azure CLI signed in, with budget alerts and clean-up. Watch the part for your cloud. | 24 | reused, recorded (ai-for-devops-aws, ai-for-devops-azure) |
| `52-kubernetes/68-k8s-eks-terraform` | Create an EKS cluster with Terraform: VPC, node group and kubectl access | Build a small EKS cluster from readable Terraform, review the plan for cost and identity with AI, connect kubectl with an access entry and check the hourly cost. | 15 | planned (new) |
| `52-kubernetes/69-k8s-eks-ecr-deploy` | Push to ECR and deploy the app on EKS behind a load balancer | Push the QuickNotes image to ECR, deploy it with the same chart, expose it with the AWS Load Balancer Controller and open it in the browser. | 13 | planned (new) |
| `41-devsecops-aws/22-dsa-pod-identity-irsa` | EKS Pod Identity vs IRSA | Give Pods least-privilege AWS access: a Pod reads one S3 prefix only. | 11 | reused, planned in devsecops-aws |
| `52-kubernetes/70-k8s-eks-storage-karpenter` | EBS CSI storage, Karpenter nodes and a complete teardown | Give the database an EBS volume, let Karpenter add and remove nodes as load changes (and how it differs from the Cluster Autoscaler), then destroy everything and prove nothing is left billing. | 15 | planned (new) |

### 15. Kubernetes on Azure: AKS

Run the same app on AKS with workload identity, then remove everything.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `42-devsecops-azure/01-dsz-training-account` | Your Azure training account, safely: budgets, MFA and cleanup | Set budgets, MFA and a cleanup habit before any cloud lab. | 8 | reused, planned in devsecops-azure, aiops-azure |
| `52-kubernetes/71-k8s-aks-terraform` | Create an AKS cluster with Terraform: network, node pool and kubectl access | Build a small AKS cluster from readable Terraform, review the plan with AI, connect kubectl with Entra ID and check the hourly cost. | 15 | planned (new) |
| `52-kubernetes/72-k8s-aks-acr-deploy` | Push to ACR and deploy the app on AKS with managed ingress | Push the image to Azure Container Registry, attach it to the cluster, deploy with the same chart and expose it through managed ingress. | 13 | planned (new) |
| `52-kubernetes/73-k8s-aks-workload-identity` | Workload Identity and Key Vault secrets on AKS | Let the app read a Key Vault secret through Workload Identity with no stored credentials, and check the assumptions an AI review made. | 13 | planned (new) |
| `52-kubernetes/74-k8s-aks-storage-teardown` | Azure Disk storage, cluster autoscaler and a complete teardown | Give the database an Azure Disk, scale nodes with the cluster autoscaler, then delete the resource group and prove nothing is left billing. | 13 | planned (new) |

### 16. AI workloads on Kubernetes

Deploy, size, observe and recover a simple AI app.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `26-llmops/04-llmops-04-project1-ollama-app` | Recap: a local LLM chatbot with Ollama, switched to the cloud by config | The small chatbot this module runs on Kubernetes: Docker Compose, a local model in Ollama, and a cloud model by changing only configuration. | 10 | reused, recorded (ai-for-devops-aws, ai-for-devops-azure, aiops-aws, aiops-azure) |
| `52-kubernetes/75-k8s-deploy-chatbot` | Deploy the chatbot on Kubernetes: model endpoint, Secrets and a rollback | Run the chatbot as a Deployment, keep the model endpoint and key in configuration and a Secret, verify it in the browser, release version 2 and roll it back. | 14 | planned (new) |
| `52-kubernetes/76-k8s-ollama-in-cluster` | Serve a small model in the cluster with Ollama: storage and resource sizing | Run a small CPU model in the cluster, cache it on a volume, size requests from measured usage and compare latency with the hosted endpoint. | 14 | planned (new) |
| `52-kubernetes/77-k8s-gpu-scheduling` | GPUs on Kubernetes: device plugins, scheduling and cost (optional) | How GPU nodes are exposed and scheduled, how to keep other Pods off them and what they cost. Watch-only unless you choose a paid cloud GPU; a CPU path is provided. | 11 | planned (new) |
| `52-kubernetes/78-k8s-observe-ai-app` | Observe and scale the AI app: latency, errors, tokens and a fallback | Dashboard latency, errors and token use, scale within a fixed ceiling, then break the model endpoint and watch the fallback keep users answered. | 14 | planned (new) |

### 17. AI-assisted Kubernetes operations

Use AI for diagnosis and runbooks with read-only access and human approval.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/79-k8s-ai-diagnostics` | A read-only diagnostics assistant fed with sanitised events and logs | Collect events and logs, remove names and secrets, and ask AI for evidence-based hypotheses. Compare with your own diagnosis and catch the answer it gets wrong. | 13 | planned (new) |
| `21-claude-code/03-cc2-claude-folder-live` | Set an AI coding agent's permissions and project settings | Global and project settings for a coding agent, what goes into Git, and a live proof that a deny rule blocks a command. The basis for safe cluster access. | 10 | reused, recorded (ai-for-devops-aws, vscode-masterclass, agents-cli) |
| `16-cloud-labs/09-k8s-doctor-live` | Example: an AI agent that fixes Kubernetes workloads with your approval | An agent scans a namespace, finds broken workloads and fixes them one at a time only after you approve, then verifies and writes a report. | 8 | reused, recorded (ai-for-devops-aws, ai-for-devops-azure) |
| `05-agents-rag-ideas/21-r10-kagent-explained` | AI agents inside Kubernetes with kagent | kagent runs AI agents as Kubernetes resources, deployed with kubectl and Helm, limited by RBAC and approvals. | 7 | reused, recorded (ai-for-devops-aws, ai-for-devops-azure) |
| `52-kubernetes/80-k8s-ai-runbooks-gitops` | AI incident summaries, runbooks and review-only GitOps fixes | Let AI draft an incident summary and a runbook, test the runbook on a disposable cluster, and reject an unsafe remediation pull request before it merges. | 13 | planned (new) |

### 18. Troubleshooting Kubernetes

A method, and practice on real broken clusters.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/81-k8s-troubleshooting-method` | A troubleshooting method, then the four common Pod failures | Work from symptom to evidence to cause, then fix the four Pod failures you will meet most: crash loops, pull errors, Pending and OOMKilled. | 15 | planned (new) |
| `52-kubernetes/82-k8s-troubleshoot-network` | Troubleshoot networking: endpoints, ports, DNS, policies, Ingress and TLS | Find the broken link between user and Pod: wrong targetPort, DNS failure, a blocking NetworkPolicy, a 502 or 503 at the gateway and an expired training certificate. | 15 | planned (new) |
| `52-kubernetes/83-k8s-troubleshoot-storage-scheduling` | Troubleshoot storage and scheduling: pending claims, mounts, taints and capacity | Fix a claim stuck in Pending, a failed mount, a wrong StorageClass or access mode, and Pods that cannot be placed for CPU, taints or affinity. | 14 | planned (new) |
| `52-kubernetes/84-k8s-troubleshoot-security-delivery` | Troubleshoot RBAC, Secrets, admission, Helm and Argo CD failures | Diagnose a forbidden error, a missing Secret, an admission rejection, a Helm template failure, an OutOfSync application and a registry permission error. | 14 | planned (new) |
| `52-kubernetes/85-k8s-troubleshoot-nodes` | Troubleshoot nodes and the control plane: NotReady, pressure, kubelet and etcd | Recover a NotReady node, disk and memory pressure, a stopped kubelet, an unreachable API server and an unhealthy etcd member on a disposable kubeadm cluster. | 15 | planned (new) |
| `28-k9s/07-k9s-07-troubleshooting` | Troubleshoot Kubernetes with K9s | Investigate crash loops, image pull errors, Pending Pods, failing probes, a stuck rollout and a Service with no endpoints in K9s, and verify each fix. From the free K9s Masterclass. | 9 | reused, recorded (k9s) |
| `52-kubernetes/86-k8s-challenge-bank` | The broken-cluster challenge bank: practise on your own | How to use the downloadable set of broken-cluster scenarios: reset a scenario, solve it with hints only when needed, check your fix with the tests and compare with the solution. | 8 | planned (new) |

### 19. Capstone projects and final assessment

Prove the skills end to end, then plan your next step.

| Folder | Lesson | Purpose | Est. min | Status |
|---|---|---|---:|---|
| `52-kubernetes/87-k8s-capstone-self-managed` | Capstone 1: a self-managed platform with kubeadm, recovery and an upgrade | Build a multi-node cluster with networking, storage, RBAC and backups, deploy the app, upgrade the cluster and prove the workload recovers from a failure. | 15 | planned (new) |
| `52-kubernetes/88-k8s-capstone-cloud-gitops` | Capstone 2: a GitOps platform on EKS or AKS with policy, monitoring and teardown | On the cloud of your choice: Terraform cluster, workload identity, ingress with TLS, Argo CD promotion, policies, alerts, an injected failure and a full teardown. | 15 | planned (new) |
| `52-kubernetes/89-k8s-capstone-ai-platform` | Capstone 3: an AI app on Kubernetes with GitOps, limits and recovery | Deploy the chatbot with GitOps, scoped identity, monitoring, bounded scaling and cost limits, diagnose a simulated failure and document where AI helped and how you verified it. | 15 | planned (new) |
| `52-kubernetes/90-k8s-final-assessment` | Final assessment | Check your knowledge across the whole course, with an explanation for every answer, and a practical scenario to solve on a broken cluster. | 5 | planned (new) |
| `52-kubernetes/91-k8s-interview-next-steps` | Kubernetes interview preparation and your next courses | Practise explaining your capstones and common interview scenarios, plan continued practice, and see which DEL courses build on this one. | 10 | planned (new) |
## What was removed from the owner's spec, and why

- **Production/agent process boilerplate**: storyboard, agent roles, batch workflow, QA gates, per-lesson deliverables,
  manifest template, VIDEO_LIBRARY/VIDEO_REUSE_MATRIX files. Already in docs/COURSE_STANDARD.md, the video repository
  standards and AGENTS rules 30/36/37/48; not course content.
- **Inflated counts**: 38 modules, 180–220 lessons, 128 guided labs as separate recordings, 65–85 hours. Sized to 20
  modules / 110 lessons / ~21.5 h; related guided labs share one recording (e.g. ClusterIP + EndpointSlices + headless +
  ExternalName in one lesson; VPA + KEDA in one lesson; HA folded into the etcd lesson; multi-tenancy into quotas).
  Independent exercises and solutions go in each lab ZIP, not as extra videos.
- **42-scenario challenge bank as videos**: kept as a downloadable bank of broken-cluster fixtures with reset scripts,
  hints, tests and solutions, introduced by one lesson; the five troubleshooting lessons cover every scenario family.
- **Six capstones → three** (self-managed kubeadm; cloud GitOps platform on EKS *or* AKS covering the spec's AWS, Azure,
  enterprise GitOps and resilient-platform capstones; AI platform). Mattermost/Slack notifications dropped (n8n course).
- **Separate AI track modules 33–37** merged into two modules (AI workloads; AI-assisted operations) plus AI practice
  inside the core lessons. GPU serving kept as one optional watch-first lesson (cost).
- **Jenkins alternative and CI pipeline depth**: belongs to the CI/CD & GitOps masterclass (54-cicd-gitops). This
  course keeps the Kubernetes side: Argo CD, ApplicationSets, digest promotion, Argo Rollouts.
- **Linux namespaces/cgroups, image building, containerd internals**: Docker masterclass (53-docker). One short
  Kubernetes-side recap lesson remains.
- **K9s teaching**: the free K9s Masterclass exists and is published; three of its lessons are reused, nothing re-taught.
- **Tools covered elsewhere or "install everything" lists**: OPA Gatekeeper, Falco, Cosign, Trivy, audit logging,
  Secrets Store CSI comparison (DevSecOps courses); Longhorn, multi-cluster GitOps, Jenkins, cost-optimisation module,
  platform self-service templates (possible later additions, see questions). Istio reduced to one service-mesh lesson.
- **Terraform depth for EKS/AKS**: one readable Terraform lesson per cloud; the Terraform masterclasses teach the rest.
- **Certification alignment and mock exams (KCNA, CKA, CKAD, CKS)**: removed. A prep course must follow AGENTS rule 44
  (module 0 on the official pages, objective map, four full mock exams); "Production Expert" wording removed (§3a: no
  "expert"/job promises). The course page claims nothing a video won't show.
- **Proposed price and All-Access eligibility**: not written into the plan (owner decides; AGENTS rule 47).

## Reused lessons (same folder, one recording, COURSE_STANDARD §8d)

Recorded and published (no `planned`):
- `28-k9s/02-k9s-02-interface`, `28-k9s/03-k9s-03-navigation`, `28-k9s/07-k9s-07-troubleshooting` (free K9s Masterclass;
  recorded on Minikube with the K9s lab package, which students can download from that lesson).
- `16-cloud-labs/01-cloud-cli-setup-live` (AWS and Azure CLI; placed in the EKS module, Azure learners watch its Azure part).
- `26-llmops/04-llmops-04-project1-ollama-app` (the starter chatbot).
- `21-claude-code/03-cc2-claude-folder-live` (agent permissions), `16-cloud-labs/09-k8s-doctor-live` (approval-gated
  Kubernetes agent), `05-agents-rag-ideas/21-r10-kagent-explained` (kagent; no lab ZIP in its folder).

Still planned in their owner course (stay `planned` here; filled when that course's recording lands):
- `40-devsecops-shared/87-dso-k8s-secrets-reality`, `82-dso-network-policies`, `71-dso-acme-cert-manager`, `76-dso-rbac`,
  `78-dso-pod-security`, `94-dso-kyverno-first`, `90-dso-externalsecret-openbao` (DevSecOps on AWS/Azure).
- `41-devsecops-aws/01-dsa-training-account`, `41-devsecops-aws/22-dsa-pod-identity-irsa`,
  `42-devsecops-azure/01-dsz-training-account`.

Considered and not reused: the Terraform courses' "managed Kubernetes control plane module" lessons (they build on that
course's network module, not self-contained here) and `26-llmops/18` (built around AssistOps).

## Environment and cost

- Local (free): VS Code, Docker, kubectl, kind and Minikube; 16 GB RAM recommended, 8 GB profile for most labs. kubeadm
  labs: three small local VMs (about 2 vCPU / 2–4 GB each); spec's 4 vCPU / 8 GB and 8 vCPU / 16 GB starting points to
  be validated per lab.
- Cloud (optional, paid): EKS and AKS modules and capstone 2 only; each lab states its hourly cost, uses small node
  sizes and ends with a verified teardown. EKS has a control-plane hourly fee; budget alert set in the training-account
  lesson. GPU lesson is watch-first.
- AI: a free or local model (Ollama) works for every lab; no paid AI account required.
- Versions are pinned at recording: Kubernetes minor within the upstream support window, and every tool version checked
  then (e.g. the community ingress-nginx controller has been retired upstream, so the Ingress lesson uses a maintained
  controller and Gateway API is taught as the successor; confirm at recording).

## Open questions for the owner

1. **Price**: the spec proposes $149.99 with a $99.99 launch price; the plan has `priceCents: null` until you decide.
2. **Cover and sharing banner**: to design separately (night-blueprint pattern, own colour and subject; no Kubernetes logo
   unless you confirm the CNCF trademark use is acceptable).
3. **Scope**: is 110 lessons / ~21.5 h right for this flagship, or should EKS and AKS become one "pick your cloud" module
   (saves ~5 lessons)? Keep the service mesh lesson and the optional GPU lesson?
4. **Certification prep**: do you want separate CKA / CKAD / CKS prep courses later (AGENTS rule 44), instead of the
   spec's mapping inside this course?
5. **DevSecOps shared lessons** (RBAC, Pod Security, NetworkPolicies, cert-manager, Kyverno, ESO, Secrets) are recorded
   around ShopStack: OK to reuse them here as-is, or should they be recorded app-neutral so both courses fit?
6. **Category**: `kubernetes` exists and is used; confirm it (vs a broader "Containers & Kubernetes").
7. **Running app name**: "QuickNotes" is a working name; confirm or rename before the lab is built.
