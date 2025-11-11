export function langData(){
	return [
		{
			name: "简体中文",
			value: "zh-CN"
		},
		{
			name: "English",
			value: "en-US"
		},
		{
			name: "ภาษาไทย",
			value: "th-TH"
		}
	]
}

export function handleIsCode(val){
	if (val >= 401400 && val < 402000) {
	// if (val >= 40100 && val < 40200) {
		uni.navigateTo({
			url:'/'
		})
		return
	}
  const isNotMeet = (val >= 2000000 && val < 3000000);
  // const isNotMeet = (val == 200);
  // console.log(isNotMeet)
  return isNotMeet;
}

//验证密码
export function validatePasswordFunc(password) {
    // 正则表达式：至少包含一个数字、一个字母，长度6-20位
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,20}$/;
    
    if (!password) {
        return { valid: false, message: '密码不能为空' };
    }
    
    if (!passwordRegex.test(password)) {
        return { 
            valid: false, 
            message: '密码必须包含数字和字母，长度6-20位' 
        };
    }
    
    return { valid: true, message: '密码格式正确' };
}

// 开始倒计时
const startCountdown = (value) => {
  let time = 0;
  const timer = setInterval(() => {
    if (value > 0) {
      time = value--;
    } else {
      clearInterval(timer);
    }
  }, 1000);
  return time;
};


//时间戳转换
export function handleTimestamp(val:string){
  let time = Number(val);
  let unixTimestamp = new Date(time * 1000)
  let commonTime = unixTimestamp.toLocaleString()
  return commonTime;
}


//

// 在hooks目录下，新建index.js
import { ref, unref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

export function useDrawSignature(canvasId) {
  let ctx = null
  let isButtonDown = false
  let points = []
  let isSigned = ref(false)

  onLoad(() => {
    ctx = uni.createCanvasContext(canvasId)
    // 设置画笔样式
    ctx.lineWidth = 4
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  })

    // 触摸开始，获取到起点
  function touchStart(e) {
    let startPoint = { X: e.changedTouches[0].x, Y: e.changedTouches[0].y }
    points.push(startPoint) // 把起点存起来
    ctx.beginPath() // 每次触摸开始，开启新的路径
    isButtonDown = true
  }

  // 触摸移动，获取到路径点
  function touchMove(e) {
    if (isButtonDown) {
      let movePoint = { X: e.changedTouches[0].x, Y: e.changedTouches[0].y }
      points.push(movePoint) // 存点
      let len = points.length
      if (len >= 2) {
        draw() // 绘制路径
      }
    }
  }

  // 触摸结束，将未绘制的点清空防止对后续路径产生干扰
  function touchEnd() {
    points = []
    isButtonDown = false
  }
 
  // 绘画
  function draw() {
    let point1 = points[0]
    let point2 = points[1]
    points.shift()
    ctx.moveTo(point1.X, point1.Y)
    ctx.lineTo(point2.X, point2.Y)
    ctx.stroke()
    ctx.draw(true)
    isSigned.value = true
	
  }

  function clear() {
    ctx.clearRect(0, 0, 1000, 1000)
    ctx.draw(true)
    isSigned.value = false
  }

  return {
    isSigned,
    touchStart,
    touchMove,
    touchEnd,
    clear
  }
}



/**
 * 将Base64字符串转换为File对象
 * @param {string} base64String - Base64字符串
 * @param {string} fileName - 文件名
 * @param {string} mimeType - MIME类型
 * @returns {File} File对象
 */
export function base64ToFile(base64String, fileName, mimeType) {
    try {
        // 移除Base64前缀（如果data:image/png;base64,）
        const base64Data = base64String.replace(/^data:[^;]+;base64,/, '');
        
        // 解码Base64字符串
        const byteCharacters = atob(base64Data);
        
        // 创建字节数组
        const byteArrays = [];
        for (let offset = 0; offset < byteCharacters.length; offset += 512) {
            const slice = byteCharacters.slice(offset, offset + 512);
            const byteNumbers = new Array(slice.length);
            
            for (let i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i);
            }
            
            const byteArray = new Uint8Array(byteNumbers);
            byteArrays.push(byteArray);
        }
        
        // 创建Blob对象
        const blob = new Blob(byteArrays, { type: mimeType });
        
        // 创建File对象
        const file = new File([blob], fileName, { type: mimeType });
        
        return file;
    } catch (error) {
        console.error('Error converting base64 to file:', error);
        throw error;
    }
}



/**
 * 图片地址转换为base64格式图片
 * @param {string} url 图片地址 可网络地址、本地相对路径
 * @param {string} type base64图片类型 默认png
 */
