import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import './assets/global.less'

// #region 页面启动
createApp(App).use(router).mount('#app')
// #endregion
