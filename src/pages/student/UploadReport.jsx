import { useState, useEffect } from 'react';
import { Card, Button, Upload, message, Typography, Select, Form, Alert, Tag } from 'antd';
import { CloudUploadOutlined, InboxOutlined } from '@ant-design/icons';
import api from '../../api/axios';

const { Title, Text } = Typography;
const { Dragger } = Upload;
const { Option } = Select;

export default function UploadReport() {
    const [topics, setTopics] = useState([]);
    const [topicId, setTopicId] = useState(null);
    const [fileList, setFileList] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => { api.get('/topics').then(r => setTopics(r.data.filter(t => t.status === 'approved'))).catch(() => { }); }, []);

    const handleUpload = async () => {
        if (!fileList.length) return message.warning('Please select a file first.');
        if (!topicId) return message.warning('Please select your topic first.');
        setUploading(true); setError(''); setSuccess(false);
        const formData = new FormData();
        formData.append('report', fileList[0].originFileObj);
        formData.append('topic_id', topicId);
        try {
            await api.post('/reports', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
            setSuccess(true); setFileList([]);
        } catch (err) { setError(err.response?.data?.message || 'Upload failed.'); }
        finally { setUploading(false); }
    };

    return (
        <div className="page-content fade-in-up">
            <div className="page-header">
                <Title level={3} style={{ color: '#f1f5f9', margin: 0 }}><CloudUploadOutlined /> Upload FYP Report</Title>
                <Text style={{ color: '#94a3b8' }}>Upload your final project report (PDF, DOC, DOCX, ZIP — max 50MB)</Text>
            </div>
            <Card style={{ maxWidth: 600 }}>
                {success && <Alert message="Report uploaded successfully!" type="success" showIcon closable style={{ marginBottom: 20 }} onClose={() => setSuccess(false)} />}
                {error && <Alert message={error} type="error" showIcon closable style={{ marginBottom: 20 }} onClose={() => setError('')} />}

                <Form layout="vertical" size="large">
                    <Form.Item label="Select Your Topic" required>
                        <Select placeholder="Choose topic" onChange={setTopicId}>
                            {topics.map(t => <Option key={t.id} value={t.id}><Tag color="green" style={{ marginRight: 6 }}>Approved</Tag>{t.title}</Option>)}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Report File" required>
                        <Dragger fileList={fileList} beforeUpload={() => false} onChange={({ fileList: fl }) => setFileList(fl.slice(-1))} accept=".pdf,.doc,.docx,.zip">
                            <p className="ant-upload-drag-icon"><InboxOutlined style={{ color: '#6366f1', fontSize: 40 }} /></p>
                            <p style={{ color: '#f1f5f9' }}>Click or drag file here to upload</p>
                            <p style={{ color: '#94a3b8', fontSize: 12 }}>PDF, DOC, DOCX, ZIP up to 50MB</p>
                        </Dragger>
                    </Form.Item>
                    <Button type="primary" onClick={handleUpload} loading={uploading} icon={<CloudUploadOutlined />} block style={{ height: 44 }}>
                        Upload Report
                    </Button>
                </Form>
            </Card>
        </div>
    );
}
