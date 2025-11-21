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
		list: [],
	},
	pages: [
	  {
	    "path": "pages/index/index",
	    "type": "home",
	    "style": {
	      "navigationStyle": "custom",
	      "navigationBarTitleText": "home page"
	    }
	  },
	  {
	    "path": "pages/home/index",
	    "type": "page",
		"layout": "default",
	    "style": {
	      "navigationStyle": "custom",
	      "enablePullDownRefresh": true,
	    }
	  },
	  {
	    "path": "pages/contractModule/index",
	    "type": "page",
		"layout": "default",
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
	    "path": "pages/register/index",
	    "type": "page",
	    "layout": "default",
	    "style": {
		  "navigationStyle": "custom",
	      "navigationBarTitleText": ""
	    }
	  },
		{
			"path": "pages/register/phoneVerifyCode/index",
			"type": "page",
			"layout": "default",
			"style": {
				"navigationStyle": "custom",
				"navigationBarTitleText": ""
			}
		},
		{
			"path": "pages/register/settingPwd/index",
			"type": "page",
			"layout": "default",
			"style": {
				"navigationStyle": "custom",
				"navigationBarTitleText": ""
			}
		},
		{
		  "path": "pages/homeInfo/index",
		  "type": "page",
		  "layout": "default",
		  "style": {
		  	"navigationStyle": "custom",
		  	"navigationBarTitleText": "",
		  }
		},
		{
		  "path": "pages/initiateContract/index",
		  "type": "page",
		  "layout": "default",
		  "style": {
		  	"navigationStyle": "custom",
		  	"navigationBarTitleText": ""
		  }
		},
		{
		  "path": "pages/contractList/detail",
		  "type": "page",
		  "style": {
			  "navigationStyle": "custom",
			  "navigationBarTitleText": "",
		  }
		},
		{
			"path": "pages/contractList/index",
			"type": "page",
			"style": {
				"navigationStyle": "custom",
				"navigationBarTitleText": "",
			}
		},
		{
			"path": "pages/contractList/repayment",
			"type": "page",
			"style": {
				"navigationStyle": "custom",
				"navigationBarTitleText": "",
			}
		},
		{
		  "path": "pages/mine/index",
		  "type": "page",
		  "layout": "default",
			"style": {
				"navigationStyle": "custom",
				"navigationBarTitleText": ""
			}
		},
		{
		  "path": "pages/mine/user",
		  "type": "page",
		  "style": {
			  "navigationStyle": "custom",
			  "navigationBarTitleText": ""
		  },
		  "layout": "default"
		},
	]
})