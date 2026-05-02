export enum ContentTypeEnum {
  // json
  JSON = 'application/json',
  // form-data   上传资源（图片，视频）
  FORM_DATA = 'multipart/form-data;charset=UTF-8'
}

export enum RequestMethodsEnum {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE'
}

export enum RequestCodeEnum {
  SUCCESS = 0, //成功
  FAILED =500, // 失败
   LOGIN_ACCOUNT_ERROR = 100002, //登陆账号或密码错误
   LOGIN_ACCOUNT_DISABLE = 100004, //账号被限制
   REQUEST_400_ERROR = -400, //请求错误
   NO_PERMISSTION = -403, //无相关权限
   REQUEST_404_ERROR = -404, //请求接口不存在
   REQUEST_401_ERROR = -401, //请求接口不存在
   SYSTEM_ERROR = -500 ,//系统错误
   SYSTEM_501_ERROR = 501, //系统错误
   SYSTEM_700_ERROR = -700, //重置用户密码
   SYSTEM_701_ERROR = -701, //绑定谷歌验证码
   SYSTEM_702_ERROR = -702, //已经绑定谷歌验证码
   SYSTEM_703_ERROR = -703, //需要验证谷歌码
}
