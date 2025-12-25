-- 创建数据库
CREATE DATABASE IF NOT EXISTS tarot_cards CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE tarot_cards;

-- 创建塔罗牌表
CREATE TABLE IF NOT EXISTS tarot_cards (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL COMMENT '卡片名称',
    image VARCHAR(255) COMMENT '卡片图片路径',
    description TEXT COMMENT '卡片描述',
    upright TEXT COMMENT '正位含义',
    reversed TEXT COMMENT '逆位含义',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建选择记录表
CREATE TABLE IF NOT EXISTS card_selections (
    id INT PRIMARY KEY AUTO_INCREMENT,
    card_id INT NOT NULL,
    session_id VARCHAR(255) NOT NULL COMMENT '会话ID',
    selected_at DATETIME NOT NULL COMMENT '选择时间',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (card_id) REFERENCES tarot_cards(id) ON DELETE CASCADE,
    INDEX idx_session (session_id),
    INDEX idx_card (card_id),
    INDEX idx_time (selected_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入大阿卡纳牌数据（22张）
-- 注意：ID 从 0 开始，与程序逻辑保持一致
INSERT INTO tarot_cards (id, name, description, upright, reversed) VALUES
(0, '愚者', '新的开始，冒险精神，自由', '新的开始，冒险精神，自由', '鲁莽，缺乏计划，过度自信'),
(1, '魔术师', '创造力，行动力，沟通', '技能，意志力，专注', '缺乏方向，沟通不良，技能不足'),
(2, '女祭司', '直觉，潜意识，内在智慧', '直觉，洞察，潜意识', '缺乏连接，忽视直觉，秘密'),
(3, '皇后', '丰饶，母性，创造力', '丰饶，创造力，母性', '依赖，过度保护，缺乏成长'),
(4, '皇帝', '权威，结构，稳定', '权威，稳定，结构', '僵化，控制欲，缺乏灵活性'),
(5, '教皇', '传统，精神指导，信仰', '传统，精神指导，信仰', '教条主义，传统束缚，缺乏创新'),
(6, '恋人', '爱情，选择，关系', '爱情，选择，关系和谐', '不和谐，错误选择，关系问题'),
(7, '战车', '胜利，意志力，控制', '胜利，意志力，控制', '失控，缺乏方向，失败'),
(8, '力量', '内在力量，耐心，控制', '内在力量，耐心，控制', '缺乏自信，软弱，滥用力量'),
(9, '隐者', '内省，寻求真理，指导', '内省，寻求真理', '孤独，过度内省，拒绝帮助'),
(10, '命运之轮', '变化，周期，命运', '变化，新的周期', '抗拒变化，坏运气，失控'),
(11, '正义', '平衡，公正，真理', '平衡，公正，真理', '不平衡，不公正，缺乏责任'),
(12, '倒吊人', '牺牲，等待，新视角', '牺牲，等待，新视角', '无意义的牺牲，延迟，抗拒'),
(13, '死神', '结束，转变，重生', '结束，转变，重生', '抗拒变化，停滞，恐惧'),
(14, '节制', '平衡，调和，耐心', '平衡，调和，耐心', '不平衡，过度，缺乏目标'),
(15, '恶魔', '束缚，诱惑，物质主义', '束缚，诱惑，物质主义', '摆脱束缚，自由，解脱'),
(16, '塔', '突然变化，启示，解放', '突然变化，启示', '避免灾难，抗拒变化，内在崩坏'),
(17, '星星', '希望，灵感，平静', '希望，灵感，平静', '绝望，失去信心，缺乏信仰'),
(18, '月亮', '幻觉，恐惧，潜意识', '幻觉，恐惧，潜意识', '释放恐惧，面对现实，理解'),
(19, '太阳', '快乐，成功，活力', '快乐，成功，活力', '过度乐观，缺乏喜悦，内在小孩'),
(20, '审判', '重生，内在召唤，宽恕', '重生，内在召唤，宽恕', '缺乏自我意识，无法听到召唤，自我怀疑'),
(21, '世界', '完成，实现，旅行', '完成，实现，旅行', '未完成，缺乏成就感，无法前进');

