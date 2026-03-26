import { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Modal, Form, InputNumber, Input, Typography, message } from 'antd';
import { BarChartOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function MarksEntry() {
    const [evaluations, setEvaluations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const [form] = Form.useForm();

    const fetchEvals = () => { api.get('/evaluations').then(r => setEvaluations(r.data)).catch(() => { }).finally(() => setLoading(false)); };
    useEffect(() => { fetchEvals(); }, []);

    const handleSubmit = async (values) => {
        try {
            const { data } = await api.put(`/evaluations/${selected.id}/marks`, values);
            message.success(`Marks submitted! Final Grade: ${data.grade}`);
            setSelected(null); form.resetFields(); fetchEvals();
        } catch { message.error('Failed to submit marks.'); }
    };

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: n => <Text strong style={{ color: '#f1f5f9' }}>{n}</Text> },
        { title: 'Topic', dataIndex: 'topic_title', render: t => <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t}</Text> },
        { title: 'Date', dataIndex: 'scheduled_date', render: d => <Tag color="blue">{d || 'TBD'}</Tag> },
        { title: 'Presentation', dataIndex: 'presentation_marks', render: m => m ?? <Tag color="orange">Pending</Tag> },
        { title: 'Report', dataIndex: 'report_marks', render: m => m ?? <Tag color="orange">Pending</Tag> },
        { title: 'Viva', dataIndex: 'viva_marks', render: m => m ?? <Tag color="orange">Pending</Tag> },
        { title: 'Grade', dataIndex: 'final_grade', render: g => g ? <Tag color="green">{g}</Tag> : <Tag color="default">—</Tag> },
        { title: 'Action', render: (_, r) => !r.final_grade ? <Button size="small" type="primary" onClick={() => { setSelected(r); form.resetFields(); }}>Enter Marks</Button> : <Tag color="blue">Completed</Tag> },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><BarChartOutlined /> Marks Entry</Title>
                <Text style={{ color: '#94a3b8' }}>Enter presentation, report, and viva marks for each student</Text>
            </div>
            <Card><Table dataSource={evaluations} columns={columns} rowKey="id" loading={loading} /></Card>

            <Modal title={`Enter Marks: ${selected?.student_name}`} open={!!selected} onCancel={() => { setSelected(null); form.resetFields(); }} footer={null} width={480}>
                <div style={{ marginBottom: 16, padding: 12, background: '#243044', borderRadius: 8 }}>
                    <Text style={{ color: '#94a3b8', fontSize: 12 }}>Topic: </Text><Text style={{ color: '#f1f5f9' }}>{selected?.topic_title}</Text>
                </div>
                <Form form={form} layout="vertical" onFinish={handleSubmit}>
                    <Form.Item name="presentation_marks" label="Presentation Marks (/ 100)" rules={[{ required: true }]}>
                        <InputNumber min={0} max={100} precision={1} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="report_marks" label="Report Marks (/ 100)" rules={[{ required: true }]}>
                        <InputNumber min={0} max={100} precision={1} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="viva_marks" label="Viva / Demo Marks (/ 100)" rules={[{ required: true }]}>
                        <InputNumber min={0} max={100} precision={1} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="remarks" label="Overall Remarks">
                        <TextArea rows={3} placeholder="Optional committee feedback..." />
                    </Form.Item>
                    <div style={{ padding: '8px 12px', background: 'rgba(99,102,241,0.1)', borderRadius: 8, marginBottom: 16 }}>
                        <Text style={{ color: '#94a3b8', fontSize: 12 }}>📊 Grade is auto-calculated as average of all 3 marks</Text>
                    </div>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <Button onClick={() => setSelected(null)}>Cancel</Button>
                        <Button type="primary" htmlType="submit">Submit Marks</Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
}
