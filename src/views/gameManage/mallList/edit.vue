<template>
  <div class='edit-popup'>
    <popup ref='popupRef' :title='popupTitle' :async='true' width='1200px' @confirm='handleSubmit' @close='handleClose'>
      <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
        <el-row>
          <el-col :span="12">
            <el-form-item label="场馆名" prop="venue_name">
              <el-select class="w-[280px]" v-model="formData.venue_name" placeholder="商馆选择"
               @change="handleVenueChange">
                <el-option v-for="item in fcVenueLists" :key="item.id" :label="item.venue_name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="场馆id" prop="venue_id">
              <el-input class="w-[280px]" v-model="formData.venue_id" :disabled="true" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="场馆code" prop="venue_code">
              <el-input class="w-[280px]" v-model="formData.venue_code" :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="商户code" prop="merchant_code">
              <el-select class="w-[280px]" :disabled="mode.valueOf() == 'edit'" v-model="formData.merchant_code"
                placeholder="商户code选择">
                <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                  :value="item.merchant_code" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="场馆类型" prop="selectedRole">
          <el-checkbox-group v-model="selectedRole" @change="handleRoleChange" class="checkbox-scroll-container">
            <el-checkbox label="棋牌" class="checkbox-item" />
            <el-checkbox label="电游" class="checkbox-item" />
            <el-checkbox label="真人" class="checkbox-item" />
            <el-checkbox label="体育" class="checkbox-item" />
            <el-checkbox label="电竞" class="checkbox-item" />
            <el-checkbox label="彩票" class="checkbox-item" />
            <el-checkbox label="捕鱼" class="checkbox-item" />
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="封面图标资源:" />
        <el-row class="ml-[150px]">
          <el-col :span="3" v-for="(item, index) in allType" :key="item" v-show="selectedRoleType.includes(item)">
            <div>
              <upload @change="(url: string) => handleUploadChange(url, 1, item)" type="image"
                v-model="placeholderData[item].img_icon" :limit="1" :showProgress="false" :multiple="false">
              </upload>
              <el-text>({{ gameTypeMap[item] }}类型图片)</el-text>
            </div>
          </el-col>
        </el-row>
        <el-form-item label="封面图标资源链接:" />
        <el-row class="ml-[150px]">
          <el-col :span="3" v-for="(item, index) in allType" :key="item" v-show="selectedRoleType.includes(item)">
            <div>
              <el-input class="w-[100px]" v-model="placeholderData[item].link_icon" />
              <br>
              <el-text>({{ gameTypeMap[item] }}类型链接)</el-text>
            </div>
          </el-col>
        </el-row>
        <el-form-item label="导航栏图标资源:" />
        <el-row class="ml-[150px]">
          <el-col :span="3" v-for="(item, index) in allType" :key="item" v-show="selectedRoleType.includes(item)">
            <div>
              <upload type="image" v-model="placeholderData[item].img_bar"
                @change="(url: string) => handleUploadChange(url, 2, item)" :limit="1" :showProgress="false"
                :multiple="false">
              </upload>
              <el-text>({{ gameTypeMap[item] }}类型图片)</el-text>
            </div>
          </el-col>
        </el-row>
        <el-form-item label="导航栏图标资源链接:" />
        <el-row class="ml-[150px]">
          <el-col :span="3" v-for="(item, index) in allType" :key="item" v-show="selectedRoleType.includes(item)">
            <div>
              <el-input class="w-[100px]" v-model="placeholderData[item].link_bar" />
              <br>
              <el-text>({{ gameTypeMap[item] }}类型链接)</el-text>
            </div>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="钱包转入状态" width="180" prop="in_venue_code">
              <el-switch v-model="formData.in_venue_code" class="ml-2" inline-prompt
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                inactive-text="禁用" :active-value="0" :inactive-value="1" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="钱包转出状态" width="180" prop="out_venue_code">
              <el-switch v-model="formData.out_venue_code" class="ml-2" inline-prompt
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                inactive-text="禁用" :active-value="0" :inactive-value="1" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select class="w-[280px]" v-model.number="formData.status">
                <el-option label="正常" :value="1" />
                <el-option label="下线" :value="2" />
                <el-option label="维护" :value="3" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
          </el-col>
        </el-row>
        <!-- <el-form-item label="维护时间" prop="maintain_start">
          <el-date-picker type="datetimerange" start-placeholder="维护开始时间" end-placeholder="维护结束时间" v-model="dateRange"
            @change="handleDateChange"
            :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
            <template #range-separator>
              <el-icon><arrow-right /></el-icon>
            </template>
          </el-date-picker>
        </el-form-item> -->
        <el-form-item label="说明" prop="describe">
          <el-input class="w-[600px]" v-model="formData.describe" type="textarea" :rows="6" />
        </el-form-item>
      </el-form>
    </popup>
  </div>
