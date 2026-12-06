export type ModuleId = 'A' | 'B' | 'C' | 'D';
export type ModuleStatus = 'available' | 'in-progress' | 'planned';
export type DataStatus = 'TEXTBOOK' | 'EMPIRICAL' | 'ASSUMED' | 'CALCULATED' | 'UNVERIFIED';

export interface LessonUnit {
  id: string;
  title: string;
  subtitle: string;
  status: ModuleStatus;
  /** Các loại dữ liệu/nội dung xuất hiện trong bài, dùng cho nhãn nguồn. */
  dataStatus: DataStatus[];
  /** Ghi chú ngắn về phạm vi và giới hạn của dữ liệu trong bài. */
  dataNote: string;
}

export interface LearningStep {
  title: string;
  prompt: string;
  hint: string;
  knowledge: string;
}

export interface ModuleDefinition {
  id: ModuleId;
  title: string;
  subtitle: string;
  description: string;
  status: ModuleStatus;
  units: LessonUnit[];
}

export interface SavedAttempt {
  id: string;
  moduleId: ModuleId;
  unitId: string;
  createdAt: string;
  answers: Record<number, string>;
  curriculumVersion?: string;
}

/** Dấu tác động lên một loài: có lợi, bất lợi hoặc không bị ảnh hưởng rõ. */
export type InteractionSign = '+' | '−' | '0';

export type InteractionKey =
  | 'mutual'
  | 'cooperation'
  | 'commensal'
  | 'competition'
  | 'parasitism'
  | 'predation'
  | 'amensal';

export type InteractionGroup = 'support' | 'antagonistic';

export interface InteractionInfo {
  key: InteractionKey;
  name: string;
  /** Dấu theo đúng thứ tự: [tác động lên loài 1, tác động lên loài 2]. */
  signs: [InteractionSign, InteractionSign];
  group: InteractionGroup;
  summary: string;
  example: string;
  /** Mức độ gắn bó định tính 0–3; chỉ áp dụng cho quan hệ hỗ trợ. */
  binding?: 0 | 1 | 2 | 3;
  bindingLabel?: string;
}

export interface SignScenario {
  id: string;
  scenario: string;
  species: [string, string];
  answer: InteractionKey;
  explanation: string;
}

export type TrophicRole = 'producer' | 'consumer' | 'decomposer';

export interface FoodWebNode {
  id: string;
  label: string;
  emoji: string;
  role: TrophicRole;
  /** Bậc dinh dưỡng khái quát trong sơ đồ: 1 = sản xuất. */
  trophic: 1 | 2 | 3 | 4;
  note: string;
}

export interface FoodWebEdge {
  /** Sinh vật làm thức ăn. */
  from: string;
  /** Sinh vật tiêu thụ. Mũi tên luôn hướng từ from đến to. */
  to: string;
}

export type ImpactDirection = 'up' | 'down' | 'uncertain' | 'none';

export interface WebImpact {
  nodeId: string;
  direction: ImpactDirection;
  direct: boolean;
  reason: string;
}

export type EcosystemFocus = 'environment' | 'producers' | 'consumers' | 'decomposers';

export interface FocusDetail {
  label: string;
  tag: string;
  detail: string;
  question: string;
}

export interface PhaseOption {
  id: string;
  label: string;
  summary: string;
  changes: string[];
}

export interface PhaseControl {
  label: string;
  note: string;
  options: PhaseOption[];
}

export interface EcosystemProfile {
  id: string;
  name: string;
  location: string;
  icon: string;
  focus: Record<EcosystemFocus, FocusDetail>;
  phase?: PhaseControl;
  /** Trạng thái dữ liệu của phần mô tả khái quát. */
  dataStatus: DataStatus;
  dataNote: string;
}
