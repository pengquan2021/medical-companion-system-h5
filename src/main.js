import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import api from "./api";

const app = createApp(App);
// 将 api 对象（包含 login 等方法）挂载到 Vue 实例的全局属性 $api 上
app.config.globalProperties.$api = api;
app.use(router);
app.mount("#app");
