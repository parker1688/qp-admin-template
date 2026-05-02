<template>
  <div class="upload">
    <el-upload class="avatar-uploader" ref="uploadRefs" :http-request="handleHttpRequest" :multiple="multiple" :limit="limit"
      :show-file-list="false" :on-progress="handleProgress"
      :on-exceed="handleExceed" :accept="getAccept" :file-list="fileList">
      <div class="relative">
        <img v-if="previewSrc" :src="previewSrc" class="avatar" />
        <el-icon v-else class="avatar-uploader-icon">
          <Plus />
        </el-icon>
        <!-- 删除按钮 -->
        <div v-if="previewSrc" class="absolute right-[2px] top-[2px] cursor-pointer"
          @click.stop="handleRemove">
          <el-icon size="25px" color="#000" class="text-red-500 rounded-full">
            <CircleCloseFilled />
          </el-icon>
        </div>
      </div>
    </el-upload>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, shallowRef, toRaw, watch } from 'vue'
import useUserStore from '@/stores/modules/user'
import config from '@/config'
import feedback from '@/utils/feedback'
import { clearAuthInfo } from '@/utils/auth'
import router from '@/router'
import { PageEnum } from '@/enums/pageEnum'
import type { ElUpload } from 'element-plus'

const props = withDefaults(
  defineProps<{
    type: string
    multiple: boolean
    limit: number
    showProgress: boolean
    modelValue?: string // 新增v-model支持
  }>(),
  {
    modelValue: '',
    type: 'image',
    multiple: false,
    showProgress: false,
    limit: 1,
  }
)

const previewSrc = computed(() => {
  const value = props.modelValue || ''
  if (!value) return ''
  if (/^https?:\/\//i.test(value) || value.startsWith('//')) return value
  if (value.startsWith('/')) return value

  const normalizedBase = (config.baseUrl || '').replace(/\/$/, '')
  if (normalizedBase && /^https?:\/\//i.test(normalizedBase) && value.startsWith('/')) {
    return `${normalizedBase}${value}`
  }
  return value
})

// 删除处理
const handleRemove = () => {
  uploadRefs.value?.clearFiles()
  emits('update:modelValue', '') // 更新v-model
  emits('change', '') // 触发change事件
}

const emits = defineEmits(['change', 'error', 'update:modelValue']) // 添加 'update:modelValue' 事件
const userStore = useUserStore()
const uploadRefs = shallowRef<InstanceType<typeof ElUpload>>()
const uploadUrl = `/api/auth/token/upload/5cc8019d300000980a055e76`

const getCookieValue = (name: string) => {
  if (typeof document === 'undefined') return ''
  const matched = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return matched?.[1] ? decodeURIComponent(matched[1]) : ''
}

// 使用自定义上传替代 el-upload 内置 XHR，确保每次都读取最新 CSRF Cookie
const handleHttpRequest = async (options: any) => {
  const formData = new FormData()
  formData.append('file', options.file)
  let res: Response
  let data: any
  try {
    res = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        Token: userStore.token,
        'X-CSRF-Token': getCookieValue('CSRF-Token'),
      },
      credentials: 'include',
      body: formData,
    })
    data = await res.json()
  } catch (err: any) {
    const error = err instanceof Error ? err : new Error('文件上传失败')
    handleError(error, options.file)
    options.onError(error)
    return
  }

  const hasCode = data && typeof data === 'object' && Object.prototype.hasOwnProperty.call(data, 'code')
  const bizCode = hasCode ? Number((data as any).code) : 0
  const bizFailed =
    !!(data && typeof data === 'object' && (data as any).success === false) ||
    (hasCode && (Number.isNaN(bizCode) || bizCode !== 0))
  if (bizCode === -401 || bizCode === 401) {
    clearAuthInfo()
    router.push(PageEnum.LOGIN)
    const error = new Error('登录已过期，请重新登录')
    handleError(error, options.file)
    options.onError(error)
    return
  }
  if (!res.ok || bizFailed) {
    const error = new Error(data?.msg || '文件上传失败')
    handleError(error, options.file)
    options.onError(error)
    return
  }

  handleSuccess(data, options.file, fileList.value)
  options.onSuccess(data)
}
const visible = ref(false)
const fileList = ref<any[]>([])

// 当外部将 modelValue 清空（如弹窗重置）时，同步清空 el-upload 内部文件列表
watch(
  () => props.modelValue,
  (val) => {
    if (!val) {
      uploadRefs.value?.clearFiles()
    }
  }
)

const handleProgress = (event: any, file: any, fileLists: any[]) => {
  visible.value = true
  fileList.value = toRaw(fileLists)
}

const handleSuccess = (response: any, file: any, fileLists: any[]) => {
  const uploadUrl = response?.url || response?.data?.url || response?.Url || ''
  if (uploadUrl) {
    emits('change', uploadUrl)
    emits('update:modelValue', uploadUrl)
  } else {
    handleError(new Error(response?.msg || '文件上传失败'), file)
  }
}
const handleError = (event: any, file: any) => {
  const errMsg = event?.message || `${file?.name || '文件'} 上传失败`
  feedback.msgError(errMsg)
  uploadRefs.value?.clearFiles()
  fileList.value = []
  visible.value = false
  emits('change', '')
  emits('update:modelValue', '')
  emits('error')
}
const handleExceed = (files: any[]) => {
  // 允许在 limit=1 时直接覆盖旧文件，避免用户被“超出上限”卡住
  const uploadRef: any = uploadRefs.value
  if (!uploadRef || !files?.length) {
    feedback.msgError(`超出上传上限${props.limit}，请重新上传`)
    return
  }
  uploadRef.clearFiles()
  fileList.value = []
  const file = files[0]
  file.uid = Date.now()
  uploadRef.handleStart(file)
  uploadRef.submit()
}
const handleClose = () => {
  uploadRefs.value?.clearFiles()
  visible.value = false
}

const getAccept = computed(() => {
  switch (props.type) {
    case 'image':
      return '.jpg,.jpeg,.png,.gif,.ico,.bmp'
    case 'video':
      return '.wmv,.avi,.mov,.mp4,.flv,.rmvb'
    default:
      return '*'
  }
})
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 100px;
  height: 100px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 100px;
  height: 100px;
  text-align: center;
}
</style>
