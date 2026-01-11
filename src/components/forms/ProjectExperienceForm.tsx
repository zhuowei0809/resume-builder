import type { ProjectExperience } from '../../types/resume'
import './FormStyles.css'

interface ProjectExperienceFormProps {
    data: ProjectExperience[]
    onAdd: () => void
    onUpdate: (id: string, data: Partial<ProjectExperience>) => void
    onRemove: (id: string) => void
}

/**
 * 项目经验表单
 * 支持动态添加/删除项目经历条目
 */
export function ProjectExperienceForm({ data, onAdd, onUpdate, onRemove }: ProjectExperienceFormProps) {
    return (
        <div className="form-section">
            <div className="form-section-header">
                <h3 className="form-section-title">
                    <span className="form-section-icon">🚀</span>
                    项目经验
                </h3>
                <button type="button" className="btn-add" onClick={onAdd}>
                    + 添加
                </button>
            </div>

            {data.length === 0 ? (
                <p className="form-empty-hint">点击"添加"按钮添加项目经验</p>
            ) : (
                <div className="form-items">
                    {data.map((item, index) => (
                        <div key={item.id} className="form-item">
                            <div className="form-item-header">
                                <span className="form-item-index">#{index + 1}</span>
                                <button
                                    type="button"
                                    className="btn-remove"
                                    onClick={() => onRemove(item.id)}
                                >
                                    删除
                                </button>
                            </div>

                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">项目名称</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="项目名称"
                                        value={item.projectName}
                                        onChange={e => onUpdate(item.id, { projectName: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">担任角色</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="如：前端开发、项目负责人"
                                        value={item.role}
                                        onChange={e => onUpdate(item.id, { role: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">开始时间</label>
                                    <input
                                        type="month"
                                        className="form-input"
                                        value={item.startDate}
                                        onChange={e => onUpdate(item.id, { startDate: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">结束时间</label>
                                    <input
                                        type="month"
                                        className="form-input"
                                        value={item.endDate}
                                        onChange={e => onUpdate(item.id, { endDate: e.target.value })}
                                        placeholder="至今"
                                    />
                                </div>
                            </div>

                            <div className="form-group form-group-full">
                                <label className="form-label">技术栈</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="React, TypeScript, Node.js..."
                                    value={item.techStack}
                                    onChange={e => onUpdate(item.id, { techStack: e.target.value })}
                                />
                            </div>

                            <div className="form-group form-group-full">
                                <label className="form-label">项目描述</label>
                                <textarea
                                    className="form-textarea"
                                    placeholder="描述项目背景、您的贡献和成果..."
                                    rows={3}
                                    value={item.description}
                                    onChange={e => onUpdate(item.id, { description: e.target.value })}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
