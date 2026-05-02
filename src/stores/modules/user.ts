import { getCsrfToken, getTokenMenu, login, logout } from '@/api/user'
import { requestGameManageInfo, systemManageApi } from '@/api/systemManage'
import { gameManageApi, requestGameManageInfo as requestMerchantInfo } from '@/api/gameManage'

import { PERMS_KEY, TOKEN_KEY, USER_KEY } from '@/enums/cacheEnums'
import { PageEnum } from '@/enums/pageEnum'
import { menusFn } from '@/hooks/useLockFn'
import router, { filterAsyncRoutes } from '@/router'
import { clearAuthInfo, getToken } from '@/utils/auth'
import cache from '@/utils/cache'
import { defineStore } from 'pinia'
import type { RouteRecordRaw } from 'vue-router'
import { RequestCodeEnum } from '@/enums/requestEnums'

// 登录信息接口
interface LoginInfo {
  Token: string
  PermsList: string
  MerchantCodes: string
  MerchantNames: string
  userName: string
  Id: string
  RoleIds: string
  account_type: number
  department: string
  login_ip: string
  mobile: string
}

function parsePermsList(value?: string): string[] {
  if (!value) return []
  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export interface UserState {
  token: string
  userInfo: Record<string, any>
  loginInfo: Record<string, any>
  routes: RouteRecordRaw[]
  menu: any[]
  perms: string[]
  Limit: any[]
  merchantLists: any[]
  accountType: number
  id: string
  roleIds: string
  department: string
  login_ip: string
  mobile: string
}

const useUserStore = defineStore({
  id: 'user',
  state: (): UserState => ({
    token: getToken() || '',
    userInfo: {},
    loginInfo: {},
    routes: [],
    menu: [],
    perms: [],
    Limit: [],
    merchantLists: [],
    accountType: 0,
    id: '',
    roleIds: '',
    department: '',
    login_ip: '',
    mobile: ''
  }),
  getters: {},
  actions: {
    resetState() {
      this.token = ''
      this.userInfo = {}
      this.loginInfo = {}
      this.perms = []
      this.Limit = []
      this.merchantLists = []
      this.accountType = 0
      this.id = ''
      this.roleIds = ''
      this.department = ''
      this.login_ip = ''
      this.mobile = ''
    },
    login(playload: any) {
      const { userName, password, key } = playload
      return new Promise((resolve, reject) => {
        getCsrfToken()
          .then(() =>
        login({
          userName,
          password,
          key
        })
          )
          .then((res) => {
            if (res.msg) ElMessage.error(res.msg)
            this.getLoginInfo({ ...res.data, userName })
            resolve(res.data)
          })
          .catch((error) => {
            if (error.msg) ElMessage.error(error.msg)
            if (
              error.code === RequestCodeEnum.SYSTEM_703_ERROR ||
              error.code === RequestCodeEnum.SYSTEM_701_ERROR
            ) {
              this.getLoginInfo({ ...error.data, userName })
            }
            reject(error)
          })
      })
    },
    getLoginInfo(item: LoginInfo) {
      this.token = item.Token
      this.loginInfo = item
      this.perms = parsePermsList(item.PermsList)

      // 保存权限列表
      cache.set(PERMS_KEY, parsePermsList(item.PermsList))

      // 保存 token
      cache.set(TOKEN_KEY, item.Token)

      // 将 MerchantCodes 和 MerchantNames 分割并组合成数组
      const merchantCodesArray = item.MerchantCodes ? item.MerchantCodes.split(',') : []
      const merchantNamesArray = item.MerchantNames ? item.MerchantNames.split(',') : []
      const merchantInfoArray = merchantCodesArray.map((code: string, index: number) => ({
        merchant_code: code,
        merchant_name: merchantNamesArray[index] || ''
      }))

      // 保存用户信息
      cache.set(USER_KEY, {
        avatar: 'avatar',
        nickname: item.userName,
        password: '',
        username: item.userName,
        id: item.Id,
        merchantLists: merchantInfoArray,
        roleIds: item.RoleIds,
        accountType: item.account_type,
        department: item.department,
        login_ip: item.login_ip,
        mobile: item.mobile
      })
    },
    logout() {
      return new Promise((resolve, reject) => {
        logout()
          .then(async (res) => {
            this.token = ''
            await router.push(PageEnum.LOGIN)
            clearAuthInfo()
            resolve(res.data)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 用户权限 用户路由
    getUserInfo() {
      return new Promise((resolve) => {
        getTokenMenu().then(async (res) => {
          const menuData = menusFn(res.data) || []
          const userData = cache.get(USER_KEY) || {}
          this.menu = menuData
          this.routes = filterAsyncRoutes(menuData)
          this.perms = cache.get(PERMS_KEY)
          this.userInfo = userData

          // 优先使用实时商户列表，避免登录缓存过期导致多个页面无商户可选。
          try {
            const merchantRes: any = await requestMerchantInfo(gameManageApi.fcMerchantFindPage, {
              current: 1,
              pageSize: 500
            })
            this.merchantLists = merchantRes?.data || []
          } catch {
            this.merchantLists = userData?.merchantLists || []
          }

          this.accountType = userData?.accountType || 0
          this.id = userData?.id || ''
          this.roleIds = userData?.roleIds || ''
          this.department = userData?.department || ''
          this.login_ip = userData?.login_ip || ''
          this.mobile = userData?.mobile || ''
          this.getLimit()
          resolve({ user: userData, menu: menuData })
        })
      })
    },
    getLimit() {
      return new Promise((resolve) => {
        requestGameManageInfo(systemManageApi.adminUserFindPage, {
          current: 1,
          pageSize: 1,
          user_name: this.userInfo.username
        }).then((res) => {
          this.Limit = [res.data[0]?.cur_amount || 0, res.data[0]?.total_amount || 0]
          resolve(null)
        })
      })
    }
    // 路由权限
  }
})

export default useUserStore
