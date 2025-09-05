import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Avatar, Descriptions, Button, Form, Input, Upload, message } from 'antd';
import { UserOutlined, MailOutlined, CalendarOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import './style.css';

const UserProfile = () => {
    const [form] = Form.useForm();
    const [editing, setEditing] = useState(false);
    const navigate = useNavigate();
    const [userInfo, setUserInfo] = useState(null);
    const [avatar, setAvatar] = useState(null);

    // 从localStorage加载用户信息
    useEffect(() => {
        const storedUser = localStorage.getItem('userInfo');
        if (storedUser) {
            setUserInfo(JSON.parse(storedUser));
            setAvatar(JSON.parse(storedUser)?.avatar_url || null);
        }
    }, []);

    const handleEdit = () => {
        console.log("in handleEdit");
        form.setFieldsValue({
            username: userInfo.username,
            email: userInfo.email,
        });
        setEditing(true);
    };

    const handleSave = (values) => {
        // 实际项目中调用API更新用户信息
        const updatedUser = {
            ...userInfo,
            username: values.username,
            email: values.email,
            avatar_url: avatar,
        };

        // 更新本地存储
        localStorage.setItem('userInfo', JSON.stringify(updatedUser));
        message.success('用户信息已更新');
        setEditing(false);
        window.location.reload(); // 刷新页面应用更新
    };

    const handleAvatarChange = (info) => {
        if (info.file.status === 'done') {
            // 实际项目中上传后返回URL
            const url = URL.createObjectURL(info.file.originFileObj);
            setAvatar(url);
            message.success('头像上传成功');
        }
    };

    const beforeUpload = (file) => {
        const isImage = file.type.startsWith('image/');
        if (!isImage) {
            message.error('只能上传图片文件!');
        }
        return isImage;
    };

    return userInfo ? (
        <div className="user-profile-container">
            <Button
                type="link"
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate(-1)}
                className="back-button"
            >
                返回
            </Button>

            <Card title="用户资料" bordered={false} className="profile-card">
                <div className="avatar-section">
                    <Upload
                        name="avatar"
                        showUploadList={false}
                        beforeUpload={beforeUpload}
                        onChange={handleAvatarChange}
                        disabled={!editing}
                    >
                        {avatar ? (
                            <Avatar src={avatar} size={128} />
                        ) : (
                            <Avatar icon={<UserOutlined />} size={128} />
                        )}
                    </Upload>
                    {editing && <div className="avatar-hint">点击头像更换</div>}
                </div>

                {editing ? (
                    <Form form={form} onFinish={handleSave} layout="vertical">
                        <Form.Item
                            name="username"
                            label="用户名"
                            rules={[{ required: true, message: '请输入用户名!' }]}
                        >
                            <Input prefix={<UserOutlined />} />
                        </Form.Item>

                        <Form.Item
                            name="email"
                            label="邮箱"
                            rules={[
                                { required: true, message: '请输入邮箱!' },
                                { type: 'email', message: '邮箱格式不正确' }
                            ]}
                        >
                            <Input prefix={<MailOutlined />} />
                        </Form.Item>

                        <Form.Item>
                            <Button type="primary" htmlType="submit">
                                保存
                            </Button>
                            <Button style={{ marginLeft: 8 }} onClick={() => setEditing(false)}>
                                取消
                            </Button>
                        </Form.Item>
                    </Form>
                ) : (
                    <div>
                        <Descriptions column={1} className="user-info">
                            <Descriptions.Item label="用户名">
                                <div className="info-item">
                                    <UserOutlined className="info-icon" />
                                    {userInfo.username || '未设置'}
                                </div>
                            </Descriptions.Item>
                            <Descriptions.Item label="邮箱">
                                <div className="info-item">
                                    <MailOutlined className="info-icon" />
                                    {userInfo.email || '未设置'}
                                </div>
                            </Descriptions.Item>
                            <Descriptions.Item label="用户ID">
                                <div className="info-item">
                                    <span className="info-icon">ID</span>
                                    {userInfo.user_id}
                                </div>
                            </Descriptions.Item>
                            <Descriptions.Item label="状态">
                                <div className="info-item">
                                    <span className={`status-dot ${userInfo.status}`} />
                                    {userInfo.status === 'active' ? '活跃' : '未激活'}
                                </div>
                            </Descriptions.Item>
                            <Descriptions.Item label="最后登录">
                                <div className="info-item">
                                    <CalendarOutlined className="info-icon" />
                                    {new Date(userInfo.last_login_at).toLocaleString()}
                                </div>
                            </Descriptions.Item>
                            <Descriptions.Item label="注册时间">
                                <div className="info-item">
                                    <CalendarOutlined className="info-icon" />
                                    {new Date(userInfo.created_at).toLocaleDateString()}
                                </div>
                            </Descriptions.Item>
                        </Descriptions>
                        <Button type="primary" onClick={handleEdit} className="edit-button">
                            编辑资料
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    ) : <div>加载中...</div>;
};

export default UserProfile;