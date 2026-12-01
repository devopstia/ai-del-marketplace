# Cloud Engineering on AWS and on Azure: curriculum (both courses)

Owner brief 2026-12-01 (`courses/devops-masterclasses/BRIEF.md`). **Plan only, Coming soon.** No videos, content
requests or uploads until the owner's go-ahead on prices and covers.

| | AWS | Azure |
|---|---|---|
| Slug / plan | `cloud-engineering-aws` · `courses/cloud-engineering-aws/plan.json` | `cloud-engineering-azure` · `courses/cloud-engineering-azure/plan.json` |
| Title | AI-Powered Cloud Engineering on AWS: From Beginner to Production | AI-Powered Cloud Engineering on Azure: From Beginner to Production |
| Source spec | `/home/tia/work/devops-master-class/05_Cloud_Engineering_AWS_Masterclass_README.md` | `/home/tia/work/devops-master-class/06_Cloud_Engineering_Azure_Masterclass_README.md` |
| Level | technical beginner → intermediate (`beginner` in the plan) | same |
| Category | `cloud-engineering` "Cloud Engineering" (new, created at upload) | same |
| Modules / lessons | 19 / 105 | 19 / 106 |
| Identical in both courses | 31 lessons (30 %): 27 new shared (`56-cloud-shared`) + 4 reused | same 31 (29 %) |
| New cloud-specific | 62 (`57-cloud-aws`) | 63 (`58-cloud-azure`) |
| Reused from other courses | 16 (6 already recorded and published) | 16 (6 recorded) |
| Estimated length | ~16–19 h of video (105 × 9–11 min) | same |
| Unique recordings for the pair | 27 shared + 62 + 63 + (reuse) = **152 new recordings** for 211 placements | |

Why only ~30 % shared (DevSecOps pair is ~74 %): this course is about the cloud services themselves (VPC vs VNet,
IAM vs Entra/RBAC, ECS vs Container Apps…). Concepts, theory, architecture and cost thinking are shared; everything
typed into a console or CLI is per cloud, because a student must reproduce it exactly (AGENTS rule 48).

## The course project: CloudNotes
One tiny app used by every lab and capstone: a notes HTTP API, a PostgreSQL database and a static page (plus a
"note created" event for the serverless module and an optional AI summary for capstone 4). Application code is
labelled as developer code and explained at a high level; the cloud work around it is taught step by step (video
standards §11). The same app runs locally (Docker) so learners see it work before any cloud cost.

## How each module ends
- A module assessment (15–30 questions, `assessments/module-<n>-assessment.json`, GEN) closes every module; the final
  assessment (40–60 questions + a practical scenario on an unseen fault) is its own lesson. Lesson quizzes follow §8a
  (count decided by content, not fixed).
- **AI check:** every teaching module contains one lesson (marked "AI check" in its summary) where an AI answer is wrong
  and the learner proves it with evidence (CLI, simulator, logs, bill). AI is never required: each AI step has a manual
  path, and only sanitised data reaches a model.
- Labs state their cost up front and end with a verified cleanup.

## Free previews
Intro (`00-intro-…`), the training-account lesson, "What a cloud engineer actually does" and "Meet CloudNotes"
(4 per course; all planned, so they become watchable as they are recorded).

## Modules and lessons
Kind: **shared** = one recording in `56-cloud-shared` used by both courses · **new** = cloud-specific (`57-cloud-aws` /
`58-cloud-azure`) · **reuse** = existing lesson from another course, same folder and lesson (recorded = a published
video exists; otherwise it is planned in its owner course and recorded once for all).

### Module 0: Course introduction and your training account

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Course introduction: AI-Powered Cloud Engineering on AWS | Course introduction: AI-Powered Cloud Engineering on Azure | `57-cloud-aws/00-intro-cloud-engineering-aws` / `58-cloud-azure/00-intro-cloud-engineering-azure` | new | See every module, the CloudNotes app and the four capstones. |
| Your AWS training account, safely: budgets, MFA and cleanup | Your Azure training account, safely: budgets, MFA and cleanup | `41-devsecops-aws/01-dsa-training-account` / `42-devsecops-azure/01-dsz-training-account` | reuse | Set a budget alert, MFA and the cleanup habit before any cloud lab. |

