/**
 * 简历数据类型定义
 * 定义所有简历相关的 TypeScript 接口
 */

/** 个人基本信息 */
export interface PersonalInfo {
  name: string
  email: string
  phone: string
  address: string
  summary: string
  photo: string  // Base64 编码的照片数据
}

/** 工作经历 */
export interface WorkExperience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
}

/** 项目经验 */
export interface ProjectExperience {
  id: string
  projectName: string
  role: string
  startDate: string
  endDate: string
  description: string
  techStack: string
}

/** 教育背景 */
export interface Education {
  id: string
  school: string
  degree: string
  major: string
  startDate: string
  endDate: string
}

/** 技能 */
export interface Skill {
  id: string
  name: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

/** 完整简历数据 */
export interface ResumeData {
  personalInfo: PersonalInfo
  workExperience: WorkExperience[]
  projectExperience: ProjectExperience[]
  education: Education[]
  skills: Skill[]
}

/** 技能等级显示映射 */
export const SKILL_LEVEL_LABELS: Record<Skill['level'], string> = {
  beginner: '入门',
  intermediate: '熟练',
  advanced: '精通',
  expert: '专家'
}
