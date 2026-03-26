import { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Tag, Typography, Empty, Progress } from 'antd';
import { TrophyOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const gradeColor = { 'A+': '#10b981', 'A': '#10b981', 'A-': '#34d399', 'B+': '#6366f1', 'B': '#6366f1', 'B-': '#818cf8', 'C+': '#f59e0b', 'C': '#f59e0b', 'D': '#f97316', 'F': '#ef4444' };

export default function MyResults() {
    const [evaluations, setEvaluations] = useState([]);
    useEffect(() => { api.get('/evaluations').then(r => setEvaluations(r.data)).catch(() => { }); }, []);
    const ev = evaluations[0];

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><TrophyOutlined /> My Results</Title>
                <Text style={{ color: '#94a3b8' }}>View your FYP evaluation results and final grade</Text>
            </div>

            {!ev ? <Empty description="No evaluation results yet." style={{ marginTop: 80 }} /> : (
                <>
                    <Row gutter={[16, 16]}>
                        <Col xs={24} md={6}>
                            <Card style={{ textAlign: 'center' }} bodyStyle={{ padding: 24 }}>
                                <div style={{ fontSize: 64, fontWeight: 800, color: gradeColor[ev.final_grade] || '#94a3b8' }}>{ev.final_grade || '—'}</div>
                                <Text style={{ color: '#94a3b8' }}>Final Grade</Text>
                            </Card>
                        </Col>
                        <Col xs={24} md={18}>
                            <Card title="Marks Breakdown">
                                {[['Presentation', ev.presentation_marks], ['Report', ev.report_marks], ['Viva', ev.viva_marks]].map(([label, val]) => (
                                    <div key={label} style={{ marginBottom: 16 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                                            <Text style={{ color: '#f1f5f9' }}>{label}</Text>
                                            <Text style={{ color: '#6366f1', fontWeight: 700 }}>{val ?? '—'} / 100</Text>
                                        </div>
                                        <Progress percent={val ?? 0} strokeColor={{ from: '#6366f1', to: '#0ea5e9' }} trailColor="#334155" />
                                    </div>
                                ))}
                            </Card>
                        </Col>
                    </Row>
                    <Card style={{ marginTop: 16 }} title="Evaluation Details">
                        <Row gutter={16}>
                            {[['Topic', ev.topic_title], ['Supervisor', ev.supervisor_name], ['Committee', ev.committee_name], ['Date', ev.scheduled_date], ['Venue', ev.scheduled_venue], ['Status', ev.schedule_status]].map(([label, val]) => (
                                <Col key={label} xs={12} md={8} style={{ marginBottom: 12 }}>
                                    <Text style={{ color: '#94a3b8', fontSize: 12, display: 'block' }}>{label}</Text>
                                    <Text style={{ color: '#f1f5f9', fontWeight: 500 }}>{val || '—'}</Text>
                                </Col>
                            ))}
                        </Row>
                        {ev.remarks && <div style={{ marginTop: 12, padding: 12, background: '#243044', borderRadius: 8 }}><Text style={{ color: '#94a3b8', fontSize: 12 }}>Committee Remarks: </Text><Text style={{ color: '#f1f5f9' }}>{ev.remarks}</Text></div>}
                    </Card>
                </>
            )}
        </div>
    );
}
