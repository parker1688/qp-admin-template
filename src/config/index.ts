const config = {
    terminal: 1, //终端
    title: '后台管理系统', //网站默认标题
    version: '', //版本号
    // 优先使用显式后端地址，避免环境变量名差异导致请求落到错误环境
    baseUrl: `${import.meta.env.VITE_APP_BASE_URL || import.meta.env.VITE_API_BASE_URL || ''}/`, //请求接口域名
    urlPrefix: '', //请求默认前缀
    timeout: 10 * 1000 //请求超时时长
}

export default config