### Module 1: Cloud foundations

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| What a cloud engineer actually does | (same) | `56-cloud-shared/01-ce-what-cloud-engineers-do` | shared | The daily work: build, secure, observe, recover and pay for cloud systems. |
| Meet CloudNotes: the small app you take to production | (same) | `56-cloud-shared/02-ce-meet-cloudnotes` | shared | Run CloudNotes (a tiny notes API, a PostgreSQL database and a static page) locally with Docker. |
| The shared responsibility model in practice | (same) | `56-cloud-shared/03-ce-shared-responsibility` | shared | Who patches, encrypts, backs up and monitors what, for VMs, managed databases, containers and functions. |
| Regions, availability zones and why placement matters | (same) | `56-cloud-shared/04-ce-regions-zones` | shared | Latency, data residency, outages and price differences between regions and zones. |
| Set up the AWS and Azure CLI for the labs | (same) | `16-cloud-labs/01-cloud-cli-setup-live` | reuse, recorded | Install and verify the cloud CLI. |
| CLI profiles, IAM Identity Center sign-in and short-lived credentials | Azure CLI sign-in, subscriptions and resource groups | `57-cloud-aws/01-cea-cli-profiles-sso` / `58-cloud-azure/01-cez-cli-context` | new | Sign in with IAM Identity Center, use named profiles, enable only the regions you use, and see why long-lived access keys are avoided. |
| Naming, tagging and the cleanup habit | (same) | `56-cloud-shared/05-ce-naming-tagging` | shared | A naming and tagging standard (owner, environment, course, expiry) and a cleanup checklist you will use in every lab. |

### Module 2: Identity and access management / Identity and access with Entra ID and Azure RBAC

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Identity in the cloud: people, workloads, roles and least privilege | (same) | `56-cloud-shared/06-ce-identity-concepts` | shared | Humans vs workloads, authentication vs authorisation, roles and scopes, how a permission is evaluated (allow, explicit deny, conditions), and why least privilege is a process, not a setting. |
| IAM users, groups and roles: create a scoped role | Entra ID: users, groups, service principals and managed identities | `57-cloud-aws/02-cea-iam-scoped-role` / `58-cloud-azure/02-cez-entra-identities` | new | Create a role CloudNotes can use with only the actions it needs; explain every line of the policy. |
| Test permissions with the IAM policy simulator and Access Analyzer | Azure RBAC: assign a scoped role at the right scope | `57-cloud-aws/03-cea-policy-simulator` / `58-cloud-azure/03-cez-rbac-scoped-role` | new | Prove what a role can and cannot do before using it; find unused and external access. |
| Temporary credentials: assume a role with STS | Managed identities: no secrets in your app | `57-cloud-aws/04-cea-temporary-credentials` / `58-cloud-azure/04-cez-managed-identity` | new | Assume a role from the CLI, read the session expiry and see the call in CloudTrail. |
| AI reviews an IAM policy; you prove the denied action | AI reviews a role assignment; you prove the denied action | `57-cloud-aws/05-cea-ai-policy-review` / `58-cloud-azure/05-cez-ai-rbac-review` | new | Ask AI to tighten a policy, then test its suggestion. |

### Module 3: Networking: VPC from the ground up / Networking: virtual networks from the ground up

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| IP addresses, CIDR and subnet planning | (same) | `56-cloud-shared/07-ce-ip-cidr-subnets` | shared | Plan an address space for three environments without overlap, with a subnet calculator and a simple rule of thumb. |
| Routes, internet access and NAT: how packets leave a private network | (same) | `56-cloud-shared/08-ce-routing-nat` | shared | Public vs private subnets, default routes, NAT and why private workloads still need a way out. |
| Build a VPC with public and private subnets across two zones | Build a virtual network with subnets | `57-cloud-aws/06-cea-vpc-subnets` / `58-cloud-azure/06-cez-vnet-subnets` | new | Create the CloudNotes network by hand in the console, then the same with the CLI, and compare. |
| Route tables, internet gateway and NAT gateway | Network security groups and application security groups | `57-cloud-aws/07-cea-route-tables-nat` / `58-cloud-azure/07-cez-nsg-asg` | new | Give public subnets internet access and private subnets outbound-only access; know what the NAT gateway costs per hour. |
| Security groups and network ACLs | Effective routes, user-defined routes and NAT Gateway | `57-cloud-aws/08-cea-sg-nacl` / `58-cloud-azure/08-cez-routes-nat-gateway` | new | Allow only what CloudNotes needs, tier by tier; stateful security groups vs stateless network ACLs and the order rules apply. |
| VPC endpoints: reach S3 and other services privately | Private endpoints and service endpoints | `57-cloud-aws/09-cea-vpc-endpoints` / `58-cloud-azure/09-cez-private-endpoints` | new | Add gateway and interface endpoints and prove traffic no longer needs the internet. |
| Diagnose connectivity with Reachability Analyzer and flow logs | Diagnose connectivity with Network Watcher | `57-cloud-aws/10-cea-diagnose-connectivity` / `58-cloud-azure/10-cez-diagnose-connectivity` | new | Find a broken route and a blocked port from evidence. |

