<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='600px' height='800px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="菜单类型" prop="type" @change="typeChange">
                    <el-radio-group v-model="formData.type">
                        <el-radio :label="MenuEnum.CATALOGUE">目录</el-radio>
                        <el-radio :label="MenuEnum.MENU">菜单</el-radio>
                        <el-radio :label="MenuEnum.BUTTON">按钮</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="父级菜单" prop="parent_id" v-if="+formData.type != MenuEnum.CATALOGUE">
                    <el-tree-select class="w-[380px]" v-model="formData.parent_id" :data="menuOptions" clearable
                        node-key="id" :props="{ label: 'menu_name' }" :default-expand-all="true" placeholder="请选择父级菜单"
                        check-strictly />
                </el-form-item>
                <el-form-item label="菜单名称" prop="menu_name">
                    <el-input class="w-[380px]" v-model="formData.menu_name" placeholder="请输入菜单名称" clearable />
                </el-form-item>
<!--                <el-form-item label="国际化标识" v-if="+formData.type != MenuEnum.BUTTON">-->
<!--                    <el-input class="w-[380px]" placeholder="请输入国际化标识" clearable />-->
<!--                </el-form-item>-->
                <el-form-item label="图标" prop="icon" v-if="+formData.type != MenuEnum.BUTTON">
                    <icon-picker class="w-[380px]" v-model="formData.icon" />
                </el-form-item>
                <el-form-item label="排序" prop="sort" v-if="+formData.type != MenuEnum.BUTTON">
                    <el-input class="w-[380px]" v-model.number="formData.sort" placeholder="请输入排序" clearable />
                </el-form-item>
                <el-form-item label="路由路径" prop="role_flag" v-if="+formData.type == MenuEnum.MENU">
                    <el-input class="w-[380px]" v-model.number="formData.role_flag" placeholder="请输入前端路由标记" clearable />
                    <div class="form-tips">
                        访问的路由地址，如：`admin`
                    </div>
                </el-form-item>
                <el-form-item label="组件路径" prop="address" v-if="+formData.type == MenuEnum.MENU">
                    <el-input class="w-[380px]" v-model="formData.address" placeholder="请输入组件路径" clearable />
                    <div class="form-tips">
                        访问的组件路径，如：`permission/admin/index`
                    </div>
                </el-form-item>
                <el-form-item label="权限APC正则匹配" prop="api_regular" v-if="+formData.type == MenuEnum.MENU">
                    <el-input class="w-[380px]" v-model="formData.api_regular" placeholder="请输入权限APC正则匹配" clearable />
                </el-form-item>
                <el-form-item label="按钮权限" prop="perms" v-if="+formData.type !== MenuEnum.CATALOGUE">
<!--                  <el-input class="w-[380px]" v-model="formData.perms" placeholder="请输入按钮权限" clearable />-->
                  <el-input-tag v-model="permsList" class="w-[380px]" @change="permsChange" placeholder="按Enter回车键添加输入"/>
                  <div class="form-tips">
                    如： 'systemManagement:menus:add','add(添加)','edit(编辑)','del(删除)','look(查看)','down(导出)','check(审核)'
                  </div>

                </el-form-item>

                <el-form-item label="显示状态" prop="show_status" v-if="+formData.type != MenuEnum.BUTTON">
                    <el-radio-group v-model="formData.show_status">
                        <el-radio :label="1">显示</el-radio>
                        <el-radio :label="0">隐藏</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="显示状态" prop="open_cache" v-if="+formData.type == MenuEnum.MENU">
                  <el-radio-group v-model="formData.open_cache">
                    <el-radio :label="1">缓存</el-radio>
                    <el-radio :label="0">不缓存</el-radio>
                  </el-radio-group>
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { add, edit, detail, list } from '@/api/user'
import feedback from '@/utils/feedback'
import { requestGameManageInfo, systemManageApi } from "@/api/systemManage";
import { MenuEnum } from '@/enums/appEnums'
import { menuLists } from "@/api/menu";
import { arrayToTree, treeToArray } from "@/utils/util";
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑设置' : '新增设置'
})

const textarea = ref('');

const formData = reactive<requsetDataType[systemManageApi.menusUpdate]>({
    id: "",//id
    menu_name: "",//菜单名称
    icon: "",//菜单icon
    sort: 0,//菜单排序
    address: "",//菜单前端地址
    role_flag: "",//路由路径
    parent_id: '',//上级菜单ID
    type: "1",//	类型 1. 目录 2.菜单 3.按钮
    show_status: 1,//	1 显示 0 不显示
    open_cache: 0,//	1 缓存 0 不缓存
    api_regular: "",//	权限正则匹配
    perms:'', //按钮权限
    parent_menu_name: '', //父级名称
    parent_icon: '', //父级iocn
    parent_role_flag: '', // 父级路由
})

const permsList =ref([]) //权限列表


const permsChange =(it:any)=>{
  formData.perms=JSON.stringify(it)
  console.log(111)
}
const typeChange=()=>{
    if((formData.type as any) === MenuEnum.CATALOGUE){
     permsList.value=[]
     formData.perms=''
   }

}

const formRules = reactive({
    menu_name: [
        {
            required: true,
            message: '请输入菜单名称',
            trigger: ['blur']
        }
    ]
})



const menuOptions = ref<any[]>([])

const getMenu = async () => {
    await requestGameManageInfo(systemManageApi.menusFindAll, {}).then((res) => {
        menuOptions.value = res.data;
    })
}
const  getMenuData=(id:number)=>{
  const res=menuOptions.value.find(it=>it.id == id )
  formData.parent_menu_name=res?.menu_name ||''
  formData.parent_icon= res?.icon ||''
  formData.parent_role_flag=res?.role_flag ||''
}

const handleSubmit = async () => {
    await formRef.value?.validate()
    getMenuData(Number(formData.parent_id))
    if (mode.value == 'edit') {
        await requestGameManageInfo(systemManageApi.menusUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(systemManageApi.menusSave, params);
    }
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const open = (type: string) => {
    mode.value = type
    console.log(type)
    popupRef.value?.open()
    getMenu()
}

const handleClose = () => {
    emit('close')
}

const setFormData = async (data: any) => {
  console.log('6666',data)
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
          if (key == 'perms') {
            //@ts-ignore
            formData[key] = data.perms

            console.log('11111',data.perms)
            //@ts-ignore
            permsList.value=JSON.parse(data[key])
          } else if (key == 'type') {
                //@ts-ignore
                formData[key] = Number(data[key])
            } else {
                //@ts-ignore
                formData[key] = data[key]
            }

        }
    }
}

defineExpose({
    open,
    setFormData
})
</script>
