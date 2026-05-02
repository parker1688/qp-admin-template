import configs from '@/config'
import { isObject } from '@vue/shared'
import { cloneDeep } from 'lodash'

/**
 * @description 添加单位
 * @param {String | Number} value 值 100
 * @param {String} unit 单位 px em rem
 */
export const addUnit = (value: string | number, unit = 'px') => {
  return !Object.is(Number(value), NaN) ? `${value}${unit}` : value
}

/**
 * @description 添加单位
 * @param {unknown} value
 * @return {Boolean}
 */
export const isEmpty = (value: unknown) => {
  return value == null && typeof value == 'undefined'
}

/**
 * @description 树转数组，队列实现广度优先遍历
 * @param {Array} data  数据
 * @param {Object} props `{ children: 'children' }`
 */

export const treeToArray = (data: any[], props = { children: 'children' }) => {
  data = cloneDeep(data)
  const { children } = props
  const newData = []
  const queue: any[] = []
  data.forEach((child: any) => queue.push(child))
  while (queue.length) {
    const item: any = queue.shift()
    if (item[children]) {
      item[children].forEach((child: any) => queue.push(child))
      delete item[children]
    }
    newData.push(item)
  }
  return newData
}

export const removeEmptyFields = (obj: { [x: string]: any }) => {
  for (const key in obj) {
    if (typeof obj[key] === 'string' && !/\S/.test(obj[key])) {
      // 判断值为非空字符串且不包含任何非空白字符
      delete obj[key] // 删除该键值对
    } else if (typeof obj[key] === 'object') {
      removeEmptyFields(obj[key]) // 如果值也是对象类型，则递归调用函数进行处理
    }
  }
}

/**
 * @description 数组转
 * @param {Array} data  数据
 * @param {Object} props `{ parent: 'pid', children: 'children' }`
 */

export const arrayToTree = (
  data: any[],
  props = { id: 'id', parentId: 'pid', children: 'children' }
) => {
  data = cloneDeep(data)
  const { id, parentId, children } = props
  const result: any[] = []
  const map = new Map()
  data.forEach((item) => {
    map.set(item[id], item)
    const parent = map.get(item[parentId])
    if (parent) {
      parent[children] = parent[children] ?? []
      parent[children].push(item)
    } else {
      result.push(item)
    }
  })
  return result
}

/**
 * @description 获取正确的路经
 * @param {String} path  数据
 */
export function getNormalPath(path: string) {
  if (path.length === 0 || !path || path == 'undefined') {
    return path
  }
  const newPath = path.replace('//', '/')
  const length = newPath.length
  if (newPath[length - 1] === '/') {
    return newPath.slice(0, length - 1)
  }
  return newPath
}

/**
 * @description对象格式化为Query语法
 * @param { Object } params
 * @return {string} Query语法
 */
export function objectToQuery(params: Record<string, any>): string {
  let query = ''
  for (const props of Object.keys(params)) {
    const value = params[props]
    const part = encodeURIComponent(props) + '='
    if (!isEmpty(value)) {
      if (isObject(value)) {
        for (const key of Object.keys(value)) {
          if (!isEmpty(value[key])) {
            const params = props + '[' + key + ']'
            const subPart = encodeURIComponent(params) + '='
            query += subPart + encodeURIComponent(value[key]) + '&'
          }
        }
      } else {
        query += part + encodeURIComponent(value) + '&'
      }
    }
  }
  return query.slice(0, -1)
}

/**
 * @description 时间格式化
 * @param dateTime { number } 时间戳
 * @param fmt { string } 时间格式
 * @return { string }
 */
