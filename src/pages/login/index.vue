<template>
  <h1>用户登录</h1>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
        v-model="form.userName"
        name="用户名"
        label="用户名"
        placeholder="请输入用户名"
        :rules="[{ required: true, message: '请填写用户名' }]"
      />
      <van-field
        v-model="form.passWord"
        name="密码"
        label="密码"
        placeholder="请输入密码"
        type="password"
        :rules="[{ required: true, message: '请填写密码' }]"
      />
    </van-cell-group>
    <div class="btn">
      <van-button type="primary" block round native-type="submit"
        >登录</van-button
      >
    </div>
  </van-form>
</template>

<script setup>
import { ref, reactive } from "vue";
import { getCurrentInstance } from "vue";

// 使用 getCurrentInstance() 获取当前组件实例，通过 proxy 访问全局属性
const { proxy } = getCurrentInstance();

const form = reactive({
  userName: "",
  passWord: "",
});

const onSubmit = async () => {
  // 调用api.login方法
  const { data } = await proxy.$api.login(form);
  console.log(data);

  if (data.code === 10000) {
    // 登录成功后，将token存储到本地存储
    localStorage.setItem("h5_token", data.data.token);
    // 登录成功后，将用户信息存储到本地存储
    localStorage.setItem("h5_userInfo", JSON.stringify(data.data.userInfo));
    // 登录成功后，跳转到首页
    proxy.$router.push("/home");
  }
};
</script>

<style lang="less" scoped>
h1 {
  text-align: center;
}
.btn {
  margin: 16px;
}
</style>
