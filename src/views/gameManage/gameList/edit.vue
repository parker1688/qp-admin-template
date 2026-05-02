<template>
  <div class="edit-popup">
    <popup
      ref="popupRef"
      :title="popupTitle"
      :async="true"
      width="1230px"
      height="800px"
      @confirm="handleSubmit"
      @close="handleClose"
    >
      <el-card class="mb-[20px]">
        <el-form ref="formRef" :model="formData" :rules="formRules">
          <el-form class="mb-[20px]" style="background-color: #f0f8ff; padding: 5px">
            <el-text class="mx-1" size="large">基础设置</el-text>
          </el-form>
          <el-row>
            <el-col :span="12">
              <el-form-item label="游戏名称" prop="game_name">
                <el-input
                  class="w-[280px]"
                  v-model="formData.game_name"
                  placeholder="请输入游戏名称"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="游戏英文名" prop="game_name_pinyin">
                <el-input
                  class="w-[280px]"
                  v-model="formData.game_name_pinyin"
                  placeholder="请输入游戏英文名"
                  clearable
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="场馆类型" prop="venue_type">
                <el-select v-model="formData.venue_type">
                  <el-option label="全部类型" value="" />
                  <el-option label="棋牌" value="chess" />
                  <el-option label="电游" value="elecgame" />
                  <el-option label="真人" value="live" />
                  <el-option label="体育" value="sport" />
                  <el-option label="电竞" value="esport" />
                  <el-option label="彩票" value="lottery" />
                  <el-option label="捕鱼" value="fish" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="所属场馆" prop="venue_code">
                <el-select
                  class="w-[280px]"
                  v-model="formData.venue_code"
                  placeholder="商馆选择"
                  @change="handleVenueChange"
                >
                  <el-option
                    v-for="item in fcVenueLists"
                    :key="item.id"
                    :label="item.venue_name"
                    :value="item.venue_code"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="游戏分类" prop="game_type">
                <el-select class="w-[280px]" v-model="formData.game_type">
                  <el-option label="棋牌" value="chess" />
                  <el-option label="电游" value="elecgame" />
                  <el-option label="真人" value="live" />
                  <el-option label="体育" value="sport" />
                  <el-option label="电竞" value="esport" />
                  <el-option label="彩票" value="lottery" />
                  <el-option label="捕鱼" value="fish" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="游戏类型" prop="gtype">
                <el-input
                  class="w-[280px]"
                  v-model.number="formData.gtype"
                  placeholder="请输入第三方 game_id，例如 1006"
                  clearable
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="游戏编码" prop="game_code">
                <el-input
                  class="w-[280px]"
                  v-model="formData.game_code"
                  placeholder="请输入第三方 game_type，例如 ddz"
                  clearable
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="H5图标" prop="img_icon">
            <upload
              @change="handleUploadChange"
              v-model="formData.img_icon"
              type="image"
              :limit="1"
              :showProgress="false"
              :multiple="false"
            />
          </el-form-item>
          <el-form class="mb-[20px]" style="background-color: #f0f8ff; padding: 5px">
            <el-text class="mx-1" size="large">其他设置</el-text>
          </el-form>
          <el-row>
            <el-col :span="12">
              <el-form-item label="排序编号" prop="sort">
                <el-input
                  class="w-[280px]"
                  v-model.number="formData.sort"
                  placeholder="请输入游戏编号"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="状态" prop="status">
                <el-select class="w-[280px]" v-model="formData.status">
                  <el-option label="默认" :value="0" />
                  <el-option label="上线" :value="1" />
                  <el-option label="下线" :value="2" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <!-- <el-form-item label="是否展示">
                                <el-select class="w-[280px]">
                                    <el-option label="是" :value="0" />
                                    <el-option label="否" :value="1" />
                                </el-select>
                            </el-form-item> -->
            </el-col>
            <el-col :span="12">
              <el-form-item label="是否热门" prop="hot">
                <el-select class="w-[280px]" v-model="formData.hot">
                  <el-option label="是" :value="1" />
                  <el-option label="否" :value="2" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-form class="mb-[20px]" style="background-color: #f0f8ff; padding: 5px">
            <el-text class="mx-1" size="large">备注说明</el-text>
          </el-form>
          <el-form class="flex justify-center" prop="remark">
            <el-input
              v-model="formData.remark"
              class="w-[800px]"
              :rows="6"
              type="textarea"
              placeholder="请输入内容"
            />
          </el-form>
        </el-form>
      </el-card>
    </popup>
  </div>
</template>

