import { useEffect, useState } from 'react';
import { Card, Table, Tag, Progress, Typography } from 'antd';
import { TrophyOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const gradeColors = { 'A+': '#10b981', 'A': '#10b981', 'A-': '#34d399', 'B+': '#6366f1', 'B': '#6366f1', 'B-': '#818cf8', 'C+': '#f59e0b', 'C': '#f59e0b', 'D': '#f97316', 'F': '#ef4444' };

export default function FinalGrades() {
    const [evaluations, setEvaluations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { api.get('/evaluations').then(r => setEvaluations(r.data)).catch(() => { }).finally(() => setLoading(false)); }, []);

    const avg = (e) => e.presentation_marks && e.report_marks && e.viva_marks
        ? ((Number(e.presentation_marks) + Number(e.report_marks) + Number(e.viva_marks)) / 3).toFixed(1) : null;

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: n => <Text strong style={{ color: '#f1f5f9' }}>{n}</Text> },
        { title: 'Topic', dataIndex: 'topic_title', render: t => <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t}</Text> },
        { title: 'Presentation', dataIndex: 'presentation_marks', render: m => m ? <><Text style={{ color: '#f1f5f9' }}>{m}</Text><Progress percent={m} showInfo={false} strokeColor="#6366f1" trailColor="#334155" size="small" /></> : '—' },
        { title: 'Report', dataIndex: 'report_marks', render: m => m ? <><Text style={{ color: '#f1f5f9' }}>{m}</Text><Progress percent={m} showInfo={false} strokeColor="#0ea5e9" trailColor="#334155" size="small" /></> : '—' },
        { title: 'Viva', dataIndex: 'viva_marks', render: m => m ? <><Text style={{ color: '#f1f5f9' }}>{m}</Text><Progress percent={m} showInfo={false} strokeColor="#f59e0b" trailColor="#334155" size="small" /></> : '—' },
        { title: 'Average', render: (_, r) => { const a = avg(r); return a ? <Text style={{ color: '#f1f5f9', fontWeight: 700 }}>{a}</Text> : '—'; } },
        { title: 'Final Grade', dataIndex: 'final_grade', render: g => g ? <Tag style={{ fontSize: 14, fontWeight: 700, padding: '2px 10px', color: gradeColors[g], border: `1px solid ${gradeColors[g]}`, background: `${gradeColors[g]}20` }}>{g}</Tag> : <Tag color="orange">Pending</Tag> },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><TrophyOutlined /> Final Grades</Title>
                <Text style={{ color: '#94a3b8' }}>Overview of all student evaluation results and final grades</Text>
            </div>
            <Card>
                <Table dataSource={evaluations} columns={columns} rowKey="id" loading={loading} />
            </Card>
        </div>
    );
}
