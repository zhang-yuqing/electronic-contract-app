import { http } from '@/utils/http'
import qs from 'qs'
// type PermissionResult = {
//   /** 权限列表 */
//   codeList: string[]
//   /** 权限菜单 */
//   menu: any[]
// }

// /** 获取权限菜单 */
export const getUserPermission = () => {
//   return http.get<PermissionResult>('/sys/permissionNew/getUserPermissionByToken')
}

//登录
export const userLogin = (query) => {
  return http.post('/loan/user/login',query)
}

//注册
export const uaerRegister = (query) => {
  return http.post('/loan/user/register',query)
}

//获取验证码
export const getVerificationCode = (query) => {
  return http.post('/loan/sms/send',query)
}

//获取用户信息
export const getUserInfo = (query) => {
  return http.post('/user/self/register',query)
}

//注销用户
export const cancelAccount = (query) => {
  return http.post('/loan/user/current/delete',query)
}

//获取用户实名认证信息
export const getUserRealInfo = () => {
  return http.get('/loan/user/authentication/current')
}

//获取用户实名认证状态
export const getUserRealState = () => {
  return http.post('/user/is_card')
}

//获取用户合同数量
export const getUserContractHomeCount = () => {
  return http.get('/loan/contract/statistics')
}

//获取用户待处理合同数量
export const getUserContractPendingCount = () => {
  return http.post('')
}

//提交用户认证信息
export const setUserRealInfo = (query) => {
  return http.post('/loan/user/authentication/create',query)
}

//更新用户认证信息
export const editUserRealInfo = (query) => {
  return http.put('/loan/user/authentication/update',query)
}

//获取合同模版列表
export const getContractTempList = (query) => {
  return http.get('/loan/contract/templates?'+ qs.stringify(query))
}

//获取合同列表/loan/contract/applications
export const getContractModelList = (query) => {
  return http.get('/loan/contract/applications?'+ qs.stringify(query))
}

//发起合同申请
export const setContractTempInfo = (query) => {
  return http.post('/loan/contract/apply',query)
}

//提交合同签名
export const setContractSignImgInfo = (query) => {
  return http.post('/loan/contract/addSign',query)
}


//保存合同文件
export const setContractFileInfo = (query) => {
  return http.post('/loan/contract/sign',query)
}

//上传合同还款证明
export const setContractRepaymentCertificateInfo = (query) => {
  return http.post('/loan/contract/repayment/submit',query)
}

//获取合同还款证明
export const getContractRepaymentCertificateInfo = (id) => {
  return http.get('/loan/contract/application/detail?id='+id)
}