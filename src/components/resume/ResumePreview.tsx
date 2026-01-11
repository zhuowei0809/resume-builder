import { forwardRef } from 'react'
import type { ResumeData } from '../../types/resume'
import { SKILL_LEVEL_LABELS } from '../../types/resume'
import './ResumePreview.css'

interface ResumePreviewProps {
    data: ResumeData
}

/**
 * 格式化日期显示
 */
function formatDate(dateStr: string): string {
    if (!dateStr) return '至今'
    const [year, month] = dateStr.split('-')
    return `${year}年${month}月`
}

/**
 * 简历预览组件
 * 根据用户输入实时渲染简历，支持打印导出
 */
export const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(
    ({ data }, ref) => {
        const { personalInfo, workExperience, projectExperience, education, skills } = data

        // 判断是否有内容
        const hasContent = personalInfo.name ||
            workExperience.length > 0 ||
            projectExperience.length > 0 ||
            education.length > 0 ||
            skills.length > 0

        if (!hasContent) {
            return (
                <div className="resume-paper resume-empty-state" ref={ref}>
                    <div className="resume-empty">
                        <div className="resume-empty-icon">📄</div>
                        <h3>简历预览</h3>
                        <p>在左侧填写您的信息，这里将实时显示简历效果</p>
                    </div>
                </div>
            )
        }

        return (
            <div className="resume-paper" ref={ref}>
                {/* 个人信息头部 - 使用左右布局 */}
                {personalInfo.name && (
                    <header className="resume-header">
                        <div className="header-layout">
                            {/* 照片区域 */}
                            {personalInfo.photo && (
                                <div className="header-photo">
                                    <img src={personalInfo.photo} alt="头像" className="resume-photo" />
                                </div>
                            )}

                            {/* 信息区域 */}
                            <div className={`header-info ${personalInfo.photo ? 'has-photo' : ''}`}>
                                <h1 className="resume-name">{personalInfo.name}</h1>
                                <div className="resume-contact">
                                    {personalInfo.email && (
                                        <span className="contact-item">
                                            <span className="contact-icon">✉️</span>
                                            {personalInfo.email}
                                        </span>
                                    )}
                                    {personalInfo.phone && (
                                        <span className="contact-item">
                                            <span className="contact-icon">📱</span>
                                            {personalInfo.phone}
                                        </span>
                                    )}
                                    {personalInfo.address && (
                                        <span className="contact-item">
                                            <span className="contact-icon">📍</span>
                                            {personalInfo.address}
                                        </span>
                                    )}
                                </div>
                                {personalInfo.summary && (
                                    <p className="resume-summary">{personalInfo.summary}</p>
                                )}
                            </div>
                        </div>
                    </header>
                )}

                {/* 工作经历 */}
                {workExperience.length > 0 && workExperience.some(w => w.company) && (
                    <section className="resume-section">
                        <h2 className="section-title">
                            <span className="section-icon">💼</span>
                            工作经历
                        </h2>
                        <div className="section-content">
                            {workExperience.filter(w => w.company).map(work => (
                                <div key={work.id} className="experience-item">
                                    <div className="experience-header">
                                        <div className="experience-main">
                                            <h3 className="experience-company">{work.company}</h3>
                                            {work.position && (
                                                <span className="experience-position">{work.position}</span>
                                            )}
                                        </div>
                                        <span className="experience-date">
                                            {formatDate(work.startDate)} - {formatDate(work.endDate)}
                                        </span>
                                    </div>
                                    {work.description && (
                                        <p className="experience-desc">{work.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 项目经验 */}
                {projectExperience.length > 0 && projectExperience.some(p => p.projectName) && (
                    <section className="resume-section">
                        <h2 className="section-title">
                            <span className="section-icon">🚀</span>
                            项目经验
                        </h2>
                        <div className="section-content">
                            {projectExperience.filter(p => p.projectName).map(project => (
                                <div key={project.id} className="experience-item">
                                    <div className="experience-header">
                                        <div className="experience-main">
                                            <h3 className="experience-company">{project.projectName}</h3>
                                            {project.role && (
                                                <span className="experience-position">{project.role}</span>
                                            )}
                                        </div>
                                        <span className="experience-date">
                                            {formatDate(project.startDate)} - {formatDate(project.endDate)}
                                        </span>
                                    </div>
                                    {project.techStack && (
                                        <div className="project-tech">
                                            <span className="tech-label">技术栈：</span>
                                            {project.techStack}
                                        </div>
                                    )}
                                    {project.description && (
                                        <p className="experience-desc">{project.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 教育背景 */}
                {education.length > 0 && education.some(e => e.school) && (
                    <section className="resume-section">
                        <h2 className="section-title">
                            <span className="section-icon">🎓</span>
                            教育背景
                        </h2>
                        <div className="section-content">
                            {education.filter(e => e.school).map(edu => (
                                <div key={edu.id} className="experience-item">
                                    <div className="experience-header">
                                        <div className="experience-main">
                                            <h3 className="experience-company">{edu.school}</h3>
                                            <span className="experience-position">
                                                {edu.degree && `${edu.degree} · `}{edu.major}
                                            </span>
                                        </div>
                                        <span className="experience-date">
                                            {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 技能 */}
                {skills.length > 0 && skills.some(s => s.name) && (
                    <section className="resume-section">
                        <h2 className="section-title">
                            <span className="section-icon">⚡</span>
                            技能特长
                        </h2>
                        <div className="skills-list">
                            {skills.filter(s => s.name).map(skill => (
                                <span key={skill.id} className="skill-tag">
                                    {skill.name}
                                    <span className="skill-level-badge">
                                        {SKILL_LEVEL_LABELS[skill.level]}
                                    </span>
                                </span>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        )
    }
)

ResumePreview.displayName = 'ResumePreview'
