import * as XLSX from 'xlsx'
export function addExcel(dataArr, xlsxName, titleArr, sheetTitle) {
    const data = []
    const keyArray = []
    // 获取对象长度的辅助函数
    const getObjectLength = (obj) => Object.keys(obj).length
    for (const itemKey in dataArr) {
        if (dataArr[itemKey] !== undefined) {
            // 确保该属性存在且不为 undefined
            const item =dataArr[itemKey]
            const rowData = []
            // 使用 Object.entries 遍历对象属性
            for (const [fieldKey, fieldValue] of Object.entries(item)) {
                rowData.push(fieldValue)
                if (keyArray.length < getObjectLength(item)) {
                    keyArray.push(fieldKey)
                }
            }
            data.push(rowData)
        }
    }
    // 添加表头
    data.unshift(titleArr)
    data.unshift(keyArray)
    const worksheet = XLSX.utils.aoa_to_sheet(data)
    const workbook = XLSX.utils.book_new()
    // 隐藏英文字段表头
    worksheet['!rows'] = [{ hidden: true }]
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetTitle)
    // 生成文件并发送到客户端
    XLSX.writeFile(workbook, `${xlsxName}.xlsx`)
}

