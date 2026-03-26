import { useState, useEffect } from 'react';
import { Form, Input, Select, Button, Card, Alert, Typography } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const DOMAINS = ['Artificial Intelligence', 'Machine Learning', 'Web Development', 'Mobile Development', 'Data Science', 'Cybersecurity', 'Cloud Computing', 'Blockchain', 'IoT', 'Software Engineering', 'Computer Vision', 'NLP', 'Other'];

export default function SubmitTopic() {
    const [form] = Form.useForm();
    const [supervisors, setSupervisors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => { api.get('/users/supervisors').then(r => setSupervisors(r.data)).catch(() => { }); }, []);

    const onFinish = async (values) => {
        setLoading(true); setError(''); setSuccess(false);
        try {
            await api.post('/topics', values);
            setSuccess(true);
            form.resetFields();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit topic.');
        } finally { setLoading(false); }
    };

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}>Submit FYP Topic</Title>
                <Text style={{ color: '#94a3b8' }}>Fill in your project proposal details below</Text>
            </div>

            <Card style={{ maxWidth: 700 }}>
                {success && <Alert message="Topic submitted successfully! The admin will review it soon." type="success" showIcon closable style={{ marginBottom: 20 }} onClose={() => setSuccess(false)} />}
                {error && <Alert message={error} type="error" showIcon closable style={{ marginBottom: 20 }} onClose={() => setError('')} />}

                <Form form={form} layout="vertical" onFinish={onFinish} size="large">
                    <Form.Item name="title" label="Project Title" rules={[{ required: true, min: 10, message: 'Title must be at least 10 characters' }]}>
                        <Input placeholder="e.g., AI-Powered Career Guidance System" />
                    </Form.Item>
                    <Form.Item name="domain" label="Research Domain" rules={[{ required: true, message: 'Please select a domain' }]}>
                        <Select placeholder="Select project domain">
                            {DOMAINS.map(d => <Option key={d} value={d}>{d}</Option>)}
                        </Select>
                    </Form.Item>
                    <Form.Item name="description" label="Project Description" rules={[{ required: true, min: 50, message: 'Description must be at least 50 characters' }]}>
                        <TextArea rows={5} placeholder="Describe your project objectives, methodology, and expected outcomes..." showCount maxLength={1000} />
                    </Form.Item>
                    <Form.Item name="preferred_supervisors" label="Preferred Supervisors (Optional)">
                        <Select mode="multiple" placeholder="Select up to 3 preferred supervisors" maxTagCount={3} optionLabelProp="label">
                            {supervisors.map(s => (
                                <Option key={s.id} value={s.id} label={s.name}>
                                    <div><strong>{s.name}</strong><div style={{ fontSize: 12, color: '#94a3b8' }}>{s.expertise}</div></div>
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={loading} icon={<SendOutlined />} style={{ height: 44, paddingInline: 32 }}>
                            Submit Topic Proposal
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}
