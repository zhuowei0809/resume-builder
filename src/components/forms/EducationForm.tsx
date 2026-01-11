import type { Education } from '../../types/resume'
import './FormStyles.css'

interface EducationFormProps {
    data: Education[]
    onAdd: () => void
    onUpdate: (id: string, data: Partial<Education>) => void
    onRemove: (id: string) => void
}

/**
 * 教育背景表单
 * 支持动态添加/删除教育经历
 */
export function EducationForm({ data, onAdd, onUpdate, onRemove }: EducationFormProps) {
    return (
        <div className="form-section">
            <div className="form-section-header">
                <h3 className="form-section-title">
                    <span className="form-section-icon">🎓</span>
                    教育背景
                </h3>
                <button type="button" className="btn-add" onClick={onAdd}>
                    + 添加
                </button>
            </div>

            {data.length === 0 ? (
                <p className="form-empty-hint">点击"添加"按钮添加教育背景</p>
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
                                    <label className="form-label">学校名称</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="学校名称"
                                        value={item.school}
                                        onChange={e => onUpdate(item.id, { school: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">学位</label>
                                    <select
                                        className="form-select"
                                        value={item.degree}
                                        onChange={e => onUpdate(item.id, { degree: e.target.value })}
                                    >
                                        <option value="">请选择</option>
                                        <option value="高中">高中</option>
                                        <option value="大专">大专</option>
                                        <option value="本科">本科</option>
                                        <option value="硕士">硕士</option>
                                        <option value="博士">博士</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">专业</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="专业名称"
                                        value={item.major}
                                        onChange={e => onUpdate(item.id, { major: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">入学时间</label>
                                    <input
                                        type="month"
                                        className="form-input"
                                        value={item.startDate}
                                        onChange={e => onUpdate(item.id, { startDate: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">毕业时间</label>
                                    <input
                                        type="month"
                                        className="form-input"
                                        value={item.endDate}
                                        onChange={e => onUpdate(item.id, { endDate: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