<script lang="ts" setup>
import type { FormInstance } from 'element-plus'
import upload from '@/components/upload/index.vue'
import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
import { requestGameManageInfo, gameManageApi } from '@/api/gameManage'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('')
const popupTitle = computed(() => {
  return mode.value == 'edit' ? '编辑设置' : '新增设置'
})
const fcVenueLists = ref<responseDataType[gameManageApi.fcVenueFindPage][]>([]) // 新增变量

const formData = reactive<requsetDataType[`fcVenueGame/update`]>({
  id: '', //	id
  venue_name: '', //	场馆名称
  venue_code: '', //	场馆code
  venue_type: '', //	场馆类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish 捕鱼
  game_name: '', //	游戏名称
  remark: '', //	备注
  game_name_pinyin: '', //	游戏英文名称
  game_code: '', //	游戏code
  hot: 2, //	是否热门 1: 热门 2: 不热门
  sort: 0, //	排序
  status: 1, //	状态 1:上线 2: 下线
  img_icon: '', //	图片地址
  game_type: '', //	游戏分类标识 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
  gtype: undefined
})

const formRules = reactive({
  venue_code: [
    {
      required: true,
      message: '请选择场馆',
      trigger: ['change', 'blur']
    }
  ],
  game_code: [
    {
      required: true,
      message: '请输入第三方 game_type',
      trigger: ['blur']
    }
  ],
  game_name: [
    {
      required: true,
      message: '请输入游戏名称',
      trigger: ['blur']
    }
  ],
  game_name_pinyin: [
    {
      required: true,
      message: '请输入游戏英文名',
      trigger: ['blur']
    }
  ],
  hot: [
    {
      required: true,
      message: '请选择热度',
      trigger: ['blur']
    }
  ],
  sort: [
    {
      required: true,
      message: '请选择排序',
      trigger: ['blur']
    }
  ],
  status: [
    {
      required: true,
      message: '请选择游戏状态',
      trigger: ['change']
    }
  ],
  game_type: [
    {
      required: true,
      message: '请选择游戏分类',
      trigger: ['change']
    }
  ],
  venue_type: [
    {
      required: true,
      message: '请选择场馆类型',
      trigger: ['change']
    }
  ],
  remark: [
    {
      required: false,
      message: '请输入备注',
      trigger: ['blur']
    }
  ],
  gtype: [
    {
      required: false,
      message: '请输入第三方 game_id',
      trigger: ['blur']
    }
    // {
    //     type: 'number',
    //     message: '游戏种类必须是数字',
    //     trigger: ['blur']
    // },
    // {
    //     validator: (rule: any, value: number, callback: any) => {
    //         if (value < 0) {
    //             callback(new Error('游戏种类必须大于等于0'))
    //         } else {
    //             callback()
    //         }
    //     },
    //     trigger: ['blur']
    // }
  ]
})

const handleSubmit = async () => {
  await formRef.value?.validate()
  let res: any
  const normalizedGtype =
    formData.gtype === undefined || formData.gtype === null ? undefined : Number(formData.gtype)

  const payload = {
    ...formData,
    gtype: Number.isNaN(normalizedGtype as number) ? undefined : normalizedGtype
  }

  if (mode.value == 'edit') {
    res = await requestGameManageInfo(gameManageApi.fcVenueGameUpdate, payload as any)
  } else {
    const params = { ...(payload as any) }
    delete params.id
    res = await requestGameManageInfo(gameManageApi.fcVenueGameSave, params)
  }

  if (res?.code !== 0) {
    return
  }

  popupRef.value?.close()
  feedback.msgSuccess('操作成功')
  emit('success')
}

const handleUploadChange = (url: string) => {
  formData.img_icon = url || ''
}

const handleVenueChange = (selectedValue: string) => {
  const selectedVenue = fcVenueLists.value.find((item) => item.venue_code === selectedValue)
  if (selectedVenue) {
    formData.venue_name = selectedVenue.venue_name
    if (!formData.venue_type && selectedVenue.venue_type) {
      formData.venue_type = String(selectedVenue.venue_type)
    }
  }
}

const open = (type: string) => {
  mode.value = type
  console.log(type)
  popupRef.value?.open()
}

const handleClose = () => {
  emit('close')
}

const getFcVenueLists = async () => {
  // 新增函数
  await requestGameManageInfo(gameManageApi.fcVenueFindPage, { current: 1, pageSize: 100 }).then(
    (res) => {
      fcVenueLists.value = res.data
    }
  )
}

const setFormData = async (data: any) => {
  for (const key in formData) {
    if (data[key] != null && data[key] != undefined) {
      //@ts-ignore
      formData[key] = data[key]
    }
  }
}

defineExpose({
  open,
  setFormData
})

onMounted(() => {
  getFcVenueLists()
})
</script>
