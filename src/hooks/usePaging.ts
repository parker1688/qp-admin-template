import { isArray } from 'lodash-es'
import { reactive, toRaw } from 'vue'

// 分页钩子函数
interface Options {
  current?: number
  pageSize?: number
  fetchFun: (_arg: any) => Promise<any>
  params?: Record<any, any>
  firstLoading?: boolean
}

export function usePaging(options: Options) {
  const { current = 1, pageSize = 10, fetchFun, params = {}, firstLoading = false } = options
  // 记录分页初始参数
  const paramsInit: Record<any, any> = Object.assign({}, toRaw(params))
  // 分页数据
  const pager = reactive({
    current,
    pageSize,
    loading: firstLoading,
    count: 0,
    lists: [] as any[],
    otherData: {} as any
  })
  // 请求分页接口
  const getLists = () => {
    pager.loading = true
    return fetchFun({
      current: pager.current,
      pageSize: pager.pageSize,
      ...params
    }).then((res: any) => {
      pager.count = res?.count || res?.total
      pager.lists = isArray(res.data) ? res.data : isArray(res.data.list) ? res.data.list : [];
      if (res.data && res.data.list && isArray(res.data.list)) {
        let { list, ...otherInfo } = res.data;
        pager.otherData = otherInfo;
      }
      return Promise.resolve(res)
    })
      .catch((err: any) => {
        return Promise.reject(err)
      })
      .finally(() => {
        pager.loading = false
      })
  }
  // 重置为第一页
  const resetPage = () => {
    pager.current = 1
    getLists()
  }
  // 重置参数
  const resetParams = () => {
    Object.keys(paramsInit).forEach((item) => {
      params[item] = paramsInit[item]
    })
    getLists()
  }
  return {
    pager,
    getLists,
    resetParams,
    resetPage
  }
}
