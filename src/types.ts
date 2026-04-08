export type Language = 'en' | 'zh-TW';

export type GrowthStage = 'seedling' | 'rooting' | 'budding' | 'blooming';

export interface AgentState {
  id: number;
  name: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  output: string;
  prompt: string;
  model: string;
}

export interface SubmissionData {
  projectName: string;
  deviceDescription: string;
  proCode?: string;
  regulationNumber?: string;
  entities: any[];
  jsonOutput?: any;
  finalReport?: string;
  summary?: string;
  guidance?: string;
  sampleReport?: string;
}

export interface PainterStyle {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  fontSans: string;
  fontSerif: string;
  cssVars: Record<string, string>;
}
