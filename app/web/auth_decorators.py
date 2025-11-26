from functools import wraps
from flask import session, redirect, url_for
from app.web.utils.notifications import notify_error, notify_warning

def login_required(f):
    """确保用户已登录的装饰器"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            notify_warning('请先登录再访问该页面')
            return redirect(url_for('index.login'))
        return f(*args, **kwargs)
    return decorated_function

def admin_required(f):
    """确保用户是管理员的装饰器"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            notify_warning('请先登录再访问该页面')
            return redirect(url_for('index.login'))
        if session.get('role') != 'admin':
            notify_error('只有管理员才能访问该页面')
            return redirect(url_for('index.index'))
        return f(*args, **kwargs)
    return decorated_function

def advertiser_required(f):
    """确保用户是广告主的装饰器"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        print(f"[DEBUG] advertiser_required 检查 - session内容: {dict(session)}")
        print(f"[DEBUG] user_id in session: {'user_id' in session}")
        print(f"[DEBUG] session.get('role'): {session.get('role')}")
        
        if 'user_id' not in session:
            print(f"[DEBUG] 用户未登录，重定向到登录页面")
            notify_warning('请先登录再访问该页面')
            return redirect(url_for('index.login'))
        if session.get('role') != 'advertiser':
            print(f"[DEBUG] 用户角色不匹配，当前角色: {session.get('role')}")
            notify_error('只有广告主才能访问该页面')
            return redirect(url_for('index.index'))
        
        print(f"[DEBUG] 权限验证通过，继续执行")
        return f(*args, **kwargs)
    return decorated_function

def collaborator_required(f):
    """确保用户是合作者的装饰器"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            notify_warning('请先登录再访问该页面')
            return redirect(url_for('index.login'))
        if session.get('role') != 'collaborator':
            notify_error('只有合作者才能访问该页面')
            return redirect(url_for('index.index'))
        return f(*args, **kwargs)
    return decorated_function 