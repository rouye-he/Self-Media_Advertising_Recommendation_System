# 广告主合作者管理系统

基于Flask的广告主与合作者对接平台，支持广告主发布任务、合作者接单及管理员监控。

## 新增功能

### 邀请合作模态框

系统新增了通用的邀请合作模态框组件，方便广告主向合作者发送合作邀请：

1. **主要功能**：
   - 在合作者列表页面点击"邀请合作"按钮即可打开模态框
   - 显示当前广告主已发布的所有广告任务
   - 从列表中选择一个广告任务进行邀请
   - 添加个性化邀请说明
   - 发送邀请后自动在数据库中创建合作请求记录

2. **技术特性**：
   - 模态框组件完全通过JavaScript动态创建，无需刷新页面
   - 使用Fetch API与后端进行异步数据通信
   - 支持加载状态、成功/错误提示、表单验证等
   - 自动检查是否已经发送过邀请，避免重复操作
   - 响应式设计，适配各种屏幕尺寸

3. **通用性设计**：
   - 模态框样式和功能被封装为可复用的组件
   - 支持不同尺寸（小、中、大、超大）和主题（默认、成功、危险、警告、信息）
   - 可在系统任何地方调用，便于功能扩展

### 使用方法

1. **发送邀请**：
   - 在合作者列表页或详情页，点击"邀请合作"按钮
   - 在弹出的模态框中选择一个已发布的广告任务
   - 填写邀请说明，告诉合作者为什么选择他/她
   - 点击"发送邀请"按钮完成操作

2. **对于开发者**：
   - 引入模态框样式：`<link rel="stylesheet" href="{{ url_for('static', filename='css/components/modal.css') }}">`
   - 引入模态框脚本：`<script src="{{ url_for('static', filename='js/components/modal.js') }}"></script>`
   - 调用邀请模态框：`window.invitationModal.open(collaboratorId, collaboratorName);`
   - 可选参数：可自定义模态框尺寸、主题和回调函数

### 集中式通知系统

系统现已实现基于Flask的flash消息的集中式通知系统：

1. **多种通知类型**：
   - `success`：成功消息，绿色背景，成功图标
   - `info`：信息提示，蓝色背景，信息图标
   - `warning`：警告消息，黄色背景，警告图标
   - `error`：错误消息，红色背景，错误图标
   - `primary`：主要消息，深蓝色背景，铃铛图标
   - `secondary`：次要消息，灰色背景，铃铛图标
   - `system`：系统消息，紫色背景，齿轮图标

2. **通知显示特性**：
   - 所有通知自动显示在右上角
   - 支持动画效果，平滑出现
   - 支持自动消失（5秒后）
   - 带有对应类型的图标
   - 可手动关闭

3. **使用便捷**：
   - 提供简单易用的助手函数
   - 所有通知集中在基础模板显示
   - 支持在任何视图函数中调用

### 使用方法

1. **在视图函数中发送通知**：
   ```python
   from app.web.utils.notifications import notify_success, notify_error
   
   # 发送成功通知
   notify_success('操作成功完成')
   
   # 发送错误通知
   notify_error('操作失败，请重试')
   ```

2. **测试通知系统**：
   访问 `/notifications-demo` 路由可以查看所有类型的通知示例

### 用户登录与访问控制

系统现已实现基于真实数据库数据的用户登录验证和访问控制功能：

1. **多角色登录验证**：
   - 支持三种用户角色：管理员、广告主和合作者
   - 根据不同角色从对应数据库表验证用户名和密码
   - 管理员通过单独的入口登录系统

2. **页面访问控制**：
   - 所有页面已实现角色访问权限控制
   - 未登录用户无法访问任何需要认证的页面
   - 已登录用户只能访问与自身角色相匹配的页面
   - 访问未授权页面会显示错误信息并重定向

3. **错误提示功能**：
   - 登录失败时显示友好的错误提示
   - 访问未授权页面时给出明确提示

### 使用方法

1. **普通用户登录**：
   - 访问登录页面：`/login`
   - 输入用户名、密码，选择对应的角色（广告主或合作者）
   - 点击"登录"按钮提交

2. **管理员登录**：
   - 访问管理员登录页面：`/admin_login`
   - 输入管理员账号和密码
   - 点击"登录系统"按钮提交

