# AI-Powered Monitoring, Observability and SRE: curriculum (Coming soon plan)

Slug `observability-sre-masterclass` · folders `55-observability-sre/` · category `observability-sre` ("Observability & SRE", new)
· level beginner (technical beginner: Linux command line and Docker basics) · status **Coming soon, no recording yet**
(owner 2026-12-01: "we should not start creating video yet until I give the go ahead").

Source: the owner's spec `/home/tia/work/devops-master-class/04_Monitoring_Observability_SRE_Masterclass_README.md`
(read-only). Plan: `courses/observability-sre-masterclass/plan.json`.

## Size

| | |
|---|---|
| Modules (sections) | 20 (intro module + 17 teaching modules + capstones + final) |
| Lessons | 109: 95 new (`55-observability-sre/`), 14 reused (6 already published, 8 planned in the AIOps/DevSecOps/LLMOps courses) |
| Estimated length | about 20 hours of video (95 new + 8 planned-reused lessons at 6–15 min, about 11 min average, plus about 1 h 40 min of published reused lessons) |
| Free previews | intro, "Metrics, logs and traces on one failed request", "SLIs and SLOs: measure what users feel" |
| Assessments | a lesson quiz per lesson; one module assessment per teaching module (`55-observability-sre/assessments/module-<n>-assessment.json`, 15–30 questions, COURSE_STANDARD §8a); final assessment lesson (40–60 questions) and a practical troubleshooting challenge |
| Running example | **Orderly**: a tiny orders API (Python), PostgreSQL and a slow payment dependency, run with Docker Compose, later on kind and in the cloud. The same app from lesson 1 to the capstones. |

## Learning order

