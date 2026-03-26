import { useState } from 'react';
import { Form, Input, Button, Select, Alert, Typography } from 'antd';
import { UserOutlined, LockOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../api/axios';

const { Option } = Select;
const { Text } = Typography;

const DEMO_CREDS = [
    { role: 'admin', email: 'admin@fyp.com', label: 'Admin (Coordinator)' },
    { role: 'student', email: 'student1@fyp.com', label: 'Student (Ali Ahmed)' },
    { role: 'supervisor', email: 'supervisor1@fyp.com', label: 'Supervisor (Dr. Usman)' },
    { role: 'committee', email: 'committee1@fyp.com', label: 'Committee (Dr. Bilal)' },
];

export default function LoginPage() {
    const [form] = Form.useForm();
    const { login } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleDemoLogin = (cred) => {
        form.setFieldsValue({ email: cred.email, password: 'password123' });
    };

    const onFinish = async (values) => {
        setLoading(true);
        setError('');
        try {
            const { data } = await api.post('/auth/login', values);
            login(data.token, data.user);
            const routes = { student: '/student/dashboard', supervisor: '/supervisor/dashboard', admin: '/admin/dashboard', committee: '/committee/dashboard' };
            navigate(routes[data.user.role] || '/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Check credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-bg">
            <div className="login-card fade-in-up">
                <div className="login-logo">
                    <div style={{ fontSize: 48, marginBottom: 8 }}>🎓</div>
                    <h1>FYP Manager</h1>
                    <p>University Final Year Project Process System</p>
                </div>

                {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 20, borderRadius: 8 }} />}

                <Form form={form} onFinish={onFinish} layout="vertical" size="large">
                    <Form.Item name="email" label="Email Address" rules={[{ required: true, type: 'email', message: 'Valid email required' }]}>
                        <Input prefix={<UserOutlined style={{ color: '#6366f1' }} />} placeholder="Enter your email" />
                    </Form.Item>
                    <Form.Item name="password" label="Password" rules={[{ required: true, message: 'Password required' }]}>
                        <Input.Password prefix={<LockOutlined style={{ color: '#6366f1' }} />} placeholder="Enter your password" />
                    </Form.Item>
                    <Form.Item style={{ marginBottom: 12 }}>
                        <Button type="primary" htmlType="submit" loading={loading} block style={{ height: 44, fontSize: 15, fontWeight: 600, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none' }}>
                            Sign In
                        </Button>
                    </Form.Item>
                </Form>

                {/* Demo Logins */}
                <div style={{ marginTop: 24, padding: '16px', background: 'rgba(99,102,241,0.08)', borderRadius: 10, border: '1px solid rgba(99,102,241,0.2)' }}>
                    <Text style={{ color: '#94a3b8', fontSize: 12, display: 'block', marginBottom: 10, textAlign: 'center' }}>
                        <BookOutlined /> Demo Accounts (password: password123)
                    </Text>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                        {DEMO_CREDS.map(c => (
                            <Button key={c.role} size="small" onClick={() => handleDemoLogin(c)}
                                style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', color: '#a5b4fc', borderRadius: 6, fontSize: 11, height: 32 }}>
                                {c.label}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
