 <template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item prop="ip_addr" class="w-[280px]">
                    <el-input v-model='formData.ip_addr' placeholder='输入IP' clearable />
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach" v-perms="['home:IPWhitelistManagement:look']">查询</el-button>
                        <el-button type="primary" @click="handleRestParams" v-perms="['home:IPWhitelistManagement:look']">重置</el-button>
                        <el-button type="primary" @click="() => handleAdd(0, {} as any)" v-perms="['home:IPWhitelistManagement:add']">新增</el-button>
                    </div>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card v-loading="" class="mt-4 !border-none" shadow="never">
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" size="large">
                    <!-- <el-table-column type="selection" width="55" /> -->
                    <el-table-column label="UID" prop="ip_addr"  />
                    <el-table-column label="商户" prop="ip_addr"  />
                    <el-table-column label="IP地址" prop="ip_addr"  />
                    <el-table-column label="操作" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="default" size="small"  v-perms="['home:IPWhitelistManagement:edit']" @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" v-perms="['home:IPWhitelistManagement:del']" @click="handleDelete(row.id)">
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
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { list, detail } from "@/api/user";
// import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import { toRaw } from 'vue';
import { addExcel } from "@/hooks/excel";
import { formatter } from "element-plus";
import { homeApi, requestGameManageInfo } from "@/api/home";

const showEdit = ref(false);
// const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const formData = reactive<requsetDataType[homeApi.whiteIpFindPage]>({
    ip_addr: "",//	ip地址
    remarks: "",//	备注
    create_time: "",//	创建时间
    create_by: "",//	创建人
    update_time: "",//	修改时间
    update_by: "",//	修改人
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(homeApi.whiteIpFindPage, data),
    params: formData
});


const handleAdd = async (_index: number, _row: any) => {
    // showEdit.value = true;
    // await nextTick();
    // editRef.value?.open("add");
}
const handleEdit = async (row: any) => {
    // showEdit.value = true;
    // await nextTick();
    // editRef.value?.open("edit");
    // const rawData = toRaw(row);
    // editRef.value?.setFormData(rawData);
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.ip_addr = "";
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(homeApi.whiteIpDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};

onMounted(() => {
    getLists();
});
</script>