### Module 4: Compute, load balancing and scaling on EC2 / Compute, load balancing and scaling on Azure virtual machines

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Virtual machines: families, sizes and images | (same) | `56-cloud-shared/09-ce-vm-sizing` | shared | Choose a family and size from CPU, memory and price; when a VM is the right tool and when it is not. |
| Launch a small EC2 instance the right way | Deploy a small Linux VM the right way | `57-cloud-aws/11-cea-launch-ec2` / `58-cloud-azure/11-cez-linux-vm` | new | Launch into a private subnet with a role, IMDSv2 and tags; check the hourly cost. |
| Connect without SSH keys: Session Manager | Connect safely: Azure Bastion and Entra ID sign-in | `57-cloud-aws/12-cea-session-manager` / `58-cloud-azure/12-cez-bastion-entra-login` | new | Open a shell through Systems Manager with no open port and see the session in the logs. |
| Bootstrap a web server with user data | Bootstrap a web server with cloud-init | `57-cloud-aws/13-cea-user-data-web` / `58-cloud-azure/13-cez-cloud-init-web` | new | Install and start CloudNotes on boot; read cloud-init logs when it fails. |
| Create an AMI and restore a server from it | Snapshot a disk and restore a VM | `57-cloud-aws/14-cea-ami-restore` / `58-cloud-azure/14-cez-disk-snapshot` | new | Bake an image, launch from it and prove the app works. |
| Load balancers, health checks and scaling explained | (same) | `56-cloud-shared/10-ce-load-balancing-concepts` | shared | Layer 4 vs layer 7, health checks, draining and the difference between scaling up and scaling out. |
| An Application Load Balancer in front of CloudNotes | Azure Load Balancer and health probes | `57-cloud-aws/15-cea-alb` / `58-cloud-azure/15-cez-load-balancer` | new | Listeners, rules and target groups across two zones; break a health check on purpose and read the reason codes. |
| An Auto Scaling group with safe limits | Application Gateway in front of CloudNotes | `57-cloud-aws/16-cea-auto-scaling-group` / `58-cloud-azure/16-cez-application-gateway` | new | A launch template, minimum, maximum and a target-tracking policy, proved with a load test that scales out and back in. |
| — | Virtual Machine Scale Sets with safe limits | `58-cloud-azure/17-cez-vmss` | new | Autoscale rules with a minimum, a maximum and a cool-down, proved with a load test that scales out and back in. |

### Module 5: Storage: S3 and EBS / Storage: storage accounts, blobs and disks

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Object, block and file storage: which one when | (same) | `56-cloud-shared/11-ce-storage-types` | shared | Durability, latency, access patterns and price of the three storage types, mapped to CloudNotes. |
| A private, encrypted S3 bucket | A storage account with secure defaults | `57-cloud-aws/17-cea-s3-secure-bucket` / `58-cloud-azure/18-cez-storage-account` | new | Block public access, default encryption and a bucket policy that only CloudNotes' role can use. |
| S3 versioning, lifecycle rules and recovering deleted data | Blobs and containers without account keys | `57-cloud-aws/18-cea-s3-versioning-lifecycle` / `58-cloud-azure/19-cez-blob-access` | new | Keep old versions, move them to cheaper classes, expire them on a schedule, and restore an object deleted by mistake. |
| EBS volumes: attach, format and snapshot | Access tiers, lifecycle rules and recovering deleted data | `57-cloud-aws/19-cea-ebs-volumes` / `58-cloud-azure/20-cez-lifecycle-tiers` | new | Add a data volume to the VM, mount it and snapshot it. |

### Module 6: DNS and TLS

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| How DNS really works: records, TTLs and resolution | (same) | `56-cloud-shared/12-ce-how-dns-works` | shared | Follow a name from the browser to the authoritative server with dig; A, CNAME, alias, TXT and why TTLs matter during changes. |
| TLS, HTTPS and mutual TLS | (same) | `40-devsecops-shared/67-dso-tls-mtls` | reuse | What a certificate proves and how HTTPS is negotiated. |
| Route 53 hosted zones and records | Azure DNS zones and records | `57-cloud-aws/20-cea-route53` / `58-cloud-azure/21-cez-azure-dns` | new | Create a zone for a domain you own (or a sandbox subdomain), alias records to the load balancer and a health check. |
| ACM public certificates with Route 53 DNS validation | Key Vault certificates and issuers | `41-devsecops-aws/16-dsa-acm-dns` / `42-devsecops-azure/16-dsz-kv-certificates` | reuse | Issue a certificate that renews itself. |
| TLS on ALB and HTTPS on CloudFront | TLS on Application Gateway and HTTPS on Front Door | `41-devsecops-aws/17-dsa-alb-cloudfront` / `42-devsecops-azure/17-dsz-appgw-frontdoor` | reuse | Serve CloudNotes over HTTPS only. |
| Diagnose DNS and certificate problems | (same) | `56-cloud-shared/13-ce-diagnose-dns` | shared | dig, nslookup, curl -v and openssl s_client against five planted faults: stale TTL, wrong record, missing private zone, expired and mismatched certificates. |

