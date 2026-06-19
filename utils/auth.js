// 用户认证工具类

// 存储token
export const setToken = (token) => {
	uni.setStorageSync('token', token)
}

// 获取token
export const getToken = () => {
	return uni.getStorageSync('token')
}

// 清除token
export const removeToken = () => {
	uni.removeStorageSync('token')
}

// 存储用户信息
export const setUserInfo = (userInfo) => {
	uni.setStorageSync('user', userInfo)
}

// 获取用户信息
export const getUserInfo = () => {
	return uni.getStorageSync('user')
}

// 清除用户信息
export const removeUserInfo = () => {
	uni.removeStorageSync('user')
}

// 检查是否已登录
export const isLoggedIn = () => {
	const token = getToken()
	const user = getUserInfo()
	return !!token && !!user
}

// 退出登录
export const logout = () => {
	removeToken()
	removeUserInfo()
}

// 验证token有效性（可选，用于检查token是否过期）
export const validateToken = async () => {
	const token = getToken()
	if (!token) return false

	try {
		const res = await uni.request({
			url: 'http://localhost:8887/user/info',
			method: 'GET',
			header: {
				'Authorization': `Bearer ${token}`
			}
		})

		return res.data.code === 200
	} catch (error) {
		return false
	}
}
