import { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Typography, message } from 'antd';
import { ScheduleOutlined, CheckOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;

export default function EvalSchedule() {
    const [evaluations, setEvaluations] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchEvals = () => { api.get('/evaluations').then(r => setEvaluations(r.data)).catch(() => { }).finally(() => setLoading(false)); };
    useEffect(() => { fetchEvals(); }, []);

    const confirm = async (id) => {
        try { await api.put(`/evaluations/${id}/confirm-schedule`); message.success('Schedule confirmed!'); fetchEvals(); }
        catch { message.error('Failed.'); }
    };

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: n => <Text strong style={{ color: '#f1f5f9' }}>{n}</Text> },
        { title: 'Topic', dataIndex: 'topic_title', render: t => <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t}</Text> },
        { title: 'Supervisor', dataIndex: 'supervisor_name', render: n => <Text style={{ color: '#94a3b8' }}>{n}</Text> },
        { title: 'Date', dataIndex: 'scheduled_date', render: d => <Tag color="blue">{d}</Tag> },
        { title: 'Time', dataIndex: 'scheduled_time' },
        { title: 'Venue', dataIndex: 'scheduled_venue' },
        { title: 'Status', dataIndex: 'schedule_status', render: s => <Tag color={s === 'confirmed' ? 'green' : s === 'completed' ? 'blue' : 'orange'}>{s}</Tag> },
        {
            title: 'Action', render: (_, r) => r.schedule_status === 'proposed' ? (
                <Button size="small" type="primary" icon={<CheckOutlined />} onClick={() => confirm(r.id)}>Confirm</Button>
            ) : <Tag color="green">Done</Tag>
        },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><ScheduleOutlined /> Evaluation Schedule</Title>
                <Text style={{ color: '#94a3b8' }}>View and confirm evaluation sessions</Text>
            </div>
            <Card><Table dataSource={evaluations} columns={columns} rowKey="id" loading={loading} /></Card>
        </div>
    );
}
