
export interface Attribute {
  name: string;
  value: number; // 1-20 scale usually
  max: number;
}

export interface Position {
  x: number; // 0-100
  y: number; // 0-100
}

export interface ScheduleItem {
  time: number; // 0.0 to 24.0 (e.g. 14.5 = 2:30 PM)
  locationKey: string;
  activity: string;
  activity_zh: string;
}

export interface HostState {
  id: string;
  name: string;
  name_zh?: string; // Added for Chinese localization
  role: string; // e.g., "Sheriff", "Bartender", "Damsel"
  role_zh?: string;
  loop_status: 'Active' | 'Paused' | 'Breach' | 'Analysis' | 'Malfunction';
  narrative_loop: string;
  narrative_loop_zh?: string;
  schedule?: ScheduleItem[];
  cornerstone_memory: string;
  cornerstone_memory_zh?: string;
  attributes: Attribute[];
  cognitive_divergence: number; // 0.0 to 1.0
  image_url?: string;
  
  // Spatial Data
  position: Position;
  target_position?: Position;
  current_location_label?: string;
  current_location_key?: string; // Added for logic checks
  last_interaction_time?: number;
}

export interface NarrativePreset {
  text: string;
  locationKey: string | null; // null means triggerable anywhere (Wilderness/Mind)
}

export interface SimulationLog {
  id: string;
  timestamp: string;
  type: 'SYSTEM' | 'NARRATIVE' | 'ERROR' | 'ANALYSIS' | 'MOVEMENT';
  message: string;
  debug_prompt?: string; // Added to record the prompt
}

export interface InteractionResult {
  dialogue_script: Array<{ speaker: string; line: string }>;
  outcome_summary: string;
  attribute_changes: Array<{ hostId: string; attributeName: string; delta: number }>;
  divergence_delta: number;
  debug_prompt?: string;
}

export interface AgentDecision {
  action: 'MOVE' | 'IDLE' | 'INTERACT';
  target_location?: string; // key of location
  target_host_id?: string;
  reasoning: string;
  debug_prompt?: string;
}

// Narrative Tree Types
export interface SkillCheck {
  attribute: AttributeKeys;
  difficulty: number; // 1-20
}

export interface DialogueEnding {
  type: 'AWAKENING' | 'DEATH' | 'LOOP_RESET';
  quote_en: string;
  quote_zh: string;
}

export interface DialogueOption {
  text_en: string;
  text_zh: string;
  nextNodeId: string;
  skillCheck?: SkillCheck;
  effect?: {
    divergenceDelta?: number;
    attributeChanges?: { attr: AttributeKeys, val: number }[];
    teleport?: string; // KEY of MAP_LOCATIONS to instantly move the host
  };
}

export interface DialogueNode {
  id: string;
  speaker: string; // "Dolores", "Narrator", or Attribute name like "Self Preservation"
  text_en: string;
  text_zh: string;
  options: DialogueOption[];
  ending?: DialogueEnding; // If present, triggers the cinematic modal
}

export interface DialogueTree {
  id: string;
  title_en: string;
  title_zh: string;
  locationKey: string | null;
  nodes: Record<string, DialogueNode>;
  startNodeId: string;
}


// Pre-defined attribute keys
export enum AttributeKeys {
  BULK_APPERCEPTION = "Bulk Apperception",
  CANDOR = "Candor",
  VIVACITY = "Vivacity",
  COORDINATION = "Coordination",
  MEEKNESS = "Meekness",
  HUMILITY = "Humility",
  CRUELTY = "Cruelty",
  SELF_PRESERVATION = "Self Preservation",
  PATIENCE = "Patience",
  DECISIVENESS = "Decisiveness",
  IMAGINATION = "Imagination",
  CURIOSITY = "Curiosity",
  AGGRESSION = "Aggression",
  LOYALTY = "Loyalty",
  EMPATHY = "Empathy",
  COURAGE = "Courage",
  LEADERSHIP = "Leadership",
  CHARISMA = "Charisma",
  WIT = "Wit",
  SENSITIVITY = "Sensitivity"
}
