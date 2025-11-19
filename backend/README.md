# Backend项目 - SQLite版本

这是一个使用SQLite数据库的Node.js后端项目，专为Docker部署优化。

## 项目特点

- 使用SQLite作为内置数据库，无需外部MySQL服务
- 自动创建数据库文件和表结构
- 自动插入初始数据
- 支持Docker一键部署

## 安装和运行

### 本地运行

1. 安装依赖：
```bash
npm install
```

2. 启动服务：
```bash
node server.js
```

3. 访问API：
```
http://localhost:3000/api/data
```

### Docker部署

1. 构建镜像：
```bash
docker build -t backend-sqlite .
```

2. 运行容器：
```bash
docker run -p 3000:3000 backend-sqlite
```

## 数据库

- 数据库文件：`database.db`（自动创建）
- 表结构：`data`表，包含`id`、`time`、`value`字段
- 初始数据：12条时间-数值记录

## API接口

### GET /api/data

返回所有数据，格式：
```json
{
  "time": ["08:00", "09:00", "10:00", ...],
  "value": [25, 30, 28, ...]
}
```

## 项目结构

```
backend/
├── server.js          # 主服务器文件
├── package.json       # 项目依赖
├── database.db        # SQLite数据库文件（自动创建）
├── Dockerfile         # Docker配置文件
└── README.md          # 说明文档
```

## 从MySQL迁移到SQLite的变化

1. 移除了`mysql2`依赖，改用`sqlite3`
2. 数据库连接方式从TCP连接改为文件连接
3. 自动创建数据库和表结构
4. 自动插入初始测试数据
5. 无需外部数据库服务，便于Docker部署