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
 * 左侧表单编辑，右侧实时预览，支持 PDF 下载，支持自动保存
 */
function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error' | null>(null)
  const [lastSavedTime, setLastSavedTime] = useState<Date | null>(null)
  const [resumeId, setResumeId] = useState<string | null>(null)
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
    removeSkill,
    setAllData
  } = useResumeData()

  // 使用 Ref 追踪最新数据，供定时器使用
  const resumeDataRef = useRef(resumeData)
  const resumeIdRef = useRef<string | null>(null)

  useEffect(() => {
    resumeDataRef.current = resumeData
  }, [resumeData])

  useEffect(() => {
    resumeIdRef.current = resumeId
  }, [resumeId])

  // 1. 检查登录状态并加载数据
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchLatestResume(session.user.id)
      } else {
        setLoading(false)
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchLatestResume(session.user.id)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  // 2. 加载用户最新的简历数据
  const fetchLatestResume = async (userId: string) => {
    try {
      const { data } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false })
        .limit(1)
        .single()

      if (data) {
        setResumeId(data.id)
        if (data.content && Object.keys(data.content).length > 0) {
          setAllData(data.content as any)
        }
        setLastSavedTime(new Date(data.updated_at))
        setSaveStatus('saved')
      }
    } catch (error) {
      // expected for new users
    } finally {
      setLoading(false)
    }
  }

  // 核心保存功能
  const saveResumeToCloud = async () => {
    if (!user) return

    setSaveStatus('saving')
    try {
      const currentData = resumeDataRef.current
      const currentId = resumeIdRef.current

      const payload = {
        user_id: user.id,
        content: currentData,
        title: currentData.personalInfo.name ? `${currentData.personalInfo.name}的简历` : '我的简历',
        updated_at: new Date().toISOString()
      }

      let newId = currentId

      if (currentId) {
        // 更新现有简历
        const { error } = await supabase
          .from('resumes')
          .update(payload)
          .eq('id', currentId)
        if (error) throw error
      } else {
        // 创建新简历
        const { data, error } = await supabase
          .from('resumes')
          .insert(payload)
          .select()
          .single()

        if (error) throw error
        if (data) {
          setResumeId(data.id)
          newId = data.id
        }
      }

      setLastSavedTime(new Date())
      setSaveStatus('saved')
      console.log('Auto-saved successfully')
    } catch (err) {
      console.error('Auto-save failed:', err)
      setSaveStatus('error')
    }
  }

  // 3. 自动保存逻辑：每 60 秒执行一次保存
  useEffect(() => {
    if (!user || loading) return

    const intervalId = setInterval(() => {
      saveResumeToCloud()
    }, 60 * 1000) // 1分钟

    // 同时监听页面关闭，尝试保存
    const handleBeforeUnload = () => {
      saveResumeToCloud()
    }
    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      clearInterval(intervalId)
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [user, loading])

  // 获取 IP 地址并记录日志
  const logUsage = async () => {
    if (!user) return
    try {
      const ipRes = await fetch('https://api.ipify.org?format=json')
      const ipData = await ipRes.json()
      await supabase.from('resume_usage_logs').insert({
        user_id: user.id,
        ip_address: ipData.ip,
        created_at: new Date().toISOString()
      })
    } catch (err) {
      console.error('Failed to log usage:', err)
    }
  }

  // PDF 下载功能
  const handleDownloadPDF = async () => {
    const element = resumeRef.current
    if (!element) return

    // 下载前先保存一次
    await saveResumeToCloud()
    // 记录日志
    await logUsage()

    const fileName = resumeData.personalInfo.name
      ? `${resumeData.personalInfo.name}的简历.pdf`
      : '我的简历.pdf'

    const opt = {
      margin: 10,
      filename: fileName,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
    }

    html2pdf().set(opt).from(element).save()
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setResumeId(null)
    window.location.reload()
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
            {/* 保存状态提示 */}
            <div style={{ display: 'flex', flexDirection: 'column', marginLeft: '15px' }}>
              {saveStatus && (
                <span style={{
                  fontSize: '0.75rem',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  backgroundColor: saveStatus === 'error' ? '#fee2e2' : '#f3f4f6',
                  color: saveStatus === 'error' ? '#ef4444' : saveStatus === 'saving' ? '#6b7280' : '#10b981',
                  fontWeight: 500
                }}>
                  {saveStatus === 'saving' && '☁️ 正在保存...'}
                  {saveStatus === 'saved' && '✅ 已同步云端'}
                  {saveStatus === 'error' && '❌ 保存失败'}
                </span>
              )}
              {lastSavedTime && saveStatus === 'saved' && (
                <span style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '2px' }}>
                  上次保存: {lastSavedTime.toLocaleTimeString()}
                </span>
              )}
            </div>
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
