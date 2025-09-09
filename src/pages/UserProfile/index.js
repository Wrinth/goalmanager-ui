import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Avatar, Descriptions, Button, Form, Input, Upload, message, Select, Tag } from 'antd';
import {
    UserOutlined, MailOutlined, CalendarOutlined,
    ArrowLeftOutlined, CrownOutlined, TrophyOutlined,
    HeartOutlined, ToolOutlined, RocketOutlined
} from '@ant-design/icons';
import { useMessage } from '../../contexts/MessageContext'; // 引入消息上下文
import { updateUserProfile } from '../../api/goalmanager'; // 引入更新用户API
import './style.css';

const { Option } = Select;
const { TextArea } = Input;

const UserProfile = () => {
    const [form] = Form.useForm();
    const [editing, setEditing] = useState(false);
    const navigate = useNavigate();
    const [userInfo, setUserInfo] = useState(null);
    const [avatar, setAvatar] = useState(null);
    const { addMessage } = useMessage();

    // 从localStorage加载用户信息
    useEffect(() => {
        const storedUser = localStorage.getItem('userInfo');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUserInfo(parsedUser);
            setAvatar(parsedUser?.avatar_url || null);
        }
    }, []);

    const handleEdit = () => {
        form.setFieldsValue({
            username: userInfo.username,
            email: userInfo.email,
            occupation: userInfo.occupation,
            age: userInfo.age,
            interests: userInfo.interests,
            hobbies: userInfo.hobbies,
            yearly_goals: userInfo.yearly_goals,
            future_vision: userInfo.future_vision,
            strengths: userInfo.strengths
        });
        setEditing(true);
    };

    const handleSave = async (values) => {
        try {
            // 实际项目中调用API更新用户信息
            const updateData = {
                username: values.username,
                avatarUrl: avatar,
                occupation: values.occupation,
                age: values.age,
                interests: [...new Set(values.interests || [])], // 数组字段去重
                hobbies: [...new Set(values.hobbies || [])],
                strengths: [...new Set(values.strengths || [])],
                futureVision: values.futureVision
            };

            // 调用API更新用户信息
            await updateUserProfile(userInfo.userId, updateData);

            // 更新本地存储
            const updatedUser = {
                ...userInfo,
                ...updateData
            };

            // 更新本地存储
            localStorage.setItem('userInfo', JSON.stringify(updatedUser));
            setUserInfo(updatedUser);
            addMessage('用户信息已更新', 'success');
            setEditing(false);
            window.location.reload(); // 刷新页面应用更新
        } catch (error) {
            // 处理API错误
            addMessage(`${error.message || '更新用户信息失败'}`, 'error', 5000);
        }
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

    const renderTagList = (items) => {
        return items.map((item, index) => (
            <Tag key={index} color="blue" className="profile-tag">
                {item}
            </Tag>
        ));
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
                            <Avatar src={avatar} size={128} className="profile-avatar" />
                        ) : (
                            <Avatar icon={<UserOutlined />} size={128} className="profile-avatar" />
                        )}
                    </Upload>
                    {editing && <div className="avatar-hint">点击头像更换</div>}
                    <div className="user-basic-info">
                        <h2 className="username">{userInfo.username}</h2>
                        {userInfo.occupation && (
                            <div className="occupation">
                                <ToolOutlined /> {userInfo.occupation}
                            </div>
                        )}
                    </div>
                </div>

                {editing ? (
                    <Form form={form} onFinish={handleSave} layout="vertical" className="profile-form">
                        <div className="form-section">
                            <h3 className="section-title">基本信息</h3>
                            <Form.Item
                                name="username"
                                label="用户名"
                                rules={[{ required: true, message: '请输入用户名!' }]}
                            >
                                <Input prefix={<UserOutlined />} />
                            </Form.Item>

                            <Form.Item
                                name="occupation"
                                label="职业"
                            >
                                <Input prefix={<ToolOutlined />} />
                            </Form.Item>

                            <Form.Item
                                name="age"
                                label="年龄"
                            >
                                <Input type="number" />
                            </Form.Item>
                        </div>

                        <div className="form-section">
                            <h3 className="section-title">兴趣与能力</h3>
                            <Form.Item
                                name="interests"
                                label="兴趣"
                            >
                                <Select mode="tags" placeholder="添加兴趣">
                                    {userInfo.interests?.map((interest, index) => (
                                        <Option key={index} value={interest}>{interest}</Option>
                                    ))}
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="hobbies"
                                label="爱好"
                            >
                                <Select mode="tags" placeholder="添加爱好">
                                    {userInfo.hobbies?.map((hobby, index) => (
                                        <Option key={index} value={hobby}>{hobby}</Option>
                                    ))}
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="strengths"
                                label="优势"
                            >
                                <Select mode="tags" placeholder="添加个人优势">
                                    {userInfo.strengths?.map((strength, index) => (
                                        <Option key={index} value={strength}>{strength}</Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </div>

                        <div className="form-section">
                            <h3 className="section-title">目标规划</h3>
                            <Form.Item
                                name="futureVision"
                                label="未来展望"
                            >
                                <TextArea rows={3} placeholder="描述你的长期愿景..." />
                            </Form.Item>
                        </div>

                        <Form.Item className="form-actions">
                            <Button type="primary" htmlType="submit" className="save-button">
                                保存
                            </Button>
                            <Button onClick={() => setEditing(false)} className="cancel-button">
                                取消
                            </Button>
                        </Form.Item>
                    </Form>
                ) : (
                    <div className="profile-details">
                        <div className="detail-section">
                            <h3 className="section-title"><UserOutlined /> 个人信息</h3>
                            <Descriptions column={1} className="user-info">
                                <Descriptions.Item label="邮箱">
                                    <div className="info-item">
                                        <MailOutlined className="info-icon" />
                                        {userInfo.email || '未设置'}
                                    </div>
                                </Descriptions.Item>
                                <Descriptions.Item label="年龄">
                                    <div className="info-item">
                                        <CalendarOutlined className="info-icon" />
                                        {userInfo.age || '未设置'}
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
                            </Descriptions>
                        </div>

                        <div className="detail-section">
                            <h3 className="section-title"><HeartOutlined /> 兴趣与爱好</h3>
                            <div className="tags-container">
                                <div className="tag-group">
                                    <h4>兴趣</h4>
                                    <div className="tag-list">
                                        {userInfo.interests?.length ?
                                            renderTagList(userInfo.interests) :
                                            <span className="empty-tag">未设置</span>
                                        }
                                    </div>
                                </div>

                                <div className="tag-group">
                                    <h4>爱好</h4>
                                    <div className="tag-list">
                                        {userInfo.hobbies?.length ?
                                            renderTagList(userInfo.hobbies) :
                                            <span className="empty-tag">未设置</span>
                                        }
                                    </div>
                                </div>

                                <div className="tag-group">
                                    <h4>个人优势</h4>
                                    <div className="tag-list">
                                        {userInfo.strengths?.length ?
                                            renderTagList(userInfo.strengths) :
                                            <span className="empty-tag">未设置</span>
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="detail-section">
                            <h3 className="section-title"><TrophyOutlined /> 目标规划</h3>
                            <div className="goals-container">
                                <div className="vision-container">
                                    <h4>未来展望</h4>
                                    <div className="vision-text">
                                        {userInfo.futureVision ||
                                            <span className="empty-tag">未设置未来规划</span>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="detail-section">
                            <h3 className="section-title"><CalendarOutlined /> 账户信息</h3>
                            <Descriptions column={1} className="user-info">
                                <Descriptions.Item label="最后登录">
                                    <div className="info-item">
                                        <CalendarOutlined className="info-icon" />
                                        {new Date(userInfo.lastLoginAt).toLocaleString()}
                                    </div>
                                </Descriptions.Item>
                                <Descriptions.Item label="注册时间">
                                    <div className="info-item">
                                        <CalendarOutlined className="info-icon" />
                                        {new Date(userInfo.createdAt).toLocaleDateString()}
                                    </div>
                                </Descriptions.Item>
                            </Descriptions>
                        </div>

                        <Button
                            type="primary"
                            onClick={handleEdit}
                            className="edit-button"
                            icon={<RocketOutlined />}
                        >
                            编辑个人资料
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    ) : <div className="loading">加载中...</div>;
};

export default UserProfile;