//自定义国际化配置
import { createI18n } from 'vue-i18n';

//本地语言包
import enLocale from './en';
import zhCnLocale from './zh-cn';

const messages = {
    'zhCn': {
        ...zhCnLocale,
    },
    'en': {
        ...enLocale,
    },
};


export const getLanguage = () => {
    //本地缓存获取
    let language = localStorage.getItem('language');
    if(language) {
        return language;
    }
    return 'zhCn'
};

const i18n = createI18n({
    legacy: false,
    locale: getLanguage(),
    messages: messages,
});
export default i18n;
