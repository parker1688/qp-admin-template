<template>
  <div class="admin">
    <el-card class="!border-none" shadow="never">
      <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
        <el-form-item label="商户选择" prop="merchant_name" class="w-[280px]">
          <el-select placeholder="商户选择" v-model="formData.merchant_code">
            <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
              :value="item.merchant_code" />
          </el-select>
        </el-form-item>
        <el-form-item label="场馆code" class="w-[280px]">
          <el-input v-model='formData.venue_code' placeholder='请输入场馆code' clearable />
        </el-form-item>
        <!-- <el-form-item label="场馆类型" class="w-[280px]">
          <el-select v-model='formData.game_type'>
            <el-option label="全部类型" value="" />
            <el-option label="棋牌" value="chess" />
            <el-option label="电游" value="elecgame" />
            <el-option label="真人" value="live" />
            <el-option label="体育" value="sport" />
            <el-option label="电竞" value="esport" />
            <el-option label="彩票" value="lottery" />
            <el-option label="捕鱼" value="fish" />
          </el-select>
        </el-form-item> -->
        <el-form-item>
          <el-button type="primary" @click="handleSeach">查询</el-button>
          <el-button type="primary" @click="handleRestParams">重置</el-button>
          <el-button type="primary" v-perms="['gameManage:mallList:add']" @click="handleAdd">
            <template #icon>
              <icon name="el-icon-Plus" />
            </template>
            新增
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card v-loading="pager.loading" class="mt-4 !border-none" shadow="never">
      <div class="flex">
        <div class="mt-1 mr-4">共有数据记录 {{ pager.count }}条
          <el-button type="primary" @click="handleRefresh" :loading="isRefreshing">
            <template #icon>
              <el-icon>
                <RefreshRight />
              </el-icon>
            </template>
            刷新
          </el-button>
        </div>
      </div>
      <div class="mt-4">
        <el-table ref="tableRef" :data="pager.lists" >
          <el-table-column label="场馆ID" prop="venue_id" width="200" />
          <el-table-column label="场馆code" prop="venue_code" width="" />
          <el-table-column label="场馆名" prop="venue_name" width="">
            <template #default="{ row }">
              {{fcVenueLists.find(item => item.venue_code == row.venue_code)?.venue_name}}
            </template>
          </el-table-column>
          <el-table-column label="商户code" prop="merchant_code" width="" />
          <el-table-column label="场馆类型" prop="game_type" width="" :formatter="formatVenueType" />
          <!-- <el-table-column label="开启状态" prop="status" width="100" :formatter="formatChannelType" /> -->
          <el-table-column label="说明" prop="describe" width="" />
          <!-- <el-table-column label="维护开始时间" prop="maintain_start" width="100" />
          <el-table-column label="维护结束时间" prop="maintain_end" width="100" /> -->
          <el-table-column label="钱包转入状态" prop="in_venue_code" width="">
            <template #default="{ row }">
              <el-switch v-model="row.in_venue_code" class="ml-2" inline-prompt v-perms="['gameManage:mallList:check']"
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                inactive-text="禁用" @change="handleSwitchChange(row)" :active-value="0" :inactive-value="1" />
            </template>
          </el-table-column>
          <el-table-column label="钱包转出状态" prop="out_venue_code" width="">
            <template #default="{ row }">
              <el-switch v-model="row.out_venue_code" class="ml-2" inline-prompt v-perms="['gameManage:mallList:check']"
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                inactive-text="禁用" @change="handleSwitchOutChange(row)" :active-value="0" :inactive-value="1" />
            </template>
          </el-table-column>
          <el-table-column label="维护开关" prop="status" width="">
            <template #default="{ row }">
              <el-switch v-model="row.status" class="ml-2" inline-prompt v-perms="['gameManage:mallList:check']"
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="正常"
                inactive-text="维护" @change="handleSwitchRequsetChange(row)" :active-value="1" :inactive-value="3" />
            </template>
          </el-table-column>
          <!-- <el-table-column label="场馆费率" prop="venue_fee_rate" width="100">
            <template #default="{ row }">
              {{ row.venue_fee_rate + '%' }}
            </template>
          </el-table-column> -->
          <el-table-column label="操作" width="200" fixed="right" align="center">
            <template #default="{ row }">
              <!-- <el-button type="primary" size="small" @click="">
                关闭
              </el-button>
              <el-button type="primary" size="small" @click="">
                维护
              </el-button> -->
              <el-button type="primary" size="small" v-perms="['gameManage:mallList:edit']" @click="handleEdit(row)">
                编辑
              </el-button>
              <el-button type="danger" size="small" v-perms="['gameManage:mallList:del']" @click="handleDelete(row.id)">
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
import { gameManageApi, requestGameManageInfo } from "@/api/gameManage";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { toRaw } from 'vue';
import { useRouter } from "vue-router";
import EditPopup from "./edit.vue";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const isInitialized = ref(false);
const fcMerchantLists = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([]);
const fcVenueLists = ref<responseDataType[gameManageApi.fcVenueFindPage][]>([]);

