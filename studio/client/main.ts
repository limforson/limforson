import { createApp } from 'vue'
import Studio from './Studio.vue'

// 此入口仅由 Worker 验证会话后提供。
createApp(Studio).mount('#app')
