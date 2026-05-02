<template>
  <div class="admin">
    <el-card class="!border-none" shadow="never">
      <el-form ref="formRef" class="mb-[-16px]" :model="formData" label-width="auto" :inline="true">
        <el-form-item label="商户名称"  class="w-[280px]">
          <el-input  v-model="formData.merchant_name" placeholder="请输入商户名称" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="() => handleSearch()">查询</el-button>
          <el-button type="primary" v-perms="['gameManage:merchantManage:add']" @click="handleAdd">
            <template #icon>
              <icon name="el-icon-Plus" />
            </template>
            添加商户
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card v-loading="pager.loading" class="mt-4 !border-none" shadow="never">
      <div class="mt-4">
        <el-table :data="pager.lists" @selection-change="handleSelectionChange">
          <el-table-column label="包网商户名称" width="" prop="merchant_name"  />
          <el-table-column label="包网商户code" width="" prop="merchant_code" />
          <el-table-column label="代理ID" width="" prop="agent_invite_code"/>
          <el-table-column label="状态" width="" prop="status" >
            <template #default="{ row }">
              <el-switch v-model="row.status" class="ml-2" inline-prompt v-perms="['gameManage:merchantManage:check']"
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="开启"
                inactive-text="关闭" @change="handleSwitchChange(row)" :active-value="1" :inactive-value="2" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="">
            <template #default="{ row }">
              <el-button type="primary" v-perms="['gameManage:merchantManage:edit']" size="small" @click="handleEdit(row)">
                编辑
              </el-button>
              <!-- <el-button type="primary" size="small">
                统计信息
              </el-button>
              <el-button type="primary" size="small">
                详情
              </el-button> -->
              <el-button v-if="row.id != 1" v-perms="['gameManage:merchantManage:del']" type="danger" size="small" @click="handleDelete(row.id)">
                删除
              </el-button>
              <el-button size="small" type="danger" v-perms="['gameManage:merchantManage:check']" @click="handleTipsOpen(row)">
                游戏黑名单管理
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
    <all-popup v-if="showAllEdit" ref="allRef" @success="getLists" @close="showAllEdit = false" />
    <tips-popup v-if="showTips" ref="tipRef" @success="getLists" @close="showTips = false" />
  </div>
</template>

<script lang="ts" setup name="admin">
import { gameManageApi, requestGameManageInfo } from "@/api/gameManage";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { toRaw } from 'vue';
import { useRouter } from "vue-router";
import AllPopup from "./allEdit.vue";
import EditPopup from "./edit.vue";
import TipsPopup from "./tips.vue";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const allRef = shallowRef<InstanceType<typeof AllPopup>>();
const tipRef = shallowRef<InstanceType<typeof TipsPopup>>();
// 表单数据 查询条件  无为空
const formData = reactive<requsetDataType[gameManageApi.fcMerchantFindPage]>({
  merchant_name: "",//	包网商户名称
  merchant_code: "",//包网商户code
});
const showEdit = ref(false);
const showAllEdit = ref(false);
const isInitialized = ref(false);
const showTips = ref(false);

const tabChange = (it: any) => {
  router.push({ path: it.path });
}

const { pager, getLists } = usePaging({
  fetchFun: (data) => requestGameManageInfo(gameManageApi.fcMerchantFindPage, data),
  params: formData,
});

const handleAdd = async () => {
  showEdit.value = true;
  await nextTick();
  editRef.value?.open("add");
};

const handleTipsOpen = async (data: any) => {
  showTips.value = true;
  await nextTick();
  tipRef.value?.open("add");
  tipRef.value?.setFormData(data);
}

//选择功能
const handleSelectionChange = (data: any) => {

};

const handleSwitchChange = async (row: any) => {
  if (!isInitialized.value) return;
  try {
    await requestGameManageInfo(
      gameManageApi.fcMerchantUpdate,
      toRaw(row)
    )
    feedback.msgSuccess("状态更新成功")
    getLists()
  } catch (e) {
    // 失败时回滚状态
    row.status = row.status == 1 ? 1 : 2;
    feedback.msgError("状态更新失败")
  }
}

const handleRelevance = async (data: any) => {
  showAllEdit.value = true;
  await nextTick();
  allRef.value?.open("edit");
};

const handleEdit = async (data: any) => {
  showEdit.value = true;
  await nextTick();
  editRef.value?.open("edit");
  const rawData = toRaw(data);
  editRef.value?.setFormData(rawData);
};

const handleDelete = async (id: number) => {
  await feedback.confirm("确定要删除？");
  await requestGameManageInfo(gameManageApi.fcMerchantDelete, { id: String(id) });
  feedback.msgSuccess("删除成功");
  getLists();
};

const handleSearch = async (_id?: number) => {
  getLists();
};

onMounted(() => {
  getLists().then(() => {
    isInitialized.value = true;
  });
});

</script>
