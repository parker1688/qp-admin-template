import configs from '@/config'
import { PageEnum } from '@/enums/pageEnum'
import { ContentTypeEnum, RequestCodeEnum, RequestMethodsEnum } from '@/enums/requestEnums'
import router from '@/router'
import { removeEmptyFields } from '@/utils/util'
import { AxiosError, type AxiosRequestConfig } from 'axios'
import { merge } from 'lodash'
import NProgress from 'nprogress'
import { clearAuthInfo, getToken } from '../auth'
import feedback from '../feedback'
import { Axios } from './axios'
import type { AxiosHooks } from './type'
// 处理axios的钩子函数
const axiosHooks: AxiosHooks = {
  requestInterceptorsHook(config) {
    NProgress.start()
    const { withToken, isParamsToData } = config.requestOptions
    const params = config.params || {}
    const headers = config.headers || {}

    // CSRF: copy token from cookie to request header for non-GET verification.
    if (typeof document !== 'undefined') {
      const matched = document.cookie.match(/(?:^|; )CSRF-Token=([^;]*)/)
      if (matched?.[1]) {
        headers['X-CSRF-Token'] = decodeURIComponent(matched[1])
      }
    }

    // 添加token
    if (withToken) {
      const token = getToken()
      headers.Token = token
    }
    // POST请求下如果无data，则将params视为data
    if (
      (isParamsToData &&
        !Reflect.has(config, 'data') &&
        config.method?.toUpperCase() === RequestMethodsEnum.POST) ||
      config.method?.toUpperCase() === RequestMethodsEnum.PUT
    ) {
      config.data = params
      config.params = {}
    }
    removeEmptyFields(config.data)
    config.data = { ...config.data }
    //headers.cookies='aws_session=ZDA2Y_d06af270-1dd7-495d-8967-22572684d15c; Path=/api/; HttpOnly;'
    config.headers = headers
    return config
  },
  requestInterceptorsCatchHook(err) {
    NProgress.done()
    return err
  },
  async responseInterceptorsHook(response) {
    NProgress.done()
    const { isTransformResponse, isReturnDefaultResponse } = response.config.requestOptions
    response = response
    //返回默认响应，当需要获取响应头及其他数据时可使用
    if (isReturnDefaultResponse) {
      return response
    }
    // 是否需要对数据进行处理
    if (!isTransformResponse) {
      return response
    }
    const { data } = response
    switch (data.code) {
      case RequestCodeEnum.SUCCESS:
        if ((data as any).success) {
          data.msg && feedback.msgSuccess(data.msg)
        }
        return data

      case RequestCodeEnum.LOGIN_ACCOUNT_ERROR:
      case RequestCodeEnum.LOGIN_ACCOUNT_DISABLE:
      case RequestCodeEnum.REQUEST_400_ERROR:
      case RequestCodeEnum.FAILED:
      case RequestCodeEnum.SYSTEM_ERROR:
      case RequestCodeEnum.REQUEST_404_ERROR:
        data.msg && feedback.msgError(data.msg)
        return Promise.reject(data)
      case RequestCodeEnum.NO_PERMISSTION:
      case RequestCodeEnum.REQUEST_401_ERROR:
        clearAuthInfo()
        router.push(PageEnum.LOGIN)
        return Promise.reject()
      case RequestCodeEnum.SYSTEM_700_ERROR:
        router.push(PageEnum.SETPWD)
        return Promise.reject(data)
      case RequestCodeEnum.SYSTEM_701_ERROR:
        router.push(PageEnum.GOODLECODE)
        return Promise.reject(data)
      case RequestCodeEnum.SYSTEM_703_ERROR:
        router.push(PageEnum.CHECKCODE)
        return Promise.reject(data)
      default:
        return data
    }
  },
  responseInterceptorsCatchHook(error) {
    NProgress.done()
    if (error.code !== AxiosError.ERR_CANCELED) {
      error.message && feedback.msgError(error.message)
    }
    return Promise.reject(error)
  }
}

const defaultOptions: AxiosRequestConfig = {
  timeout: 10 * 1000,
  // 基础接口地址
  // baseURL: configs.baseUrl,
  baseURL: '',
  headers: {
    'Content-Type': ContentTypeEnum.JSON
  },
  // 处理 axios的钩子函数
  axiosHooks: axiosHooks,
  // 每个接口可以单独配置
  requestOptions: {
    // 是否将params视为data参数，仅限post请求
    isParamsToData: true,
    //是否返回默认的响应
    isReturnDefaultResponse: false,
    // 需要对返回数据进行处理
    isTransformResponse: true,
    // 接口拼接地址
    //urlPrefix: '/api',
    urlPrefix: configs.urlPrefix,
    // 忽略重复请求
    ignoreCancelToken: false,
    // 是否携带token
    withToken: true,
    // 开启请求超时重新发起请求请求机制
    isOpenRetry: true,
    // 重新请求次数
    retryCount: 2
  }
}

function createAxios(opt?: Partial<AxiosRequestConfig>) {
  return new Axios(
    // 深度合并
    merge(defaultOptions, opt || {})
  )
}

const request = createAxios()
export default request
