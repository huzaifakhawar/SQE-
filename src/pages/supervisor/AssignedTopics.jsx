import { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Modal, Form, Input, Select, Typography, message } from 'antd';
import { SolutionOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export default function AssignedTopics() {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalTopic, setModalTopic] = useState(null);
    const [form] = Form.useForm();

    const fetchTopics = () => { api.get('/topics').then(r => setTopics(r.data)).catch(() => { }).finally(() => setLoading(false)); };
    useEffect(() => { fetchTopics(); }, []);

    const handleReview = async ({ action, supervisor_remarks }) => {
        try {
            await api.put(`/topics/${modalTopic.id}/supervisor-review`, { action, supervisor_remarks });
            message.success(`Topic ${action}ed successfully.`);
            setModalTopic(null); form.resetFields(); fetchTopics();
        } catch (err) { message.error(err.response?.data?.message || 'Action failed.'); }
    };

    const statusColors = { pending: 'orange', approved: 'green', rejected: 'red', changes_requested: 'blue' };

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: (n, r) => <div><Text strong style={{ color: '#f1f5f9' }}>{n}</Text><br /><Text style={{ color: '#94a3b8', fontSize: 12 }}>{r.student_email}</Text></div> },
        { title: 'Topic', dataIndex: 'title', render: (t, r) => <div><Text style={{ color: '#f1f5f9' }}>{t}</Text><br /><Tag color="purple" style={{ marginTop: 4 }}>{r.domain}</Tag></div> },
        { title: 'Status', dataIndex: 'status', render: s => <Tag color={statusColors[s]}>{s.replace('_', ' ').toUpperCase()}</Tag> },
        { title: 'Action', render: (_, r) => <Button size="small" type="primary" onClick={() => { setModalTopic(r); form.resetFields(); }}>Review</Button> },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><SolutionOutlined /> Assigned Topics</Title>
                <Text style={{ color: '#94a3b8' }}>Review and manage your assigned FYP topics</Text>
            </div>
            <Card><Table dataSource={topics} columns={columns} rowKey="id" loading={loading} /></Card>

            <Modal title={`Review: ${modalTopic?.title}`} open={!!modalTopic} onCancel={() => { setModalTopic(null); form.resetFields(); }} footer={null} width={560}>
                <Form form={form} layout="vertical" onFinish={handleReview}>
                    <div style={{ marginBottom: 12, padding: 12, background: '#243044', borderRadius: 8 }}>
                        <Text style={{ color: '#f1f5f9' }}>{modalTopic?.description}</Text>
                    </div>
                    <Form.Item name="supervisor_remarks" label="Remarks / Feedback">
                        <TextArea rows={3} placeholder="Provide feedback to the student..." />
                    </Form.Item>
                    <Form.Item name="action" label="Decision" rules={[{ required: true, message: 'Select an action' }]}>
                        <Select placeholder="Select action">
                            <Option value="accept">✅ Accept Topic</Option>
                            <Option value="reject">❌ Reject Topic</Option>
                            <Option value="changes">🔄 Request Changes</Option>
                        </Select>
                    </Form.Item>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <Button onClick={() => setModalTopic(null)}>Cancel</Button>
                        <Button type="primary" htmlType="submit">Submit Review</Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
}
