import { ref } from 'vue'

export function useLockFn(fn: (...args: any[]) => Promise<any>) {
    const isLock = ref(false)
    const lockFn = async (...args: any[]) => {
        if (isLock.value) return
        isLock.value = true
        try {
            const res = await fn(...args)
            isLock.value = false
            return res
        } catch (e) {
            isLock.value = false
            throw e
        }
    }
    return {
        isLock,
        lockFn
    }
}


//导航栏
export function menusFnBut(list:any, menu:any  = [], parent_id:any = 0) {
    if (!menu.length) { // 如果 menu 是空的，先找顶级目录
        let tmp = []
        if(list&&list.length){
            list.forEach((item, index) => {
                if (item.parent_id == parent_id) {
                    item.menuSort=item.id
                    item.label=item.menu_name
                    item.component=item.address
                    tmp.push(item)
                }
            })
        }

        if (tmp.length) {
            menu = menusFnBut(list, tmp)
        }
    } else { // menu 不为空，说明不是顶级的，需查找子级
        menu.forEach(el => {
            let tmp = []
            if(list&&list.length){
                list.forEach(item => {
                    if (el.id === item.parent_id) {
                        item.menuSort=item.id
                        item.component=item.address
                        item.label=item.menu_name
                        tmp.push(item)
                    }
                })
            }

            if (tmp.length > 0) {
                el.children = tmp
                menusFnBut(list, tmp)
            } else {
                el.children = []
            }
        })
    }
    return menu
}


//数据处理
export function updateData(it:any){
    if(it.perms?.length){
        if (Array.isArray(it.perms)) {
            it.perms = it.perms.map(el => { return getButData(el) })
        } else if (typeof it.perms === 'string') {
            const rawPerms = it.perms.trim()
            if (!rawPerms) {
                it.perms = []
            } else {
                try {
                    const parsed = JSON.parse(rawPerms)
                    const permsArray = Array.isArray(parsed) ? parsed : [parsed]
                    it.perms = permsArray.map(el => { return getButData(String(el)) })
                } catch (e) {
                    // 兼容后端返回普通字符串权限（非 JSON）
                    it.perms = [getButData(rawPerms)]
                }
            }
        } else {
            it.perms = []
        }
    } else {
        it.perms=[]
    }
    return {
        ...it,
        menuSort:it.id,
        component:it.address,
        label:it.menu_name,
        permsList:[]
    }
}

// 按钮数据处理

export function getButData(it:string){
        let addStr=":add"
        let delStr=":del"
        let editStr=":edit"
        let lookStr=":look"
        let downStr=":down"
        let checkStr=":check"

        if(it.includes(addStr)){
            return {
                label:'添加',
                value:it
            }
        }else if (it.includes(delStr)){
            return {
                label:'删除',
                value:it
            }
        }else if (it.includes(editStr)){
            return {
                label: '编辑',
                value: it
            }
        }else if (it.includes(downStr)){
            return {
                label:'导出',
                value:it
            }
        }else if (it.includes(lookStr)){
            return {
                label:'查看',
                value:it
            }
        }else if (it.includes(checkStr)){
            return {
                label:'审核',
                value:it
            }
        }else{
            return {
                label:'其他权限',
                value:it
            }
        }



}
export function menusFn(list:any, menu:any  = [], parent_id:any = 0) {
    if (!menu.length) { // 如果 menu 是空的，先找顶级目录
        let tmp = []
        let chdTmp = []//子集
        let unTmp = []  //无父级
        let unTmpList=[]
        if(list&&list.length){
           tmp = list.filter(item=>item.parent_id == parent_id||!item.parent_id )
           chdTmp= list.filter(item=>item.parent_id !== parent_id && item.parent_id)
           if(tmp?.length){

                tmp = tmp.map(item=>{
                    item=updateData(item)
                    item.children = chdTmp.filter(its=>its.parent_id == item.id).map(el=>{
                        return updateData(el)
                    })

                    return item
                })
               chdTmp.forEach(el=>{
                   let isData=tmp.find(it=>el.parent_id == it.id)
                   if(!isData){
                       let data=updateData(el)
                       unTmp=[...unTmp,data]
                   }
               })
            }else {
               if(chdTmp?.length) unTmp=chdTmp
           }
            if(unTmp.length){
                unTmp=unTmp.map(it=> {return updateData(it) } )
                unTmpList=menusUpdateFn(unTmp)
            }


            return [...tmp,...unTmpList]
        }else {
            return []
        }


    }

}


//处理无父级数据
export function menusUpdateFn(list:any){
    let map = new Map();
    list.forEach(item => {
            if (!map.has(item.parent_id)) {
                map.set(item.parent_id,[]);
            }
            map.get(item.parent_id).push(item);

    });
    let allLits= Array.from(map, ([id,children]) => ({ id,children }));
    allLits= allLits.map((it: any) => {
        it.role_flag=it?.children[0].parent_role_flag || ''
        return {
            ...it,
            icon:it?.children[0].parent_icon||'',
            locales:"",
            menu_name:it?.children[0].parent_menu_name||'',
            parent_id:"",
            perms:"",
            show_status:1,
            type:1,
            menuSort:it.id,
            label:it?.children[0].parent_menu_name||'',
            component:'',
        }
    })
    return allLits
}