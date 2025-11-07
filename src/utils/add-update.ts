

/** app自动更新 */
export default function appUpdate() {
	console.log('检测更新');

	// uni.request({
	// 	url: `http://192.168.0.117:7777/file/update.json`,
	// 	dataType: 'json',
	// 	success: handlefetchFileSuccess,
	// 	fail: handlefetchFileError
	// })
}

/** 获取 update.json 成功响应 */
function handlefetchFileSuccess(res : any) {
	console.log('update.json', res);
	if (!res.data) return

	// 获取当前应用基本信息
	plus.runtime.getProperty(plus.runtime.appid, (wgtinfo : any) => {
		const clientVersion = wgtinfo.version

		const needUpdate = clientVersion !== res.data.version
		const needHot = Number(clientVersion.split('.')[2]) < Number(res.data.version.split('.')[2]) && !needUpdate

		if (needUpdate) {
			promptForUpdate(res.data)
		} else if (needHot) {
			performHotUpdate(res.data)
		}
	})
}

/** 获取 update.json 失败回调 */
function handlefetchFileError(err : any) {
	plus.nativeUI.alert('请求更新信息失败，请稍后再试')
}

/** 提示用户更新 */
function promptForUpdate(updateData : any) {
	uni.showModal({
		title: '更新提示',
		content: updateData.note,
		success: (showResult) => {
			if (showResult.confirm) {
				startDownload(updateData.url)
			}
		},
	})
}

/** 热更新 */
function performHotUpdate(updateData : any) {
	uni.downloadFile({
		url: updateData.wgtUrl,
		success: handleHotUpdateDownload,
		fail: handleError,
	})
}

/** 开始更新 */
function startDownload(downloadUrl : string) {
	const waiting = plus.nativeUI.showWaiting('正在准备环境，请稍后...')
	const dtask = plus.downloader.createDownload(
		downloadUrl,
		{
			method: 'GET',
			filename: '_doc/update/',
		},
		handleDownloadCompletion,
	)

	dtask.start()
	dtask.setRequestHeader('accept-encoding', ' ')

	dtask.addEventListener('statechanged', (download) => {
		if (download.state === 3) {
			const progress = Number.parseInt(((Number(download.downloadedSize) / Number(download.totalSize)) * 100).toString())
			console.log(`下载进度: ${progress}%`)
			waiting.setTitle(`正在下载 - ${progress}%`)

			if (progress >= 100) {
				plus.nativeUI.closeWaiting()
			}
		}
	})
}

function handleDownloadCompletion(d : any, status : number) {
	if (status === 200) {
		const path = d.filename
		plus.runtime.install(path)
	}
	else {
		plus.nativeUI.alert(`版本更新失败: ${status}`)
	}
}


/** 热更新 */
function handleHotUpdateDownload(downloadResult : any) {
	if (downloadResult.statusCode === 200) {
		plus.nativeUI.toast(`正在热更新`)
		plus.runtime.install(
			downloadResult.tempFilePath,
			{
				force: false,
			},
			handleHotUpdateSuccess,
			handleHotUpdateFailure,
		)
	}
}

function handleHotUpdateSuccess() {
	plus.nativeUI.toast('热更新成功')
	plus.runtime.restart()
}

function handleHotUpdateFailure(e : any) {
	console.log(e)
	plus.nativeUI.toast(`热更新失败: ${e.message}`)
}

function handleError(err : any) {
	console.error('请求更新信息失败:', err)
	plus.nativeUI.alert('请求更新信息失败，请稍后再试')
}