</template>

<script lang='ts' setup>
import { gameManageApi, requestGameManageInfo } from "@/api/gameManage"
import Popup from '@/components/popup/index.vue'
import upload from '@/components/upload/index.vue'
import feedback from '@/utils/feedback'
import { formatDate } from '@/utils/util'
import type { FormInstance } from 'element-plus'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcVenueLists = ref<responseDataType[gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const fcMerchantLists = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([]); // 新增变量
const selectedRole = ref<string[]>([]);
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const allType = ref<string[]>(["chess", "elecgame", "live", "sport", "esport", "lottery", "fish"]);
const selectedRoleType = ref<string[]>([]);
const placeholderData = ref<{
  [key: string]: {
    game_type: string,//	场馆类型
    img_icon: string,//	场馆图片路径
    img_bar: string,//	场馆导航栏图片路径
    link_icon: string,//	场馆图片链接
    link_bar: string,//	场馆导航栏图片链接
  }
}>({});

const popupTitle = computed(() => {
  return mode.value == 'edit' ? '编辑商户' : '添加商户'
})

const formData = reactive<requsetDataType[gameManageApi.fcMerchantVenueUpdate]>({
  id: "",//	id
  venue_id: "",//	场馆id
  venue_name: "",//	场馆名称
  venue_code: "",//	场馆code
  status: 1,//	1: 正常 2: 下线 3: 维护
  config_id: "",//	三方场馆配置json格式
  config_alias: "",//	线路别名
  currency: "",//	币种
  venue_fee_rate: 0,//	场馆费率
  in_venue_code: 0,//	钱包转入状态 0 正常 1 维护
  out_venue_code: 0,//	钱包转入状态 0 正常 1 维护
  game_type: "",//	场馆类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
  img_icon: "",//	图片icon
  img_bar: "",// 导航栏 icon
  maintain_start: "",//	维护开始时间
  maintain_end: "",//	维护结束时间
  describe: "",//	描述备注
  merchant_code: "",//	商户code
  game_type_img: []
})

const formRules = reactive({
  venue_name: [
    {
      required: true,
      message: '请选择场馆名称',
      trigger: ["change"]
    }
  ],
  venue_id: [
    {
      required: true,
      message: '请输入场馆id',
      trigger: ['blur', "change"]
    }
  ],
  merchant_code: [
    {
      required: true,
      message: '请输入商户Code',
      trigger: ['blur']
    }
  ],
  status: [
    {
      required: true,
      message: '请选择状态',
      trigger: ['change']
    }
  ],
  venue_fee_rate: [
    {
      required: true,
      message: '请输入费率',
      trigger: ['blur']
    }
  ],
  game_type: [
    {
      required: true,
      message: '请选择游戏类型',
      trigger: ['change']
    }
  ],
})

const handleDateChange = (val: [Date, Date] | null) => {
  if (val) {
    formData.maintain_start = formatDate(val[0]);
    formData.maintain_end = formatDate(val[1]);
  } else {
    formData.maintain_start = '';
    formData.maintain_end = '';
  }
};

const handleSubmit = async () => {
  await formRef.value?.validate();
  formData.game_type_img = [];
  formData.game_type_img = selectedRole.value
    .map(val => placeholderData.value[gameTypeMapKey[val]])
    .filter(Boolean);

  formData.game_type = formData.game_type_img
    .map(item => item?.game_type)
    .filter(Boolean)
    .join(',');

  if (mode.value == 'edit') {
    await requestGameManageInfo(gameManageApi.fcMerchantVenueUpdate, formData);
  } else {
    let { id, ...params } = formData;
    await requestGameManageInfo(gameManageApi.fcMerchantVenueSave, params);
  }
  popupRef.value?.close()
  feedback.msgSuccess('操作成功')
  emit('success')
}

const handleUploadChange = (url: string, type: number, key: string) => {
  if (type == 1) {
    placeholderData.value[key].img_icon = url || "";
    placeholderData.value[key].img_bar = url || "";
  } else {
    placeholderData.value[key].link_icon = url || "";
    placeholderData.value[key].link_bar = url || "";
  }
}

const handleVenueChange = (selectedValue: string) => {
  const selectedVenue = fcVenueLists.value.find(item => item.id === selectedValue);
  if (selectedVenue) {
    formData.venue_name = selectedVenue.venue_name;
    formData.venue_id = selectedVenue.id;
    formData.venue_code = selectedVenue.venue_code;
    getGameTypeImg();
  }
};

const open = (type = 'add', data: any[]) => {
  mode.value = type;
  popupRef.value?.open();
  fcVenueLists.value = data[0];
  fcMerchantLists.value = data[1];
  allType.value.map(element => (
    placeholderData.value[element] =
    {
      game_type: element,
      img_icon: "",
      img_bar: "",
      link_icon: "",
      link_bar: ""
    } as const));
}

const handleClose = () => {
  emit('close')
}

const setFormData = async (data: any) => {
  for (const key in formData) {
    if (data[key] != null && data[key] != undefined) {
      //@ts-ignore
      formData[key] = data[key]
    }
  }
  formData.venue_name = formData.venue_name = fcVenueLists.value.find(item => item.venue_code == formData.venue_code)?.venue_name ?? '';;
  getGameTypeImg();
}

const getGameTypeImg = async () => {
  selectedRoleType.value = [];
  await requestGameManageInfo(gameManageApi.fcVenueImgFindByKey, {
    venue_code: formData.venue_code,
    merchant_code: formData.merchant_code,
  }).then((res) => {
    if (res.data) {
      for (const val of res.data) {
        selectedRoleType.value.push(val.game_type);
        placeholderData.value[val.game_type] = {
          game_type: val.game_type,
          img_icon: val.img_icon,
          img_bar: val.img_bar,
          link_icon: val.link_icon,
          link_bar: val.link_bar
        };
      }
      selectedRole.value = Array.from(new Set(selectedRoleType.value.map(item => gameTypeMap[item])));
    }
  });
}

const gameTypeMap: { [key: string]: string } = {
  "chess": '棋牌',
  "elecgame": '电游',
  "live": '真人',
  "sport": '体育',
  "esport": '电竞',
  "lottery": '彩票',
  "fish": '捕鱼',
};

const gameTypeMapKey: { [key: string]: string } = {
  "棋牌": 'chess',
  "电游": 'elecgame',
  "真人": 'live',
  "体育": 'sport',
  "电竞": 'esport',
  "彩票": 'lottery',
  "捕鱼": 'fish',
};

const handleRoleChange = (selectedValues: string[]) => {
  selectedRoleType.value = selectedValues.map(item => gameTypeMapKey[item]);
};

defineExpose({
  open,
  setFormData
})

onMounted(() => {
});
</script>

<style scoped>
/* 添加自定义样式 */
.checkbox-item {
  margin-left: 45px;
  /* 调整间隔大小 */
}
</style>