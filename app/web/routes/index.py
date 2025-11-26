from flask import Blueprint, render_template, redirect, url_for, request, flash, session
try:
    from flask_babel import gettext as _
except ImportError:
    # 如果Flask-Babel不可用，使用简单的翻译函数
    def _(text):
        return text
from app.domain.auth.services import auth_service
from app.web.utils.notifications import notify_success, notify_error, notify_info, notify_warning
from app.web.utils.notifications import notify_primary, notify_secondary, notify_system
from app.dao.user_dao import user_dao
from app.dao.database import db

index_bp = Blueprint('index', __name__)

@index_bp.route('/')
def index():
    return render_template('index/index.html')

@index_bp.route('/notifications-demo')
def notifications_demo():
    """通知系统演示页面"""
    # 所有消息均为2秒显示且不可手动关闭
    notify_success('这是一条成功消息 - 2秒后自动关闭且不可手动关闭')
    notify_info('这是一条信息提示 - 2秒后自动关闭且不可手动关闭')
    notify_warning('这是一条警告消息 - 2秒后自动关闭且不可手动关闭')
    notify_error('这是一条错误消息 - 2秒后自动关闭且不可手动关闭')
    notify_primary('这是一条主要消息 - 2秒后自动关闭且不可手动关闭')
    notify_secondary('这是一条次要消息 - 2秒后自动关闭且不可手动关闭')
    notify_system('这是一条系统消息 - 2秒后自动关闭且不可手动关闭')
    
    # 如果需要自定义时长或可关闭性，仍可通过参数指定
    # notify_success('自定义显示时长为5秒', duration=5000, dismissible=True)
    
    return render_template('index/index.html')

@index_bp.route('/login')
def login():
    return render_template('index/login.html')

@index_bp.route('/login_submit', methods=['POST'])
def login_submit():
    username = request.form.get('username')
    password = request.form.get('password')
    role = request.form.get('role')
    
    # 使用指定角色验证登录
    user = auth_service.verify_login(username, password, role)
    
    if not user:
        notify_error(_('Incorrect username or password'))
        return redirect(url_for('index.login'))
    
    # 登录成功，存储用户信息到会话
    session['user_id'] = user['id']
    session['username'] = user['username']
    session['role'] = user['role']
    session['user_type'] = user['role']  # 添加user_type
    
    # 添加头像信息到会话
    if 'avatar_url' in user:
        session['avatar_url'] = user['avatar_url']
    
    print(f"[DEBUG] 登录成功后的session内容: {dict(session)}")
    
    # 登录成功通知
    notify_success(_('Welcome back, {}').format(user['username']))
    
    # 根据角色重定向到相应页面
    if user['role'] == 'admin':
        print(f"[DEBUG] 重定向到管理员页面")
        return redirect(url_for('admin.dashboard'))
    elif user['role'] == 'collaborator':
        print(f"[DEBUG] 重定向到合作者页面")
        return redirect(url_for('collaborator.home'))
    else:  # advertiser
        print(f"[DEBUG] 重定向到广告主页面")
        return redirect(url_for('advertiser.home'))

@index_bp.route('/register')
def register():
    return render_template('index/register.html')

@index_bp.route('/register_submit', methods=['POST'])
def register_submit():
    username = request.form.get('username')
    email = request.form.get('email')
    phone_number = request.form.get('phone_number')
    password = request.form.get('password')
    confirm_password = request.form.get('confirm_password')
    role = request.form.get('role', 'collaborator')
    
    # 简单的表单验证
    if not all([username, email, password, confirm_password]):
        notify_warning(_('All fields are required'))
        return redirect(url_for('index.register'))
    
    if password != confirm_password:
        notify_error(_('Password confirmation does not match'))
        return redirect(url_for('index.register'))
    
    # 验证用户名长度
    if len(username) < 4 or len(username) > 20:
        notify_error(_('Username must be between 4-20 characters'))
        return redirect(url_for('index.register'))
    
    # 验证密码强度
    if len(password) < 8:
        notify_error(_('Password must be at least 8 characters'))
        return redirect(url_for('index.register'))
    
    # 检查用户名和邮箱是否已存在
    if user_dao.get_user_by_username(username):
        notify_error(_('Username already exists'))
        return redirect(url_for('index.register'))
    
    if user_dao.get_user_by_email(email):
        notify_error(_('Email already exists'))
        return redirect(url_for('index.register'))
    
    # 准备注册数据
    user_data = {
        'username': username,
        'email': email,
        'password': password,
        'phone_number': phone_number
    }
    
    # 根据角色注册用户
    if role == 'advertiser':
        # 广告主默认公司名称
        user_data['company_name'] = '未设置'
        query = """
        INSERT INTO advertisers (username, email, password, phone_number, company_name, created_at)
        VALUES (%s, %s, %s, %s, %s, NOW())
        """
        params = (username, email, password, phone_number, user_data['company_name'])
    else:  # 默认为合作者
        query = """
        INSERT INTO collaborators (username, email, password, phone_number, created_at)
        VALUES (%s, %s, %s, %s, NOW())
        """
        params = (username, email, password, phone_number)
    
    # 执行注册
    try:
        result = db.execute(query, params)
        if result:
            notify_success(_('Registration successful, please login'))
            return redirect(url_for('index.login'))
        else:
            notify_error(_('Registration failed, please try again later'))
            return redirect(url_for('index.register'))
    except Exception as e:
        print(f"注册错误: {e}")
        notify_error(_('An error occurred during registration, please try again later'))
        return redirect(url_for('index.register'))

@index_bp.route('/admin_login')
def admin_login():
    return render_template('index/admin_login.html')

@index_bp.route('/admin_login_submit', methods=['POST'])
def admin_login_submit():
    username = request.form.get('username')
    password = request.form.get('password')
    
    # 指定角色为admin进行验证
    user = auth_service.verify_login(username, password, 'admin')
    
    if not user:
        notify_error(_('Incorrect administrator account or password'))
        return redirect(url_for('index.admin_login'))
    
    # 登录成功，存储管理员信息到会话
    session['user_id'] = user['id']
    session['username'] = user['username']
    session['role'] = 'admin'
    session['user_type'] = 'admin'  # 添加user_type，与普通用户登录保持一致
    
    # 管理员登录成功通知
    notify_success(_('Welcome back, Administrator {}').format(user['username']))
    
    return redirect(url_for('admin.dashboard'))

@index_bp.route('/logout')
def logout():
    username = session.get('username', '')
    # 保存语言设置
    language = session.get('language', 'zh')
    # 清除会话数据
    session.clear()
    # 恢复语言设置
    session['language'] = language
    notify_info(_('Successfully logged out, goodbye {}').format(username))
    return redirect(url_for('index.index'))

@index_bp.route('/set_language/<language>')
def set_language(language=None):
    """设置语言"""
    if language and language in ['zh', 'en']:
        # 设置 session
        session['language'] = language
        
        # 创建响应并设置 Cookie
        response = redirect(request.referrer or url_for('index.index'))
        # 设置持久化 Cookie，有效期 30 天
        response.set_cookie('app_language', language, max_age=30*24*60*60, 
                          secure=False, httponly=False, samesite='Lax')
        return response
    
    return redirect(request.referrer or url_for('index.index')) 