### Module 7: Databases: RDS and DynamoDB / Databases: Azure Database for PostgreSQL and Cosmos DB

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Relational, key-value and document databases: choose by access pattern | (same) | `56-cloud-shared/14-ce-database-choices` | shared | Write down how CloudNotes reads and writes data, then choose the database from that, not from fashion. |
| A small RDS PostgreSQL database for CloudNotes | Azure Database for PostgreSQL flexible server for CloudNotes | `57-cloud-aws/21-cea-rds-postgres` / `58-cloud-azure/22-cez-postgres-flexible` | new | A small instance in private subnets with encryption, a parameter group and a known cost. |
| Private database access: subnet groups, security groups and IAM authentication | Private database access with VNet integration and Entra ID sign-in | `57-cloud-aws/22-cea-rds-private-access` / `58-cloud-azure/23-cez-db-private-access` | new | Only the app tier can connect; sign in with IAM authentication instead of a stored password. |
| Automated backups and point-in-time restore | Backups and point-in-time restore | `57-cloud-aws/23-cea-rds-backup-restore` / `58-cloud-azure/24-cez-db-restore` | new | Restore the database to the minute before a bad delete and point the app at it. |
| DynamoDB: design a table for your access patterns | Cosmos DB: choose a partition key from your access patterns | `57-cloud-aws/24-cea-dynamodb` / `58-cloud-azure/25-cez-cosmos-db` | new | Partition and sort keys, on-demand capacity and one query that is fast and one that is not. |

### Module 8: Serverless and event-driven systems

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Serverless and event-driven design: functions, queues and events | (same) | `56-cloud-shared/15-ce-serverless-events` | shared | When a function beats a server, how queues absorb load, retries, idempotency and dead letters. |
| Your first Lambda function, packaged, logged and permissioned | Your first Azure Function, deployed and logged | `57-cloud-aws/25-cea-lambda` / `58-cloud-azure/26-cez-functions` | new | Deploy a small function with its own role and read its logs and metrics. |
| An HTTP API with API Gateway | Queue triggers: retries and poison messages | `57-cloud-aws/26-cea-api-gateway` / `58-cloud-azure/27-cez-queue-trigger` | new | Put a route in front of the function with throttling and a custom domain option. |
| Queues with SQS: retries and dead-letter queues | Route events with Event Grid | `57-cloud-aws/27-cea-sqs-dlq` / `58-cloud-azure/28-cez-event-grid` | new | Process a test message, break the consumer on purpose and recover messages from the dead-letter queue. |
| Route events with EventBridge | When a Logic App beats writing code | `57-cloud-aws/28-cea-eventbridge` / `58-cloud-azure/29-cez-logic-apps` | new | A rule that sends "note created" events to a function and a queue. |

### Module 9: Containers on ECS and Fargate / Containers on Azure Container Apps

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Where containers run in the cloud: choosing a service | (same) | `56-cloud-shared/16-ce-container-services-map` | shared | Managed container services vs Kubernetes vs functions: control, cost and effort. |
| Push the CloudNotes image to ECR | Push the CloudNotes image to ACR | `57-cloud-aws/29-cea-ecr` / `58-cloud-azure/30-cez-acr` | new | Create a private repository, sign in with short-lived credentials, push and enable scanning on push. |
| Run CloudNotes on ECS with Fargate | Run CloudNotes on Azure Container Apps | `57-cloud-aws/30-cea-ecs-fargate` / `58-cloud-azure/31-cez-container-apps` | new | Task definition, service and load balancer target; a known hourly cost. |
| Task roles, execution roles and secrets for containers | Managed identity and secrets for Container Apps | `57-cloud-aws/31-cea-ecs-task-roles` / `58-cloud-azure/32-cez-aca-identity-secrets` | new | Give the task only the permissions it needs and inject the database secret at start. |
| Diagnose an unhealthy ECS service | Revisions: diagnose a failing revision and roll back | `57-cloud-aws/32-cea-ecs-troubleshoot` / `58-cloud-azure/33-cez-aca-revisions` | new | A failing health check, a missing permission and an image that won't pull, found from events and logs. |

### Module 10: Managed Kubernetes on EKS / Managed Kubernetes on AKS

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Managed Kubernetes: what the cloud runs and what you run | (same) | `56-cloud-shared/17-ce-managed-kubernetes` | shared | Control plane, node pools, add-ons, upgrades and their costs. |
| A managed Kubernetes control plane module | (same) | `29-terraform-aws/52-tfa-managed-kubernetes-control-plane-module` / `30-terraform-azure/52-tfz-managed-kubernetes-control-plane-module` | reuse | Provision the training cluster from the reusable Terraform module. |
| EKS Pod Identity vs IRSA | Azure Workload Identity | `41-devsecops-aws/22-dsa-pod-identity-irsa` / `42-devsecops-azure/22-dsz-workload-identity` | reuse | Give a pod cloud permissions without keys. |
| Deploy CloudNotes to EKS behind a load balancer | Deploy CloudNotes to AKS behind a load balancer | `57-cloud-aws/33-cea-eks-deploy` / `58-cloud-azure/34-cez-aks-deploy` | new | Deployment, service and ingress with the AWS Load Balancer Controller; check it in the browser. |
| Persistent storage on EKS and a clean teardown | Persistent storage on AKS and a clean teardown | `57-cloud-aws/34-cea-eks-storage-cleanup` / `58-cloud-azure/35-cez-aks-storage-cleanup` | new | An EBS-backed volume, then delete everything and prove no load balancer or volume is left. |

