import { useRef } from 'react'
import type { PersonalInfo } from '../../types/resume'
import './FormStyles.css'

interface PersonalInfoFormProps {
    data: PersonalInfo
    onChange: (data: Partial<PersonalInfo>) => void
}

/**
 * 个人基本信息输入表单
 * 包含姓名、邮箱、电话、地址、个人简介和头像上传
 */
export function PersonalInfoForm({ data, onChange }: PersonalInfoFormProps) {
    const fileInputRef = useRef<HTMLInputElement>(null)

    /**
     * 处理照片上传
     * 将图片转换为 Base64 存储，确保 PDF 导出时可用
     */
    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        // 限制文件大小（2MB）
        if (file.size > 2 * 1024 * 1024) {
            alert('图片大小不能超过 2MB')
            return
        }

        const reader = new FileReader()
        reader.onload = (event) => {
            const result = event.target?.result as string
            onChange({ photo: result })
        }
        reader.readAsDataURL(file)
    }

    /** 删除已上传的照片 */
    const handleRemovePhoto = () => {
        onChange({ photo: '' })
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    return (
        <div className="form-section">
            <h3 className="form-section-title">
                <span className="form-section-icon">👤</span>
                个人信息
            </h3>

            {/* 照片上传区域 */}
            <div className="photo-upload-container">
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="photo-input-hidden"
                    onChange={handlePhotoUpload}
                />
                <div
                    className={`photo-upload-area ${data.photo ? 'has-photo' : ''}`}
                    onClick={() => fileInputRef.current?.click()}
                >
                    {data.photo ? (
                        <img src={data.photo} alt="头像预览" className="photo-preview" />
                    ) : (
                        <div className="photo-placeholder">
                            <span className="photo-icon">📷</span>
                            <span className="photo-hint">上传照片</span>
                        </div>
                    )}
                </div>
                {data.photo && (
                    <button
                        type="button"
                        className="btn-remove-photo"
                        onClick={(e) => {
                            e.stopPropagation()
                            handleRemovePhoto()
                        }}
                    >
                        删除照片
                    </button>
                )}
            </div>

            <div className="form-grid">
                <div className="form-group">
                    <label className="form-label">姓名</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="请输入您的姓名"
                        value={data.name}
                        onChange={e => onChange({ name: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">电子邮箱</label>
                    <input
                        type="email"
                        className="form-input"
                        placeholder="example@email.com"
                        value={data.email}
                        onChange={e => onChange({ email: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">电话</label>
                    <input
                        type="tel"
                        className="form-input"
                        placeholder="请输入联系电话"
                        value={data.phone}
                        onChange={e => onChange({ phone: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">地址</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="城市/地区"
                        value={data.address}
                        onChange={e => onChange({ address: e.target.value })}
                    />
                </div>
            </div>

            <div className="form-group form-group-full">
                <label className="form-label">个人简介</label>
                <textarea
                    className="form-textarea"
                    placeholder="简述您的职业目标或个人特点..."
                    rows={3}
                    value={data.summary}
                    onChange={e => onChange({ summary: e.target.value })}
                />
            </div>
        </div>
    )
}