// yyyy:mm:dd|yyyy:mm|yyyy年mm月dd日|yyyy年mm月dd日 hh时MM分等,可自定义组合
export const timeFormat = (dateTime: number, fmt = 'yyyy-mm-dd') => {
  // 如果为null,则格式化当前时间
  if (!dateTime) {
    dateTime = Number(new Date())
  }
  // 如果dateTime长度为10或者13，则为秒和毫秒的时间戳，如果超过13位，则为其他的时间格式
  if (dateTime.toString().length == 10) {
    dateTime *= 1000
  }
  const date = new Date(dateTime)
  let ret
  const opt: any = {
    'y+': date.getFullYear().toString(), // 年
    'm+': (date.getMonth() + 1).toString(), // 月
    'd+': date.getDate().toString(), // 日
    'h+': date.getHours().toString(), // 时
    'M+': date.getMinutes().toString(), // 分
    's+': date.getSeconds().toString() // 秒
  }
  for (const k in opt) {
    ret = new RegExp('(' + k + ')').exec(fmt)
    if (ret) {
      fmt = fmt.replace(ret[1], ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0'))
    }
  }
  return fmt
}

/**
 * 
 * @param date 
 * @returns 2025-03-19 13:18:45
 */

export const formatDate = (date: Date | null, hasSecond: boolean = false): string => {
  if (!date) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  if (!hasSecond) {
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  } else {
    return `${year}-${month}-${day}`;
  }
};

/**
 * @description 获取不重复的id
 * @param length { Number } id的长度
 * @return { String } id
 */
export const getNonDuplicateID = (length = 8) => {
  let idStr = Date.now().toString(36)
  idStr += Math.random().toString(36).substring(3, length)
  return idStr
}

/**
 * @description 单词首字母大写
 * @param  { String } str
 * @return { String } id
 */
export const firstToUpperCase = (str = '') => {
  return str.toLowerCase().replace(/( |^)[a-z]/g, ($1) => $1.toUpperCase())
}

/**
 * @description 获取网络图片路径
 * @param  { String } str
 * @return { String } id
 */
export const getImageUrl = (name = '') => {
  return configs.baseUrl + 'api/image/' + name
}
export const shortcuts = [
	{
		text: '今天',
		value: () => {
			const start = new Date();
			start.setHours(0, 0, 0, 0);
			const end = new Date();
			end.setHours(23, 59, 59, 999);
			return [start, end];
		},
	},
	{
		text: '昨天',
		value: () => {
			const start = new Date();
			start.setDate(start.getDate() - 1);
			start.setHours(0, 0, 0, 0);
			const end = new Date();
			end.setDate(end.getDate() - 1);
			end.setHours(23, 59, 59, 999);
			return [start, end];
		},
	},
	{
		text: '过去7天',
		value: () => {
			const end = new Date();
			end.setDate(end.getDate() - 1); // 昨天
			end.setHours(23, 59, 59, 999);
			const start = new Date();
			start.setDate(start.getDate() - 7); // 7天前（不含今天）
			start.setHours(0, 0, 0, 0);
			return [start, end];
		},
	},
	{
		text: '过去30天',
		value: () => {
			const end = new Date();
			end.setDate(end.getDate() - 1); // 昨天
			end.setHours(23, 59, 59, 999);
			const start = new Date();
			start.setDate(start.getDate() - 30); // 30天前（不含今天）
			start.setHours(0, 0, 0, 0);
			return [start, end];
		},
	}
];
/**
 * 验证数据数组中的时间区间和金额区间是否重叠（左闭右开区间）
 * @param {Array} data - 要验证的数据数组
 * @returns {Object} 验证结果对象
 */
export function validateComplexRanges(data: any) {
  const result = {
    isValid: true,
    timeOverlaps: [], // 时间重叠信息
    amountOverlaps: [], // 金额重叠信息
    probabilityErrors: [], // 概率验证错误信息
    messages: [] // 所有验证消息
  };

  // 辅助函数：验证字符串是否是有效的数字格式
  function isValidNumberString(str: string): boolean {
    // 匹配整数或小数（包括科学计数法）
    return /^[-+]?(\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?$/.test(str);
  }

  // 0. 首先验证每个项的概率总和是否为100
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    let probabilitySum = 0;
    let hasProbability = false;

    // 计算当前项所有trans的概率总和
    for (const otherItem of item.other) {
      if (otherItem.trans !== "") {
        const probability = parseFloat(otherItem.trans);
        if (!isNaN(probability)) {
          probabilitySum += probability;
          hasProbability = true;
        }
      }
    }

    // 如果有概率值但总和不为100，则记录错误
    if (hasProbability && Math.abs(probabilitySum - 100) > 0.0001) {
      result.isValid = false;
      const message = `时间段${i+1}的概率总和为${probabilitySum}，必须等于100`;
      result.probabilityErrors.push({
        index: i,
        sum: probabilitySum,
        message: message
      } as never);
      result.messages.push(message as never);
    }
  }

  // 1. 验证所有时间区间(sj)是否重叠（左闭右开）
  for (let i = 0; i < data.length; i++) {
    for (let j = i + 1; j < data.length; j++) {
      const range1 = data[i].sj.map(d => new Date(d));
      const range2 = data[j].sj.map(d => new Date(d));
      
      if (isTimeRangeOverlap(range1, range2)) {
        result.isValid = false;
        const message = `时间区间重叠: 时间段${i+1} 与 时间段${j+1}`;
        result.timeOverlaps.push({
          indexes: [i, j],
          message: message
        } as never);
        result.messages.push(message as never);
      }
    }
  }

  // 如果时间区间有重叠或概率错误，直接返回结果
  if (!result.isValid) {
    return result;
  }

  // 2. 验证每个项目内部的金额区间(area)是否重叠（左闭右开）
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const amountRanges = [];
    
    // 首先检查并转换area值为数字
    for (let j = 0; j < item.other.length; j++) {
      const otherItem = item.other[j];
      let area1 = otherItem.area[0];
      let area2 = otherItem.area[1];
      
      // 检查是否是字符串
      const isArea1String = typeof area1 === 'string';
      const isArea2String = typeof area2 === 'string';
      
      // 如果是字符串，先验证格式
      if (isArea1String && !isValidNumberString(area1)) {
        result.isValid = false;
        const message = `时间段${i+1}中的金额区间${j+1}["${area1}","${area2}"]包含无效数字格式`;
        result.messages.push(message as never);
        continue;
      }
      
      if (isArea2String && !isValidNumberString(area2)) {
        result.isValid = false;
        const message = `时间段${i+1}中的金额区间${j+1}["${area1}","${area2}"]包含无效数字格式`;
        result.messages.push(message as never);
        continue;
      }
      
      // 转换为数字
      const num1 = isArea1String ? parseFloat(area1) : Number(area1);
      const num2 = isArea2String ? parseFloat(area2) : Number(area2);
      
      // 检查是否是有效数字（NaN情况理论上不会发生，因为前面已经验证过格式）
      if (isNaN(num1) || isNaN(num2)) {
        result.isValid = false;
        const message = `时间段${i+1}中的金额区间${j+1}["${area1}","${area2}"]包含非数字值`;
        result.messages.push(message as never);
        continue;
      }
      
      // 如果是字符串数字，更新回原对象
      if (isArea1String) {
        otherItem.area[0] = num1;
      }
      if (isArea2String) {
        otherItem.area[1] = num2;
      }
      
      // 如果是有效数字，添加到检查列表（过滤掉[0,0]的无效区间）
      if (num1 !== 0 || num2 !== 0) {
        amountRanges.push([num1, num2, j]); // 保存原始索引用于错误消息
      }
    }
    
    // 检查当前项目内部的金额区间是否有重叠
    for (let j = 0; j < amountRanges.length; j++) {
      for (let k = j + 1; k < amountRanges.length; k++) {
        const [min1, max1, origIndex1] = amountRanges[j];
        const [min2, max2, origIndex2] = amountRanges[k];
        
        // 检查min是否大于等于max
        if (min1 > max1 || min2 > max2) {
          const message = `时间段${i+1}中的金额区间${origIndex1+1}[${min1},${max1})或${origIndex2+1}[${min2},${max2})无效(min>max)`;
          result.messages.push(message as never);
          result.isValid = false;
          continue;
        }
        
        if (isAmountRangeOverlap([min1, max1], [min2, max2])) {
          result.isValid = false;
          const message = `时间段${i+1}内部金额区间重叠: ${origIndex1+1}[${min1},${max1}) 与 ${origIndex2+1}[${min2},${max2})`;
          result.amountOverlaps.push({
            indexes: [i, i],
            itemIndexes: [origIndex1, origIndex2],
            message: message
          } as never);
          result.messages.push(message as never);
        }
      }
    }
  }

  return result;
}

// 辅助函数保持不变
function isTimeRangeOverlap(range1: any, range2: any) {
  const [start1, end1] = range1;
  const [start2, end2] = range2;
  return start1 < end2 && start2 < end1;
}

function isAmountRangeOverlap(range1: any, range2: any) {
  const [min1, max1] = range1;
  const [min2, max2] = range2;
  return min1 < max2 && min2 < max1;
}