### Module 11: Infrastructure as code for cloud engineers

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| What Infrastructure as Code is and why it pays off | (same) | `27-terraform-shared/02-tf-what-is-iac` | reuse, recorded | Why everything you built by hand becomes code. |
| IaC tools compared: Terraform, OpenTofu, CloudFormation, Bicep and Pulumi | (same) | `27-terraform-shared/03-tf-iac-tools-compared` | reuse, recorded | Where each tool fits. |
| Terraform in this course: what you need and where to learn the rest | (same) | `56-cloud-shared/18-ce-iac-where-to-learn` | shared | The few Terraform commands this course uses, and where the Terraform masterclass teaches the language in depth. |
| Rebuild the CloudNotes foundation on AWS with Terraform | Rebuild the CloudNotes foundation on Azure with Terraform | `57-cloud-aws/35-cea-foundation-as-code` / `58-cloud-azure/36-cez-foundation-as-code` | new | Apply the ready-made modules for the network, database and app you built by hand, and compare the result with your console work. |
| Remote state with locking | (same) | `29-terraform-aws/15-tfa-remote-state-locking` / `30-terraform-azure/15-tfz-remote-state-locking` | reuse | What state is, why it matters, and keeping it in S3 with locking. |
| Detect drift from console changes, then destroy cleanly | Detect drift from portal changes, then destroy cleanly | `57-cloud-aws/36-cea-drift-cleanup` / `58-cloud-azure/37-cez-drift-cleanup` | new | Change a security group by hand, see the drift in a plan, decide which side wins, then destroy and verify. |

### Module 12: CI/CD on AWS / CI/CD on Azure

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Cloud delivery pipelines: build once, promote the same artifact | (same) | `56-cloud-shared/19-ce-cloud-cicd` | shared | Stages, environments, approvals and why you promote an immutable image digest instead of rebuilding. |
| Pipeline identity: GitHub to AWS without stored keys | A scoped service connection with workload identity federation | `57-cloud-aws/37-cea-pipeline-identity` / `58-cloud-azure/38-cez-service-connection` | new | Connect the repository through AWS CodeConnections and give the pipeline a scoped role. |
| Build, test and push the image with CodeBuild | Build, test and push the image with Azure Pipelines | `57-cloud-aws/38-cea-codebuild` / `58-cloud-azure/39-cez-azure-pipelines-build` | new | A buildspec that tests, builds and pushes to ECR with the digest as output. |
| A CodePipeline from commit to ECS | Environments and approvals from commit to Container Apps | `57-cloud-aws/39-cea-codepipeline` / `58-cloud-azure/40-cez-environments-approvals` | new | Source, build, approval and deploy stages, with a manual approval before production. |
| Promote an immutable digest and roll back | (same) | `57-cloud-aws/40-cea-promote-digest-rollback` / `58-cloud-azure/41-cez-promote-digest-rollback` | new | Deploy the same digest to dev and prod, then roll back a bad release. |

### Module 13: Security operations on AWS / Security operations on Azure

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| A cloud security baseline: logs, encryption, secrets and guardrails | (same) | `56-cloud-shared/20-ce-security-baseline` | shared | The ten things to switch on in every account or subscription and why. |
| CloudTrail and AWS Config | Activity logs and Azure Policy | `41-devsecops-aws/06-dsa-cloudtrail-config` / `42-devsecops-azure/06-dsz-activity-logs-policy` | reuse | Who did what, and which resources break the rules. |
| KMS keys and encryption | Key Vault: secrets, keys and certificates | `41-devsecops-aws/04-dsa-kms` / `42-devsecops-azure/12-dsz-key-vault-basics` | reuse | Encrypt with keys you control. |
| Secrets Manager vs Parameter Store | Key Vault access with RBAC and managed identities | `41-devsecops-aws/12-dsa-sm-vs-ps` / `42-devsecops-azure/13-dsz-access-rbac` | reuse | Where secrets and configuration belong. |
| Move CloudNotes' database password into Secrets Manager | Move CloudNotes' database password into Key Vault | `57-cloud-aws/41-cea-cloudnotes-secrets` / `58-cloud-azure/42-cez-cloudnotes-secrets` | new | Rotate the password, read it from the app with its role and prove it no longer exists in code or environment files. |

### Module 14: Observability with CloudWatch / Observability with Azure Monitor

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| Logs, metrics, traces and alerts: what to watch in the cloud | (same) | `56-cloud-shared/21-ce-observability-signals` | shared | The golden signals for CloudNotes, what to alert on and what only to graph. |
| A CloudWatch dashboard for CloudNotes | Azure Monitor metrics, dashboards and workbooks | `57-cloud-aws/42-cea-cloudwatch-dashboard` / `58-cloud-azure/43-cez-azure-monitor` | new | Load balancer, container, database and function metrics on one page. |
| Alarms that reach the right person: CloudWatch alarms and SNS | Alerts and action groups that reach the right person | `57-cloud-aws/43-cea-cloudwatch-alarms` / `58-cloud-azure/44-cez-alerts-action-groups` | new | Error-rate and latency alarms with an email notification and no alert storm. |
| Trace a request end to end with OpenTelemetry | Trace a request end to end with Application Insights and OpenTelemetry | `57-cloud-aws/44-cea-otel-tracing` / `58-cloud-azure/45-cez-app-insights-otel` | new | Instrument CloudNotes with the AWS Distro for OpenTelemetry and follow one slow request. |
| Find a planted failure with CloudWatch Logs Insights | Find a planted failure with KQL in Log Analytics | `57-cloud-aws/45-cea-logs-insights` / `58-cloud-azure/46-cez-kql` | new | Query the logs to find the error, the first occurrence and the affected users. |

