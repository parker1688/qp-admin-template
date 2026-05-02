import config from '@/config'
import request from '@/utils/request'
import sha256 from 'js-sha256'

// 配置
export function getConfig() {
  return request.get({ url: '/admin/home/config' })
}


// 登录
export function login(params: Record<string, any>) {
  // params.password=sha256(params.password)
  return request.post({ url: '/api/base/nologin/login', params: { ...params } })
}

// 获取 CSRF token（会由后端设置 CSRF-Token Cookie）
export function getCsrfToken() {
  return request.get({ url: '/api/base/nologin/csrf-token' })
}

// 退出登录
export function logout() {
  return request.get({ url: '/api/auth/token/outlogin' })
}


//获取用户列表
export function getUserList(params: Record<string, any>) {
  return request.get({ url: '/api/fcUserMaterial/findPage', params })
}
// 用户信息详情
export function getUserInfo(params: Record<string, any>) {
  return request.get({ url: '/api/fcUserMaterial/findByKey', params })
}
//更改用户信息
export function updateUserInfo(params: Record<string, any>) {
  return request.post({ url: '/api/fcUserMaterial/update', params })
}
// 禁用启用用户
export function updateUserInfoStatus(params: Record<string, any>) {
  return request.post({ url: '/api/fcUserMaterial/update/status', params })
}

//用户登录日志
export function userFcLoginLog(params: Record<string, any>) {
  return request.get({ url: '/api/fcLoginLog/findPage', params })
}

//用户账变查询
export function userFcTranscation(data: Record<string, any>) {
  let params: Record<string, any> = {};
  Object.keys(data).forEach((_key) => {
    const key = _key as keyof typeof data;
    if (data[key] !== '') {
      params[key] = data[key];
    }
  });
  return request.get({ url: '/api/fcTranscation/findPage', params })
}
//用户金额补扣
export function userFcUserWalletManagerOpt(params: Record<string, any>) {
  return request.post({ url: '/api/fcUserWallet/managerOpt', params })
}


// 菜单路由
export function getTokenMenu() {
  return request.get({ url: '/api/auth/token/menus' })
}
//修改密码
export function updataPassword(params: Record<string, any>) {
  return request.post({ url: '/api/auth/token/upassword', params })
}


// 添加  假设接口
export function add() {
  return request.post({ url: '' })
}
//编辑
export function edit() {
  return request.put({ url: '' })
}
//详情
export function detail() {
  return request.put({ url: '' })
}
//删除
export function delets() {
  return request.post({ url: '' })
}
//列表
export function list() {
  return request.get({ url: '' })
}

