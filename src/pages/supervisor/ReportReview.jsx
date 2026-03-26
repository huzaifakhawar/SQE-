import { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Popconfirm, InputNumber, Form, Typography, message, Space } from 'antd';
import { AuditOutlined, WarningOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;

export default function ReportReview() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchReports = () => { api.get('/reports').then(r => setReports(r.data)).catch(() => { }).finally(() => setLoading(false)); };
    useEffect(() => { fetchReports(); }, []);

    const flagPlagiarism = async (id, pct) => {
        try {
            await api.put(`/reports/${id}/plagiarism`, { plagiarism_flag: true, plagiarism_percentage: pct });
            message.warning('Report flagged for plagiarism.'); fetchReports();
        } catch { message.error('Failed.'); }
    };

    const clearFlag = async (id) => {
        try {
            await api.put(`/reports/${id}/plagiarism`, { plagiarism_flag: false, plagiarism_percentage: null });
            message.success('Plagiarism flag cleared.'); fetchReports();
        } catch { message.error('Failed.'); }
    };

    const columns = [
        { title: 'Student', dataIndex: 'student_name', render: n => <Text style={{ color: '#f1f5f9' }}>{n}</Text> },
        { title: 'Topic', dataIndex: 'topic_title', render: t => <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t}</Text> },
        { title: 'File', dataIndex: 'file_name', render: n => <Tag color="blue">{n}</Tag> },
        { title: 'Submitted', dataIndex: 'submitted_at', render: d => new Date(d).toLocaleDateString() },
        { title: 'Plagiarism', render: (_, r) => r.plagiarism_flag ? <Tag color="red" icon={<WarningOutlined />}>{r.plagiarism_percentage}%</Tag> : <Tag color="green">Clear</Tag> },
        {
            title: 'Actions', render: (_, r) => (
                <Space>
                    {!r.plagiarism_flag ? (
                        <Popconfirm title={<>Plagiarism %: <InputNumber id={`pct-${r.id}`} min={0} max={100} defaultValue={30} size="small" /></>} onConfirm={() => { const pct = document.getElementById(`pct-${r.id}`)?.value || 30; flagPlagiarism(r.id, pct); }} okText="Flag">
                            <Button size="small" danger>Flag Plagiarism</Button>
                        </Popconfirm>
                    ) : <Button size="small" onClick={() => clearFlag(r.id)}>Clear Flag</Button>}
                </Space>
            )
        },
    ];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><AuditOutlined /> Report Review</Title>
                <Text style={{ color: '#94a3b8' }}>Review student reports and flag plagiarism</Text>
            </div>
            <Card><Table dataSource={reports} columns={columns} rowKey="id" loading={loading} /></Card>
        </div>
    );
}