3. **登出系统**：
   - 访问登出链接：`/logout`
   - 系统将清除会话数据并重定向至首页

### 管理员模块横向导航栏

管理员后台各功能模块现已添加横向导航栏，提供更清晰的功能分类和直观的子页面导航：

1. **仪表盘概览**：
   - 实时监控：展示在线用户数、交易额、新发任务等实时数据和系统状态

### 管理员实时数据监控页面

系统新增了管理员实时数据监控页面(realtime.html)，提供平台运行状态的实时监控：

1. **顶部数据卡片**：
   - 当前在线用户数：显示当前登录系统的用户数量
   - 今日活跃度：显示今日系统活动总数
   - 今日交易额：显示今日平台交易总金额
   - 进行中任务：显示当前状态为"进行中"的广告任务数量

2. **实时活动流**：
   - 显示最近的系统活动，包括用户登录、任务创建、合作建立等
   - 每个活动条目包含用户信息、活动类型、时间和详情
   - 支持手动刷新功能

3. **数据统计图表**：
   - 今日活动分布：显示不同类型活动的数量分布
   - 用户在线分布：显示不同角色(广告主、合作者、管理员、游客)的用户分布
   - 任务状态监控：显示不同状态(草稿、已发布、进行中、已完成、已取消)的任务数量

4. **最近交易记录**：
   - 表格形式展示最近的交易记录
   - 包含交易ID、用户信息、交易类型、金额、描述、状态和时间

5. **技术特性**：
   - 使用Chart.js绘制响应式图表
   - 支持30秒自动刷新统计数据
   - 提供手动刷新按钮刷新活动流和交易记录
   - 页面布局采用Bootstrap网格系统，完全响应式设计

6. **近期修复**：
   - 修复了活动分布图表数据API中的变量未定义问题
   - 优化了数据获取逻辑，确保所有图表正常显示
   - 实现了基于实际数据库表结构的数据统计，替代了模拟数据

### 使用方法

管理员登录系统后，可以通过以下路径访问实时监控页面：

1. 从左侧菜单进入"仪表盘概览"
2. 点击顶部横向菜单中的"实时监控"选项
3. 页面将自动加载并显示实时数据

实时监控页面还支持以下交互：
- 点击活动列表右上角的"刷新"按钮更新最近活动
- 点击交易记录右上角的"刷新"按钮更新最近交易
- 鼠标悬停在图表上可查看详细数据

### 广告主首页导航栏

广告主首页现在包含一个横向导航栏，提供以下三个子页面：

1. **数据概览**：展示广告主的核心指标统计，包括广告任务数量、活跃合作数量和待处理请求数量，以及近期活动趋势和合作者分布图表。

2. **推荐合作者**：基于广告主偏好自动推荐潜在合作者，支持按类型筛选（社交媒体、内容创作、视频制作等）。

3. **平台通知**：集中展示系统更新、合作申请、活动推荐等平台通知，支持已读/未读标记和分页浏览。

### 使用方法

在登录管理员账户后，可通过左侧菜单进入各主要功能模块，再通过横向导航栏切换到具体子功能页面。

在登录广告主账户后，进入首页会自动显示"数据概览"页面。您可以通过顶部导航栏切换到不同的内容页面：

- 点击"数据概览"查看您的核心数据统计
- 点击"推荐合作者"浏览系统为您推荐的潜在合作对象
- 点击"平台通知"查看所有系统通知和提醒

从"推荐合作者"页面，您可以直接点击"发起合作"按钮向特定合作者发送合作邀请，或点击"查看更多合作者"进入完整的合作者搜索页面。

## 项目结构

项目采用分层架构，主要模块包括：

- `/app/web/routes`：Web路由层，处理HTTP请求
- `/app/domain`：业务逻辑层，处理核心业务规则
- `/app/dao`：数据访问层，处理数据库交互
  - `/app/dao/database.py`：数据库连接模块，提供数据库操作接口
  - `/app/dao/user_dao.py`：用户数据访问对象，处理用户相关的数据库操作
- `/app/web/auth_decorators.py`：访问控制装饰器，实现页面访问权限控制
- `/app/web/utils/notifications.py`：通知助手模块，提供不同类型的通知函数

