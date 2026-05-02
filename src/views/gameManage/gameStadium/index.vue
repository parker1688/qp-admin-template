<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]" label="场馆编码">
                    <el-input v-model="formData.venue_code" placeholder="场馆编码" clearable />
                </el-form-item>
                <el-form-item class="w-[280px]" label="场馆名">
                    <el-input v-model="formData.venue_name" placeholder="场馆名" clearable />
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
                    <el-button type="primary" v-perms="['gameManage:gameStadium:add']" @click="() => handleAdd(0, 0)">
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
                <!-- <el-button type="primary" @click="deriveExport">
                    <template #icon>
                        <icon name="el-icon-Plus" />
                    </template>
                    生成EXCEL
                </el-button> -->
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="">
                    <el-table-column label="场馆名" width="" prop="venue_name" />
                    <el-table-column label="场馆编码" width="" prop="venue_code" />
                    <el-table-column label="开启状态" width="" prop="status">
                        <template #default="{ row }">
                            <el-switch v-model="row.status" class="ml-2" inline-prompt
                                v-perms="['gameManage:gameStadium:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="开启"
                                inactive-text="关闭" @change="handleSwitchChange(row)" :active-value="1"
                                :inactive-value="2" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="180" align="center">
                        <template #default="scope">
                            <el-button size="small" v-perms="['gameManage:gameStadium:edit']" type="primary"
                                @click="handleEdit(scope.$index, scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" v-perms="['gameManage:gameStadium:del']" type="danger"
                                @click="handleDelete(scope.$index, scope.row)">
                                删除
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
        <edit-popup v-if="showEdit" ref="editRef" @success="handleEditSuccess" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="admin">

import { list, detail } from "@/api/user";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import EditPopup from "./edit.vue";
import { useRouter } from "vue-router";
import { requestGameManageInfo, gameManageApi } from "@/api/gameManage";
import { addExcel } from "@/hooks/excel";

const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);
const isInitialized = ref(false);

const formData = reactive<requsetDataType[gameManageApi.fcVenueFindPage]>({
    id: '',
    venue_name: '',
    venue_code: '',
    status: 0
});

const { pager, getLists, resetPage } = usePaging({
    fetchFun: (data) => requestGameManageInfo(gameManageApi.fcVenueFindPage, data),
    params: formData,
});

const handleEditSuccess = () => {
    resetPage();
}

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleAdd = async (index: number, row: number) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(gameManageApi.fcVenueDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}


const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.id = "";
    formData.venue_name = "";
    formData.venue_code = "";
    getLists();
}

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(gameManageApi.fcVenueImgFindByKey, {
            venue_code: row.venue_code,
        }).then(async (res) => {
            let data = toRaw(row) as requsetDataType[gameManageApi.fcMerchantVenueUpdate];
            data.game_type_img = res.data;
            await requestGameManageInfo(
                gameManageApi.fcVenueUpdate,
                toRaw(row)
            )
            feedback.msgSuccess("状态更新成功")
            getLists()
        })
    } catch (e) {
        feedback.msgError("状态更新失败")
    }
}
// const tableRef = ref()
// const selectExportArr = ref<any>([])
// //选择功能
// const handleSelectionChange = (data: responseDataType[gameManageApi.fcVenueFindPage][]) => {
//     selectExportArr.value = data;
// }

//批量导出xlsx
// const deriveExport = async () => {
//     const titleArr = ['id', '场馆名', '场馆编码', '钱包转入状态', '钱包转出状态', '开启状态'] //表头中文名
//     addExcel(selectExportArr.value, '用户列表', titleArr, 'sheetName')
//     tableRef.value.clearSelection()//清除缓存
// }

onMounted(() => {
    getLists().then((res) => {
        isInitialized.value = true;
    })
});

</script>