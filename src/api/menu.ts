import request from '@/utils/request'

// 菜单列表
export function menuLists(params?: Record<string, any>) {
  return request.get({ url: '', params })
}

// 添加菜单
export function menuAdd(params: Record<string, any>) {
  return request.post({ url: '', params })
}

// 编辑菜单
export function menuEdit(params: Record<string, any>) {
  return request.put({ url: '' + params.id, params })
}

// 菜单删除
export function menuDelete(params: Record<string, any>) {
  return request.delete({ url: '' + params.id, params })
}

// 菜单详情
export function menuDetail(params: Record<string, any>) {
  return request.get({ url: '' + params.id, params })
}
