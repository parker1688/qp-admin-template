export default class BaseObj {
  public static parse(data: any, obj: any) {
    if (!data) return obj
    Object.keys(obj).some((key) => {
      if (data[key]) {
        obj[key] = data[key]
      }
    })
    return obj
  }
}
