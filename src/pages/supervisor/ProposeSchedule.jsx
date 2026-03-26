import { useState, useEffect } from 'react';
import { Card, Form, Select, DatePicker, TimePicker, Input, Button, Table, Tag, Typography, message } from 'antd';
import { ScheduleOutlined } from '@ant-design/icons';
import api from '../../api/axios';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { Option } = Select;

export default function ProposeSchedule() {
    const [form] = Form.useForm();
    const [topics, setTopics] = useState([]);
    const [evaluations, setEvaluations] = useState([]);
    const [committee, setCommittee] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/topics').then(r => setTopics(r.data.filter(t => t.status === 'approved'))).catch(() => { });
        api.get('/evaluations').then(r => setEvaluations(r.data)).catch(() => { });
        api.get('/users?role=committee').then(r => setCommittee(r.data)).catch(() => { });
    }, []);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const topic = topics.find(t => t.id === values.topic_id);
            await api.post('/evaluations', {
                student_id: topic?.student_id,
                topic_id: values.topic_id,
                committee_id: values.committee_id,
                scheduled_date: values.scheduled_date.format('YYYY-MM-DD'),
                scheduled_time: values.scheduled_time?.format('HH:mm:ss'),
                scheduled_venue: values.scheduled_venue,
            });
            message.success('Evaluation schedule proposed!'); form.resetFields();
            api.get('/evaluations').then(r => setEvaluations(r.data)).catch(() => { });
        } catch (err) { message.error(err.response?.data?.message || 'Failed.'); }
        finally { setLoading(false); }
    };

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: n => <Text style={{ color: '#f1f5f9' }}>{n}</Text> },
        { title: 'Topic', dataIndex: 'topic_title', render: t => <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t}</Text> },
        { title: 'Date', dataIndex: 'scheduled_date' },
        { title: 'Venue', dataIndex: 'scheduled_venue' },
        { title: 'Status', dataIndex: 'schedule_status', render: s => <Tag color={s === 'confirmed' ? 'green' : s === 'completed' ? 'blue' : 'orange'}>{s}</Tag> },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><ScheduleOutlined /> Propose Evaluation Schedule</Title>
                <Text style={{ color: '#94a3b8' }}>Set the date, time, and venue for student evaluations</Text>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: 20 }}>
                <Card title="New Schedule">
                    <Form form={form} layout="vertical" onFinish={onFinish} size="large">
                        <Form.Item name="topic_id" label="Student Topic" rules={[{ required: true }]}>
                            <Select placeholder="Select topic">
                                {topics.map(t => <Option key={t.id} value={t.id}>{t.student_name} — {t.title}</Option>)}
                            </Select>
                        </Form.Item>
                        <Form.Item name="committee_id" label="Committee Member">
                            <Select placeholder="Assign committee member">
                                {committee.map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}
                            </Select>
                        </Form.Item>
                        <Form.Item name="scheduled_date" label="Date" rules={[{ required: true }]}>
                            <DatePicker style={{ width: '100%' }} disabledDate={d => d && d < dayjs().startOf('day')} />
                        </Form.Item>
                        <Form.Item name="scheduled_time" label="Time">
                            <TimePicker style={{ width: '100%' }} format="HH:mm" />
                        </Form.Item>
                        <Form.Item name="scheduled_venue" label="Venue" rules={[{ required: true }]}>
                            <Input placeholder="e.g., Room 201, CS Block" />
                        </Form.Item>
                        <Button type="primary" htmlType="submit" loading={loading} block>Propose Schedule</Button>
                    </Form>
                </Card>
                <Card title="All Evaluation Schedules">
                    <Table dataSource={evaluations} columns={columns} rowKey="id" size="small" />
                </Card>
            </div>
        </div>
    );
}