export async function urlToBase64(url) {
	let info = url
	// #ifdef H5
	 return await new Promise(resolve => {
		 const image = new Image()
		 // 先设置图片跨域属性
		 image.crossOrigin = 'Anonymous'
		 // 再给image赋值src属性，先后顺序不能颠倒
		 image.src = url
		 image.onload = function () {
			 const canvas = document.createElement('CANVAS')
			 // 设置canvas宽高等于图片实际宽高
			 canvas.width = image.width
			 canvas.height = image.height
			 canvas.getContext('2d').drawImage(image, 0, 0)
			 // toDataUrl可以接收2个参数，参数一：图片类型，参数二： 图片质量0-1（不传默认为0.92）
			 const dataURL = canvas.toDataURL('image/jpg')
			 resolve(dataURL)
			 info = url
		 }
		 image.onerror = () => {
			 resolve({ message: '相片处理失败' })
		 }
	 })
	 // #endif 

}

export function allBase64ToFile (base64Str, fileName, callback) {  
		// 去除base64前缀
		var index=base64Str.indexOf(',')  
		var base64Str=base64Str.slice(index+1,base64Str.length)
	
	    plus.io.requestFileSystem(plus.io.PRIVATE_DOC,function(fs){  
	        fs.root.getFile(fileName,{create:true},function(entry){
				
	            // 获得本地路径URL，file:///xxx/doc/1663062980631.xlsx
	            var fullPath = entry.fullPath;
				
				let platform = uni.getSystemInfoSync().platform
	            if(platform == 'android'){    
	                var Base64 = plus.android.importClass("android.util.Base64");  
	                var FileOutputStream = plus.android.importClass("java.io.FileOutputStream");  
	                try{  
	                    var out = new FileOutputStream(fullPath);  
                        // 此处Base64.decode有长度限制，如果不能满足需求，可以考虑换成官方原生插件市场的【Base64转文件】
	                    var bytes = Base64.decode(base64Str, Base64.DEFAULT);  
	                    out.write(bytes);   
	                    out.close();  
	                    // 回调  
	                    callback && callback(entry.toLocalURL());  
	                }catch(e){  
	                    console.log(e.message);  
	                }  
	            }else if(platform == 'ios'){  
	                var NSData = plus.ios.importClass('NSData');  
	                var nsData = new NSData();  
	                nsData = nsData.initWithBase64EncodedStringoptions(base64Str,0);  
	                if (nsData) {  
	                    nsData.plusCallMethod({writeToFile: fullPath,atomically:true});  
	                    plus.ios.deleteObject(nsData);  
	                }  
	                // 回调  
	                callback && callback(entry.toLocalURL());  
	            }  
	        })  
	    })  
	}

 // 适配多端的文件操作工具
 // @/utils/file-util.js
 
 /**
  * 获取文件系统管理器（兼容多端）
  * @returns {Object} 包含文件操作方法的对象
  */
 export const getFileSystemManager = () => {
   // H5 端：浏览器环境，无原生文件系统，模拟基础方法
   // #ifdef H5
   return {
     /**
      * 读取文件（H5 仅支持 File 对象）
      * @param {Object} options - 配置项
      * @param {File} options.filePath - File 对象（H5 中无真实文件路径）
      * @param {string} options.encoding - 编码（如 'base64'、'binary'）
      * @param {Function} options.success - 成功回调
      * @param {Function} options.fail - 失败回调
      */
     readFile: (options) => {
       const reader = new FileReader();
       reader.onload = (e) => {
         options.success?.({ data: e.target.result });
       };
       reader.onerror = (err) => {
         options.fail?.({ errMsg: 'H5 读取文件失败' });
       };
 
       // 根据编码读取
       if (options.encoding === 'base64') {
         reader.readAsDataURL(options.filePath);
       } else if (options.encoding === 'binary') {
         reader.readAsArrayBuffer(options.filePath);
       } else {
         reader.readAsText(options.filePath);
       }
     },
 
     /**
      * 写入文件（H5 不支持本地写入，仅模拟成功）
      * @param {Object} options - 配置项
      */
     writeFile: (options) => {
       // H5 无法直接写入本地文件，通常通过 Blob 生成下载链接
       options.success?.();
     }
   };
 
   // 非 H5 端（App/小程序）：使用原生文件系统管理器
   // #else
   const fs = uni.getFileSystemManager();
 
   // 封装常用方法（可选，根据需求扩展）
   return {
     /**
      * 读取文件（适配原生 API）
      * @param {Object} options - 同 uni.getFileSystemManager().readFile
      */
     readFile: (options) => fs.readFile(options),
 
     /**
      * 写入文件
      * @param {Object} options - 同 uni.getFileSystemManager().writeFile
      */
     writeFile: (options) => fs.writeFile(options),
 
     /**
      * 删除文件
      * @param {Object} options - 同 uni.getFileSystemManager().unlink
      */
     unlink: (options) => fs.unlink(options),
 
     /**
      * 获取文件信息
      * @param {Object} options - 同 uni.getFileSystemManager().stat
      */
     stat: (options) => fs.stat(options),
 
     /**
      * 复制文件
      * @param {Object} options - 同 uni.getFileSystemManager().copyFile
      */
     copyFile: (options) => fs.copyFile(options)
   };
   // #endif
 };