// 引入axios
import axios from "axios";

// 创建axios实例
const http = axios.create({
  baseURL: "https://v3pz.itndedu.com/v3pz",
  timeout: 10000,
  headers: {
    terminal: "h5",
  },
});

// 添加请求拦截器
http.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    const token = localStorage.getItem("h5_token");
    //不需要添加token的接口
    const whiteApi = ["/login"];
    if (token && !whiteApi.includes(config.url)) {
      config.headers["h-token"] = token;
    }
    return config;
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error);
  },
);

// 添加响应拦截器
axios.interceptors.response.use(
  (response) => {
    // 接口异常的数据处理
    if (response.data.code === -1) {
      // ElMessage.error(response.data.message);
      console.log(response.data.message);
    }
    if (response.data.code === -2) {
      //token过期
      localStorage.removeItem("h5_token");
      localStorage.removeItem("h5_userInfo");
      window.location.href = window.location.origin;
    }
    return response;
  },
  (error) => {
    // 对响应错误做点什么
    return Promise.reject(error);
  },
);

// 导出axios实例
export default http;