## 数据库连接

项目使用MySQL数据库，通过以下步骤配置数据库连接：

1. 确保已安装MySQL数据库，并创建名为`AdConnectDB`的数据库
2. 在`app/config/settings.py`中配置数据库连接参数：
   ```python
   MYSQL_HOST = 'localhost'     # 数据库主机地址
   MYSQL_USER = 'root'          # 数据库用户名
   MYSQL_PASSWORD = '123456'    # 数据库密码
   MYSQL_DB = 'AdConnectDB'     # 数据库名
   MYSQL_PORT = 3306            # 数据库端口
   ```
3. 数据库表结构需要手动创建，或使用数据库初始化脚本

### 数据库连接使用示例

在DAO层中使用数据库连接：
```python
from app.dao.database import db

# 查询数据
results = db.execute_query("SELECT * FROM users WHERE role = %s", ('advertiser',))

# 查询单条数据
user = db.execute_one("SELECT * FROM users WHERE id = %s", (user_id,))

# 执行插入/更新操作
db.execute("INSERT INTO users (username, email) VALUES (%s, %s)", (username, email))
```

## 数据库管理工具

项目提供了一系列数据库管理工具脚本，位于`database_manage`目录下：

### 广告任务数据生成工具

可以使用以下命令生成测试广告任务数据：

```bash
# 生成20条状态为published的广告任务数据
python database_manage/generate_ad_tasks.py
```

此脚本会自动连接数据库并生成多样化的广告任务数据，所有生成的任务状态均为`published`。生成的数据包括：
- 任务标题和描述
- 预算金额（范围1000-50000）
- 目标受众人群
- 平台要求
- 内容格式和风格
- 具体合作要求

## 安装与运行

1. 安装依赖：`pip install -r requirements.txt`
2. 配置数据库：按照上述说明配置MySQL数据库
3. 运行应用：`python run.py`

## 公共组件使用指南

### 分页组件

本项目提供了标准化的分页解决方案，包含后端分页逻辑和前端分页交互。

#### 后端分页使用方法

1. 导入分页工具
```python
from app.web.pagination import create_pagination
```

2. 在路由函数中使用
```python
@app.route('/your_list_route')
def your_list_function():
    # 获取总数据量
    all_items = your_dao.get_all_items()
    total = len(all_items)
    
    # 使用分页工具创建分页数据
    pagination_data = create_pagination(
        total_items=total,
        per_page=10,  # 每页显示条数
        record_name='记录名称'  # 显示"共xx条记录名称"
    )
    
    # 获取当前页数据
    offset = pagination_data['offset']
    limit = pagination_data['limit']
    current_page_items = all_items[offset:offset + limit]
    
    # 渲染模板，传入分页对象
    return render_template('your_template.html',
                          items=current_page_items,
                          pagination=pagination_data['pagination'])
```

#### 前端分页使用方法

1. 在HTML模板中添加分页锚点和分页控件
```html
<!-- 内容列表 -->
<div class="your-list-container">
    <!-- 列表内容 -->
</div>

<!-- 分页锚点和控件 -->
{% if items and items|length > 0 %}
<div id="pagination-anchor" class="pagination-container">
    {{ pagination.links }}
</div>
{% endif %}
```

2. 在模板的脚本区域引入并初始化分页处理器
```html
{% block scripts %}
{{ super() }}
<script src="{{ url_for('static', filename='js/components/pagination.js') }}"></script>
<script>
document.addEventListener('DOMContentLoaded', function() {
    // 初始化分页处理器
    new PaginationHandler('.pagination-container', 'pagination-anchor', 'your_page_scroll_position');
});
</script>
{% endblock %}
```

3. 在主CSS文件中引入分页样式
```html
<link rel="stylesheet" href="{{ url_for('static', filename='css/components/pagination.css') }}">
```

这样设置后，分页组件将自动处理分页跳转、页面定位和滚动位置记忆功能，确保用户体验的连贯性。

## 功能模块

### 管理员功能

#### 系统设置

- **基础配置**：可设置系统的基本参数。
- **默认头像设置**：管理员可以更新广告主和合作者的默认头像。仅支持PNG格式，建议尺寸为200x200像素。更新后的头像将立即应用于所有未设置自定义头像的用户。 