### Module 15: Resilience and recovery

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| RTO, RPO and designing for failure | (same) | `56-cloud-shared/22-ce-rto-rpo` | shared | How much data and time the business can lose, and what each answer costs. |
| Backup plans with AWS Backup and a tested restore | Azure Backup and a tested restore | `57-cloud-aws/46-cea-aws-backup` / `58-cloud-azure/47-cez-azure-backup` | new | One plan for the database, volume and bucket; restore and verify, because an untested backup is a hope. |
| Multi-AZ designs compared: what fails over and what doesn't | Zone-redundant designs compared: what fails over and what doesn't | `57-cloud-aws/47-cea-multi-az-designs` / `58-cloud-azure/48-cez-zone-redundant-designs` | new | Stop one zone's instances and watch what survives; compare single-AZ, multi-AZ and multi-region cost. |
| Break a dependency on purpose with AWS Fault Injection Service | Break a dependency on purpose with Azure Chaos Studio | `57-cloud-aws/48-cea-fault-injection` / `58-cloud-azure/49-cez-chaos-studio` | new | A small, time-limited experiment with a stop condition, in the sandbox only. |
| Write a recovery runbook people can follow | (same) | `56-cloud-shared/23-ce-recovery-runbook` | shared | Turn what you just did into a runbook: trigger, checks, steps, verification and who to call; test it with a colleague (or AI playing one). |

### Module 16: Cost optimisation on AWS / Cost optimisation on Azure

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| How cloud bills work: the costs that surprise people | (same) | `56-cloud-shared/24-ce-cloud-cost-model` | shared | Hourly, per-request, storage, data transfer and idle resources; the five line items behind most surprise bills. |
| Estimate CloudNotes with the AWS Pricing Calculator | Estimate CloudNotes with the Azure pricing calculator | `57-cloud-aws/49-cea-pricing-calculator` / `58-cloud-azure/50-cez-pricing-calculator` | new | Price the three designs (VMs, containers, serverless) before building them. |
| Find where the money goes: Cost Explorer and cost allocation tags | Find where the money goes: Cost Management and tags | `57-cloud-aws/50-cea-cost-explorer` / `58-cloud-azure/51-cez-cost-management` | new | Group spend by tag and service, and spot the NAT gateway and idle load balancer. |
| Right-size with Compute Optimizer and choose a savings option | Right-size with Azure Advisor and choose a savings option | `57-cloud-aws/51-cea-rightsizing` / `58-cloud-azure/52-cez-advisor-rightsizing` | new | Read recommendations critically; Savings Plans vs Spot vs simply turning things off. |
| Prove nothing is left: find and delete orphaned resources | Prove nothing is left: resource group cleanup and orphaned resources | `57-cloud-aws/52-cea-verify-cleanup` / `58-cloud-azure/53-cez-verify-cleanup` | new | Tag Editor, resource search and the bill the next day; snapshots, IPs and volumes people forget. |

### Module 17: AI-assisted cloud engineering and AI services on AWS / AI-assisted cloud engineering and AI services on Azure

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| AI in cloud engineering: what to share, what to verify | (same) | `56-cloud-shared/25-ce-ai-rules` | shared | Sanitise before you prompt, never paste credentials or real logs, read-only tools, and a person approves every change. |
| AI reviews the CloudNotes architecture against the Well-Architected pillars | (same) | `57-cloud-aws/53-cea-ai-architecture-review` / `58-cloud-azure/54-cez-ai-architecture-review` | new | Give the AI a diagram and a description, then check each finding against the AWS Well-Architected guidance; accept two, reject one with evidence. |
| AI explains sanitised CloudWatch logs; you confirm the cause | AI explains sanitised Log Analytics results; you confirm the cause | `57-cloud-aws/54-cea-ai-log-analysis` / `58-cloud-azure/55-cez-ai-log-analysis` | new | Redact a log extract, ask for hypotheses, then prove or disprove each one with queries. |
| AI cost recommendations checked against the bill | (same) | `57-cloud-aws/55-cea-ai-cost-review` / `58-cloud-azure/56-cez-ai-cost-review` | new | Feed the cost export (no account IDs) and test each saving claim against real prices. |
| Amazon Bedrock explained | Microsoft Foundry explained | `17-cloud-ai/04-amazon-bedrock-explained` / `17-cloud-ai/11-azure-ai-foundry-explained` | reuse, recorded | Existing lesson, reused unchanged. |
| Build an AI chatbot on Amazon Bedrock, the DevOps way | Deploy your first model in Microsoft Foundry | `16-cloud-labs/04-bedrock-chatbot-live` / `16-cloud-labs/03-azure-foundry-model-live` | reuse, recorded | Existing lesson, reused unchanged. |
| Build a RAG system on AWS with Bedrock Knowledge Bases | Build a RAG system on Azure with Terraform | `16-cloud-labs/08-aws-rag-live` / `16-cloud-labs/07-azure-rag-live` | reuse, recorded | Existing lesson, reused unchanged. |
| Operate model calls: quotas, invocation logs, metrics and cost | Operate model deployments: quotas, diagnostics, metrics and cost | `57-cloud-aws/56-cea-monitor-model-calls` / `58-cloud-azure/57-cez-monitor-model-calls` | new | Turn on invocation logging, alarm on throttling and errors, and see the token cost per day. |

