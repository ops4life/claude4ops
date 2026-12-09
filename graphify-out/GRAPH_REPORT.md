# Graph Report - claude4ops  (2026-12-09)

## Corpus Check
- 69 files · ~45,215 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 7, .css 1)

## Summary
- 752 nodes · 721 edges · 73 communities (51 shown, 22 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9a5235d8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- with
- with
- dependabot-auto-merge.yml
- Plan Analysis Workflow
- Release Process
- Contributing to claude4ops
- Step 4 — Install
- Define SLO/SLI Command
- with
- steps
- Validation Workflow
- Apply Workflow
- claude4ops — DevOps Superpowers for Everyone
- Cost Analysis Output Format
- test-update-plugin-version.js
- Step 4: Generate Target Configs
- Postmortem Template
- Deployment Workflow
- CHANGELOG.md
- Key Features
- Alert Categories
- hooks
- Review Steps
- Ship Command - Full CI/CD Pipeline
- MCP Server Setup - Real Infrastructure API Access
- Diagnostic Workflow
- updates
- hooks
- Deployment Strategies
- Pipeline Design Workflow
- claude4ops Update
- Docling: Convert Reference Files Before Implementation
- repo-setup
- [1.12.0](https://github.com/ops4life/claude4ops/compare/v1.11.3...v1.12.0) (2026-06-05)
- dev-setup.sh
- Technical Standards
- bug_report.md
- feature_request.md
- [1.14.0](https://github.com/ops4life/claude4ops/compare/v1.13.2...v1.14.0) (2026-06-05)
- [1.16.0](https://github.com/ops4life/claude4ops/compare/v1.15.2...v1.16.0) (2026-11-23)
- Development Workflow
- Project Overview
- Git
- Git
- [1.15.0](https://github.com/ops4life/claude4ops/compare/v1.14.1...v1.15.0) (2026-06-05)
- [1.20.0](https://github.com/ops4life/claude4ops/compare/v1.19.1...v1.20.0) (2026-12-09)
- [1.8.0](https://github.com/ops4life/claude4ops/compare/v1.7.1...v1.8.0) (2026-05-20)
- 1.0.0 (2025-11-09)
- [1.9.0](https://github.com/ops4life/claude4ops/compare/v1.8.0...v1.9.0) (2026-05-20)
- Superpowers Workflow
- make_bar
- pages.yaml
- [1.13.0](https://github.com/ops4life/claude4ops/compare/v1.12.0...v1.13.0) (2026-06-05)
- [1.19.0](https://github.com/ops4life/claude4ops/compare/v1.18.0...v1.19.0) (2026-11-23)
- [1.21.0](https://github.com/ops4life/claude4ops/compare/v1.20.0...v1.21.0) (2026-12-09)
- [1.10.0](https://github.com/ops4life/claude4ops/compare/v1.9.0...v1.10.0) (2026-06-05)
- [1.6.0](https://github.com/ops4life/claude4ops/compare/v1.5.0...v1.6.0) (2026-05-20)
- [1.7.0](https://github.com/ops4life/claude4ops/compare/v1.6.0...v1.7.0) (2026-05-20)
- hello.md
- audit-bash.sh script
- auto-lint.sh script
- block-prod.sh script
- pre-commit.sh
- slack-notify.sh script
- validate-commands.sh
- with
- [1.18.0](https://github.com/ops4life/claude4ops/compare/v1.17.0...v1.18.0) (2026-11-23)

## God Nodes (most connected - your core abstractions)
1. `Validation Workflow` - 11 edges
2. `hooks` - 11 edges
3. `Release Process` - 11 edges
4. `Contributing to claude4ops` - 11 edges
5. `Postmortem Template` - 10 edges
6. `hooks` - 10 edges
7. `MCP Server Setup - Real Infrastructure API Access` - 10 edges
8. `Apply Workflow` - 9 edges
9. `repo-setup` - 9 edges
10. `with` - 8 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (73 total, 22 thin omitted)

### Community 0 - "with"
Cohesion: 0.07
Nodes (37): GITHUB_TOKEN, jobs, pre-commit, release-dry-run, shellcheck, test-js, validate-commands, name (+29 more)

### Community 1 - "with"
Cohesion: 0.07
Nodes (26): GITHUB_TOKEN, jobs, release, name, on, push, workflow_dispatch, permissions (+18 more)

### Community 2 - "dependabot-auto-merge.yml"
Cohesion: 0.08
Nodes (24): concurrency, cancel-in-progress, group, default, description, type, dry-run, jobs (+16 more)

### Community 3 - "Plan Analysis Workflow"
Cohesion: 0.08
Nodes (23): 1. High-Risk Changes, 1. Parse Plan Output, 2. Risk Assessment, 2. Security Assessment, 3. Cost Impact, 3. Security Analysis, 4. Cost Impact Analysis, 4. Resource Changes by Category (+15 more)

### Community 4 - "Release Process"
Cohesion: 0.08
Nodes (24): Automatic Process (Recommended), Best Practices, Changelog Format, CI/CD Pipeline Details, Commit Format, Commit Types and Version Bumps, Conventional Commits, Examples (+16 more)

### Community 5 - "Contributing to claude4ops"
Cohesion: 0.09
Nodes (17): graphify, Best Practices, Command Structure, Commit Format, Contributing to claude4ops, Project Structure, Pull Request Process, Questions (+9 more)

### Community 6 - "Step 4 — Install"
Cohesion: 0.09
Nodes (21): audit-bash (PostToolUse — logs all Bash commands), auto-lint (Stop — formats files Claude touched after each turn), AWS, block-prod (PreToolUse — blocks prod-targeting commands), Caveman, claude4ops Install, GitHub, Kubernetes (+13 more)

### Community 7 - "Define SLO/SLI Command"
Cohesion: 0.09
Nodes (21): 1. Availability SLI (Uptime), 2. Latency SLI (Performance), 3. Quality SLI (Correctness), 4. Durability SLI (Data Protection), Batch Processing, Best Practices, Data Storage, Define SLO/SLI Command (+13 more)

### Community 8 - "with"
Cohesion: 0.09
Nodes (21): runs-on, steps, jobs, autoupdate, name, on, schedule, workflow_dispatch (+13 more)

### Community 9 - "steps"
Cohesion: 0.10
Nodes (19): SKIP, jobs, pre-commit, name, on, pull_request, workflow_dispatch, permissions (+11 more)

### Community 10 - "Validation Workflow"
Cohesion: 0.11
Nodes (18): 10. Automated Validation Tools, 1. Syntax Validation, 2. Security Validation, 3. Resource Configuration Validation, 4. High Availability Configuration, 5. Health Check Configuration, 6. Label and Annotation Standards, 7. Service and Networking Validation (+10 more)

### Community 11 - "Apply Workflow"
Cohesion: 0.11
Nodes (18): 1. Pre-Apply Validation, 2. Pre-Apply Backups, 3. Execute Apply with Safety Measures, 4. Monitor Apply Progress, 5. Post-Apply Verification, 6. Handle Apply Failures, 7. Rollback Procedures, 8. Post-Apply Tasks (+10 more)

### Community 12 - "claude4ops — DevOps Superpowers for Everyone"
Cohesion: 0.11
Nodes (19): Architecture & Components, CI/CD, claude4ops — DevOps Superpowers for Everyone, Commands, Common Workflows, Contributing, From Local Source, Incident Management (+11 more)

### Community 13 - "Cost Analysis Output Format"
Cohesion: 0.11
Nodes (17): 1. Resource Inventory and Current Costs, 2. Cost Breakdown by Category, 3. Cost Optimization Opportunities, 4. Multi-Cloud Cost Comparison, 5. Cost Allocation and Tagging, 6. Continuous Cost Monitoring, Best Practices, Cloud Cost Analysis and Optimization Command (+9 more)

### Community 14 - "test-update-plugin-version.js"
Cohesion: 0.12
Nodes (10): fs, path, pluginJsonPath, assert, { execSync }, fs, original, path (+2 more)

### Community 15 - "Step 4: Generate Target Configs"
Cohesion: 0.12
Nodes (16): Anthropic SDK → Target SDK, CLAUDE.md → Target Config, Convert Claude Code Workflows to Other AI Tools, Hook Mappings, Notes, Step 1: Detect Claude Artifacts, Step 2: Identify Target Tool, Step 3: Fetch Current Docs via context7 (+8 more)

### Community 16 - "Postmortem Template"
Cohesion: 0.13
Nodes (14): Action Items, Appendices, Incident Postmortem Command, Incident Summary, Lessons Learned, Metrics and Impact, Postmortem Best Practices, Postmortem Principles (+6 more)

### Community 17 - "Deployment Workflow"
Cohesion: 0.13
Nodes (14): 1. Pre-Deployment Validation, 2. Deployment Strategy, 3. Execute Deployment, 4. Post-Deployment Validation, 5. Rollback Plan, Best Practices, Commands Reference, Deployment Checklist (+6 more)

### Community 18 - "CHANGELOG.md"
Cohesion: 0.12
Nodes (15): [1.11.0](https://github.com/ops4life/claude4ops/compare/v1.10.0...v1.11.0) (2026-06-05), [1.17.0](https://github.com/ops4life/claude4ops/compare/v1.16.0...v1.17.0) (2026-11-23), [1.1.0](https://github.com/ops4life/claude4ops/compare/v1.0.0...v1.1.0) (2026-05-20), [1.2.0](https://github.com/ops4life/claude4ops/compare/v1.1.0...v1.2.0) (2026-05-20), [1.3.0](https://github.com/ops4life/claude4ops/compare/v1.2.0...v1.3.0) (2026-05-20), [1.4.0](https://github.com/ops4life/claude4ops/compare/v1.3.0...v1.4.0) (2026-05-20), [1.5.0](https://github.com/ops4life/claude4ops/compare/v1.4.0...v1.5.0) (2026-05-20), Changelog (+7 more)

### Community 19 - "Key Features"
Cohesion: 0.14
Nodes (13): Agentic Pipelines, Command Organization, Command Structure, Command Usage, Guided Workflows, Hooks & Guardrails, Key Features, Multi-Cloud Support (+5 more)

### Community 20 - "Alert Categories"
Cohesion: 0.14
Nodes (13): 1. Availability Alerts (Uptime), 2. Latency Alerts (Performance), 3. Error Rate Alerts, 4. Saturation Alerts (Resource Utilization), 5. Database Alerts, 6. Application-Specific Alerts, Alert Categories, Alert Configuration Best Practices (+5 more)

### Community 21 - "hooks"
Cohesion: 0.14
Nodes (13): always_run, args, entry, exclude, id, language, name, pass_filenames (+5 more)

### Community 22 - "Review Steps"
Cohesion: 0.15
Nodes (12): Best Practices, Output Format, PR Review - DevOps Focused, Requirements, Review Steps, Step 1 - Get the Diff, Step 2 - Terraform Changes, Step 3 - Dockerfile / Container Changes (+4 more)

### Community 23 - "Ship Command - Full CI/CD Pipeline"
Cohesion: 0.15
Nodes (12): Best Practices, Headless / CI Mode, Pipeline Steps, Requirements, Safety Rules, Ship Command - Full CI/CD Pipeline, Step 1 - Safety Checks, Step 2 - Static Analysis (+4 more)

### Community 24 - "MCP Server Setup - Real Infrastructure API Access"
Cohesion: 0.15
Nodes (12): AWS MCP: Common Use Cases, Best Practices, Combine With PreToolUse Hooks, Configure `.claude/settings.json`, GitHub MCP: Common Use Cases, Kubernetes MCP: Common Use Cases, MCP Server Setup - Real Infrastructure API Access, Prerequisites (+4 more)

### Community 25 - "Diagnostic Workflow"
Cohesion: 0.15
Nodes (12): 1. Initial Assessment, 2. Pod-Specific Troubleshooting, 3. Service-Specific Troubleshooting, 4. Network Troubleshooting, 5. Node and Cluster Health, 6. Configuration and RBAC Issues, Best Practices, Diagnostic Output Format (+4 more)

### Community 26 - "updates"
Cohesion: 0.17
Nodes (11): include, prefix, interval, updates, commit-message, directory, labels, open-pull-requests-limit (+3 more)

### Community 27 - "hooks"
Cohesion: 0.13
Nodes (14): always_run, args, entry, exclude, files, id, language, name (+6 more)

### Community 28 - "Deployment Strategies"
Cohesion: 0.18
Nodes (10): 1. Rolling Deployment (Default), 2. Blue/Green Deployment, 3. Canary Deployment, 4. Recreate Deployment, 5. Feature Flags / Dark Launch, Best Practices, Deployment Strategies, Deployment Strategy Decision Matrix (+2 more)

### Community 29 - "Pipeline Design Workflow"
Cohesion: 0.20
Nodes (9): 1. Pipeline Architecture, 2. GitHub Actions Pipeline, 3. GitLab CI Pipeline, 4. Jenkins Pipeline, 5. Pipeline Best Practices, Best Practices, CI/CD Pipeline Creation Command, Pipeline Design Workflow (+1 more)

### Community 30 - "claude4ops Update"
Cohesion: 0.20
Nodes (9): claude4ops Update, Hook scripts, Rules, Skills, Statusline script, Step 1 — Find Plugin Source, Step 2 — Detect Platform, Step 3 — Resync Scripts (+1 more)

### Community 31 - "Docling: Convert Reference Files Before Implementation"
Cohesion: 0.20
Nodes (9): Docling: Convert Reference Files Before Implementation, Example, Fallback: Docker script, How to Convert, Image-based PDFs (blank pages / no embedded text), Notes, Primary: Python CLI (preferred), Reading the Output (+1 more)

### Community 32 - "repo-setup"
Cohesion: 0.20
Nodes (9): 0. Inspect first, 0b. Ensure tools are installed, 1. graphify, 2. pre-commit, 3. Optional extras (offer; add only when asked or clearly useful), 4. Commit (never AI attribution lines), Known gotchas, repo-setup (+1 more)

### Community 33 - "[1.12.0](https://github.com/ops4life/claude4ops/compare/v1.11.3...v1.12.0) (2026-06-05)"
Cohesion: 0.25
Nodes (8): [1.11.1](https://github.com/ops4life/claude4ops/compare/v1.11.0...v1.11.1) (2026-06-05), [1.11.2](https://github.com/ops4life/claude4ops/compare/v1.11.1...v1.11.2) (2026-06-05), [1.11.3](https://github.com/ops4life/claude4ops/compare/v1.11.2...v1.11.3) (2026-06-05), [1.12.0](https://github.com/ops4life/claude4ops/compare/v1.11.3...v1.12.0) (2026-06-05), Bug Fixes, Bug Fixes, Bug Fixes, Features

### Community 34 - "dev-setup.sh"
Cohesion: 0.61
Nodes (7): check_tool(), detect_os(), fail(), install_pkg(), ok(), dev-setup.sh script, warn()

### Community 35 - "Technical Standards"
Cohesion: 0.29
Nodes (6): Infrastructure as Code, Observability, Release Process, Reliability, Security, Technical Standards

### Community 36 - "bug_report.md"
Cohesion: 0.29
Nodes (6): Additional context, Command, Environment, Steps to reproduce, What happened, What you expected

### Community 37 - "feature_request.md"
Cohesion: 0.29
Nodes (6): Additional context, Are you willing to contribute this?, Category, Cloud providers, Proposed command or change, What workflow are you trying to automate?

### Community 38 - "[1.14.0](https://github.com/ops4life/claude4ops/compare/v1.13.2...v1.14.0) (2026-06-05)"
Cohesion: 0.33
Nodes (6): [1.13.1](https://github.com/ops4life/claude4ops/compare/v1.13.0...v1.13.1) (2026-06-05), [1.13.2](https://github.com/ops4life/claude4ops/compare/v1.13.1...v1.13.2) (2026-06-05), [1.14.0](https://github.com/ops4life/claude4ops/compare/v1.13.2...v1.14.0) (2026-06-05), Bug Fixes, Bug Fixes, Features

### Community 39 - "[1.16.0](https://github.com/ops4life/claude4ops/compare/v1.15.2...v1.16.0) (2026-11-23)"
Cohesion: 0.33
Nodes (6): [1.15.1](https://github.com/ops4life/claude4ops/compare/v1.15.0...v1.15.1) (2026-06-05), [1.15.2](https://github.com/ops4life/claude4ops/compare/v1.15.1...v1.15.2) (2026-10-26), [1.16.0](https://github.com/ops4life/claude4ops/compare/v1.15.2...v1.16.0) (2026-11-23), Bug Fixes, Bug Fixes, Features

### Community 40 - "Development Workflow"
Cohesion: 0.40
Nodes (4): Adding New Commands, Command Design Principles, Development Workflow, Extending Categories

### Community 41 - "Project Overview"
Cohesion: 0.40
Nodes (4): Plugin Metadata, Project Overview, Repository Structure, Resources

### Community 42 - "Git"
Cohesion: 0.40
Nodes (4): After merging a PR, Commit messages, Git, Pushing

### Community 43 - "Git"
Cohesion: 0.40
Nodes (4): After merging a PR, Commit messages, Git, Pushing

### Community 44 - "[1.15.0](https://github.com/ops4life/claude4ops/compare/v1.14.1...v1.15.0) (2026-06-05)"
Cohesion: 0.50
Nodes (4): [1.14.1](https://github.com/ops4life/claude4ops/compare/v1.14.0...v1.14.1) (2026-06-05), [1.15.0](https://github.com/ops4life/claude4ops/compare/v1.14.1...v1.15.0) (2026-06-05), Bug Fixes, Features

### Community 45 - "[1.20.0](https://github.com/ops4life/claude4ops/compare/v1.19.1...v1.20.0) (2026-12-09)"
Cohesion: 0.50
Nodes (4): [1.19.1](https://github.com/ops4life/claude4ops/compare/v1.19.0...v1.19.1) (2026-11-23), [1.20.0](https://github.com/ops4life/claude4ops/compare/v1.19.1...v1.20.0) (2026-12-09), Bug Fixes, Features

### Community 46 - "[1.8.0](https://github.com/ops4life/claude4ops/compare/v1.7.1...v1.8.0) (2026-05-20)"
Cohesion: 0.50
Nodes (4): [1.7.1](https://github.com/ops4life/claude4ops/compare/v1.7.0...v1.7.1) (2026-05-20), [1.8.0](https://github.com/ops4life/claude4ops/compare/v1.7.1...v1.8.0) (2026-05-20), Bug Fixes, Features

### Community 47 - "1.0.0 (2025-11-09)"
Cohesion: 0.67
Nodes (3): 1.0.0 (2025-11-09), Bug Fixes, Features

### Community 48 - "[1.9.0](https://github.com/ops4life/claude4ops/compare/v1.8.0...v1.9.0) (2026-05-20)"
Cohesion: 0.67
Nodes (3): [1.9.0](https://github.com/ops4life/claude4ops/compare/v1.8.0...v1.9.0) (2026-05-20), Bug Fixes, Features

### Community 51 - "pages.yaml"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+17 more)

### Community 71 - "with"
Cohesion: 0.09
Nodes (21): runs-on, steps, jobs, autoupdate, name, on, schedule, workflow_dispatch (+13 more)

## Knowledge Gaps
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Release Process` connect `Release Process` to `Contributing to claude4ops`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Why does `claude4ops — DevOps Superpowers for Everyone` connect `claude4ops — DevOps Superpowers for Everyone` to `Contributing to claude4ops`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._
- **Should `dependabot-auto-merge.yml` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `Plan Analysis Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Should `Release Process` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._