Foundations → host and container signals → Prometheus → PromQL → Grafana → alerting → logs → traces → Kubernetes →
SRE (SLIs, SLOs, error budgets) → incidents → performance → reliability patterns → cloud (AWS + Azure) → AI-assisted
operations → monitoring AI workloads → security and cost of telemetry → four capstones → final assessment.
Manual fundamentals always come before AI. Every teaching module contains at least one AI step where a wrong AI answer
is caught by the evidence (several lesson summaries name it, e.g. "AI writes PromQL, you prove it", "Diagnose an
unhealthy workload", "Write a blameless postmortem"); the lab engineer picks the concrete wrong answer when the lab is built.

## Modules and lessons

### 0. Course introduction and your observability lab

- `55-observability-sre/00-intro-observability-sre`: Course introduction: AI-Powered Monitoring, Observability and SRE *(free preview)*. See the whole course: the Orderly app, every module, the four capstone projects and how AI is used with a person checking every answer.
- `55-observability-sre/01-obs-meet-orderly`: Meet Orderly: the small app you will monitor all course. Run Orderly, a tiny orders API with a database and a slow payment dependency, and see why nobody can tell what goes wrong inside it yet.
- `55-observability-sre/02-obs-lab-setup`: Set up the lab: Docker Compose, VS Code and the observability stack. Install and start the local lab on Windows, macOS or Linux, check every container, and learn the 8 GB profile and the clean-up command.
- `55-observability-sre/03-obs-ai-safely`: Working with AI on telemetry: sanitised data, read-only tools, human review. The rules for every AI step in the course: no secrets or customer data, synthetic logs, read-only access, a mock model when you have no AI account.

### 1. Observability foundations

- `55-observability-sre/04-obs-monitoring-vs-observability`: Monitoring and observability: known questions and new ones. What monitoring answers, what observability adds, and where each one fails, shown on a real Orderly slowdown.
- `55-observability-sre/05-obs-three-signals`: Metrics, logs and traces on one failed request *(free preview)*. Follow one failing checkout through a metric, a log line and a trace, and see which question each signal answers best.
- `55-observability-sre/06-obs-golden-signals`: Golden signals, RED and USE: what to measure first. Latency, traffic, errors and saturation for services; rate, errors, duration; utilisation, saturation, errors for resources. Applied to Orderly.
- `55-observability-sre/07-obs-request-path`: Map a request path from the browser to the database. Draw Orderly's request path, mark where each signal is produced, and find the blind spot before an incident finds it for you.
- `55-observability-sre/08-obs-first-metrics`: Instrument a tiny HTTP app: your first /metrics endpoint. Add a counter and a latency histogram to Orderly with the Prometheus client library and read the raw /metrics output. AI drafts it, you check it.

### 2. Linux and container signals

- `55-observability-sre/09-obs-linux-signals`: Read CPU, memory, disk and network on Linux. top, vmstat, free, iostat, df and ss: what each number means, which ones matter, and which ones mislead.
- `55-observability-sre/10-obs-node-exporter`: Export host metrics with node_exporter. Run node_exporter, explore its metrics and connect them to the Linux commands from the previous lesson.
- `55-observability-sre/11-obs-container-metrics`: Container metrics with docker stats and cAdvisor. Per-container CPU, memory and restarts with docker stats and cAdvisor, and why container limits change the numbers.
- `55-observability-sre/12-obs-saturation`: Diagnose resource saturation: a memory leak and a full disk. Two planted problems found from the signals alone, fixed and verified. The AI's first guess is checked against the evidence.

### 3. Prometheus: collect and store metrics

- `55-observability-sre/13-obs-how-prometheus-works`: How Prometheus works: pull model, time series, labels and storage. Scrapes, targets, samples, labels and the TSDB, explained with the Prometheus web UI open.
- `55-observability-sre/14-obs-install-scrape`: Install Prometheus and configure scrape targets. Run Prometheus in the lab, scrape Orderly, node_exporter and cAdvisor with static and Docker service discovery, relabel the targets and check every one is up.
- `55-observability-sre/15-obs-metric-types`: Counters, gauges, histograms and summaries: pick the right type. Each metric type on Orderly's code, the mistakes people make with them, and why histograms are usually the right choice for latency.
- `55-observability-sre/16-obs-missing-target`: Troubleshoot a missing target: the up metric and the targets page. A target disappears. Find out why from the up metric, the targets page and the scrape error, then fix it.

### 4. PromQL: ask your metrics questions

- `55-observability-sre/17-obs-promql-basics`: PromQL basics: selectors, instant and range vectors. Label matchers, instant and range vectors, and the query browser, on Orderly's real metrics.
- `55-observability-sre/18-obs-request-rate`: Request rate with rate() and increase(). Turn ever-growing counters into requests per second, and see why rate() needs a range at least four scrapes long.
- `55-observability-sre/19-obs-error-ratio`: Error ratio and availability. Divide failed requests by all requests, per route and overall, and handle the division-by-zero cases.
- `55-observability-sre/20-obs-latency-percentiles`: Latency percentiles with histogram_quantile. p50, p95 and p99 from histogram buckets, what bucket boundaries do to accuracy, and why averages hide slow users.
- `55-observability-sre/21-obs-aggregation-cardinality`: Aggregation, by and without, and the cost of high cardinality. sum, avg, topk and by/without, then a label that explodes the series count, measured and removed.
- `55-observability-sre/22-obs-ai-promql`: AI writes PromQL, you prove it. Ask an AI assistant for five queries, test each against known data, and catch the one that looks right and returns the wrong answer.

### 5. Grafana: dashboards that answer questions

- `55-observability-sre/23-obs-grafana-first-dashboard`: Grafana: data sources and your first dashboard. Connect Grafana to Prometheus, build your first panels and learn the query editor.
- `55-observability-sre/24-obs-red-dashboard`: A RED dashboard for Orderly: what to show and what to leave out. Rate, errors and duration per route, with units, thresholds and a layout that reads in five seconds during an incident.
- `55-observability-sre/25-obs-variables-annotations`: Variables, annotations and links between dashboards. One dashboard for every service and environment, deploy annotations on the graphs, and drill-down links.
- `55-observability-sre/26-obs-dashboards-as-code`: Dashboards as code: provisioning and JSON in Git. Export a dashboard, provision it from files, review a change in a pull request and restore it after a bad edit.

### 6. Alerting that people trust

- `55-observability-sre/27-obs-recording-rules`: Recording rules: fast, reusable queries. Precompute the expensive queries, follow the naming convention and check the rules with promtool.
- `55-observability-sre/28-obs-alert-rules`: Alert on symptoms, not causes. Write alert rules for user-facing symptoms with for durations, labels and annotations that tell the on-call engineer what to do.
- `55-observability-sre/29-obs-alertmanager-routing`: Route alerts with Alertmanager to Mattermost and email. Routes, receivers and a test notification to a Mattermost channel and to Mailpit, with the webhook URL kept out of Git.
- `55-observability-sre/30-obs-grouping-silences`: Grouping, inhibition and silences: stop alert floods. Turn twenty alerts about one outage into one notification, inhibit the noise and silence a maintenance window.
- `55-observability-sre/31-obs-alert-tests`: Test alerts before they page: promtool unit tests. Unit-test alert rules with synthetic series so a broken rule fails in CI, not at 3 a.m.

### 7. Logs with Loki

- `55-observability-sre/32-obs-structured-logs`: Structured logs: JSON, levels and correlation IDs. Change Orderly's logs from free text to JSON with a request ID, and see what that changes for searching.
- `55-observability-sre/33-obs-loki-alloy`: Deploy Loki and ship logs with Grafana Alloy. Run Loki, configure Grafana Alloy to collect container logs, and see them in Grafana Explore.
- `55-observability-sre/34-obs-logql`: LogQL: filter, parse, turn logs into metrics and alert on them. Line filters, the json parser, unwrap and rate over logs, then a log-based alert routed like the others.
- `55-observability-sre/35-obs-log-labels`: Labels done right: diagnose missing labels and runaway streams. Find why a service's logs have no labels, fix the pipeline, and avoid the high-cardinality labels that slow Loki down.

### 8. Distributed tracing with OpenTelemetry

- `55-observability-sre/36-obs-tracing-explained`: Distributed tracing explained: traces, spans and context propagation. How a trace follows a request across services, what a span holds and how the trace context travels in headers.
- `55-observability-sre/37-obs-otel-instrument`: Instrument Orderly with OpenTelemetry: automatic and manual spans. Zero-code instrumentation first, then a manual span around the payment call with useful attributes.
- `55-observability-sre/38-obs-otel-collector`: The OpenTelemetry Collector: receivers, processors and exporters. Run the Collector between the app and the back ends, batch and enrich the data, and debug a pipeline that drops spans.
- `55-observability-sre/39-obs-tempo-jaeger`: Find a slow request in Grafana Tempo and Jaeger. Search traces by duration and status in Tempo, open the same trace in Jaeger, and read the waterfall to find the slow span.
- `55-observability-sre/40-obs-correlate-signals`: Connect the signals: trace IDs in logs and exemplars on metrics. Jump from a latency spike to the exact trace and from the trace to its log lines, all inside Grafana.
- `55-observability-sre/41-obs-sampling`: Sampling: head and tail sampling and what they cost. Keep every error and slow trace while dropping most of the healthy ones, with tail sampling in the Collector.

### 9. Kubernetes observability

- `55-observability-sre/42-obs-kube-prometheus-stack`: Install kube-prometheus-stack on a local kind cluster. Install the stack with Helm, tour the default dashboards and alerts, see control plane and node health, and keep the cluster within a laptop's memory.
- `55-observability-sre/43-obs-workload-metrics`: Workload metrics: pods, deployments, restarts and resource use. kube-state-metrics and cAdvisor queries for restarts, unavailable replicas, CPU throttling and memory against limits.
- `55-observability-sre/44-obs-servicemonitors`: Scrape your own app with ServiceMonitors and PodMonitors. Deploy Orderly to the cluster and have the Prometheus Operator find it, then debug a ServiceMonitor that matches nothing.
- `55-observability-sre/45-obs-unhealthy-workload`: Diagnose an unhealthy workload: CrashLoopBackOff, OOMKilled and throttling. Three planted failures diagnosed from metrics, events and logs, fixed and verified. One AI suggestion is rejected because the evidence disagrees.
- `55-observability-sre/46-obs-k8s-logs-traces`: Logs and traces on Kubernetes with Alloy and the Collector. Collect pod logs with Alloy and traces with the Collector on the cluster, with Kubernetes metadata attached.

### 10. SRE fundamentals: SLIs, SLOs and error budgets

- `55-observability-sre/47-obs-what-is-sre`: What SRE is: reliability as a feature, toil and trade-offs. Where SRE comes from, how it relates to DevOps, what toil is, and why 100 percent reliability is the wrong target.
- `55-observability-sre/48-obs-slis-slos`: SLIs and SLOs: measure what users feel *(free preview)*. Choose availability and latency SLIs for Orderly, write the SLO document and turn it into PromQL.
- `55-observability-sre/49-obs-error-budgets`: Error budgets: calculate them and decide how to spend them. Compute the budget for a 30-day window, see how fast an outage consumes it, and agree an error budget policy.
- `55-observability-sre/50-obs-burn-rate`: Multi-window burn-rate alerts. Replace threshold alerts with fast and slow burn-rate alerts that page for real budget loss and stay quiet otherwise.
- `55-observability-sre/51-obs-slo-as-code`: SLOs as code: generate rules and dashboards with Sloth. Write the SLO once in YAML, generate the recording and alert rules, and review them in Git.
- `55-observability-sre/52-obs-release-decisions`: Release decisions from the error budget: ship, slow down or freeze. Use synthetic incident data to decide whether a release goes out, and check an AI's recommendation against the policy.

### 11. Incident management

- `55-observability-sre/53-obs-incident-roles`: Incident roles, severities and on-call. Incident commander, communications and operations roles, severity levels and a humane on-call rotation.
- `55-observability-sre/54-obs-triage-outage`: Triage an outage: from alert to mitigation. A synthetic outage on Orderly handled step by step: confirm impact, stop the bleeding, then look for the cause.
- `18-automation-n8n/12-n12-n8n-incident-management-live`: Example: incident management with n8n: severity, escalation, resolution **(reused, published)**. Turn repeated alerts into one incident with a severity, escalate when nobody acknowledges, and post the resolution.
- `55-observability-sre/55-obs-incident-timeline`: Incident timeline and status updates people trust. Keep a timeline as it happens and write clear status updates for engineers, managers and customers.
- `55-observability-sre/56-obs-postmortem`: Write a blameless postmortem. Turn the timeline into a postmortem with impact, contributing factors and owned action items. AI drafts, you correct it.
- `55-observability-sre/57-obs-verify-actions`: Verify corrective actions with telemetry and tests. Prove each postmortem action worked: a new alert fires in a replay, a test fails before the fix and passes after.
- `55-observability-sre/58-obs-runbooks`: Runbooks that work at 3 a.m.. Write a runbook linked from the alert, test it with someone who didn't write it, and keep it current.

### 12. Performance: measure, find the bottleneck, prove the fix

- `55-observability-sre/59-obs-k6-load-test`: A bounded local load test with k6 and a baseline. Write a k6 script with thresholds, run it against Orderly only, and record the baseline you will compare against.
- `55-observability-sre/60-obs-latency-distributions`: Read latency distributions: averages lie, heatmaps don't. Histograms, heatmaps and percentiles under load, and how to spot two populations of users hiding in one average.
- `55-observability-sre/61-obs-database-bottleneck`: Find a database bottleneck: slow queries and connection pools. postgres_exporter, slow query logs and a trace show a missing index and an exhausted pool. Fix both.
- `55-observability-sre/62-obs-profiling`: Continuous profiling with Grafana Pyroscope. Profiles as the fourth signal: find the function that burns the CPU in a flame graph.
- `55-observability-sre/63-obs-prove-improvement`: Prove an improvement against the baseline. Re-run the same load test, compare percentiles and error rates, and decide whether the change really helped.

### 13. Reliability engineering

- `55-observability-sre/64-obs-timeouts-retries`: Timeouts and retries with backoff, tested. Add timeouts and retries with jitter to the payment call and watch retries turn a slowdown into an outage when done wrong.
- `55-observability-sre/65-obs-circuit-breakers`: Circuit breakers and fallbacks. Stop calling a failing dependency, serve a fallback and see the breaker states on the dashboard.
- `55-observability-sre/66-obs-graceful-shutdown`: Graceful shutdown and health probes. Liveness, readiness and startup probes done right, and a rolling deploy that drops no requests.
- `55-observability-sre/67-obs-dependency-recovery`: Recovery after a dependency restart: a small chaos experiment. Restart the database on purpose with a hypothesis, measure the impact, and verify the app recovers by itself.
- `55-observability-sre/68-obs-capacity-planning`: Capacity planning from metrics. Forecast disk and traffic growth with predict_linear, set saturation alerts and plan headroom.

### 14. Cloud observability on AWS and Azure

- `16-cloud-labs/01-cloud-cli-setup-live`: Set up the AWS and Azure CLI for the labs **(reused, published)**. Install and sign in to the AWS and Azure command-line tools safely, ready for the cloud labs.
- `41-devsecops-aws/01-dsa-training-account`: Your AWS training account, safely: budgets, MFA and cleanup **(reused, planned in another course)**. Set budgets, MFA and cleanup before any cloud lab. Budget alert and tagging policy.
- `55-observability-sre/69-obs-cloudwatch-metrics`: Amazon CloudWatch metrics and dashboards for a small workload. Deploy a tiny Orderly workload, read its CloudWatch metrics, publish a custom metric and build a dashboard.
- `55-observability-sre/70-obs-cloudwatch-logs`: Query logs with CloudWatch Logs Insights. Send the app's JSON logs to CloudWatch Logs and answer incident questions with Logs Insights queries.
- `55-observability-sre/71-obs-cloudwatch-alarms`: CloudWatch alarms and notifications, then clean up. A test alarm on errors with an SNS email, triggered on purpose, then every resource removed and checked.
- `42-devsecops-azure/01-dsz-training-account`: Your Azure training account, safely: budgets, MFA and cleanup **(reused, planned in another course)**. Set budgets, MFA and cleanup before any cloud lab. Budget alert and tagging policy.
- `55-observability-sre/72-obs-azure-monitor`: Azure Monitor: metrics, diagnostic settings and Log Analytics. Deploy the same workload on Azure, route its metrics and logs into a Log Analytics workspace.
- `55-observability-sre/73-obs-kql`: Query logs with KQL in Log Analytics. The KQL you need for incidents: where, summarize, bin and render, on the app's logs.
- `55-observability-sre/74-obs-app-insights`: Application Insights with OpenTelemetry. Send Orderly's traces and metrics to Application Insights with the Azure Monitor OpenTelemetry distro and read the application map.
- `55-observability-sre/75-obs-azure-alerts`: Azure Monitor alerts and action groups, then clean up. A test alert with an action group email, triggered on purpose, then the resource group deleted and checked.
- `55-observability-sre/76-obs-managed-vs-self-hosted`: Managed or self-hosted monitoring: the cost and control trade-off. Managed Prometheus and Grafana on AWS and Azure against the stack you ran yourself: cost, effort and lock-in, with real price calculations.

### 15. AI-assisted observability and AIOps

- `55-observability-sre/77-obs-ai-log-summary`: Summarise sanitised incident logs with AI, then check every claim. Redact a log extract, ask for a summary, and verify each statement against the raw lines. One invented detail is caught.
- `55-observability-sre/78-obs-ai-hypotheses`: Correlate metrics with AI hypotheses: evidence or rejection. Give the AI metrics and a deploy timeline, get ranked hypotheses, and test each one with a query before you believe it.
- `55-observability-sre/79-obs-reject-root-cause`: Reject an unsupported root cause. The AI names a confident root cause. The traces prove it wrong. Learn the questions that expose a guess.
- `55-observability-sre/80-obs-read-only-assistant`: A read-only diagnostic assistant with scoped tools. Give an AI coding assistant read-only access to Prometheus and Loki through scoped tools, and see what it can't do.
- `43-aiops-shared/32-aio-anomaly-detection`: Anomaly detection on metrics and logs **(reused, planned in another course)**. Detect unusual patterns without static thresholds.
- `18-automation-n8n/21-n21-n8n-intelligent-alerting-live`: Example: intelligent alerting with n8n (200 alerts into 3 messages) **(reused, published)**. Group and de-duplicate, mute known noise, score urgency with rules first and AI only for unclear cases.
- `18-automation-n8n/20-n20-n8n-ai-incident-triage-live`: Example: AI incident triage with n8n and human approval **(reused, published)**. An AI drafts ranked hypotheses with evidence lines; the on-call engineer rejects a wrong guess and confirms the cause.
- `55-observability-sre/81-obs-ai-runbook-drafts`: Draft runbooks with AI from past incidents, reviewed by people. Generate a runbook draft from a postmortem, then test every step and remove the ones that would make things worse.
- `43-aiops-shared/35-aio-runbook-automation`: Runbook automation with human approval **(reused, planned in another course)**. Automate the safe steps, approve the risky ones.

### 16. Monitoring AI workloads

- `43-aiops-shared/05-aio-ai-sre`: SRE for AI systems: SLIs and SLOs for quality, latency and cost **(reused, planned in another course)**. Define what good looks like for an AI app.
- `55-observability-sre/82-obs-model-endpoint`: Monitor a model endpoint: latency, errors and timeouts. Instrument calls to a local or mock model, measure time to first token and errors, and alert on them.
- `55-observability-sre/83-obs-token-usage`: Track token usage and cost per request in Prometheus. Count input and output tokens per route as metrics, convert them to cost, and catch a prompt change that doubles the bill.
- `26-llmops/10-llmops-10-observability-langfuse-otel`: LLM observability with Langfuse and OpenTelemetry: trace every answer **(reused, published)**. Run Langfuse locally, send OpenTelemetry spans from a chatbot and an ops agent, and use the trace to explain a wrong answer.
- `43-aiops-shared/13-aio-ai-dashboards`: Dashboards and SLOs for AI apps in Grafana **(reused, planned in another course)**. Latency, cost and quality on one dashboard.
- `26-llmops/11-llmops-11-bedrock-cloudwatch`: Monitor Bedrock apps with CloudWatch: tokens, latency and cost **(reused, planned in another course)**. Bedrock's CloudWatch metrics and invocation logging, a dashboard, an alarm on errors and token spikes, and cleanup.
- `26-llmops/12-llmops-12-foundry-azure-monitor`: Monitor Foundry apps with Azure Monitor and Application Insights **(reused, planned in another course)**. Foundry tracing to Application Insights, the observability dashboard, an alert on errors and token spikes, and cleanup.
- `16-cloud-labs/06-rag-stack-live`: Example: full observability for a production-style RAG chatbot **(reused, published)**. Twenty-one containers answering from a company's own documents, with full observability in Grafana, on your computer or a VM.

### 17. Telemetry security and cost

- `55-observability-sre/84-obs-redact-telemetry`: Redact sensitive data in logs, traces and metrics. Find personal data and secrets in telemetry and remove them in the app, the Collector and the log pipeline.
- `55-observability-sre/85-obs-dashboard-access`: Access control for dashboards and data sources. Grafana teams, folders and data source permissions so each group sees only what it needs.
- `55-observability-sre/86-obs-limit-cardinality`: Control metric cardinality and log volume. Find the series and streams that cost the most, drop or aggregate them, and set limits that protect the back end.
- `55-observability-sre/87-obs-retention-cost`: Retention, downsampling and estimating the bill. Choose retention per signal, estimate storage and cloud cost from your own numbers, and set a telemetry budget.

### 18. Capstone projects

- `55-observability-sre/88-obs-capstone-full-stack`: Capstone 1: full-stack telemetry for a new service. Add metrics, logs and traces to a service you haven't seen, with dashboards and alerts, and prove it with a fault drill.
- `55-observability-sre/89-obs-capstone-slo-drill`: Capstone 2: SLOs, burn-rate alerts and an incident drill. Define SLOs, generate the alerts, run a planted incident to the end and write the postmortem.
- `55-observability-sre/90-obs-capstone-cloud`: Capstone 3: monitor a cloud workload on AWS or Azure. Monitor a small cloud workload end to end on the cloud you choose, within a budget, then clean up and prove it.
- `55-observability-sre/91-obs-capstone-ai-incident`: Capstone 4: an AI-assisted incident workflow with human approval. Alert, read-only AI investigation, ranked hypotheses, a person approving the fix, and a decision log of what the AI got wrong.

### 19. Final assessment and next steps

- `55-observability-sre/92-obs-final-assessment`: Final assessment. Prove your knowledge across the course: scenario, query and AI-validation questions (40–60 questions).
- `55-observability-sre/93-obs-stack-challenge`: Troubleshooting challenge: fix a broken observability stack. Eight planted faults across scraping, alerting, logs and traces. Find and fix them from the evidence.
- `55-observability-sre/94-obs-checklist-next`: Your observability checklist and next courses. A printable checklist for any new service and the courses that build on this one.

## What was removed from the owner's spec, and why

- **Production/agent boilerplate** (agent workflow, reusable-lesson architecture, recording storyboard, deliverables
  list, demo template, release gates, file lists to maintain): already the platform standard in
  docs/COURSE_STANDARD.md, AGENTS rule 48 and the video repository's VIDEO_PRODUCTION_STANDARDS.md. Not course content.
- **Inflated counts**: 80 demos + 80 separate exercises + 40 troubleshooting challenges + 20 module assessments + 3×40
  mock exams. Replaced by 95 focused lessons, each with its own lab (the independent exercise lives in the lab ZIP, not
  as a separate video), one module assessment per module, one final assessment and one practical challenge. The spec's
  "three cumulative mock assessments" are dropped: this is not a certification prep course.
- **Identical generic demo text** ("Show initial state, configuration, execution…" repeated 80 times): every lesson now
  has a concrete title and a one-line purpose.
- **Duplicated demos merged**: "Compare metrics logs traces" + "Map request path" kept as distinct lessons;
  "Validate AI-generated PromQL" moved into the PromQL module where it belongs; "Configure supported log collector" became
  Grafana Alloy (Promtail is deprecated); "View trace in Jaeger or Tempo" became one lesson showing both;
  "Measure model endpoint latency" + "Evaluate response errors" became one lesson; "Build cost and quality dashboard"
  reuses the AIOps lesson; service discovery folded into the scrape lesson; control-plane health folded into the
  kube-prometheus-stack lesson; "Compare managed and self-hosted monitoring" is one lesson for both clouds.
- **Separate AWS and Azure modules** (spec modules 10 and 11) merged into one cloud module with both clouds
  (5 + 5 lessons) and one shared managed-vs-self-hosted lesson; the course stays mostly local and cloud-neutral.
- **"Production Expert" in the title and "mastery"** wording: AGENTS/§3a forbid "expert" and job promises.
- **Certificate policy proposals, capstone grading percentages**: platform rules (docs/CERTIFICATES.md) already decide
  certificates; rubrics go into the capstone lab READMEs, not the course page.

Added where the spec had a gap (each one lesson): monitoring vs observability, metric types, alert unit tests,
structured logging, sampling, SLOs as code (Sloth), incident roles, runbooks, continuous profiling (Pyroscope),
capacity planning, the troubleshooting challenge, and the checklist with next courses. Alerts go to Mattermost (as the
spec says) and also to email through Mailpit.

## Reused lessons (existing folders, same lesson recording)

| Folder | Status | Why it is the same objective |
|---|---|---|
| `16-cloud-labs/01-cloud-cli-setup-live` | published | CLI setup before the cloud labs |
| `41-devsecops-aws/01-dsa-training-account` | planned (DevSecOps/AIOps AWS) | safe AWS account: budgets, MFA, cleanup |
| `42-devsecops-azure/01-dsz-training-account` | planned (DevSecOps/AIOps Azure) | safe Azure account |
| `18-automation-n8n/12-n12-n8n-incident-management-live` | published | incident severity, escalation, resolution (example) |
| `18-automation-n8n/21-n21-n8n-intelligent-alerting-live` | published | alert grouping and noise reduction with AI (spec 17-02 "route alerts to Mattermost") |
| `18-automation-n8n/20-n20-n8n-ai-incident-triage-live` | published | AI hypotheses a human confirms (spec 16-02, 17-01) |
| `43-aiops-shared/32-aio-anomaly-detection` | planned (AIOps) | anomaly detection on metrics and logs |
| `43-aiops-shared/35-aio-runbook-automation` | planned (AIOps) | spec 17-04 "require approval for remediation" |
| `43-aiops-shared/05-aio-ai-sre` | planned (AIOps) | SLIs/SLOs for AI systems |
| `43-aiops-shared/13-aio-ai-dashboards` | planned (AIOps) | spec 18-04 "cost and quality dashboard" |
| `26-llmops/10-llmops-10-observability-langfuse-otel` | published | LLM tracing with Langfuse + OpenTelemetry |
| `26-llmops/11-llmops-11-bedrock-cloudwatch` (CR-066) | planned (AIOps AWS) | AI workload monitoring on AWS |
| `26-llmops/12-llmops-12-foundry-azure-monitor` (CR-067) | planned (AIOps Azure) | AI workload monitoring on Azure |
| `16-cloud-labs/06-rag-stack-live` | published | full Prometheus/Loki/Jaeger/Grafana stack on a real AI app (example) |

Considered and not reused: `28-k9s/08-k9s-08-monitoring` (K9s view only, adds little after the Kubernetes module),
`40-devsecops-shared/135-dso-postmortem` and `131-dso-ir-lifecycle` (security incident response, different objective),
`43-aiops-shared/33-aio-alert-correlation` (covered by the published n8n alerting lesson).

## Environment and cost

- Local lab: Docker Compose on Windows (WSL 2), macOS or Linux; 16 GB RAM recommended, 8 GB profile (fewer back ends at
  once). Kubernetes module: kind. Synthetic traffic only (k6 against the local app, never a third-party system).
- Tools (open source; verify current versions and licences at recording): Prometheus, Alertmanager, node_exporter,
  cAdvisor, Grafana, Loki, Grafana Alloy, OpenTelemetry SDK and Collector, Tempo, Jaeger, Pyroscope, kube-prometheus-stack,
  Sloth, k6, postgres_exporter, Mattermost and Mailpit. Grafana, Loki, Tempo, Pyroscope and k6 are AGPLv3 (fine for
  learners running them; mention it).
- Cloud: CloudWatch (Logs Insights, alarms, SNS), Azure Monitor, Log Analytics, Application Insights. Expected well
  under $5 per cloud for the whole module with budget alerts; every cloud lesson ends with a verified clean-up.
- AI: Claude Code, Codex or an equivalent; a free mock model or a local Ollama model for every AI step; only redacted,
  synthetic telemetry is sent to a model; tools are read-only.

## Open questions for the owner

1. **Price** (`priceCents: null`): suggestion in line with the other paid masterclasses ($49.99, as Terraform on AWS)?
2. **Cover and sharing banner**: to be designed (night-blueprint pattern, own colour and subject drawing, e.g. a
   dashboard with an SLO burn-down).
3. **Title**: "AI-Powered Monitoring, Observability and SRE" (44 chars) OK, or another catalogue pattern?
4. **Category**: create `observability-sre` "Observability & SRE" on the site?
5. **One course with both clouds** (as the spec) or AWS/Azure editions like the Terraform and AIOps courses? The plan
   keeps one course, local-first, with a short module per cloud.
6. **Reusing planned AIOps lessons** (8 lessons): this course would then also wait for those recordings. OK, or record
   course-specific versions?
7. **Running example name** "Orderly" (a new tiny app), or reuse one of the existing projects (ShopStack, AssistOps)?
