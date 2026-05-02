<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="用户名">
                    <el-input class="w-[180px]" v-model="formData.user_name" placeholder="用户名" clearable />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        <template #icon>
                            <el-icon>
                                <Search />
                            </el-icon>
                        </template>
                        搜索
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleRestParams">
                        <template #icon>
                            <el-icon>
                                <RefreshRight />
                            </el-icon>
                        </template>
                        重置
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="() => handleAdd(0, {})" v-perms="['systemManagement:systemUser:add']">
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
            </el-space>
            <div class="mt-4">
                <el-table :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="用户名" prop="user_name" min-width="180" />
                    <el-table-column label="用户昵称" prop="user_nick" min-width="180" />
                    <el-table-column label="用户类型" prop="account_type" min-width="180">
                        <template #default="{ row }">
                            <span v-if="row.account_type == UserLevelrEnum.SUPERTUBE">
                                超级管理员
                            </span>
                            <span v-else-if="row.account_type == UserLevelrEnum.MANAGE">
                                商户管理员
                            </span>
                            <span v-else>普通账号</span>
                        </template>
                    </el-table-column>
                    <el-table-column label="状态" prop="status" min-width="180">
                        <template #default="{ row }">
                            <span :style="{ color: row.status == 1 ? 'green' : 'red' }">
                                {{ row.status ? '启用' : '停用' }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="创建时间" prop="create_time" min-width="180" />
                    <el-table-column label="谷歌验证码" prop="mfa" :formatter="formatStatusType" min-width="180" />
                    <el-table-column label="操作" min-width="400" fixed="right">
                        <template #default="scope">
                            <el-button size="small" type="warning" :disabled="isDisabled(scope.row)"
                                v-perms="['systemManagement:systemUser:edit']"
                                @click="handleEdit(scope.$index, scope.row)">
                                修改
                            </el-button>
                            <el-button size="small" :disabled="isDisabled(scope.row)" type="success"
                                @click="handleDelete(scope.$index, scope.row)">
                                删除
                            </el-button>
                            <el-button size="small" :disabled="isDisabled(scope.row)" type="primary" @click="ResetGoogleCode(scope.row)">
                                重启谷歌密钥
                            </el-button>
                            <el-popover placement="left" width="280" :trigger="'manual' as any"
                                v-model:visible="scope.row.roleVisiable">
                                <!-- 手动控制 -->
                                <template #reference>
                                    <el-button size="small" :disabled="(useUserStore() as any).accountType > 2"
                                        type="success" @click.stop="handleRoleConfig(scope.row)">
                                        选择角色
                                    </el-button>
                                </template>
                                <el-radio-group v-if="scope.row.roleVisiable" v-model="selectedRole"
                                    class="checkbox-scroll-container">
                                    <div class="checkbox-scroll-wrapper">
                                        <el-radio v-for="info in roleListData" :key="info.id" :label="info.id"
                                            class="checkbox-item">
                                            {{ info.role_name }}
                                        </el-radio>
                                    </div>
                                </el-radio-group>
                                <div style="text-align: right; margin-top: 10px;">
                                    <el-button size="small" @click="scope.row.roleVisiable = false">取消</el-button>
                                    <el-button size="small" type="primary"
                                        @click="saveRoleConfig(scope.row)">保存</el-button>
                                </div>
                            </el-popover>
                            <el-popover placement="left" width="280" :trigger="'manual' as any"
                                v-model:visible="scope.row.popoverVisible">
                                <!-- 手动控制 -->
                                <template #reference>
                                    <el-button size="small" :disabled="(useUserStore() as any).accountType > 2"
                                        type="success" @click.stop="handleConfigMenu(scope.row)">
                                        部门
                                    </el-button>
                                </template>
                                <el-radio-group style="display: block;" v-if="scope.row.popoverVisible"
                                    v-model="selectedDepartment">
                                    <el-radio v-for="department in treeData" :key="department.id" :label="department.id"
                                        class="checkbox-item">
                                        {{ department.department_name }}
                                    </el-radio>
                                </el-radio-group>
                                <div style="text-align: right; margin-top: 10px;">
                                    <el-button size="small" @click="scope.row.popoverVisible = false">取消</el-button>
                                    <el-button size="small" type="primary"
                                        @click="saveDepartmentConfig(scope.row)">保存</el-button>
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
import { list, detail } from "@/api/user";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import EditPopup from "./eidt.vue";
import { UserLevelrEnum } from '@/enums/appEnums'
import { useRouter } from "vue-router";
import { requestGameManageInfo, systemManageApi } from "@/api/systemManage";
import { addExcel } from "@/hooks/excel";
import useUserStore from "@/stores/modules/user"

const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);
const treeData = ref<responseDataType[systemManageApi.departmentFindPage][]>([]);
const roleListData = ref<responseDataType[systemManageApi.roleFindPage][]>([]);
const selectedDepartment = ref<string>("");
const selectedRole = ref<string>('');

