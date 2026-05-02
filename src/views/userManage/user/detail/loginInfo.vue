<template>
  <div class="admin">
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
        <el-table ref="tableRef" :data="pager.lists"  style="width: 100%"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" />
          <el-table-column label="用户ID" prop="user_id" width="" />
          <el-table-column label="账号" prop="user_name" width="" />
          <el-table-column label="登录IP" prop="ip" width="" />
          <el-table-column label="设备码" prop="visitor_id" width="" />
          <el-table-column label="版本" prop="version" width="" />
          <el-table-column label="商户名" prop="merchant_code" width="" />
          <el-table-column label="登录时间" prop="create_time" width="" />
        </el-table>
      </div>
      <div class="flex mt-4 justify-end">
        <pagination v-model="pager" @change="getLists" />
      </div>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { userFcLoginLog } from "@/api/user";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
// 表单数据 查询条件
const formData = reactive<any>({
  user_id: '',
});


const { pager, getLists } = usePaging({
  fetchFun: userFcLoginLog,
  params: formData
});

const open = (id: any) => {
  formData.user_id = String(id);
  getLists();
}
const tableRef = ref()
const selectExportArr = ref([])
//选择功能
const handleSelectionChange = (data: any) => {
  selectExportArr.value = data.map((it: { user_id: any; nick_name: any; ip: any; visitor_id: any; version: any; merchant_code: any; create_time: any; }) => {
    return {
      user_id: it.user_id,
      nick_name: it.nick_name,
      ip: it.ip,
      visitor_id: it.visitor_id,
      version: it.version,
      merchant_code: it.merchant_code,
      create_time: it.create_time,
    }
  })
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
//批量导出xlsx
const deriveExport = async () => {
  const titleArr = ['用户ID', '账号', '登录IP', '登录MAC', '版本', '商户名', '登录时间', '最后登录IP'] //表头中文名
  addExcel(selectExportArr.value, '登录日志', titleArr, 'sheetName')
  tableRef.value.clearSelection()//清除缓存
}

defineExpose({
  open
})
</script>
