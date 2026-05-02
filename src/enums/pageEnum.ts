export enum PageEnum {
    //登录页面
    LOGIN = '/login',
    //设置密码
    SETPWD = '/setPaw',
    //设置谷歌
    GOODLECODE = '/googleCode',
    //验证码检测
    CHECKCODE = '/checkCode',
    //无权限页面
    ERROR_403 = '/403',
    // 404
    ERROR_404 = '/:pathMatch(.*)*',
    INDEX = '/'
}
