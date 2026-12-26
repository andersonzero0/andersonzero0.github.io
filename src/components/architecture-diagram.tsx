import {
  Activity,
  ArrowRight,
  Cpu,
  Database,
  FileSearch,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  MessageSquare,
  Radio,
  Server,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";

interface FlowNode {
  label: string;
  sublabel?: string;
  icon: "server" | "queue" | "stream" | "storage" | "query" | "db" | "lock" | "msg" | "cache" | "code" | "api" | "globe" | "shield" | "layers" | "cpu";
}

function NodeIcon({ icon, size = 18 }: { icon: FlowNode["icon"]; size?: number }) {
  const props = { size, strokeWidth: 1.5 };
  switch (icon) {
    case "server":
      return <Server {...props} />;
    case "queue":
      return <Layers {...props} />;
    case "stream":
      return <Zap {...props} />;
    case "storage":
      return <HardDrive {...props} />;
    case "query":
      return <FileSearch {...props} />;
    case "db":
      return <Database {...props} />;
    case "lock":
      return <ShieldCheck {...props} />;
    case "msg":
      return <MessageSquare {...props} />;
    case "cache":
      return <Radio {...props} />;
    case "code":
      return <GitBranch {...props} />;
    case "api":
      return <Workflow {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "shield":
      return <Activity {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    default:
      return <Layers {...props} />;
  }
}

const PROJECT_FLOWS: Record<string, FlowNode[]> = {
  "audit-pipeline": [
    { label: "4 Services", sublabel: "HTTP · Entity · DB", icon: "server" },
    { label: "SQS FIFO", sublabel: "ordered queue", icon: "queue" },
    { label: "Firehose", sublabel: "Kinesis stream", icon: "stream" },
    { label: "Amazon S3", sublabel: "partitioned", icon: "storage" },
    { label: "Athena", sublabel: "SQL · ~15m MTTR", icon: "query" },
  ],
  "wal-replication": [
    { label: "~30 DBs", sublabel: "PostgreSQL", icon: "db" },
    { label: "WAL", sublabel: "pgoutput", icon: "stream" },
    { label: "Leader", sublabel: "election lock", icon: "lock" },
    { label: "DynamoDB", sublabel: "SSM registry", icon: "storage" },
    { label: "Audit", sublabel: "compliance", icon: "shield" },
  ],
  "tenant-propagation": [
    { label: "Admin API", sublabel: "8 entities", icon: "api" },
    { label: "AWS SQS", sublabel: "async fan-out", icon: "queue" },
    { label: "Workers", sublabel: "idempotent", icon: "cpu" },
    { label: "DynamoDB", sublabel: "execution log", icon: "db" },
    { label: "30+ Tenants", sublabel: "2h → min", icon: "globe" },
  ],
  "migration-orchestrator": [
    { label: "70+ Tables", sublabel: "schema map", icon: "db" },
    { label: "Dep Graph", sublabel: "FK topo-sort", icon: "code" },
    { label: "Runner", sublabel: "batched ops", icon: "cpu" },
    { label: "Checks", sublabel: "integrity", icon: "lock" },
    { label: "v2 Schema", sublabel: "-40m / cycle", icon: "server" },
  ],
  "realtime-chat": [
    { label: "Clients", sublabel: "1000s conns", icon: "globe" },
    { label: "Socket.io", sublabel: "WS cluster", icon: "msg" },
    { label: "Redis", sublabel: "Pub/Sub sync", icon: "cache" },
    { label: "Kafka", sublabel: "async bus", icon: "stream" },
    { label: "MongoDB", sublabel: "Prisma ORM", icon: "db" },
  ],
  "we-stand-qualitare": [
    { label: "Angular", sublabel: "Web client", icon: "globe" },
    { label: "NestJS", sublabel: "REST API", icon: "api" },
    { label: "7+ Modules", sublabel: "domain core", icon: "layers" },
    { label: "TypeORM", sublabel: "repository", icon: "code" },
    { label: "PostgreSQL", sublabel: "relational", icon: "db" },
  ],
};

interface ArchitectureDiagramProps {
  projectId: string;
  compact?: boolean;
}

export function ArchitectureDiagram({
  projectId,
  compact = false,
}: ArchitectureDiagramProps) {
  const nodes = PROJECT_FLOWS[projectId] ?? PROJECT_FLOWS["audit-pipeline"];

  if (compact) {
    return (
      <div className="flex h-full w-full flex-col justify-center p-4">
        <div className="grid grid-cols-2 gap-2.5">
          {nodes.slice(0, 4).map((node) => (
            <div
              key={node.label}
              className="flex flex-col items-center justify-center gap-1.5 rounded-md border border-hairline bg-paper px-2 py-2.5 text-center"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-surface text-ink">
                <NodeIcon icon={node.icon} size={14} />
              </div>
              <span className="w-full font-mono text-[10px] font-medium leading-tight text-ink">
                {node.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex min-w-[540px] items-center justify-between gap-2 py-2">
        {nodes.map((node, idx) => (
          <div key={node.label} className="flex flex-1 items-center gap-2">
            <div className="flex flex-1 flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-hairline-strong bg-paper text-ink transition-colors hover:border-ochre hover:text-ochre">
                <NodeIcon icon={node.icon} size={20} />
              </div>
              <div className="space-y-0.5">
                <div className="font-mono text-[11px] font-medium text-ink">
                  {node.label}
                </div>
                {node.sublabel && (
                  <div className="font-mono text-[9.5px] text-ink-soft">
                    {node.sublabel}
                  </div>
                )}
              </div>
            </div>
            {idx < nodes.length - 1 && (
              <div className="mb-7 flex items-center text-ink-soft" aria-hidden="true">
                <span className="h-px w-4 bg-hairline-strong sm:w-6" />
                <ArrowRight size={13} className="-ml-1.5" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