const formData = reactive<requsetDataType[systemManageApi.adminFindByKey]>({
    id: "",//	id
    user_name: "",//账号名
});

// 提取公共逻辑
const isDisabled = (row: any) => {
    const userStore = useUserStore();
    //@ts-ignore
    return userStore.accountType > row.account_type || (userStore.accountType === row.account_type && row.account_type > 1 && row.id !== userStore.id);
}

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const SelectRole = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
    editRef.value?.SelectRole(false);
}

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(systemManageApi.adminUserFindPage, data),
    params: formData,
});

const handleSeach = async () => {
    getLists();
}

const ResetGoogleCode = async (row: any) => {
    await feedback.confirm("确定要重置谷歌验证码？");
    await requestGameManageInfo(systemManageApi.adminUserClearMFA, { id: row.id });
    feedback.msgSuccess("重置成功");
    getLists();
}

const handleAdd = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(systemManageApi.adminUserDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const handleRestParams = async () => {
    formData.id = "";
    formData.user_name = "";
    getLists();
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

const handleConfigMenu = (row: any) => {
    selectedDepartment.value = row.department_id
    row.popoverVisible = !row.popoverVisible; // 手动切换显示状态
}

const handleRoleConfig = (row: any) => {
    selectedRole.value = row.role_ids ? row.role_ids.split(',')[0] : '';
    row.roleVisiable = !row.roleVisiable; // 手动切换显示状态
}

//获取部门
const getPartmentLists = async () => {
    await requestGameManageInfo(systemManageApi.departmentFindPage, { current: 1, pageSize: 10, status: 1 }).then((res) => {
        treeData.value = res.data;
    });
};

//获取角色
const getRoleLists = async () => {
    await requestGameManageInfo(systemManageApi.roleFindPage, { current: 1, pageSize: 30 }).then((res) => {
        roleListData.value = res.data;
    });
};

const saveDepartmentConfig = async (row: any) => {
    const selectedId = selectedDepartment.value
    const rawData = toRaw(row);
    await requestGameManageInfo(systemManageApi.adminUserUpdateDepartmentId, { id: rawData.id, department_id: selectedId });
    row.popoverVisible = !row.popoverVisible;
    feedback.msgSuccess("关联成功");
    getLists();
}

const saveRoleConfig = async (row: any) => {
    const selectedId = selectedRole.value;
    const rawData = toRaw(row);
    await requestGameManageInfo(systemManageApi.adminUserUpdateRoleIds, { id: rawData.id, role_ids: selectedId });
    row.roleVisiable = !row.roleVisiable;
    feedback.msgSuccess("关联成功");
    getLists();
}

const formatStatusType = (row: any, column: any) => {
    return row.mfa ? '已绑定' : '未绑定';
}

const nameWithKey: Record<string, string> = {
    id: "用户id",
    user_name: "账号",
    user_nick: "昵称",
    account_type: "账号类型 1:超级管理员 2:商户管理员 3:普通账号",
    role_ids: "权限id",
    status: "状态: 1 启用 0: 停用",
    pwd: "密码",
    remarks: "备注",
    mfa: "谷歌验证码加密串",
    enforce_pwd: "强制密码修改:0 不强制 1 强制修改"
}

onMounted(() => {
    getLists();
    getPartmentLists();
    getRoleLists();
});
</script>

<style>
.checkbox-scroll-container {
    /* 固定容器尺寸 */
    /* width: 280px; */
    max-height: 400px;
    display: block;
    overflow: auto;
    position: relative;
    border: 1px solid #ebeef5;
    border-radius: 4px;
}

.checkbox-scroll-wrapper {
    /* 滚动区域 */
    height: 100%;
    overflow-y: auto;
    padding: 8px;
}

.checkbox-item {
    /* 单列布局 */
    display: block;
    margin: 6px 0;
    line-height: 32px;
}

/* 美化滚动条 */
.checkbox-scroll-wrapper::-webkit-scrollbar {
    width: 6px;
}

.checkbox-scroll-wrapper::-webkit-scrollbar-thumb {
    background: #c0c4cc;
    border-radius: 3px;
}
</style>
