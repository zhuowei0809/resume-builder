import type { Skill } from '../../types/resume'
import { SKILL_LEVEL_LABELS } from '../../types/resume'
import './FormStyles.css'

interface SkillsFormProps {
    data: Skill[]
    onAdd: () => void
    onUpdate: (id: string, data: Partial<Skill>) => void
    onRemove: (id: string) => void
}

/**
 * 技能表单
 * 支持动态添加/删除技能，包含熟练程度选择
 */
export function SkillsForm({ data, onAdd, onUpdate, onRemove }: SkillsFormProps) {
    return (
        <div className="form-section">
            <div className="form-section-header">
                <h3 className="form-section-title">
                    <span className="form-section-icon">⚡</span>
                    技能特长
                </h3>
                <button type="button" className="btn-add" onClick={onAdd}>
                    + 添加
                </button>
            </div>

            {data.length === 0 ? (
                <p className="form-empty-hint">点击"添加"按钮添加您的技能</p>
            ) : (
                <div className="skills-grid">
                    {data.map(item => (
                        <div key={item.id} className="skill-item">
                            <input
                                type="text"
                                className="form-input skill-input"
                                placeholder="技能名称"
                                value={item.name}
                                onChange={e => onUpdate(item.id, { name: e.target.value })}
                            />
                            <select
                                className="form-select skill-level"
                                value={item.level}
                                onChange={e => onUpdate(item.id, { level: e.target.value as Skill['level'] })}
                            >
                                {Object.entries(SKILL_LEVEL_LABELS).map(([value, label]) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                            <button
                                type="button"
                                className="btn-remove-small"
                                onClick={() => onRemove(item.id)}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
