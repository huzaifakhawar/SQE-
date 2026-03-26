import { useEffect, useState } from 'react';
import { Card, Form, Select, Button, Alert, Typography, Row, Col, Tag } from 'antd';
import { TeamOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const { Option } = Select;

export default function AllocateSupervisor() {
    const [form] = Form.useForm();
    const [students, setStudents] = useState([]);
    const [supervisors, setSupervisors] = useState([]);
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [selectedStudent, setSelectedStudent] = useState(null);

    useEffect(() => {
        api.get('/users?role=student').then(r => setStudents(r.data)).catch(() => { });
        api.get('/users/supervisors').then(r => setSupervisors(r.data)).catch(() => { });
        api.get('/topics').then(r => setTopics(r.data)).catch(() => { });
    }, []);

    const studentTopics = selectedStudent ? topics.filter(t => t.student_id === selectedStudent) : [];

    const onFinish = async (values) => {
        setLoading(true); setError(''); setSuccess(false);
        try {
            await api.post('/allocations', values);
            setSuccess(true); form.resetFields(); setSelectedStudent(null);
        } catch (err) { setError(err.response?.data?.message || 'Allocation failed.'); }
        finally { setLoading(false); }
    };

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><TeamOutlined /> Allocate Supervisor</Title>
                <Text style={{ color: '#94a3b8' }}>Assign supervisors to students manually</Text>
            </div>

            <Row gutter={[20, 20]}>
                <Col xs={24} lg={12}>
                    <Card title="New Allocation">
                        {success && <Alert message="Supervisor allocated successfully! Both parties have been notified." type="success" showIcon style={{ marginBottom: 16 }} closable onClose={() => setSuccess(false)} />}
                        {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 16 }} closable onClose={() => setError('')} />}
                        <Form form={form} layout="vertical" size="large" onFinish={onFinish}>
                            <Form.Item name="student_id" label="Student" rules={[{ required: true }]}>
                                <Select placeholder="Select student" onChange={id => setSelectedStudent(id)} showSearch optionFilterProp="label">
                                    {students.map(s => <Option key={s.id} value={s.id} label={s.name}><Text style={{ color: '#f1f5f9' }}>{s.name}</Text> <Text style={{ color: '#94a3b8', fontSize: 12 }}>({s.department})</Text></Option>)}
                                </Select>
                            </Form.Item>
                            {studentTopics.length > 0 && (
                                <div style={{ marginBottom: 16, padding: 12, background: '#243044', borderRadius: 8 }}>
                                    <Text style={{ color: '#94a3b8', fontSize: 12 }}>Student's Topic:</Text>
                                    <div style={{ marginTop: 4 }}><Tag color="purple">{studentTopics[0].domain}</Tag> <Text style={{ color: '#f1f5f9' }}>{studentTopics[0].title}</Text></div>
                                </div>
                            )}
                            <Form.Item name="topic_id" label="Topic" rules={[{ required: true }]}>
                                <Select placeholder="Select topic" optionFilterProp="label" showSearch>
                                    {topics.map(t => <Option key={t.id} value={t.id} label={t.title}>{t.student_name} — {t.title?.slice(0, 40)}</Option>)}
                                </Select>
                            </Form.Item>
                            <Form.Item name="supervisor_id" label="Supervisor" rules={[{ required: true }]}>
                                <Select placeholder="Select supervisor" showSearch optionFilterProp="label">
                                    {supervisors.map(s => (
                                        <Option key={s.id} value={s.id} label={s.name}>
                                            <div><Text style={{ color: '#f1f5f9' }}>{s.name}</Text></div>
                                            <div style={{ fontSize: 11, color: '#94a3b8' }}>{s.expertise}</div>
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>
                            <Button type="primary" htmlType="submit" loading={loading} block style={{ height: 44 }}>Allocate Supervisor</Button>
                        </Form>
                    </Card>
                </Col>
                <Col xs={24} lg={12}>
                    <Card title="Supervisor Availability" style={{ height: '100%' }}>
                        {supervisors.map(s => (
                            <div key={s.id} style={{ padding: '12px 0', borderBottom: '1px solid #334155' }}>
                                <Text strong style={{ color: '#f1f5f9' }}>{s.name}</Text>
                                <div style={{ marginTop: 4 }}>
                                    {s.expertise?.split(',').map(e => <Tag key={e} color="blue" style={{ fontSize: 11, marginTop: 2 }}>{e.trim()}</Tag>)}
                                </div>
                            </div>
                        ))}
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
