
export enum ForensicMode {
  PHYSICAL = 'PHYSICAL',
  VISUAL = 'VISUAL',
  LIVE = 'LIVE'
}

export interface AgentDebate {
  prosecutor: string;
  defender: string;
  judge: string;
  verdict: string;
  confidence: number;
}

export interface OriginNode {
  id: string;
  platform: string;
  timestamp: string;
  trustScore: number;
  location?: string;
}

export interface ForensicReport {
  truthScore: number;
  logicalFallacies: Array<{ text: string; type: string }>;
  references: Array<{ title: string; url: string; source: string }>;
  chainOfCustody: OriginNode[];
  metadata: {
    artifactDetected: boolean;
    c2paStatus: string;
    sunAngleMatch: boolean;
  };
}

export interface ScanState {
  isScanning: boolean;
  progress: number;
  mode: ForensicMode;
  input: string | File | null;
  report: ForensicReport | null;
  debate: AgentDebate | null;
}
