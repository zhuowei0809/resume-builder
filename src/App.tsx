import { useRef, useEffect, useState } from 'react'
import html2pdf from 'html2pdf.js'
import { useResumeData } from './hooks/useResumeData'
import { PersonalInfoForm } from './components/forms/PersonalInfoForm'
import { WorkExperienceForm } from './components/forms/WorkExperienceForm'
import { ProjectExperienceForm } from './components/forms/ProjectExperienceForm'
import { EducationForm } from './components/forms/EducationForm'
import { SkillsForm } from './components/forms/SkillsForm'
import { ResumePreview } from './components/resume/ResumePreview'
import { Auth } from './components/auth/Auth'
import { supabase } from './lib/supabase'
import type { User } from '@supabase/supabase-js'
import './App.css'

/**
 * 简历生成器主应用
 * 左侧表单编辑，右侧实时预览，支持 PDF 下载
 */
function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const resumeRef = useRef<HTMLDivElement>(null)

  const {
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
    removeSkill
  } = useResumeData()

  // 检查登录状态
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  // 获取 IP 地址并记录日志
  const logUsage = async () => {
    if (!user) return

    try {
      // 获取 IP
      const ipRes = await fetch('https://api.ipify.org?format=json')
      const ipData = await ipRes.json()

      // 插入日志
      const { error } = await supabase
        .from('resume_usage_logs')
        .insert({
          user_id: user.id,
          ip_address: ipData.ip,
          created_at: new Date().toISOString()
        })

      if (error) {
        console.error('Logging error:', error)
      }
    } catch (err) {
      console.error('Failed to log usage:', err)
    }
  }

  // PDF 下载功能 - 直接生成并下载 PDF 文件
  const handleDownloadPDF = async () => {
    const element = resumeRef.current
    if (!element) {
      console.error('简历预览元素未找到')
      return
    }

    // 记录使用日志
    await logUsage()

    const fileName = resumeData.personalInfo.name
      ? `${resumeData.personalInfo.name}的简历.pdf`
      : '我的简历.pdf'

    const opt = {
      margin: 10,
      filename: fileName,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: false
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait' as const
      }
    }

    html2pdf().set(opt).from(element).save()
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>加载中...</div>
  }

  if (!user) {
    return <Auth />
  }

  return (
    <div className="app">
      {/* 顶部导航栏 */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">📝</span>
            <h1>简历生成器</h1>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: '#666' }}>{user.email}</span>
            <button
              className="btn-download"
              onClick={handleDownloadPDF}
            >
              <span className="btn-icon">📥</span>
              下载 PDF
            </button>
            <button
              onClick={handleSignOut}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                background: 'white',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              退出
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区域 */}
      <main className="app-main">
        {/* 左侧表单区域 */}
        <aside className="form-panel">
          <div className="form-container">
            <PersonalInfoForm
              data={resumeData.personalInfo}
              onChange={updatePersonalInfo}
            />

            <WorkExperienceForm
              data={resumeData.workExperience}
              onAdd={addWorkExperience}
              onUpdate={updateWorkExperience}
              onRemove={removeWorkExperience}
            />

            <ProjectExperienceForm
              data={resumeData.projectExperience}
              onAdd={addProjectExperience}
              onUpdate={updateProjectExperience}
              onRemove={removeProjectExperience}
            />

            <EducationForm
              data={resumeData.education}
              onAdd={addEducation}
              onUpdate={updateEducation}
              onRemove={removeEducation}
            />

            <SkillsForm
              data={resumeData.skills}
              onAdd={addSkill}
              onUpdate={updateSkill}
              onRemove={removeSkill}
            />
          </div>
        </aside>

        {/* 右侧预览区域 */}
        <section className="preview-panel">
          <div className="preview-container">
            <ResumePreview ref={resumeRef} data={resumeData} />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
