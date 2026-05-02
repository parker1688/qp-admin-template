<template>
    <div class="main">
        <el-card class="mt-4 !border-none" shadow="never">
            <el-space class="ml-[20px]" wrap>
                <el-button type="primary" @click="handleAdd(0)" v-if="(useUserStore() as any).accountType == 1">
                    <template #icon>
                        <icon name="el-icon-Plus" />
                    </template>
                    新增
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table :data="lists"  ref="tableRef" class="mt-4" row-key="id"
                    :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" @selection-change="">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="菜单名称" prop="menu_name" min-width="180" />
                    <el-table-column label="菜单icon" prop="icon" min-width="180" />
                    <el-table-column label="排序" prop="sort" sortable :sort-method="sortStatus" min-width="180" />
                    <el-table-column label="路由路径" prop="role_flag" min-width="180" />
                    <el-table-column label="权限" prop="api_regular" min-width="180" />
                    <el-table-column label="操控权限" prop="perms" min-width="180" />
                    <el-table-column label="组件路径" prop="address" min-width="180" />
                    <el-table-column label="操作" min-width="300" fixed="right" align="center">
                        <template #default="scope">
                            <el-button size="small" type="primary" @click="handleAdd(scope.row.id)"
                                v-if="!scope.row.parent_id && (useUserStore() as any).accountType == 1">
                                新增
                            </el-button>
                            <el-button size="small" type="warning" v-if="(useUserStore() as any).accountType == 1"
                                @click="handleEdit(scope.$index, scope.row)">
                                修改
                            </el-button>
                            <!--                            <el-button size="small" type="primary" @click="">-->
                            <!--                                复制-->
                            <!--                            </el-button>-->
                            <el-button size="small" type="success" v-if="(useUserStore() as any).accountType == 1"
                                @click="handleDelete(scope.$index, scope.row)">
                                删除
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </el-card>
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { usePaging } from "@/hooks/usePaging";
import { menusFn, menusFnBut } from "@/hooks/useLockFn";
import feedback from "@/utils/feedback";
import EditPopup from "./eidt.vue";
import { useRouter } from "vue-router";
import { requestGameManageInfo, systemManageApi } from "@/api/systemManage";
import useUserStore from "@/stores/modules/user"
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const lists = ref([])
const getLists = async () => {
    await requestGameManageInfo(systemManageApi.menusFindAll, {}).then((res) => {
        lists.value = menusFnBut(res.data)
    })
};


const handleAdd = async (parent_id: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.setFormData({ parent_id, type: parent_id ? 2 : 1 });
    editRef.value?.open("add");
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(systemManageApi.menusDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const handleRestParams = async () => {
    getLists();
}


onMounted(() => {
    getLists();
});

</script>
