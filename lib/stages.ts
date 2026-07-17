import { PhaseDef, Template } from "./types";

const slug = (name: string) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "app";

export function buildPhases(appName: string, template: Template): PhaseDef[] {
  const s = slug(appName);

  return [
    {
      id: "phase-3",
      number: 3,
      name: "Cloud Infrastructure & Operations",
      tagline: "Containerize the app, put it on the cluster, and switch on observability.",
      color: "amber",
      steps: [
        {
          id: "dockerize",
          label: "Build container image",
          logs: [
            `$ docker build -t hauzral-registry/${s}:v1.0 .`,
            `writing Dockerfile for "${appName}" (${template})`,
            "resolving base image ... node:20-alpine",
            "installing dependencies",
            "setting environment variables, resource limits, health checks",
            `tagging image ${s}:v1.0`,
            `pushing to Hauzral Container Registry`,
            "✓ image pushed",
          ],
        },
        {
          id: "k8s-deploy",
          label: "Deploy to Kubernetes cluster",
          logs: [
            "$ kubectl apply -f deployment.yaml",
            `scheduling "${appName}" onto production cluster`,
            "node-1 ✓  node-2 ✓  node-3 ✓",
            "readiness probe passed",
            "enabling self-healing (auto-restart on crash)",
            "enabling autoscaling: min 2 / max 10 containers",
            "✓ deployment healthy",
          ],
        },
        {
          id: "observability",
          label: "Wire up monitoring, logging & alerts",
          logs: [
            "connecting Prometheus metrics collector",
            "connecting Grafana dashboard",
            "streaming logs to Loki",
            "rule: CPU > 90% → scale + notify",
            "rule: service unreachable → restart + notify admin",
            "✓ observability online",
          ],
        },
        {
          id: "data-security",
          label: "Configure backups & security",
          logs: [
            "scheduling daily encrypted backup at 02:00",
            "provisioning TLS certificate",
            "applying firewall rules and private networking",
            "configuring RBAC: Super Admin → Platform Engineer → Developer → Client",
            "✓ backups & security configured",
          ],
        },
      ],
    },
    {
      id: "phase-4",
      number: 4,
      name: "AI Operations & Intelligent Automation",
      tagline: "Attach the AI agent that watches, predicts, and fixes.",
      color: "teal",
      steps: [
        {
          id: "ai-monitor",
          label: "Attach AI monitoring agent",
          logs: [
            `registering "${appName}" with the AI Operations Agent`,
            "subscribing to metrics, logs, and API traces",
            "baseline behaviour learned",
            "✓ AI monitoring active",
          ],
        },
        {
          id: "ai-predict",
          label: "Run predictive failure analysis",
          logs: [
            "analyzing query latency trend",
            "analyzing disk growth trend",
            "analyzing error rate trend",
            "no failure predicted in the next 48 hours",
            "✓ prediction model attached",
          ],
        },
        {
          id: "ai-review",
          label: "AI code & deployment review",
          logs: [
            "scanning latest build for security issues",
            "checking rate limiting, token expiration, password policy",
            "checking dependency versions",
            "no blocking issues found",
            "✓ deployment approved by AI review",
          ],
        },
      ],
    },
    {
      id: "phase-5",
      number: 5,
      name: "Multi-Tenant SaaS Platform",
      tagline: "Give the app tenancy, billing, and a customer-facing portal.",
      color: "violet",
      steps: [
        {
          id: "tenant",
          label: "Provision tenant & isolate data",
          logs: [
            `creating organization record for "${appName}"`,
            "provisioning isolated schema and storage bucket",
            "assigning roles: Owner → Administrator → Staff",
            "✓ tenant isolated",
          ],
        },
        {
          id: "billing",
          label: "Attach subscription & billing",
          logs: [
            "connecting M-Pesa Daraja API",
            "connecting card payment gateway",
            "generating first invoice template",
            "✓ billing connected",
          ],
        },
        {
          id: "portal",
          label: "Publish customer dashboard",
          logs: [
            "building customer portal",
            "adding usage analytics widgets",
            "adding support ticket & AI support chat",
            "✓ customer portal published",
          ],
        },
      ],
    },
    {
      id: "phase-6",
      number: 6,
      name: "Enterprise Architecture & Global Scale",
      tagline: "Put it behind the API gateway and roll it out globally.",
      color: "rose",
      steps: [
        {
          id: "gateway",
          label: "Register with API gateway",
          logs: [
            `$ POST /api/v2/services  { "name": "${s}" }`,
            "attaching authentication & rate limiting",
            "enabling request logging and caching",
            "✓ registered on gateway",
          ],
        },
        {
          id: "regions",
          label: "Deploy across regions",
          logs: [
            "replicating cluster to Africa (Nairobi)",
            "replicating cluster to Europe (Frankfurt)",
            "replicating cluster to North America (Ohio)",
            "configuring global load balancer + automatic failover",
            "✓ multi-region rollout complete",
          ],
        },
        {
          id: "golive",
          label: "Go live",
          logs: [
            "running final health checks",
            "instance 1 ✓  instance 2 ✓  instance 3 ✓",
            `"${appName}" is now live`,
            "✓ go-live complete",
          ],
        },
      ],
    },
  ];
}

export const TEMPLATES: Template[] = [
  "School Management System",
  "Pharmacy POS",
  "Hospital Management System",
  "AI Legal Assistant",
  "Inventory Management",
  "Custom Application",
];
