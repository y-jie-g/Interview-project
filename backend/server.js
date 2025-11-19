// 引入工具（express：后端框架；sqlite3：连接数据库；cors：解决跨域）
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const app = express();
const port = 3000; // 后端服务端口（固定3000，前端会用到）

// 允许跨域（否则前端调不了接口）
app.use(cors());
// 支持接收JSON数据
app.use(express.json());

// SQLite数据库文件路径
const dbPath = './database.db';

// 创建数据库连接
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('数据库连接失败:', err.message);
  } else {
    console.log('SQLite数据库连接成功');
    // 创建表（如果不存在）
    db.run(`CREATE TABLE IF NOT EXISTS data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      time TEXT NOT NULL,
      value INTEGER NOT NULL
    )`, (err) => {
      if (err) {
        console.error('创建表失败:', err.message);
      } else {
        console.log('数据表已准备就绪');
        // 检查是否有数据，如果没有则插入初始数据
        db.get("SELECT COUNT(*) as count FROM data", (err, row) => {
          if (!err && row.count === 0) {
            // 插入初始数据
            const initialData = [
              ['08:00', 25],
              ['09:00', 30],
              ['10:00', 28],
              ['11:00', 35],
              ['12:00', 40],
              ['13:00', 38],
              ['14:00', 42],
              ['15:00', 39],
              ['16:00', 45],
              ['17:00', 50],
              ['18:00', 47],
              ['19:00', 40]
            ];
            
            const stmt = db.prepare("INSERT INTO data (time, value) VALUES (?, ?)");
            initialData.forEach(item => {
              stmt.run(item);
            });
            stmt.finalize();
            console.log('初始数据已插入');
          }
        });
      }
    });
  }
});

// 核心API接口：返回曲线图数据（前端就调这个接口）
app.get('/api/data', (req, res) => {
  try {
    // 查询data表中的数据（按时间排序）
    db.all('SELECT time, value FROM data ORDER BY time', (err, rows) => {
      if (err) {
        console.error('查询数据失败:', err);
        res.status(500).json({ error: '获取数据失败' });
        return;
      }
      
      // 格式化数据（拆成时间和数值数组，给ECharts用）
      const time = rows.map(item => item.time);
      const value = rows.map(item => item.value);
      // 返回数据给前端
      res.json({ time, value });
    });
  } catch (err) {
    // 如果出错，打印错误并返回提示
    console.error('出错了：', err);
    res.status(500).json({ error: '获取数据失败' });
  }
});

// 启动后端服务（启动后才能被前端访问）
// 监听0.0.0.0，允许所有网络接口访问，方便在不同网络环境下使用
app.listen(port, '0.0.0.0', () => {
  console.log(`后端服务已启动，端口：${port}`);
  console.log(`本地访问：http://localhost:${port}`);
  console.log(`可通过任意内网IP访问，例如：http://[您的IP地址]:${port}`);
});