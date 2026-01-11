import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export function Auth() {
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLogin, setIsLogin] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const translateError = (errorMsg: string) => {
        if (errorMsg.includes('Email not confirmed')) return '邮箱未验证，请查收邮件并点击确认链接'
        if (errorMsg.includes('Invalid login credentials')) return '邮箱或密码错误'
        if (errorMsg.includes('User already registered')) return '该邮箱已被注册'
        return errorMsg
    }

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                })
                if (error) throw error
            } else {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        // 重要：指定验证后的跳转地址为当前页面
                        emailRedirectTo: window.location.origin
                    }
                })
                if (error) throw error
                alert('注册确认邮件已发送！\n\n【⚠️ 开发环境特别提示】\n由于当前运行在本地 (localhost)，QQ邮箱等服务商的安全检查可能会导致直接点击链接失败。\n\n如果无法直接打开，请尝试：\n👉 右键点击邮件中的按钮/链接 -> 选择"复制链接地址" -> 粘贴到浏览器地址栏访问。')
                // 注册后通常不需要立即切换到登录页，因为用户需要去点邮件
                // 但为了逻辑清晰，保持留在当前页或切换均可，这里保持当前状态并清空密码
                setPassword('')
            }
        } catch (err: any) {
            setError(translateError(err.message))
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-container" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            backgroundColor: '#f3f4f6'
        }}>
            <div className="auth-card" style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                width: '100%',
                maxWidth: '400px'
            }}>
                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#1f2937' }}>
                    {isLogin ? '登录' : '注册'}简历生成器
                </h2>

                {error && (
                    <div style={{
                        backgroundColor: '#fee2e2',
                        color: '#991b1b',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        marginBottom: '1rem',
                        fontSize: '0.875rem'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleAuth}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#374151', fontSize: '0.875rem' }}>
                            邮箱
                        </label>
                        <input
                            type="email"
                            placeholder="请输入邮箱"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '0.5rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#374151', fontSize: '0.875rem' }}>
                            密码
                        </label>
                        <input
                            type="password"
                            placeholder="请输入密码"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '0.5rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            backgroundColor: '#2563eb',
                            color: 'white',
                            padding: '0.75rem',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '1rem',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            opacity: loading ? 0.7 : 1
                        }}
                    >
                        {loading ? '处理中...' : (isLogin ? '登录' : '注册')}
                    </button>
                </form>

                <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem', color: '#6b7280' }}>
                    {isLogin ? '还没有账号？' : '已有账号？'}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            cursor: 'pointer',
                            marginLeft: '0.5rem',
                            textDecoration: 'underline'
                        }}
                    >
                        {isLogin ? '去注册' : '去登录'}
                    </button>
                </div>
            </div>
        </div>
    )
}