### Module 18: Capstone projects and final assessment

| AWS lesson | Azure lesson | Folder(s) | Kind | Purpose (Azure mirrors it) |
|---|---|---|---|---|
| The four capstones: briefs, rules and how they are assessed | (same) | `56-cloud-shared/26-ce-capstone-brief` | shared | Requirements, milestones, the evidence you submit and the rubric (function, reproducibility, security, troubleshooting, AI validation, documentation and cleanup). |
| Capstone 1: a secure three-tier CloudNotes on AWS | Capstone 1: a secure three-tier CloudNotes on Azure | `57-cloud-aws/57-cea-capstone-three-tier` / `58-cloud-azure/58-cez-capstone-three-tier` | new | Load balancer, auto scaling app tier and private RDS, HTTPS, backups, alarms and a recovery drill. |
| Capstone 2: a container platform with a pipeline | (same) | `57-cloud-aws/58-cea-capstone-containers` / `58-cloud-azure/59-cez-capstone-containers` | new | ECS or EKS, ECR, CodePipeline promoting a digest, secrets and rollback. |
| Capstone 3: an event-driven serverless system | (same) | `57-cloud-aws/59-cea-capstone-serverless` / `58-cloud-azure/60-cez-capstone-serverless` | new | API Gateway, Lambda, SQS with a dead-letter queue, EventBridge and DynamoDB, with tracing. |
| Capstone 4: an observable AI-enabled application | (same) | `57-cloud-aws/60-cea-capstone-ai-app` / `58-cloud-azure/61-cez-capstone-ai-app` | new | CloudNotes with a Bedrock-backed summary feature, guarded cost, monitoring and a fallback. |
| Present your capstone, clean up to zero and plan what is next | (same) | `56-cloud-shared/27-ce-capstone-present-cleanup` | shared | Explain your decisions with evidence, destroy everything and show the cost view the next day; then turn the capstones into a portfolio and choose your next course. |
| Final assessment | (same) | `57-cloud-aws/61-cea-final-assessment` / `58-cloud-azure/62-cez-final-assessment` | new | Prove your knowledge. |

## Reused lessons (16 per course)
| Folder | Owner course | Used for | Status |
|---|---|---|---|
| `16-cloud-labs/01-cloud-cli-setup-live` | AI for DevOps AWS/Azure | CLI setup (both) | recorded |
| `27-terraform-shared/02-tf-what-is-iac`, `03-tf-iac-tools-compared` | Terraform AWS/Azure | IaC module (both) | recorded |
| `29-terraform-aws/15-…` / `30-terraform-azure/15-tfz-remote-state-locking` | Terraform | remote state | planned |
| `29-terraform-aws/52-…` / `30-terraform-azure/52-…-managed-kubernetes-control-plane-module` | Terraform | provision the EKS/AKS training cluster | planned |
| `41-devsecops-aws/01-…` / `42-devsecops-azure/01-…-training-account` | DevSecOps (also AIOps) | training account, budgets, MFA | planned |
| `40-devsecops-shared/67-dso-tls-mtls` | DevSecOps | TLS basics (both) | planned |
| `41-devsecops-aws/16-dsa-acm-dns`, `17-dsa-alb-cloudfront` | DevSecOps AWS | certificates and HTTPS | planned |
| `42-devsecops-azure/16-dsz-kv-certificates`, `17-dsz-appgw-frontdoor` | DevSecOps Azure | certificates and HTTPS | planned |
| `41-devsecops-aws/22-dsa-pod-identity-irsa` / `42-devsecops-azure/22-dsz-workload-identity` | DevSecOps | pod permissions without keys | planned |
| `41-devsecops-aws/04-dsa-kms`, `06-dsa-cloudtrail-config`, `12-dsa-sm-vs-ps` | DevSecOps AWS | security operations | planned |
| `42-devsecops-azure/06-dsz-activity-logs-policy`, `12-dsz-key-vault-basics`, `13-dsz-access-rbac` | DevSecOps Azure | security operations | planned |
| `17-cloud-ai/04-amazon-bedrock-explained`, `16-cloud-labs/04-bedrock-chatbot-live`, `16-cloud-labs/08-aws-rag-live` | AI for DevOps AWS | AI services | recorded |
| `17-cloud-ai/11-azure-ai-foundry-explained`, `16-cloud-labs/03-azure-foundry-model-live`, `16-cloud-labs/07-azure-rag-live` | AI for DevOps Azure | AI services | recorded |

