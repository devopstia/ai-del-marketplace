"""Builds the 22 DevOps catalogue Coming soon plans (owner request 2026-12-04: plan only, list as Coming soon,
no video production). Every lesson is `planned: true`; folders are reserved under the video root (64–85).
Covers (`blueprint-<key>`) and the Coming soon listing wait for the owner's approval of the plan and covers (rules 17, 39).
Focused tool courses may later point lessons at the matching masterclass folders (shared recordings) when production starts.
Run: python3 courses/devops-catalog/build_plans.py  (writes courses/<slug>/plan.json and courses/devops-catalog/catalog.json)
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos"
STD = "Hands-on: the complete step on screen, COMMANDS.md with every command, slides PDF, a lab you can repeat and a quiz."
CON = "Concept: animated explanation, slides PDF and a quiz; its hands-on lesson follows."

def slug(t):
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", t.lower())).strip("-")[:48]

AI_LINE = "AI drafts, explains and reviews; tests, scanners and you decide. Every lab runs locally or on free tiers, with clean-up shown."

C = []
def course(**k): C.append(k)

course(key="github-actions", folder="64-github-actions", prefix="gha", slug="github-actions-with-ai", cat="cicd-gitops", share="devops",
 title="GitHub Actions with AI: From First Workflow to Production", level="beginner", price=2999,
 subtitle="Build, test, secure and deploy with GitHub Actions, from your first workflow to reusable pipelines, OIDC to the cloud and safe runners",
 description="GitHub Actions is where most teams start automating. You begin with one workflow that runs on every push and end with production pipelines: tests in parallel, cached builds, container images, environments with approvals and deployments to AWS and Azure without a single stored key.\n\nYou learn what each part of a workflow does and why: triggers, jobs, steps, runners, permissions and secrets. Then you make pipelines reusable and safe, with pinned actions, least-privilege tokens, OIDC and self-hosted runners only where they are safe. " + AI_LINE,
 objectives=["Write workflows with triggers, jobs, steps, matrices and caching", "Build, test and publish container images from GitHub Actions", "Deploy to AWS and Azure with OIDC instead of stored keys", "Protect releases with environments, approvals and required checks", "Harden workflows: pinned actions, least-privilege tokens and safe runners", "Create reusable workflows and composite actions for a team", "Use AI to draft and review workflows, then prove them with real runs"],
 requirements=["A free GitHub account", "Basic Git: clone, commit, push", "A computer that runs Docker; cloud steps use free tiers"],
 related=[("ai-for-devops-aws", "AI pull request review in GitHub Actions"), ("vscode-masterclass", "Edit workflows with validation in VS Code")],
 modules=[
  ("CI/CD and GitHub Actions explained", ["What CI and CD solve", "How GitHub Actions runs a workflow", "Your first workflow on every push"]),
  ("Workflow building blocks", ["Triggers: push, pull request, schedule and manual", "Jobs, steps and the runner", "Expressions, contexts and conditions", "Variables, secrets and environments"]),
  ("Build and test", ["Test a project on every pull request", "Matrix builds across versions", "Caching dependencies and build output", "Artifacts and test reports"]),
  ("Containers", ["Build and push an image to a registry", "Tag images and build once", "Scan the image before it ships"]),
  ("Deploy safely", ["Environments, reviewers and protection rules", "OIDC to AWS without stored keys", "OIDC to Azure without stored keys", "Deploy and roll back"]),
  ("Reuse at scale", ["Reusable workflows", "Composite actions", "Write a small JavaScript action", "Organisation templates and standards"]),
  ("Security", ["GITHUB_TOKEN permissions and least privilege", "Pin actions and avoid supply-chain traps", "Pull requests from forks and untrusted code", "Self-hosted runners: when they are safe"]),
  ("AI with GitHub Actions", ["AI drafts a workflow, tests prove it", "AI explains a failed run", "AI pull request review with a person deciding"]),
  ("Operate pipelines", ["Speed up slow pipelines", "Costs, minutes and limits", "Debugging and re-running failed jobs"]),
  ("Projects", ["Project: a full CI/CD pipeline for a web app", "Project: a reusable workflow library for a team"]),
 ])

course(key="argocd", folder="65-argocd", prefix="acd", slug="argo-cd-and-gitops-with-ai", cat="cicd-gitops", share="kubernetes",
 title="Argo CD and GitOps with AI: Deploy to Kubernetes from Git", level="intermediate", price=2999,
 subtitle="Run GitOps with Argo CD: sync, drift, self-heal, ApplicationSets, multi-cluster, progressive delivery and secrets, done safely",
 description="With GitOps, Git is the single source of truth and the cluster follows it. This course takes you from installing Argo CD on a local cluster to running many applications across environments and clusters, with drift detection, self-heal, sync waves, hooks and safe secrets.\n\nYou add progressive delivery with Argo Rollouts, notifications and access control with projects and SSO, and you practise real failures: a bad manifest, a stuck sync, a rollback. " + AI_LINE,
 objectives=["Explain GitOps and how Argo CD reconciles a cluster with Git", "Deploy applications with plain manifests, Kustomize and Helm through Argo CD", "Manage many apps and environments with ApplicationSets and app-of-apps", "Control rollout order with sync waves and hooks", "Handle secrets in GitOps without committing them", "Release progressively with Argo Rollouts and roll back fast", "Secure Argo CD with projects, RBAC and SSO"],
 requirements=["Kubernetes basics: pods, deployments, services", "Git basics", "A computer that runs Docker and a local cluster (kind)"],
 related=[("k9s", "Watch what Argo CD changes, live in K9s"), ("ai-for-devops-aws", "AI-assisted operations on AWS")],
 modules=[
  ("GitOps explained", ["What GitOps changes", "Push vs pull deployment", "How Argo CD reconciles"]),
  ("Install and first application", ["Install Argo CD on a local cluster", "The UI and the CLI", "Your first application from Git"]),
  ("Sources and tools", ["Plain manifests and directories", "Kustomize overlays per environment", "Helm charts through Argo CD"]),
  ("Sync, drift and self-heal", ["Manual and automatic sync", "Drift detection and self-heal", "Pruning and what it deletes", "Sync waves and hooks"]),
  ("Many apps and environments", ["App of apps", "ApplicationSets with generators", "Promote a change from dev to prod"]),
  ("Multi-cluster", ["Register more clusters", "One Argo CD, many clusters, safely"]),
  ("Secrets in GitOps", ["Why secrets never go in Git", "Sealed Secrets", "External Secrets Operator"]),
  ("Progressive delivery", ["Argo Rollouts explained", "Canary releases with analysis", "Blue-green and fast rollback"]),
  ("Security and operations", ["Projects and RBAC", "Single sign-on", "Notifications", "Troubleshooting stuck syncs"]),
  ("AI with GitOps", ["AI explains a drift or failed sync", "AI reviews a manifest change with a person deciding"]),
  ("Projects", ["Project: GitOps for three environments", "Project: canary release with automatic rollback"]),
 ])

course(key="helm", folder="66-helm", prefix="hlm", slug="helm-masterclass-with-ai", cat="kubernetes", share="kubernetes",
 title="Helm Masterclass with AI: Package and Ship Apps to Kubernetes", level="beginner", price=1999,
 subtitle="Install, write, test, secure and publish Helm charts, from your first release to a chart your team can trust",
 description="Helm is how most applications are packaged for Kubernetes. You start by installing and upgrading real charts, then write your own from scratch: templates, values, helpers, dependencies and hooks.\n\nYou test charts before they ship, publish them to an OCI registry, scan them for security problems and roll back a bad release. " + AI_LINE,
 objectives=["Install, upgrade, roll back and uninstall releases", "Write a chart from scratch with templates, values and helpers", "Use dependencies, hooks and library charts", "Test charts with lint, template and chart-testing", "Publish charts to an OCI registry and sign them", "Scan charts for security misconfigurations", "Use AI to draft and review charts, checked by tests"],
 requirements=["Kubernetes basics", "A computer that runs Docker and a local cluster (kind)"],
 related=[("k9s", "See your Helm releases in K9s")],
 modules=[
  ("Helm explained", ["What Helm solves", "Charts, releases and repositories", "Install your first chart"]),
  ("Use charts well", ["Values and overrides", "Upgrade, history and rollback", "Find and judge public charts"]),
  ("Write your own chart", ["Chart structure", "Templates and the values file", "Helpers and named templates", "Conditionals and loops"]),
  ("Advanced charts", ["Dependencies and subcharts", "Hooks and tests", "Library charts"]),
  ("Test and publish", ["Lint and render before you install", "Chart testing in CI", "Publish to an OCI registry", "Sign and verify charts"]),
  ("Security", ["Scan charts for misconfigurations", "Secure defaults in your chart"]),
  ("AI with Helm", ["AI drafts a chart, tests prove it", "AI explains a failed release"]),
  ("Project", ["Project: package a three-tier app as a chart"]),
 ])

course(key="jenkins", folder="67-jenkins", prefix="jnk", slug="jenkins-with-ai", cat="cicd-gitops", share="devops",
 title="Jenkins with AI: Pipelines as Code for the Real World", level="beginner", price=2999,
 subtitle="Run Jenkins the modern way: pipelines as code, shared libraries, agents on Kubernetes, secure credentials and a path to migrate",
 description="Many companies still run their delivery on Jenkins, and they need people who can run it well. You install Jenkins safely, write declarative pipelines in a Jenkinsfile, run builds on agents and on Kubernetes, and share logic with shared libraries.\n\nYou secure it properly: credentials, plugins, access control and the known vulnerabilities to patch. The last module shows how to migrate a Jenkins pipeline to GitHub Actions when that is the right call. " + AI_LINE,
 objectives=["Install and configure Jenkins safely in containers", "Write declarative pipelines in a Jenkinsfile", "Run builds on agents and dynamic Kubernetes agents", "Share pipeline logic with shared libraries", "Manage credentials, plugins and access control securely", "Build, scan and deploy container images from Jenkins", "Plan and perform a migration to GitHub Actions"],
 requirements=["Basic Git and command line", "A computer that runs Docker"],
 related=[("ai-for-devops-aws", "AI in CI/CD on AWS")],
 modules=[
  ("Jenkins explained", ["What Jenkins is and where it is still used", "Controllers, agents and executors", "Install Jenkins in a container"]),
  ("Pipelines as code", ["Your first Jenkinsfile", "Stages, steps and post actions", "Parameters, environment and conditions", "Multibranch pipelines"]),
  ("Agents", ["Static agents", "Dynamic agents on Kubernetes"]),
  ("Shared libraries", ["Why shared libraries", "Write and version a shared library"]),
  ("Build and deploy", ["Build and test a project", "Build, scan and push an image", "Deploy with approvals"]),
  ("Security", ["Credentials done right", "Plugin hygiene and updates", "Access control and audit", "Known vulnerabilities and patching"]),
  ("Operate Jenkins", ["Backups and configuration as code", "Speed and reliability"]),
  ("AI with Jenkins", ["AI explains a failed build", "AI drafts a Jenkinsfile, the build proves it"]),
  ("Migrate", ["Plan a migration to GitHub Actions", "Migrate one pipeline end to end"]),
 ])

course(key="devops-projects", folder="68-devops-projects", prefix="dpj", slug="10-real-devops-projects-with-ai", cat="career", share="devops",
 title="10 Real DevOps Projects with AI: Build Your Portfolio", level="beginner", price=3999,
 subtitle="Build ten complete DevOps projects you can show an employer, each with a repository, a diagram, a demo and a write-up",
 description="Employers hire people who can show finished work. In this course you build ten complete projects, each one from an empty repository to a working, documented result you can put on GitHub and talk about in an interview.\n\nThe projects grow with you: a static site with CI, a containerised app, infrastructure as code, a Kubernetes deployment with GitOps, monitoring, security scanning, an automation workflow and an AI-assisted operations tool. Each ends with a README, an architecture diagram and a short video demo checklist. " + AI_LINE,
 objectives=["Plan, build and document ten complete DevOps projects", "Present each project with a README, diagram and demo", "Use CI/CD, containers, IaC, Kubernetes, GitOps and monitoring together", "Add security scanning and cost awareness to real projects", "Use AI to speed up work while proving every result", "Talk about your projects confidently in interviews"],
 requirements=["Basic Linux, Git and Docker (our foundation courses cover them)", "A free GitHub account; cloud steps use free tiers with clean-up shown"],
 related=[("ai-for-devops-aws", "AI projects on AWS"), ("n8n-automation", "Automation projects with n8n")],
 modules=[
  ("Plan a portfolio that gets interviews", ["What employers look for", "How each project is presented"]),
  ("Project 1: static site with CI and preview deployments", ["Build and test", "Deploy and document"]),
  ("Project 2: containerise a three-tier app", ["Dockerfiles and Compose", "Health checks and documentation"]),
  ("Project 3: infrastructure as code on AWS", ["Network and servers with Terraform", "State, plan review and clean-up"]),
  ("Project 4: Kubernetes deployment with Helm", ["Package and deploy", "Scale and roll back"]),
  ("Project 5: GitOps with Argo CD", ["Three environments from Git", "Promotion and rollback"]),
  ("Project 6: monitoring and alerting", ["Prometheus and Grafana", "Alerts that matter"]),
  ("Project 7: secure pipeline", ["Secret and dependency scanning", "Image scanning and signing"]),
  ("Project 8: automation workflow", ["Alerts to chat with n8n", "Approval before action"]),
  ("Project 9: AI-assisted log triage", ["Summarise logs safely", "Prove the AI's answer"]),
  ("Project 10: capstone platform", ["Put it all together", "Present it like a professional"]),
 ])

course(key="devops-job", folder="69-devops-job", prefix="djb", slug="land-your-devops-job-with-ai", cat="career", share="general",
 title="Land Your DevOps Job with AI: CV, Portfolio and Interviews", level="beginner", price=1999,
 subtitle="Turn your skills into interviews and offers: a focused CV, a portfolio, LinkedIn, technical interviews and negotiation, with AI as your coach",
 description="Skills alone don't get the job; showing them does. This course takes you through the whole search: choosing the roles that fit you, a CV that passes screening, a portfolio and LinkedIn profile that prove your work, and preparation for technical, scenario and behavioural interviews.\n\nYou practise with AI as a coach, but you write in your own words and check every claim: no invented experience, no copied answers. You finish with a plan for your first 90 days in the job.",
 objectives=["Choose DevOps roles that match your skills and goals", "Write a CV and LinkedIn profile that show real results", "Present your projects as a portfolio", "Prepare for technical, scenario and behavioural interviews", "Practise interviews with AI without relying on it", "Compare and negotiate offers", "Plan your first 90 days"],
 requirements=["Some DevOps learning or experience (any level)", "A free AI chat account for practice"],
 related=[("intro-ai-for-devops", "AI vocabulary interviewers expect")],
 modules=[
  ("Plan your search", ["DevOps, SRE, platform and cloud roles explained", "Where you fit today", "A weekly job-search plan"]),
  ("CV and LinkedIn", ["A CV that shows results", "Use AI to improve wording, honestly", "LinkedIn that recruiters find"]),
  ("Portfolio", ["Choose and present projects", "GitHub that looks professional"]),
  ("Technical interviews", ["Linux, networking and cloud questions", "CI/CD, containers and Kubernetes questions", "Live troubleshooting exercises", "System design for DevOps"]),
  ("Behavioural interviews", ["Stories that show impact", "Questions to ask them"]),
  ("Practise with AI", ["Mock interviews with an AI coach", "Review your answers and improve"]),
  ("Offers", ["Compare offers", "Negotiate respectfully"]),
  ("Your first 90 days", ["Learn the system before changing it", "Early wins that build trust"]),
 ])

course(key="ai-infra", folder="70-ai-infra", prefix="aif", slug="ai-infrastructure-engineering", cat="cloud-ai", share="ai",
 title="AI Infrastructure Engineering: GPUs, vLLM and Model Serving on Kubernetes", level="advanced", price=3999,
 subtitle="Run your own models in production: GPU nodes, vLLM, autoscaling, routing, observability and cost per token",
 description="More teams are running models themselves instead of only calling hosted APIs. This course teaches the infrastructure behind it: GPUs and how models use them, serving engines like vLLM and Ollama, Kubernetes with GPU nodes, autoscaling on real load, routing between models, caching and observability.\n\nYou measure everything: throughput, latency, memory and cost per token, and you compare self-hosting with managed services honestly. Labs run on a local GPU when you have one, or on small cloud GPU instances for minutes at a time with clean-up shown.",
 objectives=["Explain how models use GPU memory and why size and precision matter", "Serve models with vLLM and Ollama and measure throughput and latency", "Run GPU workloads on Kubernetes with the right drivers and scheduling", "Autoscale model servers on real load", "Route, cache and rate-limit requests across models", "Observe and secure a model platform", "Compare self-hosting and managed services by cost per token"],
 requirements=["Kubernetes and Docker experience", "Basic Python", "Optional NVIDIA GPU; cloud GPU labs are short and cleaned up"],
 related=[("ai-for-devops-aws", "Managed models on AWS"), ("ai-for-devops-azure", "Managed models on Azure")],
 modules=[
  ("AI infrastructure explained", ["Hosted APIs vs running your own models", "GPUs, memory and precision", "Sizing a model to hardware"]),
  ("Serve a model", ["Ollama for local serving", "vLLM for production serving", "Benchmark throughput and latency"]),
  ("GPUs on Kubernetes", ["GPU nodes and the device plugin", "Scheduling, quotas and sharing", "Deploy vLLM on Kubernetes"]),
  ("Scale", ["Autoscale on queue and load", "Scale to zero and cold starts"]),
  ("Routing and gateways", ["An AI gateway in front of models", "Routing, fallbacks and caching"]),
  ("Observe and secure", ["Metrics: tokens, latency and GPU use", "Security: access, limits and isolation"]),
  ("Cost", ["Cost per token, measured", "Self-host or managed: an honest comparison"]),
  ("Project", ["Project: a production model platform on Kubernetes"]),
 ])

course(key="mlops", folder="71-mlops", prefix="mlo", slug="mlops-masterclass", cat="cloud-ai", share="ai",
 title="MLOps Masterclass: From Notebook to Production", level="intermediate", price=3999,
 subtitle="Take a model from a notebook to a monitored service: data and model versioning, pipelines, registry, deployment, drift and retraining",
 description="A model in a notebook is an experiment; a model in production is a system. This course teaches the operations around machine learning: reproducible data and experiments, training pipelines, a model registry, automated testing, deployment, monitoring for drift and safe retraining.\n\nYou work with open tools (MLflow, DVC, Kubeflow Pipelines and KServe) on a local cluster, then see how the same ideas map to AWS and Azure managed services. Developer code (the model) and DevOps work (the platform) are clearly separated so you know which part is yours.",
 objectives=["Explain the ML lifecycle and where operations fit", "Version data and experiments reproducibly", "Build training pipelines and a model registry", "Test and deploy models as services", "Monitor models for drift and data quality", "Retrain safely with approvals", "Map the open-source stack to AWS and Azure services"],
 requirements=["Python basics", "Docker and Kubernetes basics", "A computer that runs a local cluster; no GPU needed"],
 related=[("ai-for-devops-aws", "Managed AI services on AWS"), ("ai-for-devops-azure", "Managed AI services on Azure")],
 modules=[
  ("MLOps explained", ["From notebook to production", "Who does what: data science vs MLOps"]),
  ("Reproducibility", ["Version data with DVC", "Track experiments with MLflow"]),
  ("Pipelines", ["Training pipelines", "Pipelines on Kubernetes with Kubeflow"]),
  ("Model registry", ["Register and promote models", "Approvals and lineage"]),
  ("Test and deploy", ["Test a model before release", "Serve with KServe", "Canary and shadow deployments"]),
  ("Monitor", ["Data and prediction drift", "Data quality checks", "Alerts and dashboards"]),
  ("Retrain", ["Retraining triggers", "Safe retraining with a person approving"]),
  ("Cloud", ["MLOps on AWS", "MLOps on Azure"]),
  ("Project", ["Project: an end-to-end ML platform"]),
 ])

course(key="terraform-associate", folder="72-terraform-associate", prefix="tfa", slug="prep-terraform-associate", cat="certification-prep", share="terraform",
 title="Prepare for the HashiCorp Terraform Associate Exam", level="beginner", price=2999, cert=True,
 subtitle="Every official exam objective, taught with real Terraform examples, practice sets and four timed mock exams",
 description="This course prepares you for the **HashiCorp Certified: Terraform Associate** exam. It starts where the exam starts: we open the official certification page and exam guide together, then teach **every published objective** with real Terraform examples, a practice set after each objective group and four timed mock exams written by us.\n\nThe exam version, question count, duration and price are checked on the official page before recording and shown with their capture date.\n\n*Independent course by DevOps Easy Learning. Not affiliated with, sponsored or endorsed by HashiCorp or IBM. The names are used only to identify the exam. No pass guarantee; all practice questions are written by us, never taken from real exams.*",
 objectives=["Understand the exam format, objectives and registration from the official guide", "Explain infrastructure as code and Terraform's purpose", "Use the core workflow: init, plan, apply and destroy", "Work with providers, resources, variables, outputs and modules", "Manage state, backends and workspaces", "Read, write and modify configuration confidently", "Practise with four full-length timed mock exams"],
 requirements=["Basic command line", "A free cloud account helps; most labs run locally"],
 related=[("prep-aif-c01", "Another certification prep course"), ("vscode-masterclass", "Write Terraform in VS Code")],
 modules=[
  ("Module 0: the official exam", ["The certification and who it is for, on the official page", "Objectives and how this course maps to them", "Format, scoring, registration and resources"]),
  ("Infrastructure as code", ["What IaC solves", "Terraform's purpose and alternatives"]),
  ("Terraform basics", ["Install and configure", "Providers and the registry", "Resources and data sources"]),
  ("The core workflow", ["init, validate, plan, apply and destroy", "Read a plan correctly"]),
  ("Configuration", ["Variables, outputs and locals", "Expressions, functions and meta-arguments", "Lifecycle and dependencies"]),
  ("Modules", ["Use a module", "Write and version a module"]),
  ("State", ["What state is and why it matters", "Remote backends and locking", "Import and move resources", "Workspaces"]),
  ("HCP Terraform", ["HCP Terraform features the exam covers"]),
  ("Exam readiness", ["Readiness review and exam-day checklist"]),
 ])

course(key="ansible", folder="73-ansible", prefix="ans", slug="ai-powered-ansible", cat="infrastructure-as-code", share="automation",
 title="AI-Powered Ansible: Configuration Management and Automation", level="beginner", price=2999,
 subtitle="Configure servers and automate operations with Ansible: inventories, playbooks, roles, Vault, testing and CI, with AI checked by real runs",
 description="Terraform builds infrastructure; Ansible configures it. You start with an inventory and ad-hoc commands, then write playbooks that are idempotent and safe to run twice, organise them into roles and collections, and protect secrets with Ansible Vault.\n\nYou test playbooks with Molecule and ansible-lint, run them from CI and combine Ansible with Terraform and the cloud. " + AI_LINE,
 objectives=["Explain configuration management and Ansible's agentless model", "Write idempotent playbooks with variables, handlers and templates", "Organise automation into roles and collections", "Protect secrets with Ansible Vault", "Use dynamic inventories for AWS and Azure", "Test with Molecule and ansible-lint and run from CI", "Combine Ansible with Terraform"],
 requirements=["Basic Linux and SSH", "A computer that runs Docker; cloud steps use free tiers"],
 related=[("vscode-masterclass", "Edit playbooks with validation")],
 modules=[
  ("Ansible explained", ["Configuration management in one picture", "Install and connect to your first hosts"]),
  ("Inventories and ad-hoc commands", ["Static inventories and groups", "Ad-hoc commands"]),
  ("Playbooks", ["Your first playbook", "Variables, facts and conditions", "Loops, handlers and templates", "Idempotence: safe to run twice"]),
  ("Roles and collections", ["Write a role", "Use and publish collections"]),
  ("Secrets", ["Ansible Vault", "External secret stores"]),
  ("Cloud and Terraform", ["Dynamic inventories for AWS and Azure", "Terraform builds, Ansible configures"]),
  ("Test and CI", ["ansible-lint and Molecule", "Run playbooks from CI"]),
  ("AI with Ansible", ["AI drafts a playbook, Molecule proves it", "AI explains a failed run"]),
  ("Project", ["Project: configure a web tier end to end"]),
 ])

course(key="platform-eng", folder="74-platform-eng", prefix="ple", slug="ai-powered-platform-engineering", cat="cloud-engineering", share="devops",
 title="AI-Powered Platform Engineering: Build an Internal Developer Platform", level="advanced", price=3999,
 subtitle="Give developers self-service with golden paths: Backstage, templates, GitOps, policies and platform APIs, measured by developer experience",
 description="Platform engineering turns DevOps knowledge into a product other teams use. You design an internal developer platform: a Backstage portal with a software catalog, golden-path templates that create a service with CI, GitOps and monitoring already wired, and self-service infrastructure with guardrails.\n\nYou treat the platform as a product: measure adoption and developer experience, write policies as code, and keep costs and security visible. " + AI_LINE,
 objectives=["Explain platform engineering and the platform-as-a-product mindset", "Build a Backstage portal with a software catalog", "Create golden-path templates for new services", "Offer self-service infrastructure with Crossplane or Terraform", "Enforce guardrails with policy as code", "Measure developer experience and platform adoption", "Add AI assistants to the platform safely"],
 requirements=["Kubernetes, CI/CD and GitOps experience", "A computer that runs a local cluster"],
 related=[("k9s", "Operate platform clusters with K9s")],
 modules=[
  ("Platform engineering explained", ["Why platforms, and when not", "Platform as a product"]),
  ("The developer portal", ["Backstage install and setup", "The software catalog", "Documentation in the portal"]),
  ("Golden paths", ["Software templates", "A new service in five minutes, fully wired"]),
  ("Self-service infrastructure", ["Platform APIs with Crossplane", "Self-service with Terraform modules"]),
  ("Guardrails", ["Policy as code for the platform", "Security and cost visibility"]),
  ("Measure", ["Developer experience metrics", "Adoption and feedback loops"]),
  ("AI in the platform", ["An AI assistant grounded in your docs", "AI that answers but never changes production alone"]),
  ("Project", ["Project: an internal developer platform"]),
 ])

course(key="databases", folder="75-databases", prefix="dbo", slug="databases-for-devops-with-ai", cat="cloud-engineering", share="devops",
 title="Databases for DevOps with AI: PostgreSQL Operations", level="beginner", price=2999,
 subtitle="Run PostgreSQL safely: install, users, backups you have restored, migrations, replication, monitoring and managed services",
 description="DevOps engineers run databases but are rarely taught to. This course covers PostgreSQL operations end to end: installing and configuring it, users and permissions, backups you have actually restored, schema migrations in CI, replication and failover, performance basics and monitoring.\n\nYou also run PostgreSQL on Kubernetes with an operator and compare it with managed services on AWS and Azure. " + AI_LINE,
 objectives=["Install and configure PostgreSQL securely", "Manage users, roles and permissions", "Back up and restore, and test restores regularly", "Run schema migrations safely from CI", "Set up replication and practise failover", "Monitor performance and fix common problems", "Run PostgreSQL on Kubernetes and compare managed services"],
 requirements=["Basic Linux and Docker", "No SQL experience needed; the basics are taught"],
 related=[("ai-for-devops-aws", "Databases behind AI apps on AWS")],
 modules=[
  ("Databases for DevOps", ["What a DevOps engineer owns", "SQL basics you need"]),
  ("Install and secure", ["Install and configure PostgreSQL", "Users, roles and permissions", "Network access and TLS"]),
  ("Backups", ["Logical and physical backups", "Point-in-time recovery", "Test your restores"]),
  ("Migrations", ["Schema migrations explained", "Migrations in CI with rollback"]),
  ("High availability", ["Replication", "Failover practice"]),
  ("Performance and monitoring", ["Monitor PostgreSQL", "Slow queries and indexes"]),
  ("Kubernetes and managed", ["PostgreSQL on Kubernetes with an operator", "Managed PostgreSQL on AWS and Azure"]),
  ("AI with databases", ["AI explains a slow query, EXPLAIN proves it"]),
  ("Project", ["Project: a production-ready PostgreSQL setup"]),
 ])

course(key="finops", folder="76-finops", prefix="fin", slug="ai-powered-finops", cat="cloud-engineering", share="general",
 title="AI-Powered FinOps: Cloud Cost Control on AWS and Azure", level="beginner", price=2999,
 subtitle="See, explain and cut cloud costs: tagging, budgets, rightsizing, commitments, Kubernetes costs and AI that explains the bill",
 description="Every company asks DevOps engineers about cloud cost. This course teaches FinOps in practice on AWS and Azure: making costs visible with tags and reports, budgets and alerts, finding waste, rightsizing, commitments and Kubernetes costs.\n\nYou build a monthly cost review that leads to real actions, and you use AI to explain the bill and suggest savings that you verify before acting.",
 objectives=["Explain FinOps and who owns cloud cost", "Make costs visible with tags, reports and dashboards", "Set budgets and alerts that catch surprises", "Find waste and rightsize resources", "Use commitments and savings plans wisely", "Measure and reduce Kubernetes costs", "Use AI to explain bills and propose checked savings"],
 requirements=["Basic AWS or Azure console use", "Free tier accounts; no spending needed for the labs"],
 related=[("ai-for-devops-aws", "AI cost control on AWS"), ("ai-for-devops-azure", "AI cost control on Azure")],
 modules=[
  ("FinOps explained", ["Why cloud bills surprise teams", "The FinOps lifecycle"]),
  ("Visibility", ["Tags and cost allocation", "Cost reports on AWS", "Cost reports on Azure"]),
  ("Budgets and alerts", ["Budgets that catch surprises", "Anomaly detection"]),
  ("Optimise", ["Find idle and oversized resources", "Rightsizing safely", "Storage and data transfer costs", "Commitments and savings plans"]),
  ("Kubernetes costs", ["Measure cost per team and app", "Reduce cluster costs"]),
  ("AI and FinOps", ["AI explains the bill", "AI suggests savings, you verify"]),
  ("Project", ["Project: a monthly cost review with actions"]),
 ])

course(key="networking", folder="77-networking", prefix="net", slug="networking-for-cloud-and-devops", cat="devops-foundations", share="general",
 title="Networking for Cloud and DevOps, Explained with AI", level="beginner", price=2999,
 subtitle="Understand IP, DNS, ports, TLS, load balancers and cloud networks, and troubleshoot the problems that stop every lab",
 description="Most problems beginners hit in the cloud are network problems. This course explains networking from the ground up, with animated explanations followed by real commands: IP addresses and subnets, ports, DNS, HTTP and TLS, routing, NAT, firewalls and load balancers.\n\nThen you apply it to cloud networks on AWS and Azure and to containers and Kubernetes, and you learn a calm troubleshooting method. " + AI_LINE,
 objectives=["Explain IP addresses, subnets and CIDR", "Understand ports, TCP, UDP and common protocols", "Trace DNS resolution and fix DNS problems", "Explain HTTP, HTTPS and certificates", "Design simple cloud networks on AWS and Azure", "Understand container and Kubernetes networking", "Troubleshoot connectivity step by step"],
 requirements=["Basic computer use; no networking experience needed", "A computer that runs Docker for the labs"],
 related=[("devsecops-foundations", "The security side of networking")],
 modules=[
  ("How networks work", ["From your browser to a server", "IP addresses and subnets", "CIDR without fear"]),
  ("Ports and protocols", ["TCP, UDP and ports", "Common protocols you will meet"]),
  ("DNS", ["How DNS resolution works", "Record types and TTL", "Debug DNS problems"]),
  ("HTTP and TLS", ["HTTP requests and responses", "HTTPS, certificates and trust"]),
  ("Routing and firewalls", ["Routing and gateways", "NAT", "Firewalls and security groups"]),
  ("Load balancers and proxies", ["Layer 4 and layer 7 load balancing", "Reverse proxies"]),
  ("Cloud networks", ["A VPC on AWS", "A VNet on Azure", "Private access and endpoints"]),
  ("Containers and Kubernetes", ["Docker networking", "Kubernetes services and ingress"]),
  ("Troubleshooting", ["A step-by-step method", "AI explains the symptom, commands prove the cause"]),
 ])

course(key="linux", folder="78-linux", prefix="lnx", slug="linux-for-devops-with-ai", cat="devops-foundations", share="general",
 title="Linux for DevOps with AI: From Zero to Confident", level="beginner", price=2999,
 subtitle="Use the Linux command line with confidence: files, permissions, processes, services, networking, logs, packages and scripts",
 description="Every DevOps tool runs on Linux. This course takes you from your first terminal to confident everyday administration: moving around the file system, editing files, users and permissions, processes and services, logs, packages, networking commands, SSH and your first shell scripts.\n\nEvery command is shown, explained and left on screen long enough to read, with a COMMANDS.md for every lab. " + AI_LINE,
 objectives=["Navigate the Linux file system and manage files", "Understand users, groups and permissions", "Manage processes and services with systemd", "Read logs and troubleshoot a failing service", "Install software with package managers", "Use networking commands and SSH safely", "Write simple shell scripts to automate tasks"],
 requirements=["A computer with Windows (WSL), macOS or Linux", "No Linux experience needed"],
 related=[("vscode-masterclass", "Edit files on Linux from VS Code"), ("intro-ai-for-devops", "Start your AI for DevOps journey")],
 modules=[
  ("Getting started", ["Why Linux for DevOps", "Set up your Linux environment", "Your first commands"]),
  ("Files and the file system", ["Navigate the file system", "Create, copy, move and delete", "View and edit files", "Find files and text"]),
  ("Users and permissions", ["Users, groups and sudo", "Permissions and ownership"]),
  ("Processes and services", ["Processes and signals", "systemd services", "Scheduled jobs with cron"]),
  ("Logs and troubleshooting", ["Where logs live", "journalctl and log searching", "Troubleshoot a failing service"]),
  ("Packages and software", ["Package managers", "Install and update safely"]),
  ("Networking and SSH", ["Networking commands", "SSH keys and remote access", "Copy files securely"]),
  ("Shell scripting", ["Your first script", "Variables, conditions and loops", "A useful automation script"]),
  ("AI with Linux", ["AI explains a command before you run it", "AI helps troubleshoot, logs prove the cause"]),
  ("Project", ["Project: set up and secure a web server"]),
 ])

course(key="copilot", folder="79-copilot", prefix="cop", slug="github-copilot-for-devops-engineers", cat="developer-tools", share="software-dev",
 title="GitHub Copilot for DevOps Engineers", level="beginner", price=1999,
 subtitle="Use GitHub Copilot for scripts, IaC, pipelines and troubleshooting, with reviews, tests and settings that keep you in control",
 description="GitHub Copilot can speed up DevOps work when you use it with judgement. You set it up in VS Code, use completions, chat and agent mode for scripts, Dockerfiles, Terraform, Kubernetes manifests and pipelines, and learn when its suggestions are wrong.\n\nYou configure it for a team: custom instructions, content exclusions, privacy settings and code review. Features are checked on GitHub's official pages before recording and never presented as available where they are not.",
 objectives=["Set up GitHub Copilot in VS Code and the terminal", "Use completions, chat and agent mode effectively", "Write scripts, IaC and pipelines with Copilot and verify them", "Review Copilot's suggestions and catch common mistakes", "Configure custom instructions and content exclusions", "Use Copilot for pull request review with a person deciding"],
 requirements=["A GitHub account with Copilot access (free tier where available)", "VS Code installed"],
 related=[("vscode-masterclass", "The editor Copilot runs in")],
 modules=[
  ("Getting started", ["What Copilot can and cannot do", "Install and configure"]),
  ("Everyday use", ["Completions", "Chat", "Agent mode"]),
  ("DevOps work", ["Shell and Python scripts", "Dockerfiles and Compose", "Terraform and Kubernetes manifests", "CI/CD pipelines"]),
  ("Quality and safety", ["Review and test every suggestion", "Common mistakes and how to spot them"]),
  ("Team setup", ["Custom instructions", "Content exclusions and privacy", "Pull request review"]),
  ("Project", ["Project: a pipeline built with Copilot and proven by tests"]),
 ])

course(key="terragrunt", folder="80-terragrunt", prefix="tgr", slug="terragrunt-with-ai", cat="infrastructure-as-code", share="terraform",
 title="Terragrunt with AI: Keep Terraform DRY at Scale", level="intermediate", price=1999,
 subtitle="Manage many environments and accounts without copy-paste: Terragrunt configuration, dependencies, generated backends and run-all",
 description="When Terraform grows to many environments and accounts, copy-paste creeps in. Terragrunt removes it. You learn the configuration model, generated providers and backends, dependencies between stacks, run-all with plan review and a layout that scales.\n\nYou also learn when not to use Terragrunt. " + AI_LINE,
 objectives=["Explain the problems Terragrunt solves and when not to use it", "Structure live configuration for many environments", "Generate backends and providers", "Manage dependencies between stacks", "Run and review plans across stacks safely", "Run Terragrunt in CI"],
 requirements=["Terraform basics: providers, resources, state and modules"],
 related=[("vscode-masterclass", "Write HCL in VS Code")],
 modules=[
  ("Why Terragrunt", ["Problems at scale", "When not to use it"]),
  ("Configuration", ["terragrunt.hcl explained", "Include and inheritance", "Generate backends and providers"]),
  ("Stacks and dependencies", ["Dependencies between stacks", "Mock outputs and ordering"]),
  ("Run at scale", ["run-all with plan review", "Layout for environments and accounts"]),
  ("CI and teams", ["Terragrunt in CI", "Review and approvals"]),
  ("AI with Terragrunt", ["AI reviews a multi-stack plan, you decide"]),
  ("Project", ["Project: three environments across two accounts"]),
 ])

course(key="otel", folder="81-otel", prefix="otl", slug="opentelemetry-with-ai", cat="observability-sre", share="devops",
 title="OpenTelemetry with AI: Traces, Metrics and Logs Done Right", level="intermediate", price=2999,
 subtitle="Instrument applications with OpenTelemetry, run the Collector and send traces, metrics and logs to any backend",
 description="OpenTelemetry is becoming the standard way to collect traces, metrics and logs. You learn its concepts, instrument applications automatically and by hand, run the Collector with processors and exporters, and send data to open-source backends.\n\nYou follow one slow request across services, connect logs to traces and control the cost of telemetry with sampling. " + AI_LINE,
 objectives=["Explain traces, metrics, logs and context propagation", "Instrument applications automatically and manually", "Run and configure the OpenTelemetry Collector", "Send telemetry to open-source backends", "Correlate logs, metrics and traces", "Control telemetry volume with sampling", "Run OpenTelemetry on Kubernetes"],
 requirements=["Basic Docker", "Reading code in one language (examples in Python and Node.js)"],
 related=[("ai-for-devops-aws", "Observability for AI apps")],
 modules=[
  ("OpenTelemetry explained", ["Why OpenTelemetry", "Signals: traces, metrics and logs", "Context propagation"]),
  ("Instrument", ["Automatic instrumentation", "Manual spans and attributes", "Metrics from code"]),
  ("The Collector", ["Receivers, processors and exporters", "Deploy the Collector"]),
  ("Backends", ["Traces in Jaeger or Tempo", "Metrics in Prometheus", "Logs in Loki"]),
  ("Use the data", ["Follow a slow request", "Correlate logs and traces"]),
  ("At scale", ["Sampling and cost", "OpenTelemetry on Kubernetes"]),
  ("AI with telemetry", ["AI summarises a trace, the data proves it"]),
  ("Project", ["Project: full observability for a microservices app"]),
 ])

course(key="prometheus", folder="82-prometheus", prefix="prm", slug="prometheus-and-grafana-with-ai", cat="observability-sre", share="devops",
 title="Prometheus and Grafana with AI: Monitoring That Works", level="beginner", price=2999,
 subtitle="Collect metrics, write PromQL, build dashboards and alerts people trust, and monitor Kubernetes",
 description="Prometheus and Grafana are the most common open-source monitoring stack. You install them, collect metrics from servers, applications and Kubernetes, learn PromQL step by step, build dashboards that answer real questions and write alerts that wake people only when it matters.\n\nYou add SLOs, recording rules and long-term storage options. " + AI_LINE,
 objectives=["Explain how Prometheus collects and stores metrics", "Write PromQL queries with confidence", "Build Grafana dashboards that answer real questions", "Write alerts with Alertmanager that avoid noise", "Monitor Kubernetes with the Prometheus Operator", "Define SLOs and error budgets", "Use AI to draft queries, proven by real data"],
 requirements=["Basic Linux and Docker"],
 related=[("k9s", "Inspect what Prometheus monitors in K9s")],
 modules=[
  ("Monitoring explained", ["What to monitor and why", "How Prometheus works"]),
  ("Collect metrics", ["Install Prometheus and exporters", "Instrument an application", "Service discovery"]),
  ("PromQL", ["Selectors and functions", "Rates, aggregations and histograms", "Recording rules"]),
  ("Grafana", ["Your first dashboard", "Dashboards that answer questions", "Dashboards as code"]),
  ("Alerting", ["Alert rules", "Alertmanager routing and silences", "Alerts without noise"]),
  ("Kubernetes", ["The Prometheus Operator", "Monitor a cluster and its apps"]),
  ("SLOs", ["SLIs, SLOs and error budgets", "Burn-rate alerts"]),
  ("AI with monitoring", ["AI drafts PromQL, real data proves it"]),
  ("Project", ["Project: monitoring and alerting for a production app"]),
 ])

course(key="nginx", folder="83-nginx", prefix="ngx", slug="nginx-for-devops-with-ai", cat="devops-foundations", share="general",
 title="Nginx for DevOps with AI: Web Server, Reverse Proxy and Load Balancer", level="beginner", price=1999,
 subtitle="Serve sites, proxy applications, balance load, add TLS and rate limits, and troubleshoot Nginx with confidence",
 description="Almost every web stack has Nginx somewhere. You install it, serve a static site, put it in front of applications as a reverse proxy, balance load across servers, add HTTPS with free certificates, cache, compress and rate-limit, and read its logs to troubleshoot.\n\nYou finish with Nginx as a Kubernetes ingress and a hardened configuration. " + AI_LINE,
 objectives=["Install and configure Nginx", "Serve static sites efficiently", "Run Nginx as a reverse proxy for applications", "Load balance across servers with health checks", "Add HTTPS with free certificates", "Cache, compress and rate-limit traffic", "Troubleshoot with logs and harden the configuration"],
 requirements=["Basic Linux", "A computer that runs Docker"],
 related=[("devsecops-foundations", "HTTPS and certificates explained")],
 modules=[
  ("Nginx explained", ["What Nginx does", "Install and the configuration structure"]),
  ("Serve and proxy", ["Serve a static site", "Reverse proxy to an app", "Several sites on one server"]),
  ("Load balancing", ["Upstreams and methods", "Health checks and failover"]),
  ("HTTPS", ["Free certificates with Let's Encrypt", "TLS settings that are safe"]),
  ("Performance and protection", ["Caching and compression", "Rate limiting"]),
  ("Operate", ["Logs and troubleshooting", "Harden the configuration"]),
  ("Kubernetes", ["Nginx as an ingress controller"]),
  ("Project", ["Project: a production-ready front door"]),
 ])

course(key="istio", folder="84-istio", prefix="ist", slug="service-mesh-with-istio-and-ai", cat="kubernetes", share="kubernetes",
 title="Service Mesh with Istio and AI: Traffic, Security and Observability", level="advanced", price=2999,
 subtitle="Use Istio for mTLS, traffic shifting, canaries, resilience, policies and observability, and decide when a mesh is worth it",
 description="A service mesh adds security, traffic control and visibility between services without changing application code. You install Istio on a local cluster, turn on mutual TLS, shift traffic for canary releases, add retries, timeouts and circuit breakers, and write authorization policies.\n\nYou observe everything with Kiali, Prometheus and tracing, compare sidecar and ambient modes, and learn when a mesh is not worth its cost. " + AI_LINE,
 objectives=["Explain what a service mesh does and when it is worth it", "Install Istio and add services to the mesh", "Enforce mutual TLS and authorization policies", "Shift traffic for canary and blue-green releases", "Add retries, timeouts and circuit breaking", "Observe the mesh with Kiali, metrics and traces", "Compare sidecar and ambient modes"],
 requirements=["Kubernetes experience", "A computer that runs a local cluster (16 GB RAM recommended)"],
 related=[("k9s", "Watch mesh traffic and pods in K9s")],
 modules=[
  ("Service mesh explained", ["What a mesh adds", "When a mesh is not worth it"]),
  ("Install", ["Install Istio", "Add services to the mesh"]),
  ("Security", ["Mutual TLS everywhere", "Authorization policies"]),
  ("Traffic management", ["Gateways and virtual services", "Canary with traffic shifting", "Blue-green releases"]),
  ("Resilience", ["Retries and timeouts", "Circuit breaking and fault injection"]),
  ("Observability", ["Kiali and the service graph", "Metrics and traces from the mesh"]),
  ("Modes", ["Sidecar vs ambient mode"]),
  ("AI with the mesh", ["AI explains a traffic problem, telemetry proves it"]),
  ("Project", ["Project: a secure, observable mesh for a microservices app"]),
 ])

course(key="kafka", folder="85-kafka", prefix="kfk", slug="kafka-for-devops-with-ai", cat="cloud-engineering", share="devops",
 title="Kafka for DevOps with AI: Run Event Streaming in Production", level="intermediate", price=2999,
 subtitle="Run Kafka on Kubernetes: topics, partitions, producers and consumers, security, monitoring, scaling and upgrades",
 description="Kafka moves events between systems at scale, and someone has to run it. This course is about operating Kafka: its architecture, topics and partitions, producers and consumers, consumer lag, security with TLS and access control, monitoring, scaling, upgrades and recovery.\n\nYou run Kafka on Kubernetes with the Strimzi operator and compare it with managed services. " + AI_LINE,
 objectives=["Explain Kafka's architecture: brokers, topics, partitions and replicas", "Produce and consume events and understand ordering and delivery", "Run Kafka on Kubernetes with an operator", "Secure Kafka with TLS and access control", "Monitor brokers and consumer lag", "Scale, upgrade and recover a cluster safely", "Compare self-managed and managed Kafka"],
 requirements=["Kubernetes basics", "A computer that runs a local cluster"],
 related=[("n8n-automation", "Event-driven automation with n8n")],
 modules=[
  ("Kafka explained", ["Event streaming in one picture", "Brokers, topics, partitions and replicas"]),
  ("Produce and consume", ["Producers and delivery guarantees", "Consumers, groups and lag"]),
  ("Run on Kubernetes", ["Kafka with the Strimzi operator", "Topics and users as code"]),
  ("Security", ["TLS and authentication", "Access control"]),
  ("Monitor", ["Broker and topic metrics", "Consumer lag alerts"]),
  ("Operate", ["Scale and rebalance", "Upgrades without downtime", "Backup and recovery"]),
  ("Managed Kafka", ["Self-managed vs managed services"]),
  ("AI with Kafka", ["AI explains rising lag, metrics prove the cause"]),
  ("Project", ["Project: a production-ready Kafka platform"]),
 ])

CAT = []
for c in C:
    sections, n = [], 0
    intro = {"folder": f"{c['folder']}/00-{c['prefix']}-welcome", "title": "Welcome: what you will build and how the course works", "summary": "In-course welcome (rule 36, §4a): the roadmap, the projects and how labs and quizzes work.", "short": "Welcome", "planned": True, "role": "intro", "preview": True}
    for mi, (mt, lessons) in enumerate(c["modules"]):
        ls = [intro] if mi == 0 else []
        for lt in lessons:
            n += 1
            concept = mi == 0 and not c.get("cert") and lt == lessons[0] and "first" not in lt.lower()
            ls.append({"folder": f"{c['folder']}/{n:02d}-{c['prefix']}-{slug(lt)}", "title": lt, "summary": CON if concept else STD, "short": lt[:60], "planned": True, **({"preview": True} if n in (1, 2) else {})})
        sections.append({"title": mt, "lessons": ls})
    if c.get("cert"):
        mocks = [{"folder": f"{c['folder']}/mock-exams/mock-{i}", "title": f"Mock exam {i}: full length, timed", "summary": "A full-length timed practice exam with its own questions, matching the official question count, duration and objective weights (checked before recording).", "short": f"Mock exam {i}", "planned": True} for i in range(1, 5)]
        mocks.append({"folder": f"{c['folder']}/mock-exams/random-practice", "title": "Random practice exam from the question pool", "summary": "Quick practice or a full exam, drawn fresh each time from the question pool.", "short": "Random practice exam", "planned": True})
        sections.append({"title": "Mock exams", "lessons": mocks})
    plan = {
        "environment": "staging", "apiUrl": "https://staging.ai-devopseasylearning.com/api", "provider": "DevOps Easy Learning",
        "instructorName": "DevOps Easy Learning", "sourceDir": SRC,
        "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": True, "promoFolder": f"{c['folder']}/promo-trailer"},
        "environments": {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api", "priceCents": c["price"]}, "production": {"apiUrl": "https://ai-devopseasylearning.com/api", "priceCents": c["price"]}},
        "course": {"title": c["title"], "subtitle": c["subtitle"], "description": "**Coming soon.** You can read the full plan below and press Notify me to hear when it opens.\n\n" + c["description"],
                   "level": c["level"], "language": "en", "categorySlug": c["cat"], "cover": f"blueprint-{c['key']}", "share": {"template": c["share"], "headline": c["title"].split(":")[0]},
                   "quizzes": "from-captions", "objectives": c["objectives"], "requirements": c["requirements"], "priceCents": c["price"], "comingSoon": True},
        "sections": sections,
        "related": [{"course": s, "reason": r} for s, r in c["related"]],
        "notes": ["DevOps catalogue expansion requested by the owner 2026-12-04 (plan and Coming soon only, no video production yet).", f"Lessons: {n} + welcome. Folders reserved under {c['folder']}/. Cover blueprint-{c['key']} to be designed and approved (rule 17)."],
        "watchGroups": [c["folder"]],
    }
    out = ROOT / c["slug"]
    out.mkdir(exist_ok=True)
    (out / "plan.json").write_text(json.dumps(plan, indent=2, ensure_ascii=False) + "\n")
    CAT.append({"slug": c["slug"], "key": c["key"], "title": c["title"], "subtitle": c["subtitle"], "level": c["level"], "price": c["price"], "category": c["cat"], "modules": [(m, l) for m, l in c["modules"]], "lessons": n, "cert": bool(c.get("cert")), "folder": c["folder"]})
    print(f"{c['slug']:<45} {c['level']:<12} ${c['price']/100:<6} modules {len(c['modules']):>2} lessons {n:>3}")
(pathlib.Path(__file__).parent / "catalog.json").write_text(json.dumps(CAT, indent=1, ensure_ascii=False))
print("courses", len(C), "lessons", sum(x["lessons"] for x in CAT))
