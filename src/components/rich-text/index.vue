<template>
  <div style="border: 1px solid #ccc">
    <Toolbar :editor="editorRef" :defaultConfig="toolbarConfig" :mode="mode" style="border-bottom: 1px solid #ccc" />
    <Editor :defaultConfig="editorConfig" :mode="mode" :value="modelValue"
      style="height: 400px; overflow-y: hidden;width: 500px;" @onCreated="handleCreated" @onChange="handleChange" />
   
  </div>
  <el-input
      ref="inputRef"
      type="textarea"
       :autosize="{ minRows: 4, maxRows: 6 }"
      :style="{ resize: 'none' }"
      :model-value="modelValue"
      @update:modelValue="handleInputChange"
      @compositionstart="handleCompositionStart"
      @compositionend="handleCompositionEnd"
      @focus="handleFocus"
      @blur="handleBlur"
      placeholder="请输入内容"
      style="width: 500px; margin-top: 10px;"
    />
</template>

<script setup>
import '@wangeditor/editor/dist/css/style.css'
import { ref, shallowRef, watch, onBeforeUnmount } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import config from '@/config'
import useUserStore from '@/stores/modules/user'

defineOptions({
  name: 'RichTextEditor'
})

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '请输入内容...'
  }
})
const userStore = useUserStore()

const emit = defineEmits(['update:modelValue'])

const editorRef = shallowRef()
const inputRef = ref(null)
const isComposing = ref(false)
const isFocused = ref(false)
const selection = ref({ start: 0, end: 0 })
const mode = 'default'

// 处理输入变化
const handleInputChange = (value) => {
  if (isComposing.value) return
  emit('update:modelValue', value)
  
  // 保存光标位置
  if (inputRef.value) {
    const textarea = inputRef.value.textarea
    selection.value = {
      start: textarea.selectionStart,
      end: textarea.selectionEnd
    }
  }
  
  // 恢复光标位置
  if (isFocused.value && inputRef.value) {
    nextTick(() => {
      const textarea = inputRef.value.textarea
      textarea.focus()
      textarea.setSelectionRange(selection.value.start, selection.value.end)
    })
  }
}

// 中文输入法处理
const handleCompositionStart = () => {
  isComposing.value = true
}

const handleCompositionEnd = (event) => {
  isComposing.value = false
  handleInputChange(event.target.value)
}

// 焦点管理
const handleFocus = () => {
  isFocused.value = true
}

const handleBlur = () => {
  isFocused.value = false
}
const toolbarConfig = {}
const editorConfig = {
  placeholder: props.placeholder,
  MENU_CONF: {
    uploadImage: {
      server: `${config.urlPrefix}/api/filesUploads/upload/5cc8019d300000980a055e76`,
      fieldName: 'file',
      maxFileSize: 10 * 1024 * 1024, // 10M
      allowedFileTypes: ['image/*'],
      timeout: 30 * 1000, // 30秒
      headers: {
        'token': userStore.token
      },
      metaWithUrl: true,
      withCredentials: true,
      customInsert: (res, insertFn) => {
        if (res.url) {
          insertFn(res.url, '', res.url)
        }
      }
    }
  }
}

const handleCreated = (editor) => {
  editorRef.value = editor
  // 初始化时设置内容
  if (props.modelValue) {
    editor.setHtml(props.modelValue)
  }
}

// 监听modelValue变化
watch(() => props.modelValue, (newVal) => {
  if (editorRef.value && newVal) {
    editorRef.value.setHtml(newVal)
  }
})

const handleChange = (editor) => {
  const html = editor.getHtml()
  emit('update:modelValue', html)
}

onBeforeUnmount(() => {
  const editor = editorRef.value
  if (editor == null) return
  editor.destroy()
})
</script>