const formData = reactive<requsetDataType[`fcMerchantVenue/findPage`]>({
  venue_code: "",
  game_type: "",
  merchant_code: ""
});

const showEdit = ref(false);
const showAllEdit = ref(false);
const tabChange = (it: any) => {
  router.push({ path: it.path });
}
const { pager, getLists } = usePaging({
  fetchFun: (data) => requestGameManageInfo(gameManageApi.fcMerchantVenueFindPage, data),
  params: formData
});

const handleAdd = async () => {
  showEdit.value = true;
  await nextTick();
  editRef.value?.open("add", [fcVenueLists.value, fcMerchantLists.value]);
};


const handleSwitchChange = async (row: any) => {
  if (!isInitialized.value) return;
  try {
    // 确保 row.in_venue_code 和 row.out_venue_code 的值为 1 或 0
    row.in_venue_code = row.in_venue_code ? 1 : 0;
    await requestGameManageInfo(
      gameManageApi.fcMerchantVenueUpdate,
      toRaw(row)
    )
    feedback.msgSuccess("状态更新成功")
    getLists()
  } catch (e) {
    // 失败时回滚状态
    row.in_venue_code = !row.in_venue_code ? 1 : 0;
    feedback.msgError("状态更新失败")
  }
}

const handleSwitchOutChange = async (row: any) => {
  if (!isInitialized.value) return;
  try {
    // 确保 row.in_venue_code 和 row.out_venue_code 的值为 1 或 0
    row.out_venue_code = row.out_venue_code ? 1 : 0;
    await requestGameManageInfo(
      gameManageApi.fcMerchantVenueUpdate,
      toRaw(row)
    )
    feedback.msgSuccess("状态更新成功")
    getLists()
  } catch (e) {
    // 失败时回滚状态
    row.out_venue_code = !row.out_venue_code ? 1 : 0;
    feedback.msgError("状态更新失败")
  }
}

const handleSwitchRequsetChange = async (row: any) => {
  if (!isInitialized.value) return;
  try {
    await requestGameManageInfo(gameManageApi.fcVenueImgFindByKey, {
      venue_code: row.venue_code,
      merchant_code: row.merchant_code,
    }).then(async (res) => {
      let data = toRaw(row) as requsetDataType[gameManageApi.fcMerchantVenueUpdate];
      data.game_type_img = res.data;
      await requestGameManageInfo(
        gameManageApi.fcMerchantVenueUpdate,
        data
      )
      feedback.msgSuccess("状态更新成功")
      getLists();
    })
  } catch (e) {
    feedback.msgError("状态更新失败")
  }
}

const formatChannelType = (_row: any, _column: any, cellValue: number) => {
  switch (cellValue) {
    case 1:
      return '正常';
    case 2:
      return '下线';
    case 3:
      return '维护';
    default:
      return '未知支付类型';
  }
}

const handleSeach = async () => {
  getLists();
}

const handleRestParams = async () => {
  formData.venue_code = "";
  formData.game_type = "";
  formData.merchant_code = "";
  getLists();
}

const formatVenueType = (_row: any, _column: any, cellValue: any) => {
  const gameTypeMap: { [key: string]: string } = {
    "chess": '棋牌',
    "elecgame": '电游',
    "live": '真人',
    "sport": '体育',
    "esport": '电竞',
    "lottery": '彩票',
    "fish": '捕鱼',
  };

  let strArr = [];
  for (const key of cellValue.split(",")) {
    strArr.push(gameTypeMap[key]);
  }
  return strArr.join(",") || '未知类型';
}


const handleEdit = async (data: any) => {
  showEdit.value = true;
  await nextTick();
  editRef.value?.open("edit", [fcVenueLists.value, fcMerchantLists.value]);
  const rawData = toRaw(data);
  editRef.value?.setFormData(rawData);
};

const handleDelete = async (id: number) => {
  await feedback.confirm("确定要删除？");
  await requestGameManageInfo(gameManageApi.fcMerchantVenueDelete, { id: String(id) });
  feedback.msgSuccess("删除成功");
  getLists();
};

const getFcVenueLists = async () => { // 新增函数
  await requestGameManageInfo(gameManageApi.fcVenueFindPage, { current: 1, pageSize: 100 }).then((res) => {
    fcVenueLists.value = res.data;
  });
}

const getFcMerchantLists = async () => {
  await requestGameManageInfo(gameManageApi.fcMerchantFindPage, { current: 1, pageSize: 200 }).then((res) => {
    fcMerchantLists.value = res.data;
  });
}

const isRefreshing = ref(false);

const handleRefresh = async () => {
    isRefreshing.value = true;
    try {
        await getLists();
    } finally {
        isRefreshing.value = false;
    }
};

onMounted(() => {
  getLists().then(() => {
    isInitialized.value = true;
  });
  getFcVenueLists();
  getFcMerchantLists();
});
</script>
