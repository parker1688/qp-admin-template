<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item>
                    <el-button type="primary" @click="() => handleAdd(0, {} as any)" v-perms="['systemManagement:role:add']">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        新增
                    </el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="mt-4 !border-none" shadow="never">
            <el-space class="ml-[20px]" wrap>
                <el-text class="mt-1 mr-4">共有数据记录 {{ pager.count }}条</el-text>
                <el-button type="primary" @click="getLists">
                    <template #icon>
                        <el-icon>
                            <RefreshRight />
                        </el-icon>
                    </template>
                    刷新
                </el-button>
                <el-button type="primary" v-perms="['systemManagement:role:down']" @click="deriveExport">
                    <template #icon>
                        <icon name="el-icon-Plus" />
                    </template>
                    生成EXCEL
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="角色名" prop="role_name" min-width="180" />
                    <el-table-column label="排序" prop="sort" sortable :sort-method="sortStatus" min-width="180" />
                    <el-table-column label="状态" prop="status" min-width="180">
                        <template #default="{ row }">
                            <span :style="{ color: row.status == 1 ? 'green' : 'red' }">
                                {{ row.status ? '正常' : '停用' }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="备注" prop="remarks" min-width="180" />
                    <el-table-column label="操作" min-width="300" fixed="right" align="center">
                        <template #default="scope">
                            <el-button size="small" type="warning" @click="handleEdit(scope.$index, scope.row)"
                                v-perms="['systemManagement:role:edit']">
                                修改
                            </el-button>
                            <el-button size="small" type="success" @click="handleDelete(scope.$index, scope.row)"
                                v-perms="['systemManagement:role:add']">
                                删除
                            </el-button>
                            <!-- 配置菜单按钮 + 气泡框 -->
                            <el-popover placement="right" width="600" :trigger="'manual' as any"
                                v-model:visible="scope.row.popoverVisible"> <!-- 手动控制 -->
                                <template #reference>
                                    <el-button size="small" type="danger" @click.stop="handleConfigMenu(scope.row)"
                                        :disabled="(useUserStore() as any).accountType > 2">
                                        配置菜单
                                    </el-button>
                                </template>
                                <!-- 气泡框内容：多选选择器 -->
                                <el-tree v-if="scope.row.popoverVisible"
                                    style="min-width: 600px; height: 400px; overflow-y: auto;" ref="treeRef"
                                    :data="treeData" show-checkbox node-key="id"
                                    :default-expanded-keys="scope.row.meus_ids.split(',')"
                                    :default-checked-keys="scope.row.meus_ids.split(',')">
                                    <template #default="{ node, data }">
                                        <div>{{ node.label }} </div><br />
                                        <div style="margin-left: 20px" @click.stop="">
                                            <el-checkbox-group v-model="data.permsList">
                                                <el-checkbox v-for="(it, index) in data.perms" :key="index"
                                                    :label="it.label" :value="it.value" />
                                            </el-checkbox-group>
                                        </div>
                                    </template>
                                </el-tree>
                                <!-- 气泡框底部操作按钮 -->
                                <div style="text-align: right; margin-top: 10px;">
                                    <el-button size="small" @click="scope.row.popoverVisible = false">取消</el-button>
                                    <el-button size="small" type="primary"
                                        @click="saveMenuConfig(scope.row)">保存</el-button>
                                </div>
                            </el-popover>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { requestGameManageInfo, systemManageApi } from "@/api/systemManage";
import { addExcel } from "@/hooks/excel";
import { menusFn } from "@/hooks/useLockFn";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { ElTree } from "element-plus";
import { useRouter } from "vue-router";
import EditPopup from "./eidt.vue";
import useUserStore from "@/stores/modules/user"
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const treeRef = shallowRef<InstanceType<typeof ElTree>>()
const showEdit = ref(false);
const treeData = ref([])

const formData = reactive<requsetDataType[systemManageApi.roleFindByKey]>({

});
const getCheck = (checkedNodes: any, checkedNode: any, node: any) => {
    console.log('Checked Nodes:', checkedNodes, checkedNode, node); // 已选中的节点数据数组
}
//获取导航
const getMenuLists = async () => {
    await requestGameManageInfo(systemManageApi.menusFindAll, {}).then((res) => {
        treeData.value = menusFn(res.data);
    });
};

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(systemManageApi.roleFindPage, data),
    params: formData,
});

const handleSeach = async () => {
    getLists();
}

const handleAdd = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}
const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(systemManageApi.roleDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const handleRestParams = async () => {
    getLists();
}

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}


const handleConfigMenu = (row: any) => {
    let perms_list = JSON.parse(row?.perms_list || '[]')
    treeData.value.forEach(it => {
        it.children.forEach(el => {
            if (el.perms?.length) {
                el.permsList = []
                el.perms.forEach(pel => {
                    const res = perms_list.find(pLit => pel.value == pLit)
                    if (res) {
                        el.permsList = [...el.permsList, res]
                    }
                })
            }

        })
    })
    row.popoverVisible = !row.popoverVisible; // 手动切换显示状态

}
// 保存菜单配置
const saveMenuConfig = async (row: any) => {
    const checkedKeys = treeRef.value?.getCheckedKeys() || [];
    let list = []
    treeData.value.map(it => {
        it.children.map(el => {
            list = [...list, ...el.permsList]
        })
    })
    const data = {
        id: row.id,
        meus_ids: checkedKeys.join(','),
        perms_list: JSON.stringify(list)
    }

    await requestGameManageInfo(systemManageApi.roleUpdateUserMenus, data)
    row.popoverVisible = false; // 隐藏气泡框
    await getLists();
    feedback.msgSuccess("更新成功");
}

const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[systemManageApi.adminUserFindPage][]) => {
    selectExportArr.value = data;
}

//批量导出xlsx
const deriveExport = async () => {
    const titleArr: string[] = [];
    if (selectExportArr.value.length <= 0) return;
    for (const key of Object.keys(selectExportArr.value[0])) {
        console.log(key)
        titleArr.push(nameWithKey[key] || "");
    }
    addExcel(selectExportArr.value, '后台角色管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "ID",
    role_name: "角色名称",
    meus_ids: "菜单",
    remarks: "备注",
    sort: "菜单排序",
    status: "状态"
}

onMounted(() => {
    getLists();
    getMenuLists()
});
</script>