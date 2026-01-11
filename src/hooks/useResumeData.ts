import { useState, useCallback } from 'react'
import type {
    ResumeData,
    PersonalInfo,
    WorkExperience,
    ProjectExperience,
    Education,
    Skill
} from '../types/resume'

/**
 * 生成唯一 ID
 */
const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

/**
 * 简历数据管理 Hook
 * 统一管理所有表单数据状态，提供更新方法给各表单组件
 */
export function useResumeData() {
    const [resumeData, setResumeData] = useState<ResumeData>({
        personalInfo: {
            name: '',
            email: '',
            phone: '',
            address: '',
            summary: '',
            photo: ''
        },
        workExperience: [],
        projectExperience: [],
        education: [],
        skills: []
    })

    // 更新个人信息
    const updatePersonalInfo = useCallback((info: Partial<PersonalInfo>) => {
        setResumeData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, ...info }
        }))
    }, [])

    // 工作经历操作
    const addWorkExperience = useCallback(() => {
        const newWork: WorkExperience = {
            id: generateId(),
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            description: ''
        }
        setResumeData(prev => ({
            ...prev,
            workExperience: [...prev.workExperience, newWork]
        }))
    }, [])

    const updateWorkExperience = useCallback((id: string, data: Partial<WorkExperience>) => {
        setResumeData(prev => ({
            ...prev,
            workExperience: prev.workExperience.map(item =>
                item.id === id ? { ...item, ...data } : item
            )
        }))
    }, [])

    const removeWorkExperience = useCallback((id: string) => {
        setResumeData(prev => ({
            ...prev,
            workExperience: prev.workExperience.filter(item => item.id !== id)
        }))
    }, [])

    // 项目经验操作
    const addProjectExperience = useCallback(() => {
        const newProject: ProjectExperience = {
            id: generateId(),
            projectName: '',
            role: '',
            startDate: '',
            endDate: '',
            description: '',
            techStack: ''
        }
        setResumeData(prev => ({
            ...prev,
            projectExperience: [...prev.projectExperience, newProject]
        }))
    }, [])

    const updateProjectExperience = useCallback((id: string, data: Partial<ProjectExperience>) => {
        setResumeData(prev => ({
            ...prev,
            projectExperience: prev.projectExperience.map(item =>
                item.id === id ? { ...item, ...data } : item
            )
        }))
    }, [])

    const removeProjectExperience = useCallback((id: string) => {
        setResumeData(prev => ({
            ...prev,
            projectExperience: prev.projectExperience.filter(item => item.id !== id)
        }))
    }, [])

    // 教育背景操作
    const addEducation = useCallback(() => {
        const newEdu: Education = {
            id: generateId(),
            school: '',
            degree: '',
            major: '',
            startDate: '',
            endDate: ''
        }
        setResumeData(prev => ({
            ...prev,
            education: [...prev.education, newEdu]
        }))
    }, [])

    const updateEducation = useCallback((id: string, data: Partial<Education>) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.map(item =>
                item.id === id ? { ...item, ...data } : item
            )
        }))
    }, [])

    const removeEducation = useCallback((id: string) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.filter(item => item.id !== id)
        }))
    }, [])

    // 技能操作
    const addSkill = useCallback(() => {
        const newSkill: Skill = {
            id: generateId(),
            name: '',
            level: 'intermediate'
        }
        setResumeData(prev => ({
            ...prev,
            skills: [...prev.skills, newSkill]
        }))
    }, [])

    const updateSkill = useCallback((id: string, data: Partial<Skill>) => {
        setResumeData(prev => ({
            ...prev,
            skills: prev.skills.map(item =>
                item.id === id ? { ...item, ...data } : item
            )
        }))
    }, [])

    const removeSkill = useCallback((id: string) => {
        setResumeData(prev => ({
            ...prev,
            skills: prev.skills.filter(item => item.id !== id)
        }))
    }, [])

    return {
        resumeData,
        updatePersonalInfo,
        addWorkExperience,
        updateWorkExperience,
        removeWorkExperience,
        addProjectExperience,
        updateProjectExperience,
        removeProjectExperience,
        addEducation,
        updateEducation,
        removeEducation,
        addSkill,
        updateSkill,
        removeSkill,
        setAllData: setResumeData
    }
}