Reused planned lessons are recorded once, by whichever course reaches them first; their objectives were checked to be
identical here (they are generic, not ShopStack-specific). Dependency: this course can only launch when those
DevSecOps/Terraform lessons exist, or the owner lets us record them first under the same folders.

## Removed from the owner's spec, and why
- **Production boilerplate** (agent workflow, storyboard, deliverable list, release gates, demo manifest template,
  per-demo "AI activity / independent exercise / acceptance" text): already the standard in `docs/COURSE_STANDARD.md`
  and the video repo's `VIDEO_PRODUCTION_STANDARDS.md`; not course content.
- **Inflated counts:** 80 demos + 80 exercises + 40 troubleshooting challenges + 20 module assessments + 3×40 mock
  exams per course → ~105 lessons, one practical lab per hands-on lesson (its ZIP holds the independent variation),
  module assessments, one final assessment with a practical scenario. Mock exams dropped: this is not a
  certification prep course (those are `prep-*`).
- **Duplicates of other courses:** Terraform is not re-taught (module 11 = 2 recorded Terraform lessons + a pointer +
  2 applied labs + reuse); TLS, KMS, CloudTrail/Config, Key Vault, secrets, pod identity reuse DevSecOps lessons;
  Bedrock/Foundry/RAG reuse AI for DevOps; CLI setup reuses 16-cloud-labs.
- **Argo CD demo** (spec 13-04): GitOps belongs to the CI/CD & GitOps masterclass (`54-cicd-gitops`); here the
  pipeline uses the cloud's own tools and a digest-based rollback.
- **Demos merged** to avoid thin or repeated lessons: "Configure target health" into the ALB lesson; "Verify
  controlled scaling" into the ASG/VMSS lesson; "Restore sample data" into versioning/lifecycle; "Compare security
  groups and NACLs" into one lesson; "Validate IAM/RBAC proposal" (spec module 18) already done in module 2's AI review;
  "Inspect sandbox usage" into Cost Explorer / Cost Management; "Diagnose DNS resolution" into one shared DNS+TLS
  troubleshooting lab; Azure "Upload synthetic blob" into the blob access lesson. "Review Defender recommendations" (spec 06-14-02) is
  dropped here: DevSecOps on Azure teaches Defender for Cloud in depth.
- **Unhonest claims:** "From Beginner to Production Expert" → "From Beginner to Production"; no "expert" guarantee,
  no certification claim, no third-party logos (covers designed separately).
- **"AI-assisted" module** kept but merged with AI services (one module) so AI is woven through the course, not a
  separate AI course.

## Environment and cost notes (verify every price at recording)
- Learner's own account/subscription, budget alert from lesson 0.2; one region; tags with an expiry; cleanup checked
  in the cost view the next day.
- Hourly costs to call out on screen: AWS NAT gateway, ALB, EKS control plane, RDS, interface endpoints; Azure
  Application Gateway v2 (the most expensive lab: keep it short, mention Container Apps ingress as the cheap path),
  NAT Gateway, Bastion (Developer tier where available), PostgreSQL flexible server, AKS nodes.
- New AWS accounts: the Free Tier moved to credits in July 2025 (verify current terms); Azure free account credit
  (verify). Never promise "free".
- Changes to verify before recording: Azure default outbound access retired for new VNets (Sept 2025); Azure
  Functions hosting plan (Flex Consumption); AWS X-Ray SDKs → OpenTelemetry (ADOT); CodePipeline source through
  CodeConnections (no CodeCommit); Application Insights via the Azure Monitor OpenTelemetry distro; Bedrock /
  Foundry model availability and quotas per region.
- Capstone 4 (AI app) and the AI lessons use the cheapest model or a mock; no paid AI account required.

## Open questions for the owner
1. **Price** for each course (`priceCents: null`). Comparable: Terraform $49.99, AIOps $99.99.
2. **Covers and sharing banners** (night-blueprint, own colour + subject per cloud).
3. **Category:** create `cloud-engineering` "Cloud Engineering", or use `cloud-ai` until then?
4. **Reuse of planned DevSecOps/Terraform lessons** (10 per course): OK to depend on them (recorded once for all), or
   record cloud-engineering-specific versions instead?
5. **Level:** technical beginner (requires CLI, Git, Docker basics). Should a free "Cloud basics" warm-up exist for
   absolute beginners, or is AI for Everyone enough?
6. **Azure Application Gateway** costs the most per hour: keep it as a hands-on lab or show it once and use Container
   Apps ingress for labs?
7. **Domain for DNS/TLS labs:** learners need a domain they own (~$3–15/year) or a delegated subdomain; acceptable,
   or should those labs be optional with a recorded walkthrough?
