export function langInfoData(){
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
  const isNotMeet = (val >= 2000000 && val < 3000000);
  // const isNotMeet = (val == 200);
  // console.log(isNotMeet)
  return isNotMeet;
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

