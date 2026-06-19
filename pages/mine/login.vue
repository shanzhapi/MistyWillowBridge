<template>
	<view class="login-container">
		<!-- 顶部导航 -->
		<view class="header">
			<view class="back" @click="goBack">
				<text>←</text>
			</view>
			<view class="title">{{ isLogin ? '登录' : '注册' }}</view>
			<view class="switch" @click="switchMode">
				<text>{{ isLogin ? '注册' : '登录' }}</text>
			</view>
		</view>

		<!-- 登录表单 -->
		<view class="form" v-if="isLogin">
			<view class="input-group">
				<text class="label">用户名</text>
				<input v-model="loginForm.username" type="text" placeholder="请输入用户名" />
			</view>
			<view class="input-group">
				<text class="label">密码</text>
				<input v-model="loginForm.password" type="password" placeholder="请输入密码" />
			</view>
			<view class="error-message" v-if="errorMessage">{{ errorMessage }}</view>
			<button class="login-button" @click="handleLogin">登录</button>
		</view>

		<!-- 注册表单 -->
		<view class="form" v-else>
			<view class="input-group">
				<text class="label">用户名</text>
				<input v-model="registerForm.username" type="text" placeholder="请输入用户名" />
			</view>
			<view class="input-group">
				<text class="label">密码</text>
				<input v-model="registerForm.password" type="password" placeholder="请输入密码" />
			</view>
			<view class="input-group">
				<text class="label">邮箱</text>
				<input v-model="registerForm.email" type="email" placeholder="请输入邮箱" />
			</view>
			<view class="error-message" v-if="errorMessage">{{ errorMessage }}</view>
			<button class="register-button" @click="handleRegister">注册</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isLogin: true,
			loginForm: {
				username: '',
				password: ''
			},
			registerForm: {
				username: '',
				password: '',
				email: ''
			},
			errorMessage: ''
		}
	},
	methods: {
		goBack() {
			uni.navigateBack()
		},
		switchMode() {
			this.isLogin = !this.isLogin
			this.errorMessage = ''
		},
		handleLogin() {
			if (!this.loginForm.username || !this.loginForm.password) {
				this.errorMessage = '请填写用户名和密码'
				return
			}

			uni.showLoading({ title: '登录中...' })
			
			uni.request({
				url: 'http://localhost:8887/user/login',
				method: 'POST',
				header: {
					'Content-Type': 'application/json'
				},
				data: this.loginForm,
				success: (res) => {
					uni.hideLoading()
					if (res.data.code === 200) {
						// 保存token和用户信息（包含统计数据）
						uni.setStorageSync('token', res.data.data.token)
						uni.setStorageSync('user', res.data.data.user)
						console.log('登录成功，保存的用户数据:', JSON.stringify(res.data.data.user))
						uni.showToast({
							title: '登录成功',
							icon: 'success'
						})
						// 使用reLaunch重新加载页面，确保数据刷新
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/mine/mine'
							})
						}, 1000)
					} else {
						this.errorMessage = res.data.message
					}
				},
				fail: (err) => {
					uni.hideLoading()
					this.errorMessage = '网络错误，请稍后重试'
				}
			})
		},
		handleRegister() {
			if (!this.registerForm.username || !this.registerForm.password || !this.registerForm.email) {
				this.errorMessage = '请填写完整的注册信息'
				return
			}

			uni.showLoading({ title: '注册中...' })
			
			uni.request({
				url: 'http://localhost:8887/user/register',
				method: 'POST',
				header: {
					'Content-Type': 'application/json'
				},
				data: this.registerForm,
				success: (res) => {
					uni.hideLoading()
					if (res.data.code === 200) {
						uni.showToast({
							title: '注册成功',
							icon: 'success'
						})
						// 切换到登录模式
						this.isLogin = true
						this.errorMessage = ''
					} else {
						this.errorMessage = res.data.message
					}
				},
				fail: (err) => {
					uni.hideLoading()
					this.errorMessage = '网络错误，请稍后重试'
				}
			})
		}
	}
}
</script>

<style scoped>
.login-container {
	min-height: 100vh;
	background-color: #f5f5f5;
}

.header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 100rpx 30rpx 20rpx;
	background-color: #609374;
	color: #fff;
}

.back, .switch {
	width: 60rpx;
}

.back text {
	font-size: 32rpx;
	font-weight: bold;
}

.title {
	font-size: 28rpx;
	font-weight: bold;
}

.switch text {
	font-size: 24rpx;
}

.form {
	padding: 40rpx 30rpx;
}

.input-group {
	margin-bottom: 30rpx;
}

.label {
	display: block;
	font-size: 24rpx;
	color: #333;
	margin-bottom: 10rpx;
}

input {
	width: 100%;
	padding: 20rpx;
	background-color: #fff;
	border: 1rpx solid #e0e0e0;
	border-radius: 10rpx;
	font-size: 24rpx;
}

.error-message {
	color: #ff4d4f;
	font-size: 20rpx;
	margin-bottom: 20rpx;
	text-align: center;
}

.login-button, .register-button {
	width: 100%;
	padding: 20rpx;
	background-color: #609374;
	color: #fff;
	border: none;
	border-radius: 10rpx;
	font-size: 24rpx;
	font-weight: bold;
}

.register-button {
	background-color: #70a886;
}
</style>