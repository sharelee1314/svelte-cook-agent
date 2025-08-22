# 厨艺 AI Agent - 后端架构文档

## 🏗️ 架构概览

本项目采用 **SvelteKit** 全栈框架，结合现代化的技术栈构建了一个完整的厨艺AI助手后端系统。

### 技术栈

- **框架**: SvelteKit (全栈)
- **数据库**: SQLite (开发环境) / PostgreSQL (生产环境)
- **ORM**: Prisma
- **认证**: JWT (jose)
- **密码加密**: bcryptjs
- **数据验证**: Zod
- **类型安全**: TypeScript

## 📊 数据库设计

### 核心表结构

#### 1. 用户表 (users)
```sql
- id: String (主键)
- email: String (唯一)
- name: String
- password_hash: String
- avatar_url: String?
- bio: String?
- level: String (beginner/intermediate/advanced)
- points: Int
- created_at/updated_at: DateTime
```

#### 2. 知识库表 (knowledge_base)
```sql
- id: String (主键)
- user_id: String (外键)
- title: String
- content: String
- category: String
- tags: String (JSON)
- type: String (document/recipe/tips)
- file_url: String?
- created_at/updated_at: DateTime
```

#### 3. 菜谱表 (recipes)
```sql
- id: String (主键)
- user_id: String? (外键，可为空表示系统预设)
- name: String
- description: String
- ingredients: String (JSON数组)
- instructions: String (JSON数组)
- difficulty: String (简单/中等/困难)
- cook_time: Int (分钟)
- servings: Int (人份)
- rating: Float
- cuisine: String (菜系)
- tags: String (JSON数组)
- image_url: String?
- created_at/updated_at: DateTime
```

#### 4. 用户菜谱关系表 (user_recipes)
```sql
- id: String (主键)
- user_id: String (外键)
- recipe_id: String (外键)
- liked: Boolean
- rating: Float?
- created_at: DateTime
```

#### 5. 对话表 (conversations)
```sql
- id: String (主键)
- user_id: String (外键)
- title: String
- created_at/updated_at: DateTime
```

#### 6. 消息表 (messages)
```sql
- id: String (主键)
- conversation_id: String (外键)
- role: String (user/assistant)
- content: String
- timestamp: DateTime
```

#### 7. 学习进度表 (learning_progress)
```sql
- id: String (主键)
- user_id: String (外键)
- course_id: String
- course_name: String
- progress: Int (0-100)
- completed_at: DateTime?
- created_at/updated_at: DateTime
```

#### 8. 用户成就表 (user_achievements)
```sql
- id: String (主键)
- user_id: String (外键)
- achievement_type: String
- title: String
- description: String
- icon_url: String?
- earned_at: DateTime
```

#### 9. 用户技能表 (user_skills)
```sql
- id: String (主键)
- user_id: String (外键)
- skill_name: String
- level: Int (0-100)
- created_at/updated_at: DateTime
```

## 🔐 认证系统

### JWT Token 认证
- 使用 `jose` 库生成和验证 JWT token
- Token 有效期: 7天
- 密码使用 bcryptjs 加密 (强度: 12)

### 认证流程
1. 用户注册/登录
2. 服务器验证凭据
3. 生成 JWT token
4. 客户端存储 token
5. 后续请求携带 `Authorization: Bearer <token>`

## 🛠️ API 接口设计

### 认证相关 (/api/auth)
- `POST /auth/register` - 用户注册
- `POST /auth/login` - 用户登录
- `GET /auth/me` - 获取当前用户信息

### 用户相关 (/api/users)
- `GET /users/profile` - 获取用户资料
- `PUT /users/profile` - 更新用户资料
- `GET /users/stats` - 获取用户统计数据

### 知识库相关 (/api/knowledge)
- `GET /knowledge` - 获取知识库列表 (支持分页、搜索、筛选)
- `POST /knowledge` - 创建知识条目
- `GET /knowledge/[id]` - 获取知识详情
- `PUT /knowledge/[id]` - 更新知识条目
- `DELETE /knowledge/[id]` - 删除知识条目

