<template>
  <div class="admin">
    <el-card class="!border-none" shadow="never">
      <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
        <el-form-item label='全部类型' class="w-[260px]">
          <el-select v-model="formData.funding_type">
            <el-option v-for="(its, index) in fundingTypeList" :key="index" :label="its.name" :value="its.type" />
          </el-select>
        </el-form-item>
        <el-form-item label="">
          <el-date-picker class="w-[380px]" type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
            v-model="dateRange" @change="handleDateChange">
            <template #range-separator>
              <el-icon><arrow-right /></el-icon>
            </template>
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="seachInfo">查询</el-button>
          <el-button @click="handleRestParams">重置</el-button>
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
          <el-button v-perms="['userManage:userDdetails:down']" type="primary" @click="deriveExport">
            <template #icon>
              <icon name="el-icon-Plus" />
            </template>
            生成EXCEL
          </el-button>
        </div>
      </div>
      <div class="mt-4">
        <el-table ref="tableRef" :data="pager.lists" style="width: 100%"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" />
          <el-table-column label="用户ID" prop="user_id" width="" />
          <el-table-column label="用户账号" prop="user_name" width="" />
          <el-table-column label="账单ID" prop="id" width="" />
          <el-table-column label="变前金额" prop="transcation_before" width="" />
          <el-table-column label="变后金额" prop="transcation_after" width="" />
          <el-table-column label="交易金额" prop="amount" width="" />
          <el-table-column label="交易子类型" prop="funding_subtype" width="" />
          <el-table-column label="资金类型" prop="funding_type" width="">
            <template #default="scope">{{ getFundingType(scope.row.funding_type) }}</template>
          </el-table-column>
          <el-table-column label="创建时间" prop="create_time" width="" />
          <el-table-column label="备注" prop="remark" width="" >
		  <template #default="{row}">
		        <div class="no-wrap-cell">{{row.remark}}</div>
		      </template>
			  </el-table-column>
        </el-table>
      </div>
      <div class="flex mt-4 justify-end">
        <pagination v-model="pager" @change="getLists" />
      </div>
    </el-card>
  </div>
</template>

<script lang="ts" setup name="user">
import { userFcTranscation } from "@/api/user";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import { formatDate } from "@/utils/util";
const dateRange = ref<[Date | null, Date | null]>([null, null]);
// 表单数据 查询条件
const formData = reactive<any>({
  user_id: '',
  funding_type: '',
  startAt: '',
  endAt: ''
});

const fundingTypeList = ref([
  { name: '公司入款', type: 1 },
  { name: '在线存款', type: 2 },
  { name: '手动存款', type: 3 },
  { name: '提款', type: 4 },
  { name: '优惠', type: 5 },
  { name: '返水', type: 6 },
  { name: '手续费', type: 7 },
  { name: '管理员添加', type: 8 },
  { name: '管理员扣除', type: 9 },
  { name: '额度转换', type: 10 },
  { name: '提款拒绝', type: 11 },
])

const { pager, getLists, resetPage } = usePaging({
  fetchFun: (data) => userFcTranscation(data),
  params: formData
});

const seachInfo = async () => {
  getLists();
}


const open = (id: any) => {
  formData.user_id = id;
  getLists();
}

const handleRestParams = async () => {
  formData.funding_type = "";
  formData.startAt = "";
  formData.endAt = "";
  dateRange.value = [null, null];
  getLists();
}

const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
  if (Array.isArray(val) && val[0] && val[1]) {
    formData.startAt = formatDate(val[0]);
    formData.endAt = formatDate(val[1]);
  } else {
    formData.startAt = '';
    formData.endAt = '';
  }
};

const getFundingType = (item: any) => {
  let data = fundingTypeList.value.find(it => it.type == item || it.name == item)
  return data ? data.name : '';
}

const tableRef = ref()
const selectExportArr = ref([])
//选择功能
const handleSelectionChange = (data: any) => {
  selectExportArr.value = data.map(it => {
    return {
      user_id: it.user_id,
      user_name: it.user_name,
      id: it.id,
      transcation_before: it.transcation_before,
      transcation_after: it.transcation_after,
      amount: it.amount,
      funding_type: getFundingType(it.funding_type),
      create_time: it.create_time,
      remark: it.remark
    }
  })
}
//批量导出xlsx
const deriveExport = async () => {
  const titleArr = ['用户ID', '用户账号', '账单ID', '变前金额', '变后金额', '交易金额', '资金类型', '创建时间', '备注'] //表头中文名
  addExcel(selectExportArr.value, '账变记录', titleArr, 'sheetName')
  tableRef.value.clearSelection()//清除缓存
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

defineExpose({
  open
})
</script>
