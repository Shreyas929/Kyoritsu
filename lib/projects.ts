export type ProjectStatus = "running" | "sleeping" | "maintenance"

export interface Project {
  id: number
  titleEn: string
  titleJa: string
  descEn: string
  descJa: string
  status: ProjectStatus
  icon: "zap" | "terminal" | "shield" | "cable"
  url: string
}

export const projects: Project[] = [
  {
    id: 1,
    titleEn: "High Voltage Specification",
    titleJa: "高圧仕様解析",
    descEn:
      "AI-based system for extracting specifications from high-voltage equipment documents.",
    descJa: "高圧機器仕様書から情報を抽出するAIシステム",
    status: "running",
    icon: "zap",
    url: "https://huggingface.co/spaces/KyoritsuNMAMIT/high_voltage_spec",
  },
  {
    id: 2,
    titleEn: "Terminal Specification Verification",
    titleJa: "端子仕様検証",
    descEn: "Automated extraction and verification of terminal specifications.",
    descJa: "端子仕様の自動抽出・検証システム",
    status: "running",
    icon: "terminal",
    url: "https://huggingface.co/spaces/KyoritsuNMAMIT/terminal_spec_verification",
  },
  {
    id: 3,
    titleEn: "Breaker Specification",
    titleJa: "ブレーカー仕様解析",
    descEn:
      "Extracts breaker specifications from images and compares them with load requirements.",
    descJa: "画像からブレーカー仕様を抽出し、負荷条件と比較するシステム",
    status: "running",
    icon: "shield",
    url: "https://huggingface.co/spaces/KyoritsuNMAMIT/Breaker_Spec_verification",
  },
  {
    id: 4,
    titleEn: "Wire Verification",
    titleJa: "電線検証",
    descEn:
      "AI-based system for verifying wire specifications against engineering documents.",
    descJa: "仕様書に基づき電線の規格を検証するAIシステム",
    status: "running",
    icon: "cable",
    url: "https://huggingface.co/spaces/KyoritsuNMAMIT/Wire_Verification",
  },
]
