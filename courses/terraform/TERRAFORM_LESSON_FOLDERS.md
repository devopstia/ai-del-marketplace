# Terraform masterclasses: lesson delivery folders

Owner 2026-11-28: both courses are created in full up front; every lesson is a real slot that is filled when its folder is delivered. **GEN delivers each lesson into exactly the folder below** (under the AI videos root). The plans (`courses/terraform-aws/plan.json`, `courses/terraform-azure/plan.json`) use these folders; a different folder name leaves the slot empty.

- Shared (cloud-neutral, one video for both courses): `27-terraform-shared/NN-tf-<slug>`, numbered in course order.
- AWS only: `29-terraform-aws/NN-tfa-<slug>`; Azure only: `30-terraform-azure/NN-tfz-<slug>` (`28-k9s` is the K9s course). Course intros: `00-intro-terraform-aws` / `00-intro-terraform-azure`.
- 1.1–1.3 were already delivered under these names.

| Lesson | Request | Course | Folder | Title |
|---|---|---|---|---|
| 0.1 | CR-305 | AWS | `29-terraform-aws/00-intro-terraform-aws` | Course introduction: what you will build and how to learn here |
| 0.1 | CR-305 | Azure | `30-terraform-azure/00-intro-terraform-azure` | Course introduction: what you will build and how to learn here |
| 0.2 | CR-131 | AWS | `29-terraform-aws/01-tfa-training-account-safely` | Your training account, safely: budgets, MFA and the cleanup habit |
| 0.2 | CR-132 | Azure | `30-terraform-azure/01-tfz-training-account-safely` | Your training account, safely: budgets, MFA and the cleanup habit |
| 1.1 | CR-133 | both (shared) | `27-terraform-shared/01-tf-click-ops-to-code` | From click-ops to code: how infrastructure used to be managed |
| 1.2 | CR-134 | both (shared) | `27-terraform-shared/02-tf-what-is-iac` | What IaC is and why it pays off |
| 1.3 | CR-135 | both (shared) | `27-terraform-shared/03-tf-iac-tools-compared` | IaC tools compared: Terraform, OpenTofu, CloudFormation, Bicep and Pulumi |
| 2.1 | CR-136 | both (shared) | `27-terraform-shared/04-tf-vs-code-terraform-extensions` | VS Code and the Terraform extensions |
| 2.2 | CR-137 | both (shared) | `27-terraform-shared/05-tf-install-terraform-right-way` | Install Terraform the right way: versions, tfenv and Docker |
| 2.3 | CR-138 | AWS | `29-terraform-aws/02-tfa-cloud-cli-credentials` | Your cloud CLI and credentials |
| 2.3 | CR-139 | Azure | `30-terraform-azure/02-tfz-cloud-cli-credentials` | Your cloud CLI and credentials |
| 3.1 | CR-140 | both (shared) | `27-terraform-shared/06-tf-hcl` | HCL: blocks, arguments and resources |
| 3.2 | CR-141 | both (shared) | `27-terraform-shared/07-tf-core-workflow` | The core workflow: init, fmt, validate, plan, apply, destroy |
| 3.3 | CR-142 | both (shared) | `27-terraform-shared/08-tf-comments-code-style` | Comments and code style |
| 3.4 | CR-143 | both (shared) | `27-terraform-shared/09-tf-terraform-files-project-layout` | Terraform files and project layout |
| 3.5 | CR-144 | AWS | `29-terraform-aws/03-tfa-providers-version-constraints` | Providers and version constraints |
| 3.5 | CR-145 | Azure | `30-terraform-azure/03-tfz-providers-version-constraints` | Providers and version constraints |
| 3.6 | CR-146 | both (shared) | `27-terraform-shared/10-tf-dependency-lock-file` | The dependency lock file |
| 3.7 | CR-147 | AWS | `29-terraform-aws/04-tfa-first-resources-cloud` | Your first resources on the cloud |
| 3.7 | CR-148 | Azure | `30-terraform-azure/04-tfz-first-resources-cloud` | Your first resources on the cloud |
| 4.1 | CR-149 | AWS | `29-terraform-aws/05-tfa-resource-references` | Resource references: connect resources together |
| 4.1 | CR-150 | Azure | `30-terraform-azure/05-tfz-resource-references` | Resource references: connect resources together |
| 4.2 | CR-151 | AWS | `29-terraform-aws/06-tfa-data-sources` | Data sources: read what already exists |
| 4.2 | CR-152 | Azure | `30-terraform-azure/06-tfz-data-sources` | Data sources: read what already exists |
| 4.3 | CR-153 | both (shared) | `27-terraform-shared/11-tf-interpolation-format-function` | Interpolation and the format function |
| 4.4 | CR-154 | AWS | `29-terraform-aws/07-tfa-tags` | Tags: merge, default tags and a tagging standard |
| 4.4 | CR-155 | Azure | `30-terraform-azure/07-tfz-tags` | Tags: merge, default tags and a tagging standard |
| 5.1 | CR-156 | both (shared) | `27-terraform-shared/12-tf-input-variables-types-tfvars-files` | Input variables, types and .tfvars files |
| 5.2 | CR-157 | both (shared) | `27-terraform-shared/13-tf-locals` | Locals: name an expression once |
| 5.3 | CR-158 | both (shared) | `27-terraform-shared/14-tf-string-number-bool-variables` | String, number and bool variables |
| 5.4 | CR-159 | both (shared) | `27-terraform-shared/15-tf-collections` | Collections: list, set and tuple |
| 5.5 | CR-160 | both (shared) | `27-terraform-shared/16-tf-structures` | Structures: map, object, any and optional attributes |
| 5.6 | CR-161 | both (shared) | `27-terraform-shared/17-tf-outputs` | Outputs: share results |
| 5.7 | CR-162 | both (shared) | `27-terraform-shared/18-tf-variable-validation-sensitive-values` | Variable validation and sensitive values |
| 5.8 | CR-163 | AWS | `29-terraform-aws/08-tfa-variables-practice-cloud` | Variables in practice on the cloud |
| 5.8 | CR-164 | Azure | `30-terraform-azure/08-tfz-variables-practice-cloud` | Variables in practice on the cloud |
| 6.1 | CR-165 | both (shared) | `27-terraform-shared/19-tf-terraform-console` | terraform console: test expressions safely |
| 6.2 | CR-166 | both (shared) | `27-terraform-shared/20-tf-count-length-element` | count, length and element |
| 6.3 | CR-167 | both (shared) | `27-terraform-shared/21-tf-split-join` | split and join |
| 6.4 | CR-168 | both (shared) | `27-terraform-shared/22-tf-lookup-try` | lookup and try: safe access to maps and objects |
| 6.5 | CR-169 | both (shared) | `27-terraform-shared/23-tf-contains-conditional-expressions` | contains and conditional expressions |
| 6.6 | CR-170 | both (shared) | `27-terraform-shared/24-tf-yamldecode` | yamldecode: keep configuration in YAML |
| 6.7 | CR-171 | both (shared) | `27-terraform-shared/25-tf-splat-expressions` | Splat expressions |
| 7.1 | CR-172 | AWS | `29-terraform-aws/09-tfa-loops` | Loops: count, for_each and dynamic blocks |
| 7.1 | CR-173 | Azure | `30-terraform-azure/09-tfz-loops` | Loops: count, for_each and dynamic blocks |
| 7.2 | CR-174 | both (shared) | `27-terraform-shared/26-tf-dependson` | depends_on: hidden dependencies |
| 7.3 | CR-175 | AWS | `29-terraform-aws/10-tfa-lifecycle-rules` | Lifecycle rules: create_before_destroy, prevent_destroy, ignore_changes |
| 7.3 | CR-176 | Azure | `30-terraform-azure/10-tfz-lifecycle-rules` | Lifecycle rules: create_before_destroy, prevent_destroy, ignore_changes |
| 7.4 | CR-177 | AWS | `29-terraform-aws/11-tfa-preconditions-postconditions-check-blocks` | Preconditions, postconditions and check blocks |
| 7.4 | CR-178 | Azure | `30-terraform-azure/11-tfz-preconditions-postconditions-check-blocks` | Preconditions, postconditions and check blocks |
| 7.5 | CR-179 | AWS | `29-terraform-aws/12-tfa-provider-aliases` | Provider aliases: several regions and subscriptions |
| 7.5 | CR-180 | Azure | `30-terraform-azure/12-tfz-provider-aliases` | Provider aliases: several regions and subscriptions |
| 7.6 | CR-181 | AWS | `29-terraform-aws/13-tfa-bootstrap-servers` | Bootstrap servers: user data and cloud-init |
| 7.6 | CR-182 | Azure | `30-terraform-azure/13-tfz-bootstrap-servers` | Bootstrap servers: user data and cloud-init |
| 7.7 | CR-183 | AWS | `29-terraform-aws/14-tfa-provisioners-terraformdata` | Provisioners and terraform_data: the last resort |
| 7.7 | CR-184 | Azure | `30-terraform-azure/14-tfz-provisioners-terraformdata` | Provisioners and terraform_data: the last resort |
| 8.1 | CR-185 | both (shared) | `27-terraform-shared/27-tf-state-file` | The state file: current vs desired state |
| 8.2 | CR-186 | AWS | `29-terraform-aws/15-tfa-remote-state-locking` | Remote state with locking |
| 8.2 | CR-187 | Azure | `30-terraform-azure/15-tfz-remote-state-locking` | Remote state with locking |
| 8.3 | CR-188 | both (shared) | `27-terraform-shared/28-tf-change-delete-resources-safely` | Change and delete resources safely |
| 8.4 | CR-189 | AWS | `29-terraform-aws/16-tfa-import-existing-resources` | Import existing resources |
| 8.4 | CR-190 | Azure | `30-terraform-azure/16-tfz-import-existing-resources` | Import existing resources |
| 8.5 | CR-191 | AWS | `29-terraform-aws/17-tfa-refactor-without-destroying` | Refactor without destroying: moved and removed blocks |
| 8.5 | CR-192 | Azure | `30-terraform-azure/17-tfz-refactor-without-destroying` | Refactor without destroying: moved and removed blocks |
| 8.6 | CR-193 | both (shared) | `27-terraform-shared/29-tf-state-commands` | State commands: list, show, mv, rm and pull |
| 8.7 | CR-194 | AWS | `29-terraform-aws/18-tfa-read-another-stacks-outputs` | Read another stack's outputs: terraform_remote_state |
| 8.7 | CR-195 | Azure | `30-terraform-azure/18-tfz-read-another-stacks-outputs` | Read another stack's outputs: terraform_remote_state |
| 8.8 | CR-196 | AWS | `29-terraform-aws/19-tfa-keep-secrets-out-state` | Keep secrets out of state: ephemeral values and write-only arguments |
| 8.8 | CR-197 | Azure | `30-terraform-azure/19-tfz-keep-secrets-out-state` | Keep secrets out of state: ephemeral values and write-only arguments |
| 9.1 | CR-198 | both (shared) | `27-terraform-shared/30-tf-workspaces` | Workspaces |
| 9.2 | CR-199 | AWS | `29-terraform-aws/20-tfa-several-environments-accounts` | Several environments and accounts |
| 9.2 | CR-200 | Azure | `30-terraform-azure/20-tfz-several-environments-accounts` | Several environments and accounts |
| 9.3 | CR-201 | both (shared) | `27-terraform-shared/31-tf-one-folder-per-environment` | One folder per environment |
| 10.1 | CR-204 | both (shared) | `27-terraform-shared/32-tf-modules-are-call-them` | What modules are and how to call them |
| 10.2 | CR-205 | AWS | `29-terraform-aws/21-tfa-use-registry-modules` | Use registry modules |
| 10.2 | CR-206 | Azure | `30-terraform-azure/21-tfz-use-registry-modules` | Use registry modules |
| 10.3 | CR-207 | AWS | `29-terraform-aws/22-tfa-write-own-network-module` | Write your own network module |
| 10.3 | CR-208 | Azure | `30-terraform-azure/22-tfz-write-own-network-module` | Write your own network module |
| 10.4 | CR-209 | both (shared) | `27-terraform-shared/33-tf-version-source-publish-modules` | Version, source and publish modules |
| 10.5 | CR-210 | AWS | `29-terraform-aws/23-tfa-compose-modules` | Compose modules: network, compute and data |
| 10.5 | CR-211 | Azure | `30-terraform-azure/23-tfz-compose-modules` | Compose modules: network, compute and data |
| 11.1 | CR-212 | AWS | `29-terraform-aws/24-tfa-project` | Project: a production-style network |
| 11.1 | CR-213 | Azure | `30-terraform-azure/24-tfz-project` | Project: a production-style network |
| 11.2 | CR-214 | AWS | `29-terraform-aws/25-tfa-project` | Project: virtual machines and a secure jump host |
| 11.2 | CR-215 | Azure | `30-terraform-azure/25-tfz-project` | Project: virtual machines and a secure jump host |
| 11.3 | CR-216 | AWS | `29-terraform-aws/26-tfa-project` | Project: firewall rules and a container registry with loops |
| 11.3 | CR-217 | Azure | `30-terraform-azure/26-tfz-project` | Project: firewall rules and a container registry with loops |
| 11.4 | CR-218 | AWS | `29-terraform-aws/27-tfa-project` | Project: a database with secrets done right |
| 11.4 | CR-219 | Azure | `30-terraform-azure/27-tfz-project` | Project: a database with secrets done right |
| 11.5 | CR-220 | AWS | `29-terraform-aws/28-tfa-project` | Project: a state backend module with replication |
| 11.5 | CR-221 | Azure | `30-terraform-azure/28-tfz-project` | Project: a state backend module with replication |
| 11.6 | CR-222 | AWS | `29-terraform-aws/29-tfa-project` | Project: TLS certificates and DNS |
| 11.6 | CR-223 | Azure | `30-terraform-azure/29-tfz-project` | Project: TLS certificates and DNS |
| 11.7 | CR-224 | AWS | `29-terraform-aws/30-tfa-project` | Project: Jenkins on the cloud with an agent |
| 11.7 | CR-225 | Azure | `30-terraform-azure/30-tfz-project` | Project: Jenkins on the cloud with an agent |
| 12.1 | CR-226 | both (shared) | `27-terraform-shared/34-tf-fmt-validate-tflint-before-every` | fmt, validate and TFLint before every commit |
| 12.2 | CR-227 | AWS | `29-terraform-aws/31-tfa-test-modules-terraform-test` | Test modules with terraform test |
| 12.2 | CR-228 | Azure | `30-terraform-azure/31-tfz-test-modules-terraform-test` | Test modules with terraform test |
| 12.3 | CR-229 | AWS | `29-terraform-aws/32-tfa-policy-as-code` | Policy as code: Checkov, OPA and Sentinel |
| 12.3 | CR-230 | Azure | `30-terraform-azure/32-tfz-policy-as-code` | Policy as code: Checkov, OPA and Sentinel |
| 13.1 | CR-231 | AWS | `29-terraform-aws/33-tfa-github-actions-oidc` | GitHub Actions with OIDC: plan on pull request, apply on approval |
| 13.1 | CR-232 | Azure | `30-terraform-azure/33-tfz-github-actions-oidc` | GitHub Actions with OIDC: plan on pull request, apply on approval |
| 13.2 | CR-233 | AWS | `29-terraform-aws/34-tfa-hcp-terraform` | HCP Terraform: remote runs, variable sets and dynamic credentials |
| 13.2 | CR-234 | Azure | `30-terraform-azure/34-tfz-hcp-terraform` | HCP Terraform: remote runs, variable sets and dynamic credentials |
| 13.3 | CR-235 | AWS | `29-terraform-aws/35-tfa-terraform-jenkins-pipelines` | Terraform in Jenkins pipelines |
| 13.3 | CR-236 | Azure | `30-terraform-azure/35-tfz-terraform-jenkins-pipelines` | Terraform in Jenkins pipelines |
| 13.4 | CR-237 | AWS | `29-terraform-aws/36-tfa-machine-images-packer` | Machine images with Packer |
| 13.4 | CR-238 | Azure | `30-terraform-azure/36-tfz-machine-images-packer` | Machine images with Packer |
| 13.5 | CR-239 | AWS | `29-terraform-aws/37-tfa-upgrade-terraform-providers-safely` | Upgrade Terraform and providers safely |
| 13.5 | CR-240 | Azure | `30-terraform-azure/37-tfz-upgrade-terraform-providers-safely` | Upgrade Terraform and providers safely |
| 13.6 | CR-241 | both (shared) | `27-terraform-shared/35-tf-opentofu` | OpenTofu: what changes and how to try it |
| 14.1 | CR-242 | both (shared) | `27-terraform-shared/36-tf-ai-drafts-terraform-verifies` | AI drafts, Terraform verifies: the rules of AI-assisted IaC |
| 14.2 | CR-243 | AWS | `29-terraform-aws/38-tfa-prompt-ai-write-hcl` | Prompt AI to write HCL: poor vs professional prompts |
| 14.2 | CR-244 | Azure | `30-terraform-azure/38-tfz-prompt-ai-write-hcl` | Prompt AI to write HCL: poor vs professional prompts |
| 14.3 | CR-245 | AWS | `29-terraform-aws/39-tfa-ai-explains-plans-errors-when` | AI explains plans and errors (and when it is wrong) |
| 14.3 | CR-246 | Azure | `30-terraform-azure/39-tfz-ai-explains-plans-errors-when` | AI explains plans and errors (and when it is wrong) |
| 14.4 | CR-247 | AWS | `29-terraform-aws/40-tfa-ai-writes-tests-refactors-modules` | AI writes tests and refactors modules with moved blocks |
| 14.4 | CR-248 | Azure | `30-terraform-azure/40-tfz-ai-writes-tests-refactors-modules` | AI writes tests and refactors modules with moved blocks |
| 14.5 | CR-249 | both (shared) | `27-terraform-shared/37-tf-terraform-mcp-server` | The Terraform MCP server: an agent that reads current docs |
| 14.6 | CR-250 | AWS | `29-terraform-aws/41-tfa-ai-review-pull-requests-plan` | AI review of a pull request's plan in GitHub Actions |
| 14.6 | CR-251 | Azure | `30-terraform-azure/41-tfz-ai-review-pull-requests-plan` | AI review of a pull request's plan in GitHub Actions |
| 14.7 | CR-252 | AWS | `29-terraform-aws/42-tfa-ai-generated-module-through-full-gate` | An AI-generated module through the full gate |
| 14.7 | CR-253 | Azure | `30-terraform-azure/42-tfz-ai-generated-module-through-full-gate` | An AI-generated module through the full gate |
| 15.1 | CR-254 | AWS | `29-terraform-aws/43-tfa-ai-platform-foundations-as-code` | AI platform foundations as code: model access, identities and logging |
| 15.1 | CR-255 | Azure | `30-terraform-azure/43-tfz-ai-platform-foundations-as-code` | AI platform foundations as code: model access, identities and logging |
| 15.2 | CR-256 | AWS | `29-terraform-aws/44-tfa-rag-stack-as-code` | A RAG stack as code |
| 15.2 | CR-257 | Azure | `30-terraform-azure/44-tfz-rag-stack-as-code` | A RAG stack as code |
| 15.3 | CR-258 | AWS | `29-terraform-aws/45-tfa-guardrails-as-code` | Guardrails as code |
| 15.3 | CR-259 | Azure | `30-terraform-azure/45-tfz-guardrails-as-code` | Guardrails as code |
| 15.3b | CR-1362 | AWS | `29-terraform-aws/45b-tfa-prompt-management-as-code` | Prompt management as code: versioned prompts in Amazon Bedrock (from the AIF-C01 16a Terraform scenes, rule 62) |
| 15.4 | CR-260 | AWS | `29-terraform-aws/46-tfa-agents-as-code` | Agents as code |
| 15.4 | CR-261 | Azure | `30-terraform-azure/46-tfz-agents-as-code` | Agents as code |
| 16.1 | CR-282 | both (shared) | `27-terraform-shared/38-tf-terragrunt-installing-terragrunt-1-x` | Why Terragrunt, and installing Terragrunt 1.x |
| 16.2 | CR-282 | both (shared) | `27-terraform-shared/39-tf-units-root-hcl-include-inputs-common-yaml` | Units, root.hcl, include, inputs and the common.yaml convention |
| 16.3 | CR-282 | both (shared) | `27-terraform-shared/40-tf-generate-blocks-terragrunt-cli` | Generate blocks and the Terragrunt CLI |
| 16.4 | CR-283 | AWS | `29-terraform-aws/47-tfa-generated-remote-state-native-locking` | Generated remote state with native locking |
| 16.4 | CR-284 | Azure | `30-terraform-azure/47-tfz-generated-remote-state-native-locking` | Generated remote state with native locking |
| 16.5 | CR-285 | both (shared) | `27-terraform-shared/41-tf-dependencies-mock-outputs-run-all` | Dependencies, mock outputs and run --all |
| 16.6 | CR-286 | AWS | `29-terraform-aws/48-tfa-live-layout` | The live layout: environments, accounts and subscriptions |
| 16.6 | CR-287 | Azure | `30-terraform-azure/48-tfz-live-layout` | The live layout: environments, accounts and subscriptions |
| 16.7 | CR-288 | both (shared) | `27-terraform-shared/42-tf-catalogs-stacks` | Catalogs and stacks |
| 16.8 | CR-289 | AWS | `29-terraform-aws/49-tfa-terragrunt-ci` | Terragrunt in CI: affected units and environment approvals |
| 16.8 | CR-290 | Azure | `30-terraform-azure/49-tfz-terragrunt-ci` | Terragrunt in CI: affected units and environment approvals |
| 16.9 | CR-294 | AWS | `29-terraform-aws/50-tfa-ai-review-terragrunt-change` | AI review of a Terragrunt change: the dependent-units blast radius |
| 16.9 | CR-295 | Azure | `30-terraform-azure/50-tfz-ai-review-terragrunt-change` | AI review of a Terragrunt change: the dependent-units blast radius |
| 16.10 | CR-291 | AWS | `29-terraform-aws/51-tfa-day-2-terragrunt` | Day-2 with Terragrunt: drift, upgrades and safe destroy |
| 16.10 | CR-292 | Azure | `30-terraform-azure/51-tfz-day-2-terragrunt` | Day-2 with Terragrunt: drift, upgrades and safe destroy |
| 17.1 | CR-262 | AWS | `29-terraform-aws/52-tfa-managed-kubernetes-control-plane-module` | A managed Kubernetes control plane module |
| 17.1 | CR-263 | Azure | `30-terraform-azure/52-tfz-managed-kubernetes-control-plane-module` | A managed Kubernetes control plane module |
| 17.2 | CR-264 | AWS | `29-terraform-aws/53-tfa-node-groups` | Node groups: simple, blue-green and spot |
| 17.2 | CR-265 | Azure | `30-terraform-azure/53-tfz-node-groups` | Node groups: simple, blue-green and spot |
| 17.3 | CR-266 | AWS | `29-terraform-aws/54-tfa-serverless-mixed-capacity` | Serverless and mixed capacity |
| 17.3 | CR-267 | Azure | `30-terraform-azure/54-tfz-serverless-mixed-capacity` | Serverless and mixed capacity |
| 17.4 | CR-268 | AWS | `29-terraform-aws/55-tfa-cluster-access` | Cluster access: identities and RBAC |
| 17.4 | CR-269 | Azure | `30-terraform-azure/55-tfz-cluster-access` | Cluster access: identities and RBAC |
| 17.5 | CR-270 | AWS | `29-terraform-aws/56-tfa-cluster-add-ons-terraform-helm` | Cluster add-ons with Terraform and Helm |
| 17.5 | CR-271 | Azure | `30-terraform-azure/56-tfz-cluster-add-ons-terraform-helm` | Cluster add-ons with Terraform and Helm |
| 18.1 | CR-272 | AWS | `29-terraform-aws/57-tfa-capstone-design` | Capstone design: environments, state, modules and pipeline |
| 18.1 | CR-273 | Azure | `30-terraform-azure/57-tfz-capstone-design` | Capstone design: environments, state, modules and pipeline |
| 18.2 | CR-274 | AWS | `29-terraform-aws/58-tfa-build-modules-environments` | Build the modules and environments |
| 18.2 | CR-275 | Azure | `30-terraform-azure/58-tfz-build-modules-environments` | Build the modules and environments |
| 18.3 | CR-276 | AWS | `29-terraform-aws/59-tfa-pipeline` | The pipeline: OIDC, tests, policy, AI review and approval |
| 18.3 | CR-277 | Azure | `30-terraform-azure/59-tfz-pipeline` | The pipeline: OIDC, tests, policy, AI review and approval |
| 18.4 | CR-278 | AWS | `29-terraform-aws/60-tfa-operate` | Operate it: drift, promotion and destroy |
| 18.4 | CR-279 | Azure | `30-terraform-azure/60-tfz-operate` | Operate it: drift, promotion and destroy |
| 18.5 | CR-280 | AWS | `29-terraform-aws/61-tfa-course-wrap-up-final-assessment-learn` | Course wrap-up, final assessment and what to learn next |
| 18.5 | CR-281 | Azure | `30-terraform-azure/61-tfz-course-wrap-up-final-assessment-learn` | Course wrap-up, final assessment and what to learn next |
