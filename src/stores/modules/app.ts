import { getConfig } from '@/api/user'
import { defineStore } from 'pinia'
import { getLanguage } from '@/locales/index';
interface AppSate {
  config: Record<string, any>
  isMobile: boolean
  isCollapsed: boolean
  isRouteShow: boolean
  language: string
  gameOneMenuList: Array<{ text: string; game_type: string }>
}

const useAppStore = defineStore({
  id: 'app',
  state: (): AppSate => {
    return {
      config: {
        webBackdrop:'@/account/images/logo.jpg',
        webLogo:"@/account/images/logo.jpg",
        webName:'鸿运集团规范管理后台'
      },
      isMobile: true,
      isCollapsed: false,
      isRouteShow: true,
      language: getLanguage(),
      gameOneMenuList:[
        {text: "电游", game_type: 'elecgame'},
        {text: "真人", game_type: 'live'},
        {text: "彩票", game_type: 'lottery'},
        {text: "棋牌", game_type: 'chess',},
        {text: "电竞", game_type: 'esport'},
        {text: "捕鱼", game_type: 'fish',},
        {text: "体育", game_type: 'sport'},
      ]
    }
  },
  actions: {
    setMobile(value: boolean) {
      this.isMobile = value
    },
    setLanguage(language: string) {
      this.language = language;
      localStorage.setItem('language', language);
    },
    toggleCollapsed(toggle?: boolean) {
      this.isCollapsed = toggle ?? !this.isCollapsed
    },

    refreshView() {
      this.isRouteShow = false
      nextTick(() => {
        this.isRouteShow = true
      })
    }
  }
})

export default useAppStore