### 菜谱相关 (/api/recipes)
- `GET /recipes` - 获取菜谱列表 (支持分页、搜索、筛选)
- `POST /recipes` - 创建菜谱
- `GET /recipes/[id]` - 获取菜谱详情
- `PUT /recipes/[id]` - 更新菜谱
- `DELETE /recipes/[id]` - 删除菜谱
- `POST /recipes/[id]/like` - 收藏/取消收藏菜谱

### 对话相关 (/api/conversations)
- `GET /conversations` - 获取对话列表
- `POST /conversations` - 创建新对话
- `GET /conversations/[id]` - 获取对话详情
- `POST /conversations/[id]/messages` - 发送消息
- `DELETE /conversations/[id]` - 删除对话

## 📝 数据验证

使用 Zod 进行严格的数据验证：

```typescript
// 用户注册验证
const registerSchema = z.object({
  email: z.string().email('请输入有效的邮箱地址'),
  name: z.string().min(2, '姓名至少需要2个字符'),
  password: z.string().min(6, '密码至少需要6个字符')
});

// 菜谱创建验证
const createRecipeSchema = z.object({
  name: z.string().min(1, '菜谱名称不能为空'),
  ingredients: z.array(z.string()).min(1, '至少需要一个食材'),
  difficulty: z.enum(['简单', '中等', '困难']),
  // ...
});
```

## 🗃️ 数据库操作

### Prisma 客户端
```typescript
// 全局单例模式
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: dev ? ['query'] : [],
});
```

### 查询示例
```typescript
// 获取用户菜谱（包含关联数据）
const recipes = await prisma.recipe.findMany({
  where: { userId },
  include: {
    user: { select: { name: true, avatarUrl: true } },
    userRecipes: { where: { userId: currentUserId } }
  },
  orderBy: { createdAt: 'desc' }
});
```

## 🧪 测试数据

### 种子数据 (prisma/seed.ts)
- 2个测试用户账户
- 3个系统预设菜谱
- 用户知识库条目
- 用户技能和成就数据

### 测试账户
- **chef@example.com** / 123456 (普通用户)
- **admin@example.com** / 123456 (管理员)

## 🚀 部署配置

### 环境变量
```env
DATABASE_URL="file:./dev.db"  # SQLite (开发)
JWT_SECRET="your-secret-key"
APP_URL="http://localhost:5173"
```

### 生产环境
```env
DATABASE_URL="postgresql://..."  # PostgreSQL (生产)
JWT_SECRET="strong-random-secret"
APP_URL="https://your-domain.com"
```

## 📈 性能优化

### 数据库优化
- 适当的索引设计
- 分页查询避免大数据量
- 使用 select 字段限制返回数据
- JSON 字段存储数组数据（tags, ingredients）

### 缓存策略
- Prisma 查询缓存
- JWT token 缓存验证
- 静态资源缓存

## 🔒 安全措施

### 数据安全
- 密码 bcrypt 加密
- JWT token 有效期控制
- 输入数据严格验证
- SQL 注入防护 (Prisma ORM)

### API 安全
- 认证中间件
- 用户权限验证
- 错误信息脱敏
- CORS 配置

## 📊 监控和日志

### 开发环境
- Prisma 查询日志
- API 错误日志
- 控制台调试输出

### 生产环境
- 结构化日志
- 错误监控
- 性能指标
- 数据库连接监控

## 🔄 下一步规划

### 即将实现的功能
1. **AI 集成**: OpenAI/Claude API 集成
2. **文件上传**: 支持图片和文档上传
3. **实时通信**: WebSocket 支持
4. **搜索优化**: 全文搜索功能
5. **缓存层**: Redis 缓存
6. **消息队列**: 异步任务处理
7. **数据分析**: 用户行为分析
8. **API 限流**: 防止滥用

### 扩展性考虑
- 微服务架构迁移
- 数据库分片
- CDN 集成
- 负载均衡
- 容器化部署

---

## 🎯 总结

当前后端架构已经实现了：
✅ 完整的用户认证系统
✅ 数据库模型和关系设计
✅ RESTful API 接口
✅ 数据验证和类型安全
✅ 测试数据和API验证
✅ 安全措施和错误处理

这为厨艺 AI Agent 项目提供了坚实的后端基础，支持前端的所有功能需求，并为后续的 AI 功能集成做好了准备。 