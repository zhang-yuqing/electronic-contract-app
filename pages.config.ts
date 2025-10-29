import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages'

export default defineUniPages({
	globalStyle: {
		navigationStyle: 'default',
		navigationBarTitleText: '标题',
		navigationBarBackgroundColor: '#ffffff',
		navigationBarTextStyle: 'black',
		backgroundColor: '#ffffff',
	},
	easycom: {
		autoscan: false,
		custom: {
			'^wd-(.*)': 'wot-design-uni/components/wd-$1/wd-$1.vue',
			'^(?!z-paging-refresh|z-paging-load-more)z-paging(.*)':
				'z-paging/components/z-paging$1/z-paging$1.vue',
		},
	},
	tabBar: {
		color: '#999999',
		selectedColor: '#688bdc',
		backgroundColor: '#FFFFFF',
		borderStyle: 'black',
		height: '50px',
		fontSize: '10px',
		iconWidth: '24px',
		spacing: '3px',
		list: [
			{
				iconPath: '/static/tabbar/home.png',
				selectedIconPath: '/static/tabbar/homeActive.png',
				pagePath: 'pages/home/index',
				text: '首页',
			},
			{
				iconPath: '/static/tabbar/contract.png',
				selectedIconPath: '/static/tabbar/contractActive.png',
				pagePath: 'pages/contractType/index',
				text: '合同',
			},
			{
				iconPath: '/static/tabbar/Initiate.png',
				selectedIconPath: '/static/tabbar/Initiate.png',
				pagePath: 'pages/initiate/index',
			},
			{
				iconPath: '/static/tabbar/credit.png',
				selectedIconPath: '/static/tabbar/credit.png',
				pagePath: 'pages/credit/tabIndex',
				text: '信用',
			},
			{
				iconPath: '/static/tabbar/mine.png',
				selectedIconPath: '/static/tabbar/mineActive.png',
				pagePath: 'pages/mine/index',
				text: '我的',
			},
		],
	},
	pages: [
	  {
	    "path": "pages/index/index",
	    "type": "home",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": "广告"
	    }
	  },
	  {
	    "path": "pages/collect/index",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom",
	  	  "navigationBarTitleText": "收藏"
	    }
	  },
	  {
	    "path": "pages/common/VerificationCode",
	    "type": "page",
	    "style": {}
	  },
	  {
	    "path": "pages/contract/index",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/contract/transaction",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/contractModule/index",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom",
		  "enablePullDownRefresh": true, // 启用下拉刷新
	    }
	  },
	  {
	    "path": "pages/contractModule/repayment",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom"
	    }
	  },
	  {
	    "path": "pages/contractModule/initiate",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom"
	    }
	  },
	  {
	    "path": "pages/contractModule/viewPDF",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom"
	    }
	  },
	  {
	    "path": "pages/contractModule/userInfo",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom"
	    }
	  },
	  {
	    "path": "pages/contractType/detail",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/contractType/index",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/contractType/signature",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/contractType/signatureFile",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/credit/index",
	    "type": "page",
	    "style": {
	      "navigationBarTitleText": "",
	      "navigationBarBackgroundColor": "#00062F"
	    }
	  },
	  {
	    "path": "pages/credit/progress",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom"
	    }
	  },
	  {
	    "path": "pages/credit/tabIndex",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom"
	    }
	  },
	  {
	    "path": "pages/creditCode/code",
	    "type": "page",
	    "style": {}
	  },
	  {
	    "path": "pages/creditCode/index",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom"
	    }
	  },
	  {
	    "path": "pages/demand/homeDetail",
	    "type": "page",
	    "style": {
			"navigationStyle": "custom",
			"navigationBarTitleText": "供需详情"
		}
	  },
	  {
	    "path": "pages/demand/collectDetail",
	    "type": "page",
	    "style": {
			"navigationStyle": "custom",
			"navigationBarTitleText": "供需收藏详情"
		}
	  },
	  {
	    "path": "pages/demand/dingwei",
	    "type": "page",
	    "style": {}
	  },
	  {
	    "path": "pages/demand/index",
	    "type": "page",
	    "style": {
			"navigationStyle": "custom",
			"navigationBarTitleText": "发起需求"
		}
	  },
	  {
	    "path": "pages/home/index",
	    "type": "page",
	    "layout": "default",
	    "style": {
	      "navigationBarTitleText": "",
	      "navigationBarBackgroundColor": "#3355FF"
	    }
	  },
	  {
	    "path": "pages/inform/index",
	    "type": "page",
	    "style": {
			"navigationStyle": "custom",
			"navigationBarTitleText": ""
		}
	  },
	  {
	    "path": "pages/initiate/index",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/login/codeLogin",
	    "type": "page",
	    "style": {
			"navigationStyle": "custom",
			"navigationBarTitleText": ""
		}
	  },
	  {
	    "path": "pages/login/index",
	    "type": "page",
	    "layout": "default",
	    "style": {
		  "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/login/indexCopy",
	    "type": "page",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": "登录"
	    }
	  },
	  {
	    "path": "pages/market/index",
	    "type": "page",
	    "style": {
			"navigationStyle": "custom",
			"navigationBarTitleText": "市场动态"
		}
	  },
	  {
	    "path": "pages/mine/authentication",
	    "type": "page",
	    "style": {
			  "navigationStyle": "custom",
			  "navigationBarTitleText": "个人认证"
		  }
	  },
	  {
	    "path": "pages/mine/index",
	    "type": "page",
	    "style": {
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/notify/index",
	    "type": "page",
	    "style": {
			"navigationStyle": "custom",
	        "navigationBarTitleText": "通知消息"
	    }
	  },
	  {
	    "path": "pages/register/index",
	    "type": "page",
	    "layout": "default",
	    "style": {
		  "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/register/setPassword",
	    "type": "page",
	    "layout": "default",
	    "style": {
			"navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
     {
       "path": "pages/service/index",
       "type": "page",
       "style": {
		   "navigationStyle": "custom",
		   "navigationBarTitleText": "客服"
	   }
     },
	  {
	    "path": "pages/register/verifyCode",
	    "type": "page",
	    "layout": "default",
	    "style": {
			"navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
	  {
	    "path": "pages/setting/deleteAccount",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom",
	  	  "navigationBarTitleText": "注销账号"
	    }
	  },
	  {
	    "path": "pages/setting/editPassword",
	    "type": "page",
	    "style": {"navigationStyle": "custom",
	  	  "navigationBarTitleText": "修改密码"}
	  },
	  {
	    "path": "pages/setting/editPhone",
	    "type": "page",
	    "style": {
	  	  "navigationStyle": "custom",
	  	  "navigationBarTitleText": "修改手机号"}
	  },
	  {
	    "path": "pages/setting/index",
	    "type": "page",
	    "style": {
			  "navigationStyle": "custom",
			  "navigationBarTitleText": " 设置"
		  }
	  }
	]
})