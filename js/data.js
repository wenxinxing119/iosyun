// === App Data with localStorage support ===
const STORAGE_KEY = 'iosyun_apps';
const DATA_VERSION = 293; // 改这个数字强制刷新所有用户的缓存

const defaultApps = [
  {
    "id": 1,
    "name": "Things 3",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3c/46/9c/3c469c49-4f13-ef80-f88a-cd35f9ea1a69/AppIcon-0-0-1x_U007ephone-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "¥68.00",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.8,
    "reviewCount": 5053,
    "developer": "Cultured Code",
    "appStoreUrl": "https://apps.apple.com/cn/app/things-3/id904237743?uo=4",
    "size": "127 MB",
    "version": "3.22.11",
    "compatibility": "iOS 15.0+",
    "language": "中文 / 英文",
    "tags": [
      "任务管理",
      "GTD",
      "待办事项"
    ],
    "description": "屡获殊荣的任务管理应用，帮助你规划日程、管理项目，逐步实现目标。界面优雅简洁，上手迅速。",
    "screenshots": [],
    "featured": true,
    "isHot": true,
    "updatedAt": "2026-12-17",
    "slug": "things-3"
  },
  {
    "id": 2,
    "name": "Procreate",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7b/36/95/7b36957c-dc43-6e38-99e5-31ecd83ff2dd/AppIcon-0-0-1x_U007emarketing-0-5-0-85-220.png/512x512bb.jpg",
    "category": "设计",
    "price": "¥88.00",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.2,
    "reviewCount": 35769,
    "developer": "Savage Interactive",
    "appStoreUrl": "https://apps.apple.com/cn/app/procreate/id425073498?uo=4",
    "size": "1105 MB",
    "version": "5.4.12",
    "compatibility": "iOS 16.3+",
    "language": "中文 / 英文",
    "tags": [
      "绘画",
      "插画",
      "数字艺术",
      "iPad"
    ],
    "description": "iPad 上最受欢迎的专业绘画应用，拥有数百款手工画笔、高级图层系统。",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5a/6f/3e/5a6f3ee6-8719-7020-c334-bee384f8bdd7/2.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2e/57/ce/2e57cee9-f04a-e918-e688-5d9e9af5039a/3.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/8e/66/5e8e66b0-525e-5c6d-a9d5-f973ebcd18ad/4.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6f/aa/3b/6faa3bfc-4927-2994-ae2a-e6942d3f2878/5.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/dd/be/ed/ddbeedac-376c-1c81-5f8a-68a34afb33f4/6.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f7/e4/bb/f7e4bb0a-46a2-d0bb-489e-b47cb6c34a5b/7.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d8/36/8f/d8368faa-2e94-1370-fac0-41d957892c96/8.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3d/45/ea/3d45ea72-3340-66ea-67a9-52b4595f545e/9.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/eb/37/6a/eb376ad0-d9c3-3cf8-c0a8-b907f7db352e/10.png/552x414bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/dd/4f/32/dd4f329e-0616-7a7d-e2c7-c994a3b78e47/11.png/552x414bb.png"
    ],
    "featured": true,
    "isHot": true,
    "updatedAt": "2026-12-20",
    "slug": "procreate"
  },
  {
    "id": 3,
    "name": "CARROT Weather",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1b/88/94/1b889460-7b24-47eb-0b76-cf53c676e31b/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-85-220.png/512x512bb.jpg",
    "category": "天气",
    "price": "¥30",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.3,
    "reviewCount": 1012,
    "developer": "Grailr LLC",
    "appStoreUrl": "https://apps.apple.com/cn/app/carrot-%E5%A4%A9%E6%B0%94-%E9%A2%84%E8%AD%A6%E4%B8%8E%E9%9B%B7%E8%BE%BE/id961390574?uo=4",
    "size": "402 MB",
    "version": "6.7",
    "compatibility": "iOS 15.0+",
    "language": "英文",
    "tags": [
      "天气",
      "限免",
      "趣味",
      "AI"
    ],
    "description": "极具个性的天气应用，精准气象数据与幽默毒舌的 AI 播报风格。",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1a/ae/86/1aae86aa-2bbd-ae86-aedf-6bcf3ed08bd2/6561375a-42cc-4ccb-aa9b-71298cef0d58_phone-1-1_copy.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/bb/57/f4/bb57f420-ac2f-d39e-a76e-f58c470bcc04/4cd4e55b-7815-4586-8e2f-bd75207a2950_phone-1-2_copy.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1f/ec/56/1fec565d-ba6a-c7a7-ef33-ec54181d6c9a/36cce7c2-2ad6-4946-82eb-b4532b41cceb_phone-1-3_copy.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c5/f2/db/c5f2dbdb-d300-5b19-e91e-14673911fea4/8baae691-6c1b-425f-86f9-2a3617b3fcea_phone-chonk-widget.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/db/f4/77/dbf47751-e7c4-4e13-f4da-eb292758e917/d7345edb-d5f1-463c-b739-8c12c0474b53_phone-chonk-notifications.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/96/d0/9f/96d09fa8-0f20-7080-7647-5bc000c05667/3008cf4a-5ef1-4125-8b3b-46b3880b5849_phone-chonk-watch.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0a/05/87/0a0587ab-5731-d8b9-f1f9-fd039cc71ea2/728544ce-ef31-454c-8543-0bc30bc7df37_phone-chonk-forecast.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0d/08/e6/0d08e64e-8db5-d8c2-187f-bd93cb24d101/ac4a3cb0-ad9e-4d7b-b12d-4a718ec816ef_phone-chonk-customization.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e8/2a/80/e82a8080-7a3e-d007-6058-0056500347a9/0a17c586-f68b-428d-bfd0-b9a0b8806bc7_phone-chonk-station.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/42/b4/f9/42b4f9e5-790b-47d8-bd40-b6973119dd81/d20982a0-ae71-4dd2-a032-c9a062912ea1_phone-chonk-fun.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-21",
    "slug": "carrot-weather"
  },
  {
    "id": 4,
    "name": "Halide Mark III",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/59/08/70/5908705a-685e-3114-b80a-05f95666633c/titanium-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "摄影",
    "price": "¥98",
    "originalPrice": null,
    "isFree": false,
    "rating": 3.3,
    "reviewCount": 933,
    "developer": "Lux Optics",
    "appStoreUrl": "https://apps.apple.com/cn/app/halide-mark-iii-pro-camera/id885697368?uo=4",
    "size": "84 MB",
    "version": "3.1.2",
    "compatibility": "iOS 18.0+",
    "language": "英文",
    "tags": [
      "相机",
      "RAW",
      "专业摄影"
    ],
    "description": "iPhone 上最强大的专业相机应用，支持手动控制、RAW 拍摄。",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/72/03/2b/72032b4d-e4cb-74ee-c109-6ace4f9e36bf/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/de/12/c1/de12c18f-6723-072e-6b0d-ef252c8bf94e/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/80/22/c0/8022c060-c4a8-6a46-25e1-6349b37a2513/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5e/2e/d8/5e2ed843-4a28-1688-4815-e9aa96e52706/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fe/10/6e/fe106e65-81ce-16ab-309d-60294d73caa0/pr_source.png/392x696bb.png"
    ],
    "featured": true,
    "isHot": false,
    "updatedAt": "2026-12-17",
    "slug": "halide-mark-iii"
  },
  {
    "id": 5,
    "name": "Fantastical",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cd/0f/5a/cd0f5a2a-d0ca-ab26-67bb-f8523ddcc0a0/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "¥58",
    "originalPrice": null,
    "isFree": false,
    "rating": 3,
    "reviewCount": 579,
    "developer": "Flexibits Inc.",
    "appStoreUrl": "https://apps.apple.com/cn/app/fantastical-calendar/id718043190?uo=4",
    "size": "182 MB",
    "version": "4.1.17",
    "compatibility": "iOS 17.6+",
    "language": "中文 / 英文",
    "tags": [
      "日历",
      "日程",
      "自然语言"
    ],
    "description": "屡获殊荣的日历应用，支持自然语言创建事件。",
    "screenshots": [],
    "featured": false,
    "isHot": true,
    "updatedAt": "2026-12-17",
    "slug": "fantastical"
  },
  {
    "id": 6,
    "name": "1Password",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/c8/21/57/c821574f-4153-3432-693a-49f96d51d2d1/AppIcon-0-0-1x_U007emarketing-0-0-0-6-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "category": "工具",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.1,
    "reviewCount": 3164,
    "developer": "AgileBits Inc.",
    "appStoreUrl": "https://apps.apple.com/cn/app/1password-password-manager/id568903335?uo=4",
    "size": "179 MB",
    "version": "7.10.2",
    "compatibility": "iOS 12.2+",
    "language": "中文 / 英文",
    "tags": [
      "密码管理",
      "安全",
      "跨平台"
    ],
    "description": "安全可靠的密码管理器，帮你记住所有密码并自动填充。",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/4c/f8/40/4cf84065-63b4-35de-bb13-06fcb0333d4f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/a9/0f/70/a90f7062-7a4c-f1c7-737d-7028995a783f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/7b/e5/a3/7be5a3f7-f108-060a-f4e4-25ddba8cf2c9/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/8d/b1/0e/8db10e51-39ff-66be-75ad-4b1d00b4d93e/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/2e/c1/a4/2ec1a403-592d-fc85-e219-3189117fbf19/pr_source.png/392x696bb.png"
    ],
    "featured": true,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "1password"
  },
  {
    "id": 7,
    "name": "GoodNotes 6",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1a/39/39/1a39395c-f1d7-af6d-a627-ca55a8934691/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": "¥68",
    "isFree": true,
    "rating": 4.5,
    "reviewCount": 679513,
    "developer": "Goodnotes",
    "appStoreUrl": "https://apps.apple.com/cn/app/goodnotes-ai-%E7%AC%94%E8%AE%B0-%E7%99%BD%E6%9D%BF-pdf/id1444383602?uo=4",
    "size": "928 MB",
    "version": "7.1.6",
    "compatibility": "iOS 18.6+",
    "language": "中文 / 英文",
    "tags": [
      "笔记",
      "手写",
      "PDF",
      "AI"
    ],
    "description": "备受欢迎的手写笔记应用，支持 AI 辅助书写、PDF 标注。",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/39/4a/78/394a78ce-316c-0d29-2f72-ae4e786fa1be/ASO_SC_iPhone_5.5_04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/68/af/35/68af356f-367d-cab6-048e-ad2a46dceb05/ASO_SC_iPhone_5.5_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a1/55/a2/a155a215-6d24-4252-4107-e22aed103ed6/ASO_SC_iPhone_5.5_05.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/86/e3/ea/86e3eaf3-1253-2ec3-6a64-11a418ee0e8e/ASO_SC_iPhone_5.5_07.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bf/00/44/bf00446a-bf27-c222-a080-8eb23ec444a4/ASO_SC_iPhone_5.5_06.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/69/da/9a/69da9aa1-5130-3921-47e2-de69f2de15d3/ASO_SC_iPhone_5.5_09.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/50/71/fd/5071fd40-e67b-e57d-4912-531314704d32/ASO_SC_iPhone_5.5_08.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/18/8e/5e/188e5ef1-f1ba-8560-96b7-4745cf7b2aa2/ASO_SC_iPhone_5.5_10.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/96/3d/24/963d24cf-62e8-39ef-dcc9-37f93a37d315/ASO_SC_iPhone_5.5_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/73/4f/29734f67-a4cd-b244-57c0-990a7babd303/ASO_SC_iPhone_5.5_01.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isHot": true,
    "updatedAt": "2026-12-23",
    "slug": "goodnotes-6"
  },
  {
    "id": 8,
    "name": "Pixelmator Pro",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a1/e9/19/a1e91908-afba-6b30-d789-b03300253ab2/AppIcon-0-0-85-220-0-0-5-0-2x-0-0-0.png/512x512bb.png",
    "category": "设计",
    "price": "¥328.00",
    "originalPrice": null,
    "isFree": false,
    "rating": 0,
    "reviewCount": 0,
    "developer": "Pixelmator Team",
    "appStoreUrl": "https://apps.apple.com/cn/app/pixelmator-pro/id1289583905?mt=12&uo=4",
    "size": "545 MB",
    "version": "3.8",
    "compatibility": "iOS 12.0+",
    "language": "中文 / 英文",
    "tags": [
      "图像编辑",
      "设计",
      "Mac"
    ],
    "description": "专业级颜色调整、机器学习自动增强、200+设计模板。",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ec/9a/85/ec9a8585-7af0-d465-5c0c-2412f7fd34fd/Mac_Screenshot1.png/800x500bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3f/3c/24/3f3c248a-73fe-fe1b-cba6-ebc163464b62/5989e68a-d037-40fe-a254-c7a580b6a83d_Appstore_texts__copy_2_4.png/800x500bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c5/44/e2/c544e2db-aa34-810b-e4d3-3c211ee818a4/Mac_Screenshot3.png/800x500bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/98/57/e9/9857e92c-bfe8-8461-3428-3427caa88258/Mac_Screenshot4.png/800x500bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f9/55/a9/f955a90d-f594-34b6-63cd-84b4e2fcddc3/Mac_Screenshot5.png/800x500bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2d/db/2f/2ddb2f17-5478-bd79-5214-177f6e09e6ae/dc350e99-4aa5-4724-9c37-9f740be6d1dd_Appstore_texts__copy_2_5.png/800x500bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0c/fc/71/0cfc7108-e510-084a-a2be-e3357a446284/Mac_Screenshot7.png/800x500bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/11/5d/1e/115d1e1f-acb0-4f96-b382-bee5aa432c70/Pro_Typography.png/800x500bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c8/1c/19/c81c192e-956d-454d-0704-7bb4178392e1/7980bca3-6549-4f87-b470-b180870d3d81_Appstore_texts__copy_9.png/800x500bb.jpg"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-22",
    "slug": "pixelmator-pro"
  },
  {
    "id": 9,
    "name": "Dark Noise",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/45/b5/8c/45b58ca4-e35e-6bf9-117d-b3d175bb046f/dark-noise-primary-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "category": "工具",
    "price": "¥30",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.8,
    "reviewCount": 64,
    "developer": "Charlie Chapman",
    "appStoreUrl": "https://apps.apple.com/cn/app/dark-noise-ambient-sounds/id1465439395?uo=4",
    "size": "401 MB",
    "version": "3.5.2",
    "compatibility": "iOS 16.0+",
    "language": "英文",
    "tags": [
      "白噪音",
      "专注",
      "睡眠"
    ],
    "description": "简洁优雅的环绕噪声应用，50+高品质音效和精美动画。",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3e/0e/4b/3e0e4bed-478e-ab6b-e15b-202a02a50e38/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/13/ba/ad/13baadc7-4692-f23e-d1bf-99e8f27bd91c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/85/35/a1/8535a1a4-d52c-8a9c-d1c2-2e31d58c62b9/268c2fb4-ab55-4967-ac5a-70a7094566bf_screenshot_iphone_6s_03.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/14/81/c8/1481c8b0-3398-a770-2a6a-9391e2231e64/b0c64921-83a0-480e-b3e5-8607af2db5a7_screenshot_iphone_6s_04.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/15/01/97/150197c7-9b1c-8fae-c101-c39778aa7468/30e8913e-5ea7-4e15-b72b-9b59a2f42ff5_screenshot_iphone_6s_06.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/46/e1/18/46e1180e-c364-6771-f8a1-65e55b234b67/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f2/9b/9a/f29b9a8f-c951-f207-11f1-049119c32496/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/48/fa/2d/48fa2d51-2fdb-57c1-efb2-2012ecad078d/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-21",
    "slug": "dark-noise"
  },
  {
    "id": 10,
    "name": "Reeder 5",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5f/3e/d4/5f3ed4e2-9ada-1102-af29-1c9bf490cb71/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "category": "工具",
    "price": "$4.99",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.1,
    "reviewCount": 821,
    "developer": "Silvio Rizzi",
    "appStoreUrl": "https://apps.apple.com/us/app/reeder-classic/id1529445840?uo=4",
    "size": "24 MB",
    "version": "5.5.1",
    "compatibility": "iOS 14.0+",
    "language": "英文",
    "tags": [
      "RSS",
      "阅读"
    ],
    "description": "经典 RSS 阅读器，支持 iCloud 同步和 Bionic Reading 模式。",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/65/4e/af/654eaff2-7357-da40-dfb4-1c805ff9cef1/ff0adb62-0156-40bb-b922-0d2983e08cdb_Feeds.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/0b/ac/e7/0bace776-d922-7d5a-d11d-9e163132f4f8/7d2337af-db29-4283-8e52-3a6ea7bc847f_List.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/ba/7a/25/ba7a259d-3bc7-d3b6-8b09-eca8e240e81f/b3f65793-c312-4bcb-abc0-5fe8f31e78ce_Article.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/ef/f6/07/eff6078d-8037-9e02-fb1e-5256e2981a38/bb035be6-2ab6-42ab-b845-161e1595daff_BR.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/e5/d0/31/e5d0319d-f2e7-2446-206c-489efe0317aa/da22e710-5619-4b32-b27e-14590e6c3cd8_Feeds-dark.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/0e/7a/40/0e7a40da-198c-858b-1904-140b0ca09975/dbfb256c-0eff-4433-bfec-ea6b6c8b0be0_List-dark.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/5e/ad/9d/5ead9d1c-7abc-8a40-f82b-fdcf22a0ad04/d9976027-171a-4813-b5ea-8e713176e722_Article-dark.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/7a/22/3c/7a223c3e-443a-5a09-c4ba-c8379093ffc4/92500fdf-79cb-4edc-ad92-c5ef18cc43a4_BR-dark.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-12",
    "slug": "reeder-5"
  },
  {
    "name": "番茄ToDo-极简高效自律番茄钟",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/80/40/c3/8040c357-86e9-ac62-ece0-0ac6b24a0717/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 934512,
    "developer": "Shanghai Paitui Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%95%AA%E8%8C%84todo-%E6%9E%81%E7%AE%80%E9%AB%98%E6%95%88%E8%87%AA%E5%BE%8B%E7%95%AA%E8%8C%84%E9%92%9F/id1242689729?uo=4",
    "size": "192 MB",
    "version": "8.12.57",
    "compatibility": "iOS 13.0+",
    "language": "中文",
    "tags": [
      "番茄钟",
      "时间管理",
      "自律",
      "专注"
    ],
    "description": "极简清新强大的学霸模式&番茄工作法&习惯养成工具，保持专注，拒绝低头族。 ==学霸都在用的专注神器== 学霸模式：帮你暂时远离手机，抵制分心，专注当下。配合优美的白噪音在强大心流中高效学习工作 量化习惯管理：使用计时器量化你的每日习惯，完成一万小时计划很真的简单 强制提醒：一直不间断提醒到您完成所计",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4e/95/d7/4e95d79b-655c-8436-cc90-38ce2dddd31f/1be95394-9dd0-49b6-9663-d342288255d7_1242_2208_P1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f9/12/ad/f912ad0a-1cf7-9e44-5bcb-d9288d5a0981/13ca0e1f-215f-4ff5-b464-06fd44551abc_1242_2208_P2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b7/fc/03/b7fc030a-cc7a-0955-85e7-1bf10215df16/c5db3fb9-5ed2-4c33-bd97-65ffec31fab8_1242_2208_P3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/74/bc/bb/74bcbb28-f6d3-8994-e877-ebba2f33052f/afc74417-77f2-491c-a27d-dcda5f760436_1242_2208_P4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a9/f1/31/a9f131bd-e044-f97b-f493-10ff08600e13/8bf17896-5fbd-4fa4-9363-9d89177f0e79_1242_2208_P5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 11,
    "slug": "id1242689729",
    "slugAliases": [
      "番茄todo-极简高效自律番茄钟"
    ]
  },
  {
    "name": "我要做计划-时间管理＆学习打卡＆工作计划清单",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b9/c0/84/b9c0843d-5313-541c-c307-39982f455f58/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.8,
    "reviewCount": 77145,
    "developer": "Chongqing Caochen Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%91%E8%A6%81%E5%81%9A%E8%AE%A1%E5%88%92-%E6%97%B6%E9%97%B4%E7%AE%A1%E7%90%86-%E5%AD%A6%E4%B9%A0%E6%89%93%E5%8D%A1-%E5%B7%A5%E4%BD%9C%E8%AE%A1%E5%88%92%E6%B8%85%E5%8D%95/id1623308204?uo=4",
    "size": "316 MB",
    "version": "5.6.9",
    "compatibility": "iOS 15.0+",
    "language": "中文",
    "tags": [
      "任务管理",
      "计划",
      "打卡",
      "日程"
    ],
    "description": "【我要做计划】内设计划表、番茄钟、笔记、日程视图、小组件、日历、倒数日、待办事项清单等多项实用必备效率功能，无论是制定项目计划、管理行程日程，亦或是专注学习高效工作，皆能让你轻松上手得心应手。 【我要做计划】揽获多类荣誉奖项，多次获得Appstore精品推荐及编辑推荐，获选Vivo【极光奖】、opp",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/7b/fc/327bfcc1-24e0-455e-f370-229668cf110c/63d3fae0-a9f0-42b6-be79-efbb07ddecf9__U753b_U677f_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fc/13/06/fc1306c5-d9f6-1355-8ee1-b36d01378cd5/50bf943e-94cc-4078-9e77-9b270d7e212e_1242_2208-01.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b6/d6/66/b6d66645-e741-6157-8619-3e1bcead9842/51ac7258-55b2-46c4-8f9e-0be816abee7c__U753b_U677f_8.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/97/5d/c3/975dc387-a5a6-83dc-299f-a83151357063/1242_2208-01.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/36/3e/37/363e37df-9a04-e180-0ee0-90ba48d669e5/33d0602a-7726-4be3-bc41-730219d8e05c_1242_2208-01-2.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 12,
    "slug": "id1623308204",
    "slugAliases": [
      "我要做计划-时间管理-学习打卡-工作计划清单"
    ]
  },
  {
    "name": "极简待办:日程安排 计划清单 提醒事项管理 便签备忘录记事本",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/61/0f/96/610f96da-acfe-d1de-da74-c693b3ee2128/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 115130,
    "developer": "InnerGrow",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9E%81%E7%AE%80%E5%BE%85%E5%8A%9E-%E6%97%A5%E7%A8%8B%E5%AE%89%E6%8E%92-%E8%AE%A1%E5%88%92%E6%B8%85%E5%8D%95-%E6%8F%90%E9%86%92%E4%BA%8B%E9%A1%B9%E7%AE%A1%E7%90%86-%E4%BE%BF%E7%AD%BE%E5%A4%87%E5%BF%98%E5%BD%95%E8%AE%B0%E4%BA%8B%E6%9C%AC/id993066159?uo=4",
    "size": "116 MB",
    "version": "2.25.19",
    "compatibility": "iOS 14.0+",
    "language": "中文",
    "tags": [
      "待办清单",
      "提醒",
      "GTD",
      "极简"
    ],
    "description": "极简待办，App Store 首页推荐。 极简待办，一个轻量而高效的待办事项(Todo) 、日程管理(GTD) 和事项提醒工具。它可以帮您制定工作计划，日程安排管理，高效完成各项任务。它集待办清单、便签 、备忘录、事项提醒、番茄钟、时间管理、多人协同工具等为一体，提高您的效率。 「极简待办 更高效」",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f7/54/04/f7540445-a176-7ea8-e2c1-e21a81b5b608/364786c9-6aa4-46b6-9036-b7b007ae89dd_1__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/17/5d/cb/175dcb91-88dc-d175-e5a4-8779fd1f8c3e/754b675a-818a-47dc-9b10-bdedb9263769_2__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4d/f4/6b/4df46b45-c021-9511-4ddc-f708b449358f/d214d416-63c3-4758-9a86-205cfdbf5a71_4__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/64/89/9f/64899ff7-9136-b437-4747-85ebafc3be70/e7ea113b-8b7f-4334-b3cb-5ba694f85ea3_6__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/09/99/43/099943b6-7eee-951b-a228-48177d28c6af/433efe93-c84e-4cde-9d9a-05d0497275d6_3__U62f7_U8d1d.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 13,
    "slug": "id993066159",
    "slugAliases": [
      "极简待办-日程安排-计划清单-提醒事项管理-便签备忘录记事本"
    ]
  },
  {
    "name": "指尖时光-日程计划&日历记事&目标打卡",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/99/0e/a1/990ea17f-f64c-0504-c0ca-e864c1a34fc5/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.8,
    "reviewCount": 156169,
    "developer": "Beijing Fingertip Fusion Technology Co., LTD",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8C%87%E5%B0%96%E6%97%B6%E5%85%89-%E6%97%A5%E7%A8%8B%E8%AE%A1%E5%88%92-%E6%97%A5%E5%8E%86%E8%AE%B0%E4%BA%8B-%E7%9B%AE%E6%A0%87%E6%89%93%E5%8D%A1/id1392166974?uo=4",
    "size": "338 MB",
    "version": "9.1.18",
    "compatibility": "iOS 14.0+",
    "language": "中文",
    "tags": [
      "日程计划",
      "日历",
      "打卡",
      "时间管理"
    ],
    "description": "「指尖时光」你的智能GTD伙伴，轻松捕捉灵感，高效执行任务。 是否感觉时间总在不经意间流逝，计划满满却效率低下？「指尖时光」是一款为你量身打造的极简时间管理与个人成长伙伴。我们相信，改变始于记录，成功源于专注。它将通过优雅的设计和强大的功能，帮助你夺回时间的主导权，告别拖延，拥抱高效与自律。  【 ",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ae/71/1d/ae711d2c-63cd-0c43-5a68-a5baf7115c4f/4aeaaa74-9030-4386-aeaa-3b6adfb34838_1242-2208-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a9/95/bc/a995bce1-26b6-0eb5-9cc3-8829003a72a4/fb01ba53-59c1-4877-af82-4e66bed7e855_1242-2208-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b9/83/7b/b9837b05-ca02-2bda-180c-c6dc8f3bce3d/f6a9d594-852b-40dd-9003-0de4facf6e65_1242-2208-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/31/26/5c/31265c2e-f4b1-5460-d4e9-8c720b2bef70/81f8525e-f818-432e-9ad1-08d488cf647c_1242-2208-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/79/98/b2/7998b265-2afb-9555-cec5-d61ee51f7832/adb1b1b7-246a-41d9-88d8-c62ed0c66dd8_1242-2208-5.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 14,
    "slug": "id1392166974",
    "slugAliases": [
      "指尖时光-日程计划-日历记事-目标打卡"
    ]
  },
  {
    "name": "幕布 - 大纲笔记&思维导图",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7e/86/60/7e8660dc-9f4e-a596-44c2-cba213a7949a/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 249473,
    "developer": "Shenzhen Shilihu Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B9%95%E5%B8%83-%E5%A4%A7%E7%BA%B2%E7%AC%94%E8%AE%B0-%E6%80%9D%E7%BB%B4%E5%AF%BC%E5%9B%BE/id1214302139?uo=4",
    "size": "80 MB",
    "version": "4.0.3",
    "compatibility": "iOS 15.0+",
    "language": "中文",
    "tags": [
      "大纲笔记",
      "思维导图",
      "知识管理"
    ],
    "description": "幕布是一款清单式的笔记工具，用更高效的方式和清晰的结构来记录笔记、管理任务、制定工作计划、头脑风暴。帮助你在记录内容的同时，掌握结构化的思维方式，清晰的梳理出内容的脉络，加深头脑印象。  幕布能做什么？  #写笔记 没整理过的内容怎能叫笔记？幕布通过树形结构来组织内容，让笔记更有条理性。写好笔记，并",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 15,
    "slug": "id1214302139",
    "slugAliases": [
      "幕布-大纲笔记-思维导图"
    ]
  },
  {
    "name": "豆包 - 随时帮忙的 AI 助手",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/71/98/49/719849ba-8749-40fc-a864-d360dd8a54a7/AppIcon-0-0-1x_U007epad-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "工具",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.7,
    "reviewCount": 3356141,
    "developer": "Beijing Chuntian Zhiyun Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B1%86%E5%8C%85-%E9%9A%8F%E6%97%B6%E5%B8%AE%E5%BF%99%E7%9A%84-ai-%E5%8A%A9%E6%89%8B/id6459478672?uo=4",
    "size": "832 MB",
    "version": "14.4.0",
    "compatibility": "iOS 15.0+",
    "language": "中文",
    "tags": [
      "AI助手",
      "智能对话",
      "写作",
      "翻译"
    ],
    "description": "豆包是随时帮忙的 AI 助手。看不懂的信息它能解释，遇到疑问随时提问，想做一道菜、了解新概念或获取灵感，都能快速得到清晰答案；无论是查资料、规划出行还是安排生活，豆包都能抓住重点，把复杂问题变简单。  在学习和工作中，豆包可以讲解题目、批改作业、拆解知识点，也能总结资料、分析数据、写代码，并生成文档",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 16,
    "slug": "id6459478672",
    "slugAliases": [
      "豆包-随时帮忙的-ai-助手"
    ]
  },
  {
    "name": "汽水音乐 - 随时听好歌",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/db/6f/dd/db6fdd4c-aa7c-dce0-724c-56df5a2d78ff/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "category": "工具",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.8,
    "reviewCount": 509745,
    "developer": "Beijing Douyin Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B1%BD%E6%B0%B4%E9%9F%B3%E4%B9%90-%E9%9A%8F%E6%97%B6%E5%90%AC%E5%A5%BD%E6%AD%8C/id1605585211?uo=4",
    "size": "422 MB",
    "version": "20.3.0",
    "compatibility": "iOS 13.0+",
    "language": "中文",
    "tags": [
      "音乐",
      "推荐",
      "播放器"
    ],
    "description": "【汽水音乐】抖音出品官方音乐app，让音乐更懂你。  - 个性推荐，发现小众好歌 发现好音乐不再是难题。根据你和品味相似的人的听歌偏好，为你推荐感兴趣的歌曲，拒绝千篇一律，让音乐更懂你。  - 场景音乐&分类电台，随时找到你想听的音乐 学习/运动/打游戏/通勤途中时想听歌？想听嘻哈/摇滚/电音/R&",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 17,
    "slug": "id1605585211",
    "slugAliases": [
      "汽水音乐-随时听好歌"
    ]
  },
  {
    "name": "红果短剧 - 海量热门短剧随心看",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/96/25/37/962537c1-794a-7c2a-8082-8114f472fbb3/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "category": "工具",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.7,
    "reviewCount": 6506797,
    "developer": "Beijing Bimo Liuxiang Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BA%A2%E6%9E%9C%E7%9F%AD%E5%89%A7-%E6%B5%B7%E9%87%8F%E7%83%AD%E9%97%A8%E7%9F%AD%E5%89%A7%E9%9A%8F%E5%BF%83%E7%9C%8B/id6451407032?uo=4",
    "size": "627 MB",
    "version": "7.3.1",
    "compatibility": "iOS 14.0+",
    "language": "中文",
    "tags": [
      "短剧",
      "视频",
      "娱乐"
    ],
    "description": "【抖音旗下】 红果短剧（HONGGUO™ SHORT DRAMA）是抖音集团推出的免费看剧产品，致力于为用户提供海量免费优质短剧。免费好剧，尽在红果！  【产品形态 】 产品定位：以提供海量免费优质短剧资源为主，同时包含电影、电视剧、小说、有声书、漫画等多元内容，满足不同用户的多样化娱乐需求 - 海",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 18,
    "slug": "id6451407032",
    "slugAliases": [
      "红果短剧-海量热门短剧随心看"
    ]
  },
  {
    "name": "自由笔记",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/83/db/25/83db25fb-b10a-3b51-70da-8098ce3139a8/AppIcon-0-0-1x_U007epad-0-1-0-P3-0-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 406993,
    "developer": "Free Notes AI Note Taker LTD",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%87%AA%E7%94%B1%E7%AC%94%E8%AE%B0/id6464237904?uo=4",
    "size": "634 MB",
    "version": "3.43.0",
    "compatibility": "iOS 15.5+",
    "language": "中文",
    "tags": [
      "笔记",
      "学习",
      "阅读",
      "PDF"
    ],
    "description": "与自由笔记一起，体验无纸化的乐趣，真正做到享受书写+高效学习。  真实书写和便捷工具 真实笔触： 在不同笔刷参数调节下，呈现逼真的笔触效果，带来数字平台上如同纸上书写的自然体验。 快捷操作： 你可以涂抹删除不需要的字迹；通过图形拟合功能，随手画出直线、圆形、矩形。 实用工具： 手写转文本、套索、尺子",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/14/f0/77/14f07770-43f8-50c2-e4e0-2cdb5c70c267/add115f3-6d24-4672-8637-d7982bdc9fb2_plus1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dd/30/39/dd3039cc-4401-b269-5742-d12ddd475891/fd87d10f-f967-4a17-9423-da9946fb6956_plus2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/38/92/bd/3892bd96-8e3e-f6d6-682b-d39618f423d4/18b64464-6210-4c2f-b0ad-730a7c01eb33_plus4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f9/fe/dd/f9fedd9b-c4e2-3626-2983-ad65fe047908/9f3d81d1-c631-4c42-b050-de9d5733b58b_plus3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8c/32/c5/8c32c5eb-2ea8-dbd3-6b2e-61a4fc0cae14/5f97c8ae-71a6-4504-bb87-06600b096bce_plus5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 19,
    "slug": "id6464237904",
    "slugAliases": [
      "自由笔记"
    ]
  },
  {
    "name": "Notability: 笔记, PDF",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/79/7a/cf/797acfe8-df75-47ed-b46b-8d59fa53f91a/AppIcon-0-0-1x_U007epad-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.3,
    "reviewCount": 622264,
    "developer": "Ginger Labs",
    "appStoreUrl": "https://apps.apple.com/cn/app/notability-%E7%AC%94%E8%AE%B0-pdf/id360593530?uo=4",
    "size": "397 MB",
    "version": "16.8",
    "compatibility": "iOS 17.0+",
    "language": "中文",
    "tags": [
      "笔记",
      "手写",
      "PDF标注",
      "录音"
    ],
    "description": "用 Notability实现创想！免费下载，享受强大但简约的笔记体验。您很快就会明白为什么我们会荣获 Apple 编辑选择奖！   新品:Notability 经典版回归 更喜欢一次性付费使用 Notability?我们的经典版是无需订阅的一次性购买方案。   正如您一样，Notability 也多",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/44/c6/fb/44c6fb63-7faa-2727-9021-54e7b2b23f73/1-iPhone55-CN.Simplified.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c5/65/a2/c565a219-f584-8e63-c564-239d68153ac9/2-iPhone55-CN.Simplified.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/74/61/34746151-07bd-1f68-000b-2addf2007378/3-iPhone55-CN.Simplified.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0f/3d/bc/0f3dbc01-c845-ba50-388a-257e4cc9e4a3/4-iPhone55-CN.Simplified.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/68/92/fd/6892fd80-420a-925e-da27-613ff2364a91/5-iPhone55-CN.Simplified.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 20,
    "slug": "notability-pdf",
    "slugAliases": [
      "notability-笔记-pdf"
    ]
  },
  {
    "name": "有道云笔记-笔记扫描效率办公",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/bc/8a/a7/bc8aa71d-6e7f-af8e-bf6d-520bed81d198/AppIcon-0-1x_U007emarketing-0-11-0-85-220-0.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.7,
    "reviewCount": 66518,
    "developer": "杭州网易竹邮科技有限公司",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9C%89%E9%81%93%E4%BA%91%E7%AC%94%E8%AE%B0-%E7%AC%94%E8%AE%B0%E6%89%AB%E6%8F%8F%E6%95%88%E7%8E%87%E5%8A%9E%E5%85%AC/id450748070?uo=4",
    "size": "475 MB",
    "version": "7.5.752",
    "compatibility": "iOS 13.0+",
    "language": "中文",
    "tags": [
      "笔记",
      "扫描",
      "云同步",
      "协作"
    ],
    "description": "有道云笔记是一款多平台记录工具，通过扫描、语音、Markdown、收藏等记录方式，为亿万优秀用户提供助力。 AI工具赋能内容创作，写作、脑暴、润色、提炼、翻译等一键搞定，让工作学习效率倍增。 桌面端All-in-One编辑器支持在一篇笔记中同时插入脑图、流程图和白板，化繁为简，提升效率。 免费3G存",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bd/b4/e6/bdb4e6b4-c234-d96d-3f8d-490333719aa4/1242_2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9f/9c/1f/9f9c1fd5-8b1f-cbc9-a3a3-bc8fbc7084c2/1242_2208-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/09/26/6d/09266db3-fb56-c182-df19-5bf987bf44ec/1242_2208-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2b/17/48/2b174847-52fd-882f-0bd8-e5f3c44767e3/1242_2208-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/90/cc/52/90cc526f-4e7a-0fa8-0357-03090994df5b/1242_2208-4.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "id": 21,
    "slug": "id450748070",
    "slugAliases": [
      "有道云笔记-笔记扫描效率办公"
    ]
  },
  {
    "name": "Berry胶片相机 - 韩系自拍神器",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/62/7d/2b/627d2b7d-189b-7ac5-527c-3e31472fec3d/berryfilm-0-0-1x_U007ephone-0-1-sRGB-85-220.png/512x512bb.jpg",
    "category": "摄影",
    "price": "¥15.00",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.9,
    "reviewCount": 1773,
    "developer": "Seungyun Kim",
    "appStoreUrl": "https://apps.apple.com/cn/app/berry%E8%83%B6%E7%89%87%E7%9B%B8%E6%9C%BA-%E9%9F%A9%E7%B3%BB%E8%87%AA%E6%8B%8D%E7%A5%9E%E5%99%A8/id6741474933?uo=4",
    "size": "73 MB",
    "version": "1.3.35",
    "compatibility": "iOS 15.0+",
    "language": "中文",
    "tags": [
      "胶片相机",
      "自拍",
      "复古",
      "滤镜"
    ],
    "description": "大家好，我是 Berry，来自韩国的滤镜创作者。 也许你认识我，是通过 Instagram 账号 @berryveryloveyou。 我曾在社交媒体上分享过很多滤镜，但如今它们已经无法使用。 为了守护我在过去五年中倾注心血制作的滤镜， 我创建了这个专属空间：BerryFilm。  我会定期更新新的",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-16",
    "id": 22,
    "slug": "berry",
    "slugAliases": [
      "berry胶片相机-韩系自拍神器"
    ]
  },
  {
    "name": "航旅纵横PRO-民航官方直销平台",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/35/fc/69/35fc690f-ffb7-f014-3d0a-f6b5ec3af329/AppIcon-0-0-1x_U007emarketing-0-7-0-0-85-220.png/512x512bb.jpg",
    "category": "工具",
    "price": "¥1.00",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.7,
    "reviewCount": 51338,
    "developer": "China Travelsky Technology Limited",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%88%AA%E6%97%85%E7%BA%B5%E6%A8%AApro-%E6%B0%91%E8%88%AA%E5%AE%98%E6%96%B9%E7%9B%B4%E9%94%80%E5%B9%B3%E5%8F%B0/id768160271?uo=4",
    "size": "325 MB",
    "version": "8.5.8",
    "compatibility": "iOS 12.0+",
    "language": "中文",
    "tags": [
      "航班",
      "出行",
      "值机"
    ],
    "description": "航旅纵横，伴你出行每一程 我们是国家队：中国民航信息官方出品，民航版“12306”。 我们只提供权威、及时、精确、全面的航班、机票、机场信息。  【您想不到的功能我们有】 民航官方直销平台：来这买源头机票，0差价·0捆绑·0套路 自动导入行程：无须您手动添加，行程自动跳到碗里来 3D飞行视频：连接你",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-22",
    "id": 23,
    "slug": "id768160271",
    "slugAliases": [
      "航旅纵横pro-民航官方直销平台"
    ]
  },
  {
    "name": "扫描全能王 - 官方出品1元畅用版，扫描PDF文件，文字识别",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/22/f1/97/22f1975d-adfc-dd01-16d4-6cee2e076e20/AppIconPlus-0-1x_U007emarketing-0-6-0-0-sRGB-85-220-0.png/512x512bb.jpg",
    "category": "工具",
    "price": "¥1.00",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.9,
    "reviewCount": 98283,
    "developer": "Linguan Data",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%AB%E6%8F%8F%E5%85%A8%E8%83%BD%E7%8E%8B-%E5%AE%98%E6%96%B9%E5%87%BA%E5%93%811%E5%85%83%E7%95%85%E7%94%A8%E7%89%88-%E6%89%AB%E6%8F%8Fpdf%E6%96%87%E4%BB%B6-%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB/id388624839?uo=4",
    "size": "228 MB",
    "version": "5.27.1",
    "compatibility": "iOS 12.0+",
    "language": "中文",
    "tags": [
      "扫描",
      "OCR",
      "PDF",
      "文档"
    ],
    "description": "扫描全能王是一款集文件扫描、图片文字提取识别、PDF 内容编辑、PDF 分割合并、PDF 转 Word、电子签名等功能于一体的智能扫描软件。自动扫描，生成高清扫描件，支持JPEG、PDF 等多格式保存，还能将扫描件一键转换为 Word/ Excel/ PPT 等多种格式文档，通过手机、平板电脑、电脑",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/0a/02/5d/0a025d87-0717-f230-7a6c-37d857420a0a/7f83901c-5273-4344-916d-857c770c1fda_9.__U7b80_U4f53_U4e2d_U65875.5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/9b/8e/d2/9b8ed2f7-ee0e-9c10-3b78-91bc3b594dc8/350a759c-a74c-478c-84c4-433f45905095_9.__U7b80_U4f53_U4e2d_U65875.5-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/72/63/9d/72639db9-97fe-adff-dc5b-e95a29f5edd7/0ffd2170-a1ee-4394-bce1-dfd8012f8ae0_9.__U7b80_U4f53_U4e2d_U65875.5-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/bd/d9/ee/bdd9eefd-f568-9796-a42d-ccd454053c19/424b1fb3-4fb0-4626-a3b3-4567bdf207e1_9.__U7b80_U4f53_U4e2d_U65875.5-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/3d/8c/ad/3d8cadd5-bbb2-22dc-3dd7-cd4e425123a6/ed0a4c47-59dc-4ac5-8520-8ad8f8829721_9.__U7b80_U4f53_U4e2d_U65875.5-6.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-21",
    "id": 24,
    "slug": "id388624839",
    "slugAliases": [
      "扫描全能王-官方出品1元畅用版-扫描pdf文件-文字识别"
    ]
  },
  {
    "name": "同花顺至尊版-股票软件",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/97/f4/1e/97f41e27-5f68-f412-8656-101a94e2bf74/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "category": "工具",
    "price": "¥1.00",
    "originalPrice": null,
    "isFree": false,
    "rating": 4.9,
    "reviewCount": 121207,
    "developer": "Zhejiang Royalflush Cloud Software Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%90%8C%E8%8A%B1%E9%A1%BA%E8%87%B3%E5%B0%8A%E7%89%88-%E8%82%A1%E7%A5%A8%E8%BD%AF%E4%BB%B6/id954724812?uo=4",
    "size": "364 MB",
    "version": "12.09.00",
    "compatibility": "iOS 13.0+",
    "language": "中文",
    "tags": [
      "股票",
      "投资",
      "行情"
    ],
    "description": "【炒股就用同花顺】 我们为您提供智能投资服务，以及沪深港美全球实时高速行情，精选股市热点资讯、基金理财等。投资全球，就用同花顺！   【爆款功能】  【√ 】神奇九转：分时、K线神奇九转，为您找到股价拐点，轻松做T。  【√ 】智能盯盘：实时异动推送、股价预警、大事提醒帮您轻松盯盘。  【√ 】走势",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a6/00/8e/a6008e9b-cca3-7e0e-3f60-33f229fe070f/ece3fa45-5d6d-4e2d-a7a0-6c589c3824f0_1242x2208_03.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ba/e5/e6/bae5e6b7-88a0-603e-6bea-053b1304314a/_U4e00_U952e_U9009_U80a11242.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/83/e5/34/83e5345c-f4b1-267f-4c68-1e08bf2e3a18/_U9ad8_U6548_U770b_U76d81242.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/de/58/c0/de58c09f-e348-74e4-a650-51a17678e4fb/5ec43c6f-3ec3-410b-95d6-3cc68725e7c6_1242x2208_09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/54/67/54/546754b0-41db-0db6-17ac-bfcdf8801d11/16004a88-d59f-4cda-b8da-7b8cf94168ec_1242x2208_07.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-19",
    "id": 25,
    "slug": "id954724812",
    "slugAliases": [
      "同花顺至尊版-股票软件"
    ]
  },
  {
    "id": 26,
    "slug": "id972641888",
    "name": "老板食神 - 你的AI烹饪伙伴",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.7,
    "reviewCount": 242,
    "platform": "iPhone / iPad",
    "tags": [
      "老板食神"
    ],
    "screenshots": [],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%80%81%E6%9D%BF%E9%A3%9F%E7%A5%9E-%E4%BD%A0%E7%9A%84ai%E7%83%B9%E9%A5%AA%E4%BC%99%E4%BC%B4/id972641888?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/54/f9/dd/54f9dd9d-90f3-ca5a-3b5c-f5784451b824/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/512x512bb.jpg",
    "developer": "Hangzhou Robam Industrial Group Co., Ltd",
    "updatedAt": "2026-12-23",
    "description": "老板食神 —— 你的 AI 烹饪伙伴 海量精选菜谱 · 动态烹饪导航 · 实时教学陪伴，让烹饪成为日常享受  不知道做什么菜，担心做不好？老板食神来帮你！老板食神借力首个AI烹饪大模型，深度打通从\"想做什么\"到\"完美出锅\"的烹饪全过程，为您提供精准、简单、不翻车的菜谱与烹饪解决方案。汇聚海量精选菜谱，食神通过日常点滴交流更懂你的口味偏好和食材偏好，每一步烹饪过程都有清晰陪伴，帮您答疑解惑，让烹饪更从容、更高效。  核心功能亮点 —— 从灵感到出锅，全程护航 汇聚海量图文并茂精美菜谱，懂口味、知时令，帮你选好菜做好饭。小众菜谱食神也能帮你随心生成，简单对话更能调整适合自己的菜谱。口味南来北往、食",
    "slugAliases": [
      "老板食神-你的ai烹饪伙伴"
    ]
  },
  {
    "id": 27,
    "slug": "id1247069377",
    "name": "天天爱烹饪",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 65701,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/df/4e/5e/df4e5edd-e351-5c9b-8295-cd48cadfd57b/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/28/b7/5c/28b75c96-306c-2601-a411-521c6a9afab2/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/84/f0/03/84f0035a-276a-415f-aff3-04df6cc8c581/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/0c/27/b9/0c27b9af-d870-066a-34de-9ca231efab62/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/78/aa/dc/78aadcc3-74bf-b2e5-595c-c70e972e8444/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A4%A9%E5%A4%A9%E7%88%B1%E7%83%B9%E9%A5%AA/id1247069377?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/17/94/d9/1794d976-3f7f-6647-3212-6159e644eee0/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Runqian Technology Limited",
    "updatedAt": "2026-12-23",
    "description": "天天爱烹饪（烹饪达人）  完成有挑战的美味订单、升级厨房并成为烹饪达人！   天天爱烹饪（烹饪达人）是一个在经典美式餐厅中出售汉堡、培根三明治、薯条和奶昔的游戏！你能够快速的做好食物并端给你的顾客吗？ 我们全新的餐厅开张了！带着制作最美味汉堡以及赚大钱的梦想，你要有条不紊地制作出各类美食满足顾客，升级厨具和食物原料，装潢餐厅，并开出许多的分店成为汉堡大师！  全方位升级餐馆 手速要快！顾客等的时间越短，给的小费越多哦！如果能给他们餐后甜点小蛋糕就更完美了！用收入来升级你的厨房用具和食物原料，并且升级餐厅的各类装饰，这样就能争取到更多顾客和更多钞票！此外，购买了全自动烹饪机器的你在厨房会更加得心",
    "slugAliases": [
      "天天爱烹饪"
    ]
  },
  {
    "id": 28,
    "slug": "id1624871138",
    "name": "奇妙料理餐厅-儿童美食烹饪做饭软件",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 2766,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/fd/df/d8/fddfd828-c47e-f59e-7bc1-dd52480809d5/01ebee8c-e99e-4509-914d-35a1e1127283_1.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/39/d8/13/39d8133f-c9b4-ea60-c2a0-7a64a1dee22c/437a0712-15aa-4d0a-a4a0-ca75aae76b47_2.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e2/12/c8/e212c887-8198-1325-8f0f-65d0ea6286c1/17a7f71e-ce70-4bd8-b5bc-72feceddf8e9_3.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/8d/7d/1b/8d7d1b25-8839-dd61-5900-3bd091e654f4/e9ccf00b-87bb-4d40-a74d-2cded5404777_4.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/49/5c/40/495c40a9-b5ef-84c6-0c9b-614f71a9f081/f480fc35-d58f-4454-85b4-4c67ca87e2a9_5.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A5%87%E5%A6%99%E6%96%99%E7%90%86%E9%A4%90%E5%8E%85-%E5%84%BF%E7%AB%A5%E7%BE%8E%E9%A3%9F%E7%83%B9%E9%A5%AA%E5%81%9A%E9%A5%AD%E8%BD%AF%E4%BB%B6/id1624871138?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ef/89/2d/ef892da2-45ed-343d-9d90-b4cb513acec7/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "SINGAPORE BABYBUS PTE. LTD.",
    "updatedAt": "2026-12-23",
    "description": "【奇妙料理餐厅】真实模拟烧烤店、甜品店、汉堡小吃店、综合美食餐厅等多个特色主题餐厅，可口美味的汉堡、披萨、面条、牛排、烤鸭、甜甜圈、蛋糕、果汁等美食……儿童都能在【奇妙料理餐厅】里找到并烹饪它们。    在【奇妙料理餐厅】，儿童将角色扮演餐厅大厨，模拟经营美食餐厅，学习烹饪技巧，DIY美味料理。在制作美食的过程中，儿童将认识世界各地的食材，锻炼动手能力，创造美食故事。  美味小吃店——烹饪可口美味的汉堡、披萨、果汁 小吃店的美食料理台分为果汁区、汉堡区。先来DIY美味的豪华汉堡，香肠、牛肉饼任选一份，再加点西红柿、黄瓜等蔬菜均衡汉堡的口感。“重头戏”来了！餐厅为大厨准备了形状新奇的面包盖：汽车",
    "slugAliases": [
      "奇妙料理餐厅-儿童美食烹饪做饭软件"
    ]
  },
  {
    "id": 29,
    "slug": "id1183632694",
    "name": "菜谱大全Pro－小白学做家常菜做法必备烹饪助手",
    "category": "Food & Drink",
    "price": "¥49.90",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 83,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/e2/4d/a9/e24da9fd-0c26-ee97-e122-bc4053070709/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/ff/7a/f3/ff7af3f7-812a-7801-6d58-2a2ee0c719b9/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/4f/45/1d/4f451d05-203d-a74d-081e-7eb3b84e7b14/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/77/12/65/77126582-ec2e-f8a8-6d68-33dbc82305f0/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/27/7b/6c/277b6c1a-42f8-fed0-3837-f57650c2cc18/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%8F%9C%E8%B0%B1%E5%A4%A7%E5%85%A8pro-%E5%B0%8F%E7%99%BD%E5%AD%A6%E5%81%9A%E5%AE%B6%E5%B8%B8%E8%8F%9C%E5%81%9A%E6%B3%95%E5%BF%85%E5%A4%87%E7%83%B9%E9%A5%AA%E5%8A%A9%E6%89%8B/id1183632694?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/96/a7/dd/96a7dd76-8501-5a6c-de4d-3bdd367ac24d/AppIcon-0-0-1x_U007emarketing-0-11-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Beijing Youyi Interaction Science and Technology Co.,Ltd",
    "updatedAt": "2026-12-22",
    "description": "菜谱大全，汇集了来自全国各地的数十万道家常菜，并配以精美的图片，内容丰富详细，图文搭配更容易上手，页面简洁大方，超级好用，瞬间爱上了有木有！  我们的产品特色： （1）数十万精品菜谱，统统免费使用！ （2）强大的搜索，帮你找到所有你想要的！ （3）强大的收藏，喜欢就毫不犹豫地留住！ （4）贴心的浏览记录，看过的菜谱都在这里！ （5）描述详细，图片高清，做菜轻松又容易！ （6）精品好菜推荐，天天都能吃出新花样！  有了菜谱大全，让你立马爱上做菜，轻松成为完美的厨房小能手！ ———————来自友友们的认可——————— “挺好的软件，对于厨房小白来说，是非常棒的助手，学会做饭，想吃什么做什么……”",
    "slugAliases": [
      "菜谱大全pro-小白学做家常菜做法必备烹饪助手"
    ]
  },
  {
    "id": 30,
    "slug": "id1071512246",
    "name": "小公主贝儿的甜品食谱制作教室-厨房游戏",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 21432,
    "platform": "iPhone / iPad",
    "tags": [
      "厨房游戏"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/4d/ef/15/4def15c3-84dc-2f63-662e-432ae0492c5a/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/fe/99/73/fe997373-997b-3df7-4263-c7a5ceaca4a3/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/83/30/46/833046a1-2287-7add-b3e6-bb506d112bca/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/bb/d2/56/bbd256fd-7735-8495-8491-6bd8ad5d79de/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/c6/75/e4/c675e47d-d8f0-c267-2dd8-37aafb6ef920/pr_source.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E5%85%AC%E4%B8%BB%E8%B4%9D%E5%84%BF%E7%9A%84%E7%94%9C%E5%93%81%E9%A3%9F%E8%B0%B1%E5%88%B6%E4%BD%9C%E6%95%99%E5%AE%A4-%E5%8E%A8%E6%88%BF%E6%B8%B8%E6%88%8F/id1071512246?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/ec/ac/10/ecac105b-f7b1-5704-f723-2c615c1ad022/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Wai Chin Ng",
    "updatedAt": "2026-12-23",
    "description": "这是一个根据真实甜品食谱做成的亲子游戏，适合2-5岁的幼儿，游戏操作十分简单，可以有效启发孩子思维和思考，另一方面也可以让父母制作甜品的正确方法。游戏包含多个甜品的制作方法有炖蛋,黄金蛋糕,饼干,布丁,鲜奶冻,甜甜圈,樱桃奶酪和海绵蛋糕。  家长与孩子在游戏过程中必须互动，比如说每一个动作怎么表达，每一个步骤有什么用，游戏里都有哪一些物品，每当小朋友答对问题的时候必须称赞他们，这样可以有效提高孩子的自信，让他面对问题或困难的时候，可以有自信的解决。在和小朋友游戏结束后，家长可以尝试制作真实的甜品和小朋友一起吃。这样可以有效加强家长和孩子之间的关系。  游戏能够启发孩子的智慧。这就要求游戏活动既",
    "slugAliases": [
      "小公主贝儿的甜品食谱制作教室-厨房游戏"
    ]
  },
  {
    "id": 31,
    "slug": "id1136974705",
    "name": "烹饪大全-下厨房好帮手",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1618,
    "platform": "iPhone / iPad",
    "tags": [
      "烹饪大全"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/7e/d8/40/7ed840ff-e995-035b-7a02-1eda21c05fea/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/2a/73/ed/2a73edc2-ed45-3cc3-02b3-103fe5b4a22d/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/dc/a4/fa/dca4fad0-8973-fade-6f1d-354851363736/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/41/13/01/411301bd-3170-be68-fea6-ae5d0ead2ade/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%83%B9%E9%A5%AA%E5%A4%A7%E5%85%A8-%E4%B8%8B%E5%8E%A8%E6%88%BF%E5%A5%BD%E5%B8%AE%E6%89%8B/id1136974705?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6c/80/a1/6c80a1e0-27c1-1c89-8cc6-09ec616aca51/AppIcon-1x_U007emarketing-0-11-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "亮 王",
    "updatedAt": "2026-12-23",
    "description": "【汇集海量美食制作视频，高清教学】 【美食爱好者的必备App】  教程包括 • 热门家常菜的做法 • 烹饪的常用方法 • 家庭厨具的使用、介绍 • 中国八大菜系的做法 川菜、湘菜、鲁菜 • 鸡、鸭、鱼的常用做法  赶紧下载吧，厨艺大大的提高！",
    "slugAliases": [
      "烹饪大全-下厨房好帮手"
    ]
  },
  {
    "id": 32,
    "slug": "id1631529003",
    "name": "逍遥客栈 - 美食烹饪餐厅经营游戏",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 36968,
    "platform": "iPhone / iPad",
    "tags": [
      "逍遥客栈"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/49/4c/14/494c14e4-53cf-528c-0f1e-cc9775580ecb/ac0f9408-955f-4b07-9ddb-63fe4d751ab1_1.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/0d/18/24/0d182478-d79f-9382-ebbd-0d4e4b0d7697/4528ad6d-3650-41dd-a285-205ab62cff68_2.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/55/bc/84/55bc846d-7e82-7e11-ea7d-9190925bca53/41143180-97b2-49f5-95b9-d22bb5144119_3.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/f6/a4/5f/f6a45f5b-a6eb-6c6a-9f13-dc2cdde79b41/efdba89e-e6e0-450b-a324-3baa0f505a7a_4.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/81/8f/24/818f2464-5604-e860-f10d-7f60ec9c142f/f88aa888-895c-4875-93f9-cb6ca2844a4c_5.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%80%8D%E9%81%A5%E5%AE%A2%E6%A0%88-%E7%BE%8E%E9%A3%9F%E7%83%B9%E9%A5%AA%E9%A4%90%E5%8E%85%E7%BB%8F%E8%90%A5%E6%B8%B8%E6%88%8F/id1631529003?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/27/39/41/273941c0-b21e-43ea-83e8-ffedc499568c/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Ghost Rabbit Co., Ltd.",
    "updatedAt": "2026-12-23",
    "description": "玩家交流群：821383711  江湖是什么？ 是那白衣剑客，一人一马，仗剑行遍万里山河。 是那红衣佳人，端坐雕楼，唱罢人世悲欢喜乐。 是那七旬老叟，华发散乱，山门前枯等后辈归来。 江湖是什么？ 是那山门在一个雪夜轰然倒塌，老叟不见踪影。 是那雕楼画栋化作飞灰，红衣佳人挽起长发，抹去妆容，入红尘之中。 是那老马蹒跚，长剑染锈，白衣剑客再回市井之间。 江湖是什么？ 是那红尘烟火三千，小城、客栈、一碗浊酒。 是那镖客手中的一碗扯面，衙役筷下的半斤牛肉。 是那脚夫的口若悬河，是那戏子不曾卸下的妆容。  游戏特色: 1.从别样的角度解读江湖，江湖是刀光剑影，江湖是侠肝义胆，但江湖也是侠客手中美酒，筷下",
    "slugAliases": [
      "逍遥客栈-美食烹饪餐厅经营游戏"
    ]
  },
  {
    "id": 33,
    "slug": "id6754841237",
    "name": "翻译 - 实时AI翻译, 出国旅行必备翻译软件",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 2743,
    "platform": "iPhone / iPad",
    "tags": [
      "翻译"
    ],
    "screenshots": [],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BF%BB%E8%AF%91-%E5%AE%9E%E6%97%B6ai%E7%BF%BB%E8%AF%91-%E5%87%BA%E5%9B%BD%E6%97%85%E8%A1%8C%E5%BF%85%E5%A4%87%E7%BF%BB%E8%AF%91%E8%BD%AF%E4%BB%B6/id6754841237?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cb/2b/e1/cb2be13c-86d5-2624-3569-8946036ce9b9/AppIcon-1x_U007ephone-0-1-0-sRGB-85-220-0.png/512x512bb.jpg",
    "developer": "Chongqing Guanling Interactive Network Technology Co., Ltd",
    "updatedAt": "2026-12-23",
    "description": "翻译软件 — 你的智能翻译助手 翻译软件是一款功能强大的 AI 翻译助手， 支持 文本、语音、图片、文档 等多种形式的实时翻译，随时随地畅通交流。 无论是阅读外文文章、出国旅行， 还是跨语言聊天、识别图片文字， 翻译软件都能帮你快速、准确地完成翻译，让沟通更加自然流畅。 主要功能 • 文本翻译 —— 支持 100+ 语言，快速、精准的多语言翻译。 • 拍照翻译 —— 打开相机即可翻译菜单、标识、图片内容。 • 对话模式 —— 实时语音互译，面对面交流无障碍。 • 文档翻译 —— 支持 PDF、Word 等文件导入与整篇翻译。 • 离线翻译 —— 下载语言包，无网环境也能使用。 • 翻译历史 —",
    "slugAliases": [
      "翻译-实时ai翻译-出国旅行必备翻译软件"
    ]
  },
  {
    "id": 34,
    "slug": "id1388845809",
    "name": "英语翻译官-学英语必备中英文翻译词典",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 23229,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/dc/fb/27/dcfb2714-b6af-5495-b54f-401c7d60a406/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/0a/64/84/0a64846d-c519-12df-7445-682da7afb055/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/af/19/8f/af198fd8-155d-163a-62a1-996259a93581/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/fb/2f/19/fb2f1965-0d3d-f614-7eb5-2f133adbfa6a/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/dd/9f/06/dd9f06eb-8da5-3b49-5082-b6d3be86b460/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%8B%B1%E8%AF%AD%E7%BF%BB%E8%AF%91%E5%AE%98-%E5%AD%A6%E8%8B%B1%E8%AF%AD%E5%BF%85%E5%A4%87%E4%B8%AD%E8%8B%B1%E6%96%87%E7%BF%BB%E8%AF%91%E8%AF%8D%E5%85%B8/id1388845809?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/05/2f/2d/052f2de2-2936-b65f-89ab-2373d67ee3d4/AppIcon-0-0-1x_U007emarketing-0-0-0-5-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Shanghai Quentin network technology co. LTD",
    "updatedAt": "2026-12-23",
    "description": "《英语翻译官》更懂国人专注英汉翻译，依托最新人工智能，采用NMT（神经网络机器翻译）系统，上下文理解更准确翻译。AI随身拍照语音识别翻译，出国旅行英语学习翻译专家。  英语学习，旅游出行必备翻译利器！赶紧试试吧！   ——【核心功能】—— 1，文本翻译：专注英汉翻译，更懂国人，依托人工智能，采用NMT（神经网络机器翻译）系统，上下文理解更准确的译文。  2，拍照翻译：随身拍照片识别翻译、相册选图翻译任意选；拍照一键翻译，旅游出行、阅读英语学习，高效率翻译利器。  3，语音翻译：最新人工智能技术，高分辨率人声识别转为文字翻译！出国旅游/英语学习必备翻译助手。  4，对话翻译：实时语音翻译，专业英",
    "slugAliases": [
      "英语翻译官-学英语必备中英文翻译词典"
    ]
  },
  {
    "id": 35,
    "slug": "id1056652191",
    "name": "翻译官-出国旅游语音图片全能翻译软件",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 1691,
    "platform": "iPhone / iPad",
    "tags": [
      "旅游",
      "出行",
      "导航",
      "翻译官"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/95/a0/75/95a07512-d922-16cf-6817-fb9d134b8e2d/c53eaf6e-d792-4bb2-bd97-43febf59096c_5.5-new-11.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/e6/eb/ec/e6ebec07-f544-3a16-a298-181cd3593880/03a121ed-ee79-4045-9e9a-d2114e479f66_5.5-new-81.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/e9/6e/cb/e96ecb61-2fd2-a632-7b7c-9d9ec6350aed/3ee70dee-abfd-4b46-ba77-d400ba927273_5.5-new-7.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/93/57/94/93579433-41cb-9dd8-f37d-850c71fac3ca/468491e7-0473-4227-a6d6-f4858b2b635b_5.5-new-41.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/07/6b/08/076b0860-dea5-92de-a569-2f7e2a6c3e41/22476379-43d8-444f-909c-afb78ca0bc79_5.5-new-9.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BF%BB%E8%AF%91%E5%AE%98-%E5%87%BA%E5%9B%BD%E6%97%85%E6%B8%B8%E8%AF%AD%E9%9F%B3%E5%9B%BE%E7%89%87%E5%85%A8%E8%83%BD%E7%BF%BB%E8%AF%91%E8%BD%AF%E4%BB%B6/id1056652191?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/92/28/87/9228873b-c965-6416-0502-7d6c6306acc7/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "有忠 黄",
    "updatedAt": "2026-12-23",
    "description": "出国翻译软件支持200多种语言翻译；实现语音翻译，图片翻译，拍照翻译，文本翻译；满足出国翻译，旅行翻译，在线翻译等场景翻译；支持英语日语词典查询。在生活上，工作上，学习上能给小伙伴带来帮助的智能翻译软件。  app主要功能包括：  =多种翻译平台= - 支持百度翻翻译，谷歌翻译，微软翻译，能更稳定，更准确的翻译。  =语音翻译= - 告别手写打字输入，通过语音准确的翻译成目标语言。  =图片拍照翻译= - 支持菜单、路标、文章等一键翻译，自动保存拍照翻译结果，支持中文、英语、日语、韩语、泰语、越南语、俄语、波兰语、德语、丹麦语、法语、葡萄牙语、西班牙语、意大利语、希腊语、瑞典语、印地语等语言。",
    "slugAliases": [
      "翻译官-出国旅游语音图片全能翻译软件"
    ]
  },
  {
    "id": 36,
    "slug": "id1397676648",
    "name": "泰语翻译官-泰国旅游泰语学习随身译",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 25324,
    "platform": "iPhone / iPad",
    "tags": [
      "旅游",
      "出行",
      "导航"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/45/29/e1/4529e14e-51f7-c1f4-aecf-b1c680920086/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/db/8f/2f/db8f2f89-5696-321c-dbc2-315ce3b6ae6d/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/dc/db/0f/dcdb0f57-c658-acc4-3bcc-a5f5cabac0ba/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/a2/ec/cc/a2eccc15-b67a-7201-8cf1-efc940f7ca6f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/99/c1/f5/99c1f54d-485c-73f8-2532-fd45c1eba78d/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B3%B0%E8%AF%AD%E7%BF%BB%E8%AF%91%E5%AE%98-%E6%B3%B0%E5%9B%BD%E6%97%85%E6%B8%B8%E6%B3%B0%E8%AF%AD%E5%AD%A6%E4%B9%A0%E9%9A%8F%E8%BA%AB%E8%AF%91/id1397676648?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a4/34/a2/a434a200-fdb3-27fe-d604-1d5e45533819/AppIcon-1x_U007emarketing-0-6-0-0-sRGB-85-220-0.png/512x512bb.jpg",
    "developer": "Shanghai Quentin network technology co. LTD",
    "updatedAt": "2026-12-23",
    "description": "《泰语翻译官》中文泰语互译神器，语音识别翻译、地道发音，泰语日常口语库。泰国旅游泰语学习随身必备！新版更强大翻译功能，更丰富内容，更具价值的泰语翻译官，等你来试。  ——【核心功能】—— 1，文本翻译：接入泰国本土字词库，精准极速地道的中泰文互译！ 2，语音翻译：最新人工智能技术，高分辨率人声识别转为文字翻译！泰国旅游/泰语学习必备翻译助手。 3，拍照翻译：手机拍照片泰文识别翻译，相册选图翻译任意选；拍照一键翻译，旅游出行、泰语学习，高效率翻译利器。 4，翻译收藏：单词生词、不熟的常用语、经典名句、旅游专用语、商务泰常用语、通通收藏，随时随地翻看和朗读。 5，学习拓展：字母发音、有声节目、词汇",
    "slugAliases": [
      "泰语翻译官-泰国旅游泰语学习随身译"
    ]
  },
  {
    "id": 37,
    "slug": "id1470936215",
    "name": "力扣 LeetCode",
    "category": "Developer Tools",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 41947,
    "platform": "iPhone / iPad",
    "tags": [
      "力扣"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/e0/35/50/e035505a-aa1c-b2ea-6395-d97f74558103/7db0bc82-3ed7-4c8f-a841-01afa64bd6ef_iphone_5.5-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/59/c6/fe/59c6fe09-5cb0-0ad2-c8e1-d2ba971a5a77/48ef1629-bdd1-4c6e-9455-da36b2a498dc_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/a1/df/dd/a1dfdd97-fe54-3c57-f334-13fac008ac9b/a6026e56-9fe6-4f9b-a156-1a8acc27ed0d_iphone_5.5-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/cf/f7/03/cff703ec-2b64-6d75-af3f-b6f1e777c7be/80304057-cbf3-4418-b3bc-458f21609f5e_iphone_5.5-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/af/77/48/af774894-b995-5bef-66a2-59bfa85e97ef/a8976c82-b9f6-4d67-98a7-9ced1cf0fd88_iphone_5.5-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8A%9B%E6%89%A3-leetcode/id1470936215?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/00/34/e7/0034e7cd-8085-8a62-bedc-ba91d37473dd/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Lingkou Network",
    "updatedAt": "2026-12-23",
    "description": "力扣（LeetCode）App 全新功能，支持移动端代码编程，实时判题，让你码不停题。  - 学习提升，快拿 Offer - 力扣社区，有问必答 - 脑力健身，极客必备  全球极客职业技能成长平台，想要提升技术能力从这里开始。海量技术题库、求职面试经验、充足技术干货等你来，力扣助你职业技能快速成长！  [趣学习] - 免费力扣题库、剑指 Offer - 职业化编程 - 上万社区题解 - 企业面试考题 - 技术交流分享社区  「扣代码」 电脑不在身边，iPhone 也可实操代码学习编程。针对 iPad 全面优化，配合键盘、鼠标、快捷键，动动手指、刷刷键盘，让你迅速开启不受打扰的沉浸式编程学习体验",
    "slugAliases": [
      "力扣-leetcode"
    ]
  },
  {
    "id": 38,
    "slug": "app",
    "name": "app开发中的神兵利器",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 34,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/1a/f9/36/1af93635-0ef8-f850-4ae0-6d4ced85a7ba/mzl.gyugtakq.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/13/da/8e/13da8e2f-8bb8-72d1-5fe8-bfc34fff12e4/92c17820-5ec9-46e6-bd5e-2d678df3cc4b_oldIphone1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/c5/f5/80/c5f580e0-485d-5c5f-2d82-85ba7fc01690/mzl.vlgqrrdr.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/12/0c/a4/120ca4ee-9aac-3102-9814-a23a5838a93f/mzl.hxdutmcq.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/app%E5%BC%80%E5%8F%91%E4%B8%AD%E7%9A%84%E7%A5%9E%E5%85%B5%E5%88%A9%E5%99%A8/id1209739676?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/47/d6/7a/47d67ae9-89f5-2826-706f-d8eb97b7bc0b/AppIcon-1x_U007emarketing-0-10-0-85-220.png/512x512bb.jpg",
    "developer": "发展 李",
    "updatedAt": "2026-12-23",
    "description": "【学员在App Store上的真实评价】 『先给个五星好评 等你们更新了 再给你5星 凑十颗』by 孙洪展 – Jun 29, 2017 『非常不错  学习到了不少语法。看的非常明白』by 照顾儿子 – Jun 25, 2017  【章节列表】 第一章：超级控件 - 给UILabel文字中的tag和url添加点击事件 - 制作漂亮的环形进度条 - 带切换Icon的密码文本框 - 使用UIWebView加载HTML和Gif动画 - 使用UIWebView加载本地页面并调用Js代码 - 通过Javascript代码调用原生程序 - 创建一个图文并茂的笔记本 - MKMapView的代理方法 - 在",
    "slugAliases": [
      "app开发中的神兵利器"
    ]
  },
  {
    "id": 39,
    "slug": "python3ide",
    "name": "Python3IDE",
    "category": "Developer Tools",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.9,
    "reviewCount": 239,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d3/ab/aa/d3abaa2e-d252-206b-40c3-22eb678fea62/f64f487c-911f-48f4-90e7-daf38ce73369_phone5.5_1_code__cn.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/14/35/84/1435844a-3a25-e41e-b6d3-518ae9b1ba20/4e71c9c5-52cc-4d0b-ad47-ab7733790fc2_phone5.5_3_completion__cn.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9b/bd/b3/9bbdb3a2-c547-66b9-69ce-cd577da3f6b2/92d7714f-dd6e-444d-96ed-a471527f9f2c_phone5.5_2_pip_cn.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/af/c0/ed/afc0ed86-f29e-e8ef-55a5-d74b8077a43c/95a7154a-fc75-480a-8c41-0a80c86ca7b2_phone5.5_4_jupyter__cn.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d3/3e/39/d33e39c7-ebab-e849-395a-36d660f84d80/db9c3e2b-f8c5-4b60-85b7-e0631249df44_phone5.5_6_git_cn.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/python3ide/id1357215444?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c8/f0/99/c8f0993b-4f16-90c8-b0e1-44b4ba564492/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "辉 马",
    "updatedAt": "2026-12-23",
    "description": "Python3IDE 是iOS平台上的应用程序集成开发环境。可以离线编译运行Python/Node/JS/C/C++/PHP/Lua/Perl脚本，内置常用扩展库，是您在iOS/iPad上编程的利器。   特性:  - Python3.11 运行时及标准库 - Node18 运行时 - LLVM/Clang - PHP/Lua/Perl - 内置终端，100+ Linux命令 - Python/Node/JS/C/C++/PHP/Lua/Perl脚本本地离线运行 - Pip 安装纯Python库 - Npm 安装Node库 - Git 版本控制 | Clone, Commit, Push - "
  },
  {
    "id": 40,
    "slug": "java",
    "name": "Java编译器-程序员必备开发工具",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.3,
    "reviewCount": 136,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/22/8b/39/228b39d4-0ecd-0f4d-2ae3-41c4f9b5aacc/f3a36c16-2650-4f68-8cc1-a723d6407a17_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2022-05-05_at_10.19.26.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/6b/b2/74/6bb27488-cd4c-f168-daa7-b3fc3cb89add/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/9a/46/20/9a4620eb-163a-6196-e2b6-38dbdb0ca774/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/java%E7%BC%96%E8%AF%91%E5%99%A8-%E7%A8%8B%E5%BA%8F%E5%91%98%E5%BF%85%E5%A4%87%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/id1459795517?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/c6/32/03/c63203c1-26d0-2f1e-3c49-58f580dbfb2f/AppIcon-1x_U007emarketing-0-7-0-0-sRGB-85-220-0.png/512x512bb.jpg",
    "developer": "凌云 蔡",
    "updatedAt": "2026-12-23",
    "description": "Java代码编辑器，开发文大全，更有服务端、数据库、算法，带你从Java新手进阶到大神，还包含Java编程入门课程、编程文档、教程查阅等功能，一个 新型的Java编程学习平台。        零基础学Java编程，从Java修炼手册开始，让你的编程技术不断提高、更上一层楼。  配套Java编译器，帮助新人快速上手",
    "slugAliases": [
      "java编译器-程序员必备开发工具"
    ]
  },
  {
    "id": 41,
    "slug": "photomath",
    "name": "Photomath",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 18154,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/68/2c/2d/682c2d53-021b-6ebd-e839-df1c5515b278/f938847f-eb74-4fff-93e9-af68e3013885_01.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/72/76/cc/7276cccb-8c81-b62d-5e70-12cfc71b765b/2d770822-bb51-48df-bd52-e57474d1a05c_02.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/0d/60/88/0d608875-aff3-b008-b75b-8d282ba82923/91a51100-6fa8-4ef5-8284-e15f1f095d6b_03.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/10/3b/13/103b13fe-c57d-f098-8eec-49bf6938388f/9b057430-0ce1-4002-b02a-7ee8fbf9733e_04.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/0d/76/c0/0d76c096-bf28-c043-c0cb-2ec0dfd19c90/cad2a436-4296-4dbd-b2b0-8b73980507bf_05.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/photomath/id919087726?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0a/7f/46/0a7f4650-c4ad-91ed-a71c-388a3398839f/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "Google LLC",
    "updatedAt": "2026-12-23",
    "description": "通过世界上最常用的数学学习资源，学习如何解决数学问题，检查家庭作业和学习即将到来的考试和ACT/SAT。超过1亿次下载，每月解决数十亿问题！  运行原理 使用设备的相机即时扫描打印文本和手写数学问题，或使用我们的科学计算器输入和编辑方程式。 Photomath将每个数学问题分解为简单易懂的步骤，这样您就可以真正理解核心概念，并可以自信地回答问题。  主要特点 扫描教科书（打印）和手写问题 科学计算器 每个解决方案的逐步说明 多种解决方法 支持30多种语言 交互式图表  数学主题 基础数学/预代数：算术、整数、分数、十进制数、幂、根、因子 代数：线性方程/不等式、二次方程、方程组、对数、函数、矩"
  },
  {
    "id": 42,
    "slug": "id1161975388",
    "name": "最牛计算器-科学通用超级计算器",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 1049,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/58/dd/17/58dd178b-3d4a-b8bd-c98a-678cf7723b9f/mzl.iyxhuqyf.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/c4/51/67/c451677b-41f1-e6fd-c318-4d756a12b56f/mzl.gqmdkmwe.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/fd/77/29/fd77298d-3d47-5fda-2ffd-3461c48e0159/mzl.mxmhwvqw.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/ef/4f/09/ef4f0906-4760-6cde-edf9-dd467fee285f/mzl.uuotozop.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/a0/20/40/a020400f-fa4e-c67e-6a4e-013a5875a3c7/mzl.zgyetmmv.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9C%80%E7%89%9B%E8%AE%A1%E7%AE%97%E5%99%A8-%E7%A7%91%E5%AD%A6%E9%80%9A%E7%94%A8%E8%B6%85%E7%BA%A7%E8%AE%A1%E7%AE%97%E5%99%A8/id1161975388?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/33/74/2c/33742c3d-1330-62d3-34ce-e9e4897300b9/zuiniuAppIcon-1x_U007emarketing-85-220-6.png/512x512bb.jpg",
    "developer": "继红 王",
    "updatedAt": "2026-12-23",
    "description": "加减乘除百分比 清零平方除分母 删除等于小数点 静音开关巧运算",
    "slugAliases": [
      "最牛计算器-科学通用超级计算器"
    ]
  },
  {
    "id": 43,
    "slug": "id816849128",
    "name": "天数计算器 - 日期、时间计算器",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 951,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/e6/c6/a4/e6c6a494-fcb5-92a0-0062-77ef4fba703d/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/60/8d/44/608d44ce-1d26-4fa8-0ae1-b23611c5e3e5/mzl.hwtomkru.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/2c/b5/8b/2cb58baf-d41c-9cb7-be6c-997a8e83d45b/mzl.htvepkda.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A4%A9%E6%95%B0%E8%AE%A1%E7%AE%97%E5%99%A8-%E6%97%A5%E6%9C%9F-%E6%97%B6%E9%97%B4%E8%AE%A1%E7%AE%97%E5%99%A8/id816849128?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/72/76/25/727625b7-9852-e8c6-368d-b20daa77e3a1/TimeAppIcon-0-0-1x_U007ephone-0-5-85-220.png/512x512bb.jpg",
    "developer": "山 钟",
    "updatedAt": "2026-12-23",
    "description": "天数计算器 计算两个日期之间的差距。  日期计算器 计算两个日期及时间之间的经过时间。  时间计算器 计算两个时间之间的经过时间。",
    "slugAliases": [
      "天数计算器-日期-时间计算器"
    ]
  },
  {
    "id": 44,
    "slug": "id1458583388",
    "name": "计算器－新版计算机",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 142862,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/cd/fb/a4/cdfba48a-27ac-aeff-48c7-7da2b478ad4a/134a66d2-9ba3-4792-8187-e5b489a793ff_sin30.PNG/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/d4/d5/94/d4d594b2-a606-37b8-754e-7de63e14f643/3e9aba67-351b-4632-ba8d-b78a7415cefc_1242x2208bb-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/4e/2a/c5/4e2ac558-dbbb-c6f7-f7c8-15d5bfbbc19a/2648f1e3-66ff-4054-aac1-94d62e868c94_5.5-_U5386_U53f2_U8bb0_U5f55.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/c5/d3/19/c5d319e5-6e58-ff9a-3ca5-cc86479c1d5a/b91b423b-3907-4e4c-901d-19220d0984af_5.5-_U65e0_U5e7f_U544a.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/2e/10/7e/2e107ede-08ed-3287-a566-21e4244a775d/9e37a2b4-f7e1-4f3d-b385-029fd49fac7b_5.5-_U79d1_U5b66_U8ba1_U7b97_U5668.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%A1%E7%AE%97%E5%99%A8-%E6%96%B0%E7%89%88%E8%AE%A1%E7%AE%97%E6%9C%BA/id1458583388?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/34/a6/b3/34a6b385-de18-a844-56ad-940c973eec8c/AppIcon-0-0-1x_U007ephone-0-9-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Beijing Free Calculator Technology Co., Ltd.",
    "updatedAt": "2026-12-23",
    "description": "带计算历史记录的计算器：  1，无广告 2，显示计算历史记录 3，显示输入过程  4，启动超快 5，退格键 6，真人语音播报  7，键盘声音 8，键盘颜色 9，键盘振动  10，适合单手操作 11，支持科学计算 12，设置小数点位数 13，显示/隐藏千位分隔符  14，单位换算 15，汇率查询 16，分数计算器 17，BMI计算器 18，可爱的小图标插件   From2019219@gmail.com",
    "slugAliases": [
      "计算器-新版计算机"
    ]
  },
  {
    "id": 45,
    "slug": "id6472870993",
    "name": "智能写作大师一键文章生成写作助手",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 257,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/dd/e9/f0/dde9f08d-c0ba-ac9b-2ce5-9d37ce4f2a61/acf8ed65-36dd-4386-821e-900c41168aa9_2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/94/2d/e2/942de240-0c4f-5e83-21b7-ac58626d6e8d/52a92781-404a-41c1-b778-9d7e8371007e_2208-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/7f/79/d6/7f79d66f-7cbd-9c99-f653-d124b806f581/8d762d70-0b04-48c2-a5c8-4c6f91d4a97e_2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/a7/6d/92/a76d92c1-5141-0505-1177-8291ed94d398/371f8f6a-97d7-4e2c-ae89-52d033d541ea_2208-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/4b/a4/bf/4ba4bf91-6125-b414-1f06-b3d8df51b4e9/f69d6269-f44e-4df3-a34e-f3affa83055d_2208-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%99%BA%E8%83%BD%E5%86%99%E4%BD%9C%E5%A4%A7%E5%B8%88%E4%B8%80%E9%94%AE%E6%96%87%E7%AB%A0%E7%94%9F%E6%88%90%E5%86%99%E4%BD%9C%E5%8A%A9%E6%89%8B/id6472870993?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/4f/3d/25/4f3d251f-abdd-dc51-4b8a-0a7264c4d899/AppIcon-1x_U007ephone-0-10-0-85-220.jpeg/512x512bb.jpg",
    "developer": "Guangzhou Junyao Technology Co., Ltd",
    "updatedAt": "2026-12-23",
    "description": "智能写作大师一键文章生成写作助手是一款创意工具。无论是寻找创作灵感，还是打造独一无二的艺术作品，我们的应用都能满足你的需求。  智能写作： 即刻获得创意冲击，轻松编写出精彩纷呈的文字。 文章生成： 一键生成生动文本，迅速传达您的思想和创意。 智能绘图： 创意无限可能，借助智能绘画功能，打造出惊艳的艺术品。  为何选择我们的应用？  创意激发： 我们是您创作的引擎，激发源源不断的灵感。 智能助手： 应用智能技术，提升创作效率，助您专注于创意表达。 多功能性： 一个应用满足您多样化的创作需求。  1、付款：用户确认购买并付款后计入iTunes账户； 2、取消续订：如需取消续订，请在当前订阅周期到期",
    "slugAliases": [
      "智能写作大师一键文章生成写作助手"
    ]
  },
  {
    "id": 46,
    "slug": "id6670460386",
    "name": "文书岛-AI公文写作&老笔杆写材料神器",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 1427,
    "platform": "iPhone / iPad",
    "tags": [
      "文书岛"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/79/62/29/79622940-db03-6d75-6722-81652a11e438/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/64/c4/39/64c439c3-c1cb-8421-1a3c-e8541cf9b785/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/43/18/b8/4318b827-bc81-1624-8ae4-94785357fcef/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c1/48/b9/c148b9e6-9bcd-53d9-1e38-2494dcf62988/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/df/7b/57/df7b5724-d85c-dc45-9b9d-e72315806402/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%B9%A6%E5%B2%9B-ai%E5%85%AC%E6%96%87%E5%86%99%E4%BD%9C-%E8%80%81%E7%AC%94%E6%9D%86%E5%86%99%E6%9D%90%E6%96%99%E7%A5%9E%E5%99%A8/id6670460386?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f7/f6/18/f7f618a3-3222-50fc-5842-84374b040ee6/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Shisi information technology co., ltd",
    "updatedAt": "2026-12-23",
    "description": "在繁忙的职场中，公文撰写往往占据了大量宝贵时间。现在，有了AI公文写作，这一切都将变得轻松高效。我们利用前沿的人工智能技术，为您打造了一款集智能生成、合规审核于一体的公文写作神器。 ====核心功能亮点==== 【智能生成，一键成稿】 只需简单输入公文的基本信息和要点，AI公文写作助手便能迅速理解您的需求，并自动生成符合规范的公文草稿。无论是通知、报告、请示还是决定，都能轻松应对，让您的公文撰写工作事半功倍。 【范文素材库，随时查阅】 内置海量官方公文和事务性公文范文素材，覆盖各行各业、各类场景。这些权威资料不仅为您提供了丰富的写作灵感，还能确保您的公文内容准确无误、专业规范。 【合规审核，规",
    "slugAliases": [
      "文书岛-ai公文写作-老笔杆写材料神器"
    ]
  },
  {
    "id": 47,
    "slug": "id6447236472",
    "name": "摸鱼文案 - AI写作神器",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 153,
    "platform": "iPhone / iPad",
    "tags": [
      "摸鱼文案"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/f4/6c/83/f46c8371-a3af-bb38-77e7-c9bebf54ae55/a53a51e9-bb26-4b4a-ae0c-4f76738585cc_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/66/35/e9/6635e912-d5ed-c7d5-96e1-12b986be31bd/e8222fa9-c823-498f-a167-bdee3cf2213b_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/09/4c/74/094c7475-5577-3097-ac07-6e85cba487e0/62405de3-da5c-4932-936f-d242bd0cdddd_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/19/dd/62/19dd629f-3178-9d2f-785a-f3cb04c0d6c6/9d4448d6-a571-4096-9c71-d8a3019b95d7_04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/85/33/e2/8533e226-686b-a697-a655-d5849d8cd1ef/b78f3b7e-a9dd-4f9c-9bc9-8afaf5a07f03_05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%91%B8%E9%B1%BC%E6%96%87%E6%A1%88-ai%E5%86%99%E4%BD%9C%E7%A5%9E%E5%99%A8/id6447236472?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/47/a5/70/47a57059-533d-9156-bbac-de58143f70ca/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Beijing Sunsoul Media Co., Ltd.",
    "updatedAt": "2026-12-23",
    "description": "AI摸鱼文案，开启机器人写作新时代!  AI摸鱼文案，针对大家难于向机器人发出好的指令的痛点，特别内嵌了数十种优秀的指令模板，让您轻松玩转A写作!  AI摸鱼文案，是您的机器人助理，他可以帮你处理日常性工作，比如写周报月报以及年度总结等等，让您有更多的时间精力，放到更有创造力的工作上来。只需一个指令，以秒计算生成相关内容以及格式。  AI摸鱼文案，是您的机器人帮手。因为智能，所以机器人可以迅速生成有吸引力的内容。无论是写媒体文章，还是起标题，以及生成朋友圈文案，它都可以选定吸引哪样的人群，从而更有针对性，更有效果!  AI摸鱼文案，是您的机器人合伙人。内嵌多种指令模板，比如SWOT 分析，以及",
    "slugAliases": [
      "摸鱼文案-ai写作神器"
    ]
  },
  {
    "id": 48,
    "slug": "id6443446274",
    "name": "魔法小组件-Magic Widgets万能桌面主题壁纸top",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 3183,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c3/68/72/c368722a-a695-8b2b-1d6b-f210e739b50e/181f1443-8487-4156-9660-ad0ddd6316de_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/aa/f3/48/aaf34852-2b82-2a95-0898-8f2a08f1dda8/bfa9d168-4208-4b49-9591-66bf1a89bfc1_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/93/ac/54/93ac54be-8e69-7ed5-41bf-21cb8d2b8a6d/3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/be/bd/a6/bebda631-dfde-0626-fcf9-b2fbbf53df58/2001da17-24cb-45cf-a239-d05afe79ab7c_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/93/63/65/936365b9-1a64-f74d-4a1b-bb5578d138eb/1a012cb7-fcaa-434b-8029-943006fe1eab_4.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%AD%94%E6%B3%95%E5%B0%8F%E7%BB%84%E4%BB%B6-magic-widgets%E4%B8%87%E8%83%BD%E6%A1%8C%E9%9D%A2%E4%B8%BB%E9%A2%98%E5%A3%81%E7%BA%B8top/id6443446274?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9d/75/15/9d75152a-ab4d-33a2-2927-a62dee28bc52/AppIcon-0-1x_U007epad-0-0-0-1-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Chongqing LiangZeMu Technology Co., Ltd.",
    "updatedAt": "2026-12-23",
    "description": "魔法小组件-你的专属手机桌面主题美化APP  全新适配iOS17 StandBy模式，超好玩灵动岛：动画岛，工具岛等你体验。 上百款小组件，更多更好玩的创意玩法： 桌面X面板小组件、倒数日小组件、【打工人小组件】、相框小组件、步数小组件、睡眠小组件、锁屏快捷启动、锁屏纪念日、锁屏X面板、锁屏电量内存。 满足你对小组件的所有期待！ 专属客服一对一解决问题，快来和万能小组件一起探索iOS组件奥秘！  特色功能： 1、全透明小组件，一键设置，更贴合壁纸！ 2、特色打工岛，每天最期待的【下班倒计时】！ 3、霓虹X面板，身处赛博朋克。 4、打工人小组件，周五不肝，火速下班！ 5、小恐龙计步器，与你一起锻",
    "slugAliases": [
      "魔法小组件-magic-widgets万能桌面主题壁纸top"
    ]
  },
  {
    "id": 49,
    "slug": "id1534704608",
    "name": "我的桌面 · iScreen - 桌面小组件主题壁纸",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 3542225,
    "platform": "iPhone / iPad",
    "tags": [
      "我的桌面"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/be/f9/0c/bef90c6d-1251-0149-4187-716604717e3a/c9eee85c-5871-401b-a41c-900593b6d6fc_2208-_U52a8_U753b__U4e2d.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5b/7b/15/5b7b154b-2d31-62a1-d14a-0b6da872a29e/2208-_U7a7a_U95f4__U7b80.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/86/02/30/860230e4-f655-89c4-57c8-1a94150f83c4/2208-_U6db2_U6001_U73bb_U7483__U7b80.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/62/db/2b/62db2b8c-4ef8-150e-ace4-7b2141aa03e1/435fc32c-47e0-4319-ad7d-f50b4bcde01c_2208-_U9762_U677f__U4e2d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e0/7a/d8/e07ad8fe-fe06-a781-56f9-09d0959d0e52/787201dc-24a0-46a6-baf6-a1d25658fed9_2208__U2013__U9501_U5c4f__U4e2d.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%91%E7%9A%84%E6%A1%8C%E9%9D%A2-iscreen-%E6%A1%8C%E9%9D%A2%E5%B0%8F%E7%BB%84%E4%BB%B6%E4%B8%BB%E9%A2%98%E5%A3%81%E7%BA%B8/id1534704608?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ff/11/bd/ff11bded-8534-d5a2-099c-f553c2e2083f/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-85-220.jpeg/512x512bb.jpg",
    "developer": "Xiamen ShenZhuo Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23",
    "description": "＊ 手机美化，iScreen 一下！＊  iScreen拥有众多原创设计师，持续更新有趣、鬼马、实用的创意！  ▶ App Store 编辑推荐 ◀ ▶ App Store 今日App ◀ ▶ App Store 必备生产力工具 ◀ ▶ 荣获 Next World 年度风采奖 ◀  ＊全新适配iOS26，支持液态玻璃小组件、空间景深壁纸等新功能，百变个性化组合搭配，让你的手机更有趣、更实用！  特色功能： 【iOS26】 专为iOS26开发的海量空间壁纸模板（全网挑战的跳崖壁纸、裸眼3D照片DIY、二次元、未来科技空间）、实时天气液态玻璃组件、液态玻璃主题套装，解锁你桌面的隐藏颜值！  【控制",
    "slugAliases": [
      "我的桌面-iscreen-桌面小组件主题壁纸"
    ]
  },
  {
    "id": 50,
    "slug": "koco-widgets",
    "name": "Koco Widgets - 小组件，直接跳转",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 2944,
    "platform": "iPhone / iPad",
    "tags": [
      "Koco"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0b/44/20/0b442025-d1c1-41ce-619c-4045a599fc4c/iPhone0.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/20/e1/d2/20e1d21f-e776-4684-cf15-fefd25438c30/iPhone1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/04/de/3404de66-ee8e-a4b3-0f57-937fb7ca8d62/iPhone2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d2/7c/24/d27c24d2-9571-dc22-3dbf-1be01e1a23f8/iPhone3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/ab/d4/29abd4c9-ff96-8893-fc46-9fd5fd9084cc/iPhone5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/koco-widgets-%E5%B0%8F%E7%BB%84%E4%BB%B6-%E7%9B%B4%E6%8E%A5%E8%B7%B3%E8%BD%AC/id6702013570?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/43/34/c4/4334c494-0ac3-97b4-49b2-bb94f20d7582/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "TINY GRID LTD.",
    "updatedAt": "2026-12-23",
    "description": "⊕ App Store 编辑精选 ⊕ App Store Banner 推荐 ⊕ App Store Spotlight 精选活动 ⊕ 超过 300,000 位用户选择   [直接跳转小组件]  点一下小组件，即可直接打开你选择的 App，无需二次跳转。  Koco Widgets 也为你的 iPhone 带来精致设计的小组件、灵动岛自定义，以及真正透明的桌面效果。    [主要功能]  直接跳转小组件：点一下小组件，即可直接打开你选择的 App，无需通过宿主 App 二次跳转。  灵动岛自定义：通过不同样式、内容与模式自定义灵动岛，打造更个性化的 iPhone 体验。  精致小组件：探索多款",
    "slugAliases": [
      "koco-widgets-小组件-直接跳转"
    ]
  },
  {
    "id": 51,
    "slug": "id1509859425",
    "name": "主题商店-超高清墙纸动态壁纸大全",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 13104,
    "platform": "iPhone / iPad",
    "tags": [
      "主题商店"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/64/26/5f/64265f59-a53b-83af-1755-330b35d21213/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/df/c0/2a/dfc02a43-c2a2-48b1-5fce-8e51fd502595/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/80/e6/12/80e61251-031c-a67e-a924-127a31cb1da6/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/e3/da/6a/e3da6a36-e6ed-efe7-4475-ec61eb86061e/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/62/53/10/62531003-314f-4a97-adb5-3655b400910f/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%B8%BB%E9%A2%98%E5%95%86%E5%BA%97-%E8%B6%85%E9%AB%98%E6%B8%85%E5%A2%99%E7%BA%B8%E5%8A%A8%E6%80%81%E5%A3%81%E7%BA%B8%E5%A4%A7%E5%85%A8/id1509859425?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/32/c9/6a/32c96a40-79d1-7b41-eb0c-f909cbda5f5a/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-85-220.png/512x512bb.jpg",
    "developer": "志平 吕",
    "updatedAt": "2026-12-23",
    "description": "玩转你的动态壁纸！ 超全动态壁纸，动态屏保任你选择 高清壁纸才更能彰显你独特的气质 让你的屏幕获得高质量的动画，让你的设备吸引艳羡的目光！ 你还能一键创建个人收藏，保存自选壁纸！ 将它们保存在“收藏”类目下。 动动手指，获得你喜欢的壁纸，随心随时定制锁屏。 \t 特色：制定个性日历壁纸，无需打开手机桌面，在手机锁屏界面即可浏览本月日历及本月节假日  注意：目前仅支持在iPhone设置为锁定屏幕时，按压展示动态壁纸效果；设置主屏幕暂不支持动态效果仍为静态壁纸；",
    "slugAliases": [
      "主题商店-超高清墙纸动态壁纸大全"
    ]
  },
  {
    "id": 52,
    "slug": "id1533406571",
    "name": "小组件-桌面灵动岛主题壁纸小插件",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 11286,
    "platform": "iPhone / iPad",
    "tags": [
      "小组件"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/0c/4d/d7/0c4dd7eb-d6df-fd95-b9cf-d0fc41957477/3291732d-2c1f-4501-b9b8-1e329707fc8f_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/5a/de/ae/5adeae8f-a2ff-c12a-1256-4c6e473dea9d/4c23d67a-dd65-475c-b22d-116c1d52f299_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/0f/48/2f/0f482f7f-8402-d02e-3407-1937c37f8af7/76b3411e-f7a9-4043-9b1c-af6f6251489c_3.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E7%BB%84%E4%BB%B6-%E6%A1%8C%E9%9D%A2%E7%81%B5%E5%8A%A8%E5%B2%9B%E4%B8%BB%E9%A2%98%E5%A3%81%E7%BA%B8%E5%B0%8F%E6%8F%92%E4%BB%B6/id1533406571?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/3a/e0/73/3ae073fe-0985-fec7-df62-584d46feb257/AppIcon-1x_U007emarketing-0-7-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "文飞 黎",
    "updatedAt": "2026-12-23",
    "description": "Art Widget 是一款专为iOS14用户设计的个性化桌面小组件APP，可以让你将个性时尚的小组件直接添加到你的桌面上，打造属于你的独一无二的手机屏幕。  -海量模板：无数设计精美的小组件模板可供选择 -操作简单，快速运行程序、一键添加个性小组件 -所有运行iOS 14的手机和ipad设备都支持",
    "slugAliases": [
      "小组件-桌面灵动岛主题壁纸小插件"
    ]
  },
  {
    "id": 53,
    "slug": "top-widgets",
    "name": "Top Widgets⁺ - 万能小组件手机桌面主题美化工具",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1159733,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷",
      "Top"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e4/f6/12/e4f6122e-815b-3ffa-3500-dbd2a96c6539/fa68d90e-78db-4571-afd4-d8deeb6ae1f0_11.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e3/82/65/e38265e1-b60a-c5b8-8111-70d347bc7250/d25c7a82-995c-412a-bbf1-bd4e4d34dd5b_10_U5347_U7ea7-5.5_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b6/9b/7b/b69b7bae-f065-e5cd-bc76-11c19487641b/ea482402-ab32-4787-92e4-79a69fd05fb1__U622a_U56fe5.5_U5bf8.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/75/c9/e5/75c9e589-3ccf-21d9-d360-5c70ab4f13a1/982c5f93-f08d-4ed0-9db3-7a96c88f13d2_22.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c9/d3/2b/c9d32b87-738e-5d37-864f-8be69617302d/4dd99dc0-aeec-4b37-8617-b4c786413f5b_IMG_4149.PNG/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/top-widgets-%E4%B8%87%E8%83%BD%E5%B0%8F%E7%BB%84%E4%BB%B6%E6%89%8B%E6%9C%BA%E6%A1%8C%E9%9D%A2%E4%B8%BB%E9%A2%98%E7%BE%8E%E5%8C%96%E5%B7%A5%E5%85%B7/id6446477593?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/20/da/dd/20daddd4-13a8-0555-c609-e25c22e5f097/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Chengdu Tiange Technology Co., Ltd",
    "updatedAt": "2026-12-23",
    "description": "▶ App Store 人气推荐 ◀  ▶ 百万用户一致好评 ◀  ▶ 桌面美化与效率工具首选 ◀  为 OS 26 带来前所未有的桌面体验。基于全新系统特性，融入液态玻璃视觉、立体3D景深壁纸及可自定义的动态封面，打造出层次丰富、多维沉浸的交互空间。每一次点亮屏幕，都是一场视觉与艺术的盛宴。  超过 5000+ 专业原创设计师，不断注入新鲜灵感。从空间景深到液态光影，从动态壁纸到创意主题，让你的桌面不仅仅是工具，更是风格、心情与个性的表达。  【OS 26 沉浸式视觉升级】  空间景深壁纸：智能分层与动态交互，让时间与元素自然融合，展现逼真的立体感与空间感。  液态玻璃主题：如流动的水晶般透",
    "slugAliases": [
      "top-widgets-万能小组件手机桌面主题美化工具"
    ]
  },
  {
    "id": 54,
    "slug": "id915249334",
    "name": "快捷指令",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 25955,
    "platform": "iPhone / iPad",
    "tags": [
      "快捷指令"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/14/3f/66/143f6676-5063-0bc0-b521-4036e4f378a7/mzl.rqiimtmu.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/f9/b7/06/f9b706e0-eabd-56dd-dd37-b9b9db5e59aa/mzl.ywkbczem.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/a1/b1/c0/a1b1c0d1-bce9-9f10-62a8-cfafa3e4d048/mzl.xterzzpu.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/5d/32/e6/5d32e6d6-aaab-dd95-d7da-3e2c088d2870/mzl.gzcqkqef.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4/id915249334?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/3e/52/07/3e520776-0908-893c-2248-6c9d29a03cc7/AppIcon-0-1x_U007emarketing-0-0-GLES2_U002c0-512MB-sRGB-0-0-0-85-220-0-0-0-7.png/512x512bb.jpg",
    "developer": "Apple Distribution International",
    "updatedAt": "2026-12-23",
    "description": "Siri 捷径可配合应用快速完成各种任务。您只需轻点一下，或让 Siri 帮您完成。“捷径”应用可为您喜爱的应用创建包括多个步骤的个性化捷径。您可以从“捷径中心”中数以百计的示例开始，或通过拖放操作创建自己的捷径。  “捷径”中包含了 300 多个内建操作，可与众多您喜爱的应用配合使用，包括“通讯录”、“日历”、“地图”、“音乐”、“照片”、“相机”、“提醒事项”、Safari 浏览器和“健康”，以及任何支持 Siri 捷径的应用。  使用“捷径”应用，您可以： * 直接让 Siri 获取回家的路线，发送预计到达时间以及开始听新闻 * 添加致电他人的主屏幕图标 * 制作动画 GIF * 从 S",
    "slugAliases": [
      "快捷指令"
    ]
  },
  {
    "id": 55,
    "slug": "id1540915106",
    "name": "快捷指令库-充电动画,捷径库&小组件",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 4798,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/b6/4f/38/b64f3886-fc65-b63d-c86d-f7f51a3f0b96/cd147515-1126-4182-b2d1-a5587aba9238_1242_2208_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/e1/0d/68/e10d6819-f352-1e9f-ff29-494db855ae94/cdb02fa5-451a-4eed-afdd-e4bd67fcae80_1242_2208_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/ec/96/a1/ec96a1f2-00c7-7a33-0bfb-737f995b0144/88bd5b45-d5fa-4f2d-bf43-9fdfc656f3ab_1242_2208_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/c2/b8/db/c2b8dba2-3de7-611d-90a8-96bb22d383ca/79609326-f7df-4205-914f-7415de8f9444_1242_2208_5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/6e/3a/56/6e3a5640-673f-5839-d5d0-c135366779e5/c8f55ebd-d4d8-445e-9c58-545556d6e351_1242_2208_2.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4%E5%BA%93-%E5%85%85%E7%94%B5%E5%8A%A8%E7%94%BB-%E6%8D%B7%E5%BE%84%E5%BA%93-%E5%B0%8F%E7%BB%84%E4%BB%B6/id1540915106?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fc/5c/73/fc5c7352-1d5a-6726-0b2e-675cd3c887f2/AppIcon-1x_U007emarketing-0-8-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "PeiYi Chen",
    "updatedAt": "2026-12-23",
    "description": "快捷指令大师专注于发现和分享捷径、您可以一键体验各类热门有趣的快捷指令 快捷指令包含了 多类直接可以使用的捷径，能够完成众多独特的功能。 并且还按照功能进行划分分类“图书”、“娱乐”、“工具”、“社交”、“生活”、“效率”、“音乐”，丰富您的日常生活，操作简单编辑，轻松设置即可实现各种捷径。  详细介绍 随心更改图标，字铃声，自定义图标、铃声让你个性十足 带密码锁的图标，更好的保护你的隐私 更换应用名字，让你的手机桌面更有个性！  连续会员订阅说明： -订阅周期：一个月或一年 -付款：用户付款记入iTunes账户 -取消订阅：如需取消订阅，请在当前订阅到期24小时以前，手动到在Apple ID",
    "slugAliases": [
      "快捷指令库-充电动画-捷径库-小组件"
    ]
  },
  {
    "id": 56,
    "slug": "id1157850928",
    "name": "易买工品",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 8,
    "platform": "iPhone / iPad",
    "tags": [
      "易买工品"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/51/53/20/51532000-dfd3-6c3e-ac07-e0900232cbb4/IMG_2266.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e2/9e/1b/e29e1ba5-82dc-01bb-32a4-53d72c015210/IMG_2267.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7c/67/f9/7c67f946-1fb1-9793-f066-bc033d52d452/IMG_2268.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/93/d7/d7/93d7d754-aab7-db58-2d6f-e5822dba5c47/IMG_2269.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/76/6f/93/766f9335-4f12-792c-37d6-f8e02f4b7515/IMG_2270.PNG/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%98%93%E4%B9%B0%E5%B7%A5%E5%93%81/id1157850928?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f7/25/f8/f725f846-ae0c-af50-0acc-f526947dbb70/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Yesmro Information Technology CO.,LTD.",
    "updatedAt": "2026-12-23",
    "description": "---工业品便利网上店，让小企业购买FA自动化零配件更方便---； 1.品种齐全：370万+产品，覆盖FA工厂自动化零配件； 2.闪电发货：27000+产品当日发货； 3.只卖正品：所有产品正规渠道或者厂家进货，确保正品； 4.明码标价：1个起卖，1块钱也开票。  易买工品APP是一款工业品采购移动商城，我们致力于成为一家中国人打造的世界级MRO专业人员，让小企业购买耗材更方便，1个起卖，还可以开具增值税发票，为您打造简单、可靠、愉悦的采购体验。具有商品搜索/浏览、商品购买、在线支付/货到付款、订单查询、物流跟踪、在线客服等功能，是您手机里的自动化耗材市场。  ---使用者反馈--- 1.端子",
    "slugAliases": [
      "易买工品"
    ]
  },
  {
    "id": 57,
    "name": "Kimi",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/64/4a/0b/644a0b79-c4bb-40fe-7de8-aef5038f5bfe/AppIcon26-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 192851,
    "developer": "Moonshot AI",
    "appStoreUrl": "https://apps.apple.com/cn/app/kimi/id6474233312?uo=4",
    "size": "146 MB",
    "version": "3.0.3",
    "compatibility": "iOS 15.0+",
    "language": "中文",
    "tags": [
      "效率"
    ],
    "description": "Kimi K3 模型上线！支持高保真视觉复刻，一张图即可转成专业 PPT；内置多种插件，信源可靠；一句话做出多人 3A 级游戏，让更多复杂创意直接变成可用的作品。  # Kimi 能帮你做什么？ - K3模型：总参数2.8T，支持百万上下文，具备领先的编程、Agent、长程推理、视觉理解和 Agen",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "kimi"
  },
  {
    "id": 58,
    "name": "美图秀秀:视频/图片/Live人像精修工具",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/24/cd/47/24cd47c4-21d5-1cff-f51c-158e52b30c0b/AppIcon-0-0-1x_U007emarketing-0-9-0-85-220.png/512x512bb.jpg",
    "category": "摄影",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 12429569,
    "developer": "Xiamen Meitu Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BE%8E%E5%9B%BE%E7%A7%80%E7%A7%80-%E8%A7%86%E9%A2%91-%E5%9B%BE%E7%89%87-live%E4%BA%BA%E5%83%8F%E7%B2%BE%E4%BF%AE%E5%B7%A5%E5%85%B7/id416048305?uo=4",
    "size": "797 MB",
    "version": "12.16.0",
    "compatibility": "iOS 13.0+",
    "language": "中文",
    "tags": [
      "摄影"
    ],
    "description": "【全能高清修图】 强大全面的美化功能，海量精品素材，操作简单便捷，贴纸，文字，边框，马赛克，涂鸦笔，标记，抠图，创意玩法…无需切换满足各种修图需求。还有迪士尼、三丽鸥等超多正版授权IP，艺术家合作素材独家上线！ 【AI合照上线啦】 异地各自拍，同框零距离。AI黑科技×人像美颜。超自然生成合影，还原真",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "id416048305",
    "slugAliases": [
      "美图秀秀-视频-图片-live人像精修工具"
    ]
  },
  {
    "id": 59,
    "name": "Wink - 视频&Live超清美颜",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/72/0c/ad/720cad9c-73e3-ff26-91de-f3d2e41ba67b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "category": "摄影",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 1746914,
    "developer": "Xiamen Meitu Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/wink-%E8%A7%86%E9%A2%91-live%E8%B6%85%E6%B8%85%E7%BE%8E%E9%A2%9C/id1594288016?uo=4",
    "size": "290 MB",
    "version": "3.12.1",
    "compatibility": "iOS 13.0+",
    "language": "中文",
    "tags": [
      "摄影"
    ],
    "description": "「Wink·网感出片神器」  视频、Live实况、照片都能修。  明星&博主强推！AI邪修超惊艳～    === 画质修复 ===  【画质修复】权威质感「AI超清」清晰度修复最强功能！  【全能修复】AI深度检测，全局多维修复，All in one。  【专属场景】游戏/演唱会/动漫/文字图标 专",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/65/68/a6/6568a620-5e0b-6d83-8461-0ac04b6cc117/1-_U9ad8_U6e05_U4fee_U590d1242-2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/07/86/bd/0786bd35-85e5-52e4-6920-42d05e4312f5/2-_U4feelive1242-2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/67/4d/95/674d95fe-b7f0-bf17-3dee-a37c9d8a2c5d/4-ai_U7f8e_U5bb91242-2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/22/4e/d5/224ed501-c0c5-0b73-7a6b-7e4322726fff/7-_U5168_U80fd_U4fee_U590d1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/1b/97/731b976c-96b0-8752-0ba9-9ed3a27e8e8e/3-_U89c6_U9891_U7f8e_U5bb91242-2208.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "wink-live",
    "slugAliases": [
      "wink-视频-live超清美颜"
    ]
  },
  {
    "id": 60,
    "name": "鲨鱼记账-3秒钟快速记账手机助手",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2c/4d/d6/2c4dd6c2-0f8b-88f1-53df-a318184789af/AppIcon-0-0-1x_U007emarketing-0-6-0-0-85-220.png/512x512bb.jpg",
    "category": "财务",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 2309022,
    "developer": "Beijing Shark Pioneer Network Technology Co.,Ltd",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%B2%A8%E9%B1%BC%E8%AE%B0%E8%B4%A6-3%E7%A7%92%E9%92%9F%E5%BF%AB%E9%80%9F%E8%AE%B0%E8%B4%A6%E6%89%8B%E6%9C%BA%E5%8A%A9%E6%89%8B/id1079718756?uo=4",
    "size": "189 MB",
    "version": "5.74",
    "compatibility": "iOS 11.0+",
    "language": "中文",
    "tags": [
      "财务"
    ],
    "description": "【产品功能】 3秒钟记账：极简的操作流程，让你3秒钟即可完成一笔记账操作 消费趋势：一目了然的图表，帮你快速分析消费情况 数据超安全：登录账号后，记账数据实时同步在云端 备注提示：强大的备注智能提示系统，让你记账的过程越来越简单 记账提醒：自定义每日提醒时间，再也不用担心忘记记账了 小组件：可以通过",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/59/5e/83/595e83e1-d715-4d1d-2550-ac1768d48731/mzl.saxncwsx.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/4c/3f/324c3fbf-fb88-f598-dc4b-22f7f45be9a0/705f5a23-56fc-49a0-931b-b47ab8ee4fca_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dc/05/3b/dc053b61-6293-3ef7-fdc8-a209b2c55aac/e5620f23-5847-4be5-be42-4449d9eb31d4_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/64/1d/5f/641d5f10-2150-cb75-488c-cbac147035a9/f06b38c4-9073-4661-a4b5-c332f2795b0c__U7f16_U7ec4_19@2x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7c/94/b6/7c94b6df-afd4-7893-7261-14375e6ab5aa/1c3a6bdc-a929-4eaf-a254-87a5260fac9c__U5c0f.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "id1079718756",
    "slugAliases": [
      "鲨鱼记账-3秒钟快速记账手机助手"
    ]
  },
  {
    "id": 61,
    "name": "随手记-快捷自动记账",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/01/09/1a/01091a3b-fe15-0986-e67c-15a92754287a/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "category": "财务",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 668719,
    "developer": "Shenzhen Mingshu Information Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9A%8F%E6%89%8B%E8%AE%B0-%E5%BF%AB%E6%8D%B7%E8%87%AA%E5%8A%A8%E8%AE%B0%E8%B4%A6/id372353614?uo=4",
    "size": "289 MB",
    "version": "13.2.52",
    "compatibility": "iOS 14.0+",
    "language": "中文",
    "tags": [
      "财务"
    ],
    "description": "多赚会花每一天，记账就要随手记！海量账本模板，个人、家庭、生意账随心选。 记账快捷又专业，轻松管理多人记账。多维度账单解读，全面了解你的财务状况。  【特色亮点】 1、AI记账新体验 - 语音记账，开口就能记 - 图片识别批量记账，发送截图、小票自动记 - 快捷指令自动记账，消费后一键入账 2、记账",
    "screenshots": [],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "id372353614",
    "slugAliases": [
      "随手记-快捷自动记账"
    ]
  },
  {
    "id": 62,
    "name": "iCost记账-快速简洁好用的记账理财助手&记账软件",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/19/7c/64/197c6481-ed20-3d28-7ff3-9215299195c2/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512bb.jpg",
    "category": "财务",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 99359,
    "developer": "Guangzhou Quji Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/icost%E8%AE%B0%E8%B4%A6-%E5%BF%AB%E9%80%9F%E7%AE%80%E6%B4%81%E5%A5%BD%E7%94%A8%E7%9A%84%E8%AE%B0%E8%B4%A6%E7%90%86%E8%B4%A2%E5%8A%A9%E6%89%8B-%E8%AE%B0%E8%B4%A6%E8%BD%AF%E4%BB%B6/id1484262528?uo=4",
    "size": "94 MB",
    "version": "4.6.3",
    "compatibility": "iOS 13.0+",
    "language": "中文",
    "tags": [
      "财务"
    ],
    "description": "# AppStore 编辑推荐 # AppStore 热搜推荐  感谢您的喜欢，如果您认同我们的方向，又或者认可我们的努力，请帮助我们将 iCost 推广出去。感激不尽。   如果使用过程中出现任何问题，可以发送邮件到 feedback@quji.tech 进行反馈，您的每一个建议都会得到慎重的考虑",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e7/fd/75/e7fd754a-9329-52bb-898b-cb5e215e83ce/2a1cfedc-baef-4341-b0fe-7d1e3e8a44ea_5.5_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/53/01/295301a0-ad0d-8c92-206b-d25c82c194d1/f6a20e95-45ce-4c11-82a6-6fdd28ba7d0c_5.5_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c5/69/a5/c569a543-e1b7-8dd1-fad5-5eceae5ecec0/c7686384-80f9-42ea-89c4-10764677fe1e_5.5_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c3/58/38/c35838b0-765f-04c6-b2b1-1732efbc9911/6d35c4ea-f525-4f9e-be97-34223f6c7031_5.5_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/87/40/bc/8740bce6-ec42-9ede-7b22-fcb1d5e6cf2e/2bd7bed3-49da-4486-bdf1-8e2781b6c3d6_5.5_5.png/392x696bb.png"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "icost",
    "slugAliases": [
      "icost记账-快速简洁好用的记账理财助手-记账软件"
    ]
  },
  {
    "id": 63,
    "name": "Forest 专注森林 - 番茄钟学习计时器",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/39/d8/8a/39d88a95-cada-6b34-b929-63ecb896be90/AppIcon-0-0-1x_U007epad-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "效率",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.9,
    "reviewCount": 257244,
    "developer": "SEEKRTECH CO., LTD.",
    "appStoreUrl": "https://apps.apple.com/cn/app/forest-%E4%B8%93%E6%B3%A8%E6%A3%AE%E6%9E%97-%E7%95%AA%E8%8C%84%E9%92%9F%E5%AD%A6%E4%B9%A0%E8%AE%A1%E6%97%B6%E5%99%A8/id866450515?uo=4",
    "size": "806 MB",
    "version": "5.23.0",
    "compatibility": "iOS 16.0+",
    "language": "中文",
    "tags": [
      "效率"
    ],
    "description": "全球 6000 万人都在用的专注计时器。  AppSo（爱范儿）：“如果你决定放下电话，不再做手机奴了，那来专治多年低头族的 Forest 一定能帮助你，一起构建一座属于自己的森林吧。”  Forest 帮你远离手机干扰，把每一段专注时光变成看得见的成长。当你开始专注，一棵树苗便会慢慢长大；如果忍不",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a4/7b/d6/a47bd6fa-bae9-87dd-fe80-fc949048cf33/1_new2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f7/8b/8b/f78b8bdf-464a-43c5-ded4-838597ca34f7/2-1_new2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/eb/b4/68/ebb46896-f6e3-9bf3-45cd-9f37fb39ffa6/3_new2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4b/74/3e/4b743ead-9065-5cb6-79fe-5d208c46ef82/4_new2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ca/6b/ec/ca6becd8-a6f9-734e-16f4-7bc280d0b811/5_new2.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "forest",
    "slugAliases": [
      "forest-专注森林-番茄钟学习计时器"
    ]
  },
  {
    "id": 64,
    "name": "可灵AI - AI图片&视频创作工具",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/74/9c/b1/749cb1b8-ba87-51d9-2403-c19167518f10/AppIconKlingapp-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "category": "摄影",
    "price": "免费",
    "originalPrice": null,
    "isFree": true,
    "rating": 4.8,
    "reviewCount": 74727,
    "developer": "Beijing Kwai Technology Co., Ltd.",
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8F%AF%E7%81%B5ai-ai%E5%9B%BE%E7%89%87-%E8%A7%86%E9%A2%91%E5%88%9B%E4%BD%9C%E5%B7%A5%E5%85%B7/id6670396916?uo=4",
    "size": "166 MB",
    "version": "3.6.50",
    "compatibility": "iOS 14.0+",
    "language": "中文",
    "tags": [
      "摄影"
    ],
    "description": "可灵AI （Kling AI）是广受海内外创作者好评的新一代创意生产力平台，基于可灵大模型，提供视频、图片生成与编辑能力。在这里，你可以尽情发挥想象力，也可以参考其他创作者的创作灵感，让创意完美落地。  可灵AI（Kling AI）功能亮点： ● AI 视频：支持文生视频和图生视频，输入文本或图片，",
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/b5/8d/2db58d91-34b8-e899-3a5e-710c3fb7717a/5.5-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/40/37/06/4037066d-0e7b-762e-8f77-90602a8f7ee1/5.5-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/7e/24/127e24b0-9125-5e04-6716-5093e626366e/5.5-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2a/3f/5f/2a3f5fe9-ce6b-02e3-6320-ff705791e2d2/5.5-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1c/3c/88/1c3c8817-52c3-4104-0680-a7f13b6c022e/5.5-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isHot": false,
    "updatedAt": "2026-12-23",
    "slug": "id6670396916",
    "slugAliases": [
      "可灵ai-ai图片-视频创作工具"
    ]
  },
  {
    "id": 65,
    "slug": "id1558075461",
    "name": "光传输线路智能运维仪-远程控制端",
    "description": "本app用于光传输线路智能运维仪的远程控制与操作，须与该型硬件设备配合使用。",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 6,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/ba/63/5e/ba635e7e-220f-0848-70c1-e236a8b74757/e5b94627-70c1-4736-b8dc-dfdc2dfb732d_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-08-13_at_05.37.10.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%89%E4%BC%A0%E8%BE%93%E7%BA%BF%E8%B7%AF%E6%99%BA%E8%83%BD%E8%BF%90%E7%BB%B4%E4%BB%AA-%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6%E7%AB%AF/id1558075461?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fd/24/b7/fd24b71a-6b95-5d9e-e80e-9f5f6b071d03/yzAppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Wuxi Yuanzhi Science & Technology Development Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 66,
    "slug": "id6443744358",
    "name": "爱远控 远程控制",
    "description": "爱远控是一款安全稳定的远程控制软件，支持移动设备与Windows主机设备之间远程控制。 具有手机端远程办公、远程管理监控电脑等功能。 通过爱远控，可以实现随时随地使用手机远控电脑主机，进行多台远程主机设备管理轻松解决不在电脑前无法控制电脑等情况。  ——————主要功能——————  「远程控制」 使用手机移动端远程控制电脑主机，解决了人在异地无法及时在电脑屏幕前进行远程办公或者电脑控制的场景，便捷使用只需登录与电脑端相同账号后即可开始远程控制。  「监控观看」 可以通过手机端远程观看电脑主机现有情况，不影响主机操控下观看对方操作情况，实时了解电脑允许情况。  「远程关机/重启」 远程控制电脑",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 230,
    "platform": "iPhone / iPad",
    "tags": [
      "爱远控",
      "远程控制"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d3/93/a1/d393a139-b655-9ace-37d0-2aabff349f1e/7ee9ed00-bf44-4132-be25-4466b49cf9c9_iOS-1242X2208-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/ad/86/a0ad86d4-75ba-ab26-9b10-f1faf6b061e3/1fbd9d39-560f-4a63-a525-dbb0fc959a3c_iOS-1242X2208-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f0/37/08/f037082a-d58c-80a8-91dd-3e0450192aa8/adb1494a-c4c4-4b7e-a76b-44f1b57fb1b5_iOS-1242X2208-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d3/59/d0/d359d022-3b46-72c2-b17f-daa94ede75de/de5d50f3-3705-4d2b-9f05-f76f62b7870a_iOS-1242X2208-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%88%B1%E8%BF%9C%E6%8E%A7-%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6/id6443744358?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fd/3d/9e/fd3d9e4e-abf5-d832-c93f-47c0ec2e92f6/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Aidapu Network Technology Co Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 67,
    "slug": "rdviewer",
    "name": "RdViewer-远程控制软件",
    "description": "RdViewer远程管理拥有极速高清的屏幕传输，仅当屏幕有变化时才会传输，且仅传输变化区域，好用的远程文件管理和文件下载功能，详细的系统信息显示，以及 窗口管理、进程管理等多种功能，还可随时远程控制电脑重启关机，为远程管理电脑提供最大的方便。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 25,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/c7/87/08/c7870848-d23f-3972-a3ac-8084a643a20c/fb01e479-bf15-426e-9a36-a312baf3f621_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/46/82/44/4682447c-648d-29d0-d39d-9fe71ca956bf/e0ecb1a3-e55d-4d18-a936-97114a999233_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/c6/7f/f1/c67ff1b8-9a83-faf6-fd1e-4ffe270c9bd2/ef205350-87f0-4395-8e63-06d6dbcdeb4e_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/f0/d5/a9/f0d5a954-6982-cb3a-a6bd-d40221c0fae1/00bccc32-49b0-4eab-baad-09f068dac3e1_4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/rdviewer-%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6%E8%BD%AF%E4%BB%B6/id1541109277?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/0f/4f/e3/0f4fe324-040a-37a3-4bf8-905e6947e607/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "凡民 郑",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 68,
    "slug": "id6476124260",
    "name": "远程控制精灵-手机远程控制 & 屏幕共享",
    "description": "远程控制精灵是一款支持手机远程控制手机、手机屏幕共享、远程操作桌面、远程挂机游戏的高清屏幕共享的辅助软件，远程控制不限设备数量。 无需手机root就可以通过手机控制手机，远程在另一台手机上进行各种操作，画面无延，迟适用于远程打卡、远程游戏挂机、远程办公、远程帮助父母操作手机等场景。   【主要功能】 ①远程打卡：远程控制在公司的备用机一键打卡签到； ②挂机游戏：远程控制另一台手机实现云端游戏挂机，画面无延迟，高清屏幕共享； ③远程桌面，远程操作手机桌面提高办公协作的效率； ④远程协助：帮助父母远程操控手机实现各种云操作；   ⑤手机控制手机：手机屏幕控制另一部手机，解决家人或朋友的设备问题； ",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 325,
    "platform": "iPhone / iPad",
    "tags": [
      "&",
      "屏幕共享"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5a/1d/bf/5a1dbf38-fc57-37b1-d932-cee8b62d5f85/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4e/5c/6c/4e5c6c68-9083-6f4d-1f5a-cd6d10095920/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0b/b9/4f/0bb94f8f-3242-52f3-759f-efbca1e5d20f/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9b/65/ed/9b65edd2-9f94-043b-dd21-cccb223c47a9/4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6%E7%B2%BE%E7%81%B5-%E6%89%8B%E6%9C%BA%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6-%E5%B1%8F%E5%B9%95%E5%85%B1%E4%BA%AB/id6476124260?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0a/55/7d/0a557d12-e030-e7a6-6d5f-7919a70a9573/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "艳 马",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 69,
    "slug": "id6777950766",
    "name": "纳米Work",
    "description": "纳米Work 让 AI 成为你的决策智囊和执行团队。 纳米Work 是 360 出品的 AI 工作平台，基于 100+ 顶尖大模型打造，内置决策、市场、产品、内容、办公等多领域的 AI 专家，支持 7×24 小时云端自动化执行任务，最后把结果直接交付给你。 不用折腾环境，也不用一直守在电脑前。纳米Work 不是只会聊天的 AI 助手，而是能真正进入工作流、持续推进任务、直接交付结果的 AI 智能体工作平台。  【为什么选纳米Work】 1.7×24 小时自动化任务 纳米Work 支持定时任务和自动化办公，AI Agent 在云端自动排队执行。每天自动收集行业动态并生成摘要，每周追踪竞品官网和产",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 14,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/53/ac/b0/53acb0c5-7744-b7c6-a0d8-f1b99ec9078a/1242-2208-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/08/f8/ea/08f8ea62-b937-88f6-284c-a5b1e1f30c0c/1242-2208-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/aa/08/95/aa089589-4638-733f-97a1-9e1281f14521/1242-2208-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/66/de/b7/66deb7fb-8d82-eb6b-3b5a-62ac044728f6/1242-2208-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/59/22/c6/5922c6f9-b0a0-0e88-9e50-2328e1325c84/1242-2208-5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BA%B3%E7%B1%B3work/id6777950766?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/54/d8/f5/54d8f565-594d-04a1-9fb8-7fb06b551e0b/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Qihoo Technology Co Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 70,
    "slug": "id1150993112",
    "name": "番茄清单 - 专注效率的番茄钟",
    "description": "-- 获「最美应用」强烈推荐 -- 助你改善效率的待办事项App -- 结合了番茄工作法和GTD的优点  列清单把待办任务一件件列出来， 然后通过番茄钟把任务一件件完成.  写下来，让大脑更自由. 你的每一次番茄钟，我们都帮你详细记录，助你回顾、分析、改进.  【番茄工作法】使人专注，重点是执行力。 【清单】使人持续执行的目标，重点是系统性的规划思考。 有规划，有执行，才能高效率地生活工作。   主要功能： 【手势强大】 右滑完成、左滑隐藏、长按排序、双击快速加入今日  【强力提醒】 增强提醒，一直提醒直到你开始任务，摆脱拖延  【回顾总结】 每日的回顾与总结助你每天进步，记录时间块，每个时间",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 11311,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "效率",
      "工具",
      "生产力",
      "番茄清单"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/37/30/c1/3730c1d7-05d4-7fd4-e7f8-2c6594c1598c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/b4/dd/b3/b4ddb36c-117d-2ed9-719c-edcf4abdc1b1/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/5f/df/33/5fdf3302-925b-0c9f-dac2-1ba096371936/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/f4/d2/6a/f4d26a33-364d-6aa0-0271-8f01ba264c76/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/f2/65/1e/f2651ee2-ab22-3728-4dfe-e48222d9255f/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%95%AA%E8%8C%84%E6%B8%85%E5%8D%95-%E4%B8%93%E6%B3%A8%E6%95%88%E7%8E%87%E7%9A%84%E7%95%AA%E8%8C%84%E9%92%9F/id1150993112?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/d3/0b/06/d30b06f5-47ff-77da-fe5a-bc8ec5bb02e0/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "振华 莫",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 71,
    "slug": "atimelogger-pro",
    "name": "aTimeLogger Pro: 时间记录工具、目标 计时器",
    "description": "在aTimeLogger Pro中，只需轻轻一碰就能追踪你的时间。  每天只需花几分钟的时间，你就可以通过图表和图形的形式获得每日、每周和每月的统计数据，使用这些数据，你将能够控制和管理你的时间。  aTimeLogger Pro提供适合所有人的解决方案：  商务人士，每天都要进行密集的日常工作。 重视每一分每一秒的GTDer。 自由职业者。 每一个对自己的时间流向感兴趣的人，以及希望控制和优化自己的时间的人。  应用程序的功能：  - 简单而直观的界面 - 目标 - 暂停/继续活动 - 多级分类（群组） - 同时进行的活动（在设置中启用） - 多种可视化图表 - 可导出报告(CSV和HTML",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 1294,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "工具",
      "实用",
      "便捷",
      "Pro:",
      "计时器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e5/a5/f9/e5a5f982-58ad-4ef8-8d83-06840f004fd7/0.1_Store_3_CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0a/a3/73/0aa37342-7afe-7169-c2c7-b6869ec09403/0.2_Store_3_CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/40/77/01/40770132-4897-ecda-3098-53ec06fdf410/0.3_Store_3_CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/27/52/5c/27525c87-c5a0-ed6f-fa8a-135e985a2708/0.4_Store_3_CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fb/76/3e/fb763e74-964d-8fed-3aa9-8d21c6c693e9/0.5_Store_3_CN.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/atimelogger-pro-%E6%97%B6%E9%97%B4%E8%AE%B0%E5%BD%95%E5%B7%A5%E5%85%B7-%E7%9B%AE%E6%A0%87-%E8%AE%A1%E6%97%B6%E5%99%A8/id1087340819?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/24/9d/ce/249dcefc-78f2-abbd-927f-c4db7ea3bc17/AppIcon-0-0-1x_U007emarketing-0-0-0-11-0-0-85-220.png/512x512bb.jpg",
    "developer": "BRIAN GILBERT, CONSULTANTS INC.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 72,
    "slug": "id1356054761",
    "name": "印象笔记-AI知识库,多端同步,会议录音,清单导图,全域剪藏",
    "description": "印象笔记 是全球知名的效率软件和知识管理工具。作为你的第二大脑，印象笔记可以帮助你简化工作、学习与生活。你可以在手机、电脑、平板、网页等多种设备和平台间，无缝同步每天的见闻、灵感与思考。一站式完成知识信息的收集备份、高效记录、分享、多端同步和云端保存。“An elephant never forgets” (大象永不遗忘)！  - 多次入选Apple官方「Today 编辑推荐」、「主打推荐」、「大家都在用」、「今日主题」、「生活解决方案」等专题推荐。  【AI语音笔记】 - 短语音速记与会议、课程等长语音录制 - 录音自动转写，大模型智能润色与摘要  【多端同步】 - 手机、电脑、网页、平板等",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.6,
    "reviewCount": 18467,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "印象笔记"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e0/ba/ff/e0baff25-1536-d8cd-53d0-1c0ff77715b3/35cbf71a-d337-43d6-9171-05d14fcf8e87_5.5-_U8de8_U9875.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f3/eb/a7/f3eba7ad-02e4-5e75-42f0-1d9c7cfb210b/d13af1d7-69d5-4efd-8caf-cae00fab6eda_IOS_U00285.5_U0029-_U8de8_U987502.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/9d/2c/fa9d2cdd-9330-093a-da8d-b912aff1a1b6/4924fcec-89a1-40c5-8880-453a49ed647f_5.5_AI_U8d4b_U80fd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ad/67/bb/ad67bb4a-53cd-d3ec-e4a8-fe87c25d9e84/78412d11-f084-47e5-ab32-cf691ef7aefd_5.5__U6e05_U5355.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/75/16/36/75163681-f855-a52a-eca3-891fde91bd87/9b4e82d8-4d57-4fdb-84a3-ad4fca12a410__U526a_U85cf_5.5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8D%B0%E8%B1%A1%E7%AC%94%E8%AE%B0-ai%E7%9F%A5%E8%AF%86%E5%BA%93-%E5%A4%9A%E7%AB%AF%E5%90%8C%E6%AD%A5-%E4%BC%9A%E8%AE%AE%E5%BD%95%E9%9F%B3-%E6%B8%85%E5%8D%95%E5%AF%BC%E5%9B%BE-%E5%85%A8%E5%9F%9F%E5%89%AA%E8%97%8F/id1356054761?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/da/e8/4a/dae84a22-1652-fd48-c0c4-66db4a276465/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Beijing Yinxiang Biji Technologies Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 73,
    "slug": "lightleap-lightricks",
    "name": "Lightleap -Lightricks的专业修图软件",
    "description": "想要拍摄一张称心如意的照片终于不再是件难事！Lightleap的前身是Enlight Quickshot，有了这款修图神器，即使您不是专业的摄影师也可以拍摄出绝美照片。   您是不是也有下面的这种体验呢？掏出相机想要捕捉眼前的美好事物，但是拍出来的相片却完全没有拍出想要的感觉！不是背景太虚就是光线不对，要不就是景物需要一些美化处理，不过这些都是有经验的修图师才能做到的，对吧？   Lightleap图片编辑软件可以帮您改变这一切！有了这个修图神器，您双眼所看到的美丽与精彩都可以被拍出来喽，甚至让它变得更棒。只要动动手指您就可以变身为那个拥有着唯美滤镜，超炫特效和图片处理工具的专业修图师。   ",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 76704,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/9d/80/6d/9d806d01-000f-b0f8-430d-929eddc7121a/75d9a358-657b-472f-9e60-3134e840d958_iPhone_8_ZH_HanS_01.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/4f/c3/f4/4fc3f4e0-a5f3-1ac4-4f7b-ea065118e07d/3ac42848-8f58-4edd-bc01-132e6ee69495_iPhone_8_ZH_HanS_02.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/47/dd/4c/47dd4c7d-d5a8-89fe-23e4-94b93bd7a75b/cf807e46-a565-4070-add5-6b1494057d43_iPhone_8_ZH_HanS_03.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/a6/bc/d1/a6bcd1a8-b3aa-a76b-3c71-3a0c91a2ef5d/7a73163d-ed95-44ee-aae6-07825d83c97e_iPhone_8_ZH_HanS_04.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/c3/90/d0/c390d012-6989-126a-27a4-d8dfd3bf45f7/373a5992-db79-4126-b3de-911668092057_iPhone_8_ZH_HanS_06.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/lightleap-lightricks%E7%9A%84%E4%B8%93%E4%B8%9A%E4%BF%AE%E5%9B%BE%E8%BD%AF%E4%BB%B6/id1254875992?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/47/e2/95/47e295dd-7e80-6b5f-727a-de1788ed74e0/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Lightricks Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 74,
    "slug": "id6467623650",
    "name": "蛋糕云修-像素级AI修图",
    "description": "专业级AI人像精修及后期处理软件！ 这是一款一键智能修图App，我们提供写真、婚纱、旅拍、儿童、全家福等多场景自动修片服务，各种人像精修及图片后期效果，都可以在这里轻松得到。助你极速出片，极致效果。  【精致预设】 婚纱、写真、全家福、新中式、胶片、结婚照、闺蜜写真、质感肌、水光肌、祛瑕疵、原肤、磨皮等30多种潮流预设风格，打造专业级影像效果，高级大片一键呈现。  【大师级质感人像】 自研AI大模型驱动，瞬间呈现真实肌肤质感与自然光影，打造干净无瑕、通透焕发的高级人像，每一张都令人心动。  【自动调色】 RAW格式转档、AI色彩迁移、曲线调色、智能曝光等智能调色方案，展现细腻真彩。   【智能",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 2273,
    "platform": "iPhone / iPad",
    "tags": [
      "蛋糕云修"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/95/32/28/953228f6-46b8-2f1f-52a9-250703e8903e/f5346876-e0e2-4e91-a81e-c58df0347adc__U56fe_U7247_U589e_U5f3a_U622a_U56fe_U4e2d_U65872208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ff/28/77/ff287788-a6db-b846-35bb-3ac316f6d31c/32f5fe6d-80e9-4899-87b1-39347c81f8ec__U56fe_U7247_U589e_U5f3a_U622a_U56fe2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bd/09/81/bd098194-d87c-8258-f4b5-b1821650f21d/18a2323f-6f3a-4d55-b253-1639ed286a03__U56fe_U7247_U589e_U5f3a_U622a_U56fe2208-3.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%9B%8B%E7%B3%95%E4%BA%91%E4%BF%AE-%E5%83%8F%E7%B4%A0%E7%BA%A7ai%E4%BF%AE%E5%9B%BE/id6467623650?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3d/ac/e2/3dace296-4f94-1c93-cce2-81f27b68067c/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.jpeg/512x512bb.jpg",
    "developer": "Tianjin Qingsong Yidian Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 75,
    "slug": "proandart-y2k",
    "name": "Proandart - 波点特效修图工具软件支持古早y2k",
    "description": "This is a powerful, professional-grade AI photo editing app that combines advanced artificial intelligence technology with a wide range of image editing tools, making it easy for users to achieve both creative and professional-level photo retouching.  Key Features:  - Composition & Adjustment     - ",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 12138,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e3/48/c3/e348c395-e89a-f295-0631-e58129ba550a/IMG_5447.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/62/a2/27/62a22729-7f88-fba0-4376-63520d2d02b3/IMG_4859.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ee/b2/d7/eeb2d786-1d2f-1d36-20ce-f3d5307b291d/IMG_5371.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b5/9e/30/b59e3033-0b82-e60b-df2d-b80dc67c67f6/2.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e1/76/7a/e1767a4a-43f5-6646-4a26-701dbc90a684/4.PNG/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/proandart-%E6%B3%A2%E7%82%B9%E7%89%B9%E6%95%88%E4%BF%AE%E5%9B%BE%E5%B7%A5%E5%85%B7%E8%BD%AF%E4%BB%B6%E6%94%AF%E6%8C%81%E5%8F%A4%E6%97%A9y2k/id6503194302?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1b/bb/54/1bbb54af-6ef1-a060-d545-8fd0b571a381/AppIcon-0-0-1x_U007epad-0-1-85-220.jpeg/512x512bb.jpg",
    "developer": "Xiamen Suijisenlin Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 76,
    "slug": "id6456397090",
    "name": "闪创AI - 动漫视频|小说推文|AI绘画|剧情带货视频",
    "description": "闪创AI 是聚焦口播数字人、小说成片等核心功能，融合 AI 聊天、绘画、写作等多元模块以助力灵感高效落地的全能型 AI 产品。  口播数字人 抛开繁琐拍摄！镜头前说123，AI 数字人精准对口型，3 分钟速成专业口播视频，自媒体人省时又高效！  小说成片 小说推文、民间故事、儿童绘本、解压视频全适配！丢文案 + 选风格 + 挑配音，AI 瞬间生成爆款故事视频，一键起号助你流量猛涨！  AI 文图生视频 输入脑洞文案或上传图片，AI 极速激活创意！文字秒变动态场景，图片秒生趣味故事，轻松产出电影级短片，让灵感直接「搬上屏幕」！  AI 照片特效 百款特效任意挑！老照片高清上色，人物能动起来跳舞、",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 6254,
    "platform": "iPhone / iPad",
    "tags": [
      "闪创AI"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f5/b3/2b/f5b32b51-3f3e-242c-5cab-01286320472c/4ed90fbf-9f72-4caa-9b0c-1d321ccc41d9_1242-2208_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/43/cd/97/43cd978a-4ba8-ef8d-69f1-6aa0953f4c12/23a10374-d7b3-4364-9fa9-2a4240def80b_1242-2208_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d2/b5/d6/d2b5d67a-31aa-d0b0-8392-d2321670083a/41b61ee9-2024-4655-9c89-5dbc1c064301_1242-2208_3-_U8c03_U6574.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/68/fc/4b/68fc4b79-7685-a14e-e002-184f04de7d73/ed180601-fe6b-4429-9be7-8ede842a1898_1242-2208_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d7/c9/a4/d7c9a4fe-2137-5bd7-89bc-152fb3107422/2c260622-c787-4250-ab15-6fde45e135c9_1242-2208_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%97%AA%E5%88%9Bai-%E5%8A%A8%E6%BC%AB%E8%A7%86%E9%A2%91-%E5%B0%8F%E8%AF%B4%E6%8E%A8%E6%96%87-ai%E7%BB%98%E7%94%BB-%E5%89%A7%E6%83%85%E5%B8%A6%E8%B4%A7%E8%A7%86%E9%A2%91/id6456397090?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/96/52/46/96524609-c04c-ac70-53cc-83bcb384a88b/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "振 徐",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 77,
    "slug": "id1097399439",
    "name": "全能画板2 - 画画绘画绘图版",
    "description": "【产品简介】         全能画板2是专注画画绘画涂鸦绘图的版本。用于绘画，绘图，手绘，画画，画图，素描等。         它包含功能有，画笔列表（几百种笔刷效果，可自定义画笔的粗细大小、颜色、透明度，动态强度权重等属性），橡皮擦列表（每种笔刷效果都可以做为橡皮擦）涂抹笔，柳叶笔，模糊笔，荧光笔，填充（可以设置容差值，是否对所有图层起作用等）自定义形状图形（用手拖动就能可视化的设计自己喜欢的形状图形和Logo）自定义曲线功能（可以自由设计自己喜欢的曲线和图形），文字笔（在页面种画出任意方向的文字线）折线笔，虚直线笔，任意方向虚线笔，以及可以画几何图形，矩形、椭圆、圆形、直线、箭头，矩形，",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 71606,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/6c/aa/34/6caa34fd-d7de-3aa5-214c-ff7ac0bbb7b8/87da9f63-246f-4a48-b175-b611af09ad0c_5.5_U5ba3_U4f201-_U6e10_U53d8.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/49/ac/5e/49ac5e65-b1ec-d998-6d5e-13ffc947d903/3dba9078-dd49-4544-86e7-52ed85886376_5.5_U5ba3_U4f206-_U6e10_U53d8.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/b8/d4/13/b8d4132c-bc9a-b3b8-c723-ab8230179ac5/a91e5acb-d537-454b-9d08-c193a5f27961_5.5_U5ba3_U4f204-_U6e10_U53d8.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/f1/c8/27/f1c8276e-4da3-7751-5bdb-c6fa7a8767f9/74d2a700-6d4d-4fb6-b3fb-46b4253de483_5.5_U5ba3_U4f2010-_U6e10_U53d8.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/48/47/09/4847092a-60d1-9067-ec70-c9358d5e20c2/693f830c-ffd1-41ae-9e4b-112e01ddbc3d_5.5_U5ba3_U4f202-_U6e10_U53d8.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%A8%E8%83%BD%E7%94%BB%E6%9D%BF2-%E7%94%BB%E7%94%BB%E7%BB%98%E7%94%BB%E7%BB%98%E5%9B%BE%E7%89%88/id1097399439?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/68/e5/76/68e57634-0ea2-f944-1245-cdea98425268/AppIcon-2-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "伟典 苏",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 78,
    "slug": "id1495392781",
    "name": "小马宝莉魔法涂色",
    "description": "跟着所有你最爱的 MY LITTLE PONY™ 角色踏进万紫千红的创意世界吧！彩绘数百张图画，收集足够的记忆星星，帮助重建并布置你梦想中的博物馆。彩绘所有你最爱的小马简单又好玩，还会让人回想起《小马宝莉：友谊就是魔法》的美妙回忆！  《小马宝莉魔法涂色》是小马们最缤纷绚丽的探险！  • 颜色 – 创作出包括紫悦、云宝黛西、粉红碧琪等等的神奇杰作。  • 重建 – 一座充满回忆的博物馆！完成彩绘任务，收集足够的记忆星星，重拾友谊博物馆的往日荣光！  • 布置 – 发挥你的设计才能，运用你的选择，将所有单调无趣的房间变得明亮活泼。真的太漂亮了！  • 创作 – 在画室里释放你的想象与创意。让你的",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 36246,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8d/8f/be/8d8fbe6d-78be-bd38-d276-cb5387f748b9/29a1f95d-4523-4e05-b02a-3240363aab3c_SS5.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/54/38/a0/5438a091-4007-c875-92f0-a374d6f16d88/cc81e552-e578-47d1-9dda-d400e02bcd7f_SS4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/02/80/85/02808562-145b-b16e-020b-ea140a22f1cd/c1c78ff4-04ec-45ab-a0af-8d13eb66fa5c_SS1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/94/16/a7/9416a713-fb1f-f7f8-ed51-638968066807/55980650-e5dd-4904-b280-9058f8ca0d04_SS3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/80/fe/2f/80fe2f62-8aa8-f889-8643-841112efb156/c0b1fc0a-b4a5-4a0f-8db6-61a5123604de_SS2.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E9%A9%AC%E5%AE%9D%E8%8E%89%E9%AD%94%E6%B3%95%E6%B6%82%E8%89%B2/id1495392781?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fd/5a/6a/fd5a6a96-3f7e-ff1f-0de5-ce7da0d8b7dd/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Budge Studios",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 79,
    "slug": "move",
    "name": "Move: 运动与健康全能管家｜连动挑战、压力监测、健康习惯",
    "description": "Move 是通过分析你的运动、睡眠、心率变异性等多项重要健康数据指标，帮你更好的分析身体健康状况，给出今日运动建议。同时能更好地理解自己的运动负荷，还能及时调整训练强度，避免过度训练带来的不良影响。同时，压力监测功能让您时刻关注身体的压力水平，避免情绪和身体状态的波动影响健康表现。  - 连动打卡 无痛养成运动习惯，让你从此爱上运动！享受多巴胺带来的快感。自定义设定每日连动目标，轻松完成运动小目标，养成好习惯。  - 智能运动建议 根据你的运动健康数据（如活力指数、训练负荷、训练准备度），提供个性化的运动和恢复建议。 -- 活力指数分析你当前的活跃状态，近 7 天、30 天的活力指数趋势； -",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 60,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/36/1f/30/361f3015-a2ca-184a-5e88-70a820d62c15/1242-2688_1@1x__U00281_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e5/36/f9/e536f9d6-f475-466f-1c4c-565485f20f5e/1242-2688_2@1x.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ea/42/cb/ea42cb0a-ab07-4a4b-8e6f-bc52f49c2519/1242-2688_3@1x.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/26/91/a7/2691a706-0534-7b6d-6cd2-476db8e3caf9/1242-2688_4@1x.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4f/a6/c3/4fa6c32b-6948-b09b-0010-011632755602/1242-2688_5@1x.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/move-%E8%BF%90%E5%8A%A8%E4%B8%8E%E5%81%A5%E5%BA%B7%E5%85%A8%E8%83%BD%E7%AE%A1%E5%AE%B6-%E8%BF%9E%E5%8A%A8%E6%8C%91%E6%88%98-%E5%8E%8B%E5%8A%9B%E7%9B%91%E6%B5%8B-%E5%81%A5%E5%BA%B7%E4%B9%A0%E6%83%AF/id6740842649?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cd/a4/38/cda43864-1bc6-7ce9-7f37-9cd9aa2899a8/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "静 张",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 80,
    "slug": "fitpal",
    "name": "fitpal",
    "description": "FitPal 是一款专注于力量训练、健身记录、增肌、减脂和塑形的训练日志 App，并支持 Apple Watch 记录运动时长、心率和热量消耗。  无论你是在健身房训练，还是在家进行自重训练、有氧运动或拉伸，FitPal 都可以帮助你记录动作、组数、重量、次数、训练容量、1RM、训练照片和身体数据，让每一次训练都有迹可循。  FitPal 的设计初衷是：高效记录数据 -> 清晰分析数据 -> 合理利用数据。我们尽可能删减不必要的复杂功能，让健身者专注于真正重要的训练过程和长期进步。  FitPal 的产品特性：  • 简洁易用的健身记录体验 • 支持 Apple Watch：记录运动时长、心率",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 2579,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/6e/3c/8f/6e3c8fc2-d45e-aa7f-ef04-bd4c7a73a9ed/b3610582-375c-4d17-b8ba-a8cb837eb116_IMG_0123.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ed/a8/4d/eda84d3e-03a1-6b25-01d2-98c7f05ff0b3/1552c0ea-b7fe-41ed-a44f-39bb03acabae_IMG_0111.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c3/e4/56/c3e4564e-23ce-ab27-2207-eb37de91439a/4ac82ff7-5893-4d24-b7c8-0472d389537c_IMG_0174.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b6/d3/e5/b6d3e572-6e7a-8833-be5f-2459b57716e7/1fa0dd9e-fb1b-4028-81ee-ec0504b892e5_IMG_0168.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/eb/73/10/eb731074-9794-46d1-3e11-da35c1f93b44/a3bc6961-96bb-4315-8058-02e0e7c11f0d_IMG_0113.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/fitpal/id1297133978?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/61/e9/c6/61e9c626-9ea9-a34a-77aa-34c66d569923/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "立 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 81,
    "slug": "gentler-streak",
    "name": "Gentler Streak: 你的健康与健身贴心助手",
    "description": "嘿，欢迎使用 Gentler Streak – 一款让你保持活力生活的 App！这款屡获殊荣的健康和健身跟踪器所提供的个性化指导会根据你的日常体能状况进行调整，而非本末倒置。它非常适合那些想要持之以恒，又免于劳逸失衡的运动人士。  由一个小型独立团队精心打造。  • 2024 年 Apple 设计大奖 - 社会影响 | 2022 Apple Watch 年度 App | 今日 App | 编辑精选 • 获《The Verge》、《福布斯》、《TechCrunch》等多家媒体报道。  ▶了解每日身体状态◀ [关键健康指标] 以关键生命体征和睡眠摘要开始你的一天，帮助你在察觉到变化之前就发现身体信",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 808,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e8/9d/41/e89d4128-944d-19a0-511f-9ec5d101c332/Valera_English_iPhone1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8b/e7/22/8be7220a-456a-05bc-11dc-d8e5a7cbe19e/Valera_English_iPhone2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5d/f9/f0/5df9f069-a99d-6462-a59e-2e5a66c55512/Valera_English_iPhone3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b8/43/ea/b843ea29-38c8-2ed1-c7d9-eac0d3a3e238/Valera_English_iPhone10.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/92/6b/95/926b95f1-131d-71ae-11da-0d6fccb7714b/Valera_English_iPhone4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/gentler-streak-%E4%BD%A0%E7%9A%84%E5%81%A5%E5%BA%B7%E4%B8%8E%E5%81%A5%E8%BA%AB%E8%B4%B4%E5%BF%83%E5%8A%A9%E6%89%8B/id1576857102?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b5/43/81/b5438159-4718-d06e-43f7-da4fb4cb7d6c/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-85-220.png/512x512bb.jpg",
    "developer": "Gentler Stories d.o.o.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 82,
    "slug": "fitness",
    "name": "Fitness: 运动健身和跑步减肥打造健康生活，开练吧",
    "description": "无论你是想减肥，增加肌肉，还是打算使臀部的线条更加圆润，还是想获得六块腹肌——我们的健身应用程序为你提供了全身锻炼计划，它里面有许多免费的3D锻炼演示的小视频。在这个应用程序里面，你能看到很多现成的训练计划以及冠军教练为你准备的食谱。你可以从各种肌肉群的锻炼计划中自由选择，比如胸部锻炼或手臂锻炼，或者设定一个特定的目标，比如燃脂训练。你还可以选择女性锻炼计划、男性锻炼计划和带饮食的现成的锻炼计划。我们的健身应用程序为您提供个人锻炼日记功能，并支持您在任何城市找到适合的个人教练进行在线健身指导和健美课程授课。你可以分享你的健身动态，咨询有关锻炼、训练和饮食的各种问题——你会得的高质量的答案。你可",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2766,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "生活",
      "日常",
      "实用"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/98/ec/c1/98ecc18f-f12a-d1c4-f3cf-b9d4e091fc01/01_ZH_1290x2796.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5c/99/1c/5c991cfa-4c73-ccae-9a0c-001803dfc11f/02_ZH_1290x2796.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/58/f5/8d/58f58de3-b762-2cb5-e75d-91a4acb9bba4/03_ZH_1290x2796.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/44/95/ec/4495ec0e-0f73-b435-49a8-e195c56f4010/04_ZH_1290x2796.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/aa/64/41/aa64419b-cdcb-d401-510d-a1fa9cef2d6a/05_ZH_1290x2796.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/fitness-%E8%BF%90%E5%8A%A8%E5%81%A5%E8%BA%AB%E5%92%8C%E8%B7%91%E6%AD%A5%E5%87%8F%E8%82%A5%E6%89%93%E9%80%A0%E5%81%A5%E5%BA%B7%E7%94%9F%E6%B4%BB-%E5%BC%80%E7%BB%83%E5%90%A7/id1114387800?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/46/d6/3d/46d63d3a-18ae-943c-364a-1bd10198948e/AppIcon-0-0-1x_U007emarketing-0-5-85-220.png/512x512bb.jpg",
    "developer": "FITNESS ONLINE MChJ",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 83,
    "slug": "id1221871966",
    "name": "墨记-精美日记本·笔记本",
    "description": "【功能介绍】   「图文混排」 简单好用的图文编辑功能，写出优雅的日记  「文字排版」 对齐模式、字体样式、字体大小、字体颜色、粗体调整一应俱全，排版出你最爱的样式  「PDF导出」精美的排版导出成PDF，随时备份，更可以打印成册  「云端存储」日记采用加密传输云端存储，安全放心，更换设备也不丢失  「离线使用」没有网络也可以写日记、查看日记、修改日记，随时随地记录查看  「长图分享、PDF分享」 一键生成精美的长图，分享到微信、QQ、微博  「多种字体」 多种字体，选择你的最爱  「信纸」每篇日记添加美美的信纸背景  「日历」 精准查看每一天，不漏过每一次记录  「隐私安全」 多重密码保护，",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 116248,
    "platform": "iPhone / iPad",
    "tags": [
      "墨记",
      "笔记本"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/fd/4b/59/fd4b594d-8f8e-b725-b200-97f9523933f2/8a1797a0-02f4-4396-bb16-d552a3f15ce0_8p_1__U9996_U9875.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/71/57/38/71573896-521a-81ba-7234-3a67dd418b47/1b1a7b50-0889-4763-aabb-4cbb797e2c97_8p_2__U67e5_U770b_U65e5_U8bb0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/69/0d/bf/690dbf3f-5676-78c7-ca9d-12cd3b068b41/42e842ae-6694-4876-bb0c-531180993c1b_8p_3__U591a_U7aef_U540c_U6b65.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/1d/4f/cb/1d4fcb4c-4650-e5e1-a0a2-749c7a042a27/e1050b36-6d88-4763-9ff8-1b3aa1ef6ae6_8p_4__U65e5_U5386_U5206_U7c7b.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/7f/dc/89/7fdc89dd-27ff-43a4-2936-faafe3e68d6a/4309d209-767a-45e8-9559-d6399270c66f_8p_5__U6bcf_U65e5_U4e00_U6587.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A2%A8%E8%AE%B0-%E7%B2%BE%E7%BE%8E%E6%97%A5%E8%AE%B0%E6%9C%AC-%E7%AC%94%E8%AE%B0%E6%9C%AC/id1221871966?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/23/b2/ed/23b2ed0e-5cbb-9409-52b5-4f7e03636951/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "佳鹏 柯",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 84,
    "slug": "feenote",
    "name": "Feenote - 手写笔记,日记",
    "description": "连续9年国内排名第一的手写笔记App。Feenote自2014年上线至今已有超过800万购买用户，它可以帮助你简化工作、学习与生活，记录身边的美好事物。  [特色功能] - 支持键盘手写混合输入，更快速也更有亲切感。 - 支持原笔迹手写，内容自动保存在设备中。 - 支持语音转文字，输入更快捷。 - 灵活编辑内容，笔迹颜色随意更换。 - 在笔记中可灵活插入图片或录制音频等。 - 设定云同步，保护您的重要笔记。 - 为你的笔记加密，防止陌生人查看。 - 支持10多种字体更换，让你的笔记更美观。 - 支持iPad分屏，提高工作效率。 - 支持添加桌面小组件，让桌面更丰富。 - 支持插入表情，能表达更",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 236648,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/67/71/d5/6771d567-a9b9-0564-6e53-0bebf81d0967/0x_0ss__U00289_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/dc/44/b6/dc44b6c3-1ce5-3118-0ca5-315c19fb4cc4/d3608460-f77c-4721-9b1d-2c67e64ca8da__U989c_U82724__U7684_U526f_U672c2222.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/aa/f2/11/aaf2116e-728d-9873-7c72-42e6a4667027/8143388d-13ad-4346-8f86-04682ff0b992__U002a_U989c_U827210_5_.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9d/90/e2/9d90e2ad-b1e4-c5a2-ec86-c70d6b577a8e/dc040349-9a70-4f71-94b5-59721a495cc3__U989c_U82722__U7684_U526f_U672c22222.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/58/6d/a9/586da93f-092e-1b8f-7901-eb35eeec45e4/6c7b7b6c-206f-45bd-bbd6-c5a4bb17fd2d__U002a_U989c_U82726_2.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/feenote-%E6%89%8B%E5%86%99%E7%AC%94%E8%AE%B0-%E6%97%A5%E8%AE%B0/id822218131?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0d/91/17/0d911736-2ed9-5b7b-375c-6be5859e1ad8/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "惠明 劳",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 85,
    "slug": "id1625209452",
    "name": "人生笔记 - 用图文,视频,录音日记一生",
    "description": "「人生笔记」是一款基于时间线和日历的简约精美日记应用。它支持丰富的富文本编辑，完美融入图片、实况照片、视频和录音，让你的记录不再局限于文字。 与其他日记应用不同，人生笔记采用本地优先的数据策略，所有内容默认仅存储在你的设备上，无需联网即可使用，真正做到 \"数据完全由你掌控\"。同时提供多种备份选项，确保你的珍贵回忆永不丢失。  核心记录功能：全方位捕捉生活瞬间 1. 强大的富文本编辑器 - 多格式文本支持：标题、粗体、斜体、下划线、删除线、引用、代码块等多种文本样式 - 列表与清单：轻松创建有序列表、无序列表和可勾选的待办清单 - 自定义排版：可调整字体、字号、行间距、段间距，打造舒适的阅读写作",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 3665,
    "platform": "iPhone / iPad",
    "tags": [
      "人生笔记"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f8/4e/f6/f84ef69f-7424-61c9-74ad-bd468a418089/a802db09-c002-4ef8-ba10-52cacb921ea3_Apple_iPhone_8_Plus_Screenshot_0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/79/e1/3f/79e13f76-708a-d2a7-6985-62b57a936c8d/b2423200-4c3e-4f5a-bdd3-78f59da2143f_Apple_iPhone_8_Plus_Screenshot_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e8/c6/5b/e8c65b60-914b-3b5f-48ae-e5316983ed52/e99c99ce-f070-4b47-8092-9f6f1e6df4b3_Apple_iPhone_8_Plus_Screenshot_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a6/50/b3/a650b392-1a2a-46f9-f8db-e20fb561eb54/767f7ce9-1ac2-4868-812c-c87888181c0d_Apple_iPhone_8_Plus_Screenshot_8.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d7/ce/7f/d7ce7f53-9858-e962-7ddf-da51020f73f0/e12a7a72-fa1d-4312-a137-a694ba98bc5f_Apple_iPhone_8_Plus_Screenshot_9.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BA%BA%E7%94%9F%E7%AC%94%E8%AE%B0-%E7%94%A8%E5%9B%BE%E6%96%87-%E8%A7%86%E9%A2%91-%E5%BD%95%E9%9F%B3%E6%97%A5%E8%AE%B0%E4%B8%80%E7%94%9F/id1625209452?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/11/ae/4a/11ae4a9b-7c16-6c27-b5e1-e3623307c0c5/AppIcon-0-0-1x_U007emarketing-0-11-0-0-85-220.png/512x512bb.jpg",
    "developer": "旭 徐",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 86,
    "slug": "id1066756614",
    "name": "青橙日记-日记本·笔记本·记事本·备忘录",
    "description": "始于2013年，10年用心打磨，千万用户支持，经久不衰。\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t 青橙日记不仅专注于写日记的体验，更在用户可能忽略的日记保存上做足了功课。同时支持在线备份和离线备份两种方式。确保您的日记得到永久保存。\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t 记事，日记，笔记，备忘，便签，相册，日历，纪念日，十年今日，多功能于一身。\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t 私密，加密，安全，简约，可爱，字体，主题，信纸，搜索，标签，个性化任你选。\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t \t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t \t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t 用户评价：\t\t\t\t\t\t\t\t\t\t\t\t",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 49309,
    "platform": "iPhone / iPad",
    "tags": [
      "青橙日记",
      "日记本",
      "笔记本",
      "记事本",
      "备忘录"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4c/b3/55/4cb355a0-83d9-c791-e5b7-5f55218fffd2/ebea6f59-8943-4015-a4ba-a0bead34bfb6_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/d6/13/a0d61343-cf76-6f6a-12c6-c738a68aa29d/7ac6db7c-f278-4452-bdaa-40ea3ff67a08_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/aa/22/9d/aa229dc6-67d8-f6fc-47ce-708dee0e05c7/00aa5d43-8712-417c-9250-86fa7d4dc8ba_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/89/e3/3489e396-af12-602b-b023-34ff02533b3e/6ccfe3c4-2e06-4435-8ea9-f1ddfa90ab7f_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/60/cd/51/60cd5191-95c3-2fc7-0751-92e2d00c7ec1/7e50c2b1-1f58-42ba-a1bb-ca1d0d5d4446_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9D%92%E6%A9%99%E6%97%A5%E8%AE%B0-%E6%97%A5%E8%AE%B0%E6%9C%AC-%E7%AC%94%E8%AE%B0%E6%9C%AC-%E8%AE%B0%E4%BA%8B%E6%9C%AC-%E5%A4%87%E5%BF%98%E5%BD%95/id1066756614?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ea/8f/9f/ea8f9fb2-6c73-bfd1-8f40-a5a1864e18a2/AppIcon-1x_U007emarketing-0-7-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "明军 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 87,
    "slug": "id1155888011",
    "name": "中国搜索-新华社旗下新闻资讯搜索平台",
    "description": "中国搜索App是新华社中国搜索旗下推出的以新闻资讯阅读为主的移动端应用，拥有强大的语音搜索引擎功能。 1、精准、权威： 中国搜索APP——“权威搜索，官方新闻”。同样的新闻，不一样的解读；精准聚焦，精确推送。 2、语音识别： 强大的语音识别功能，为您提供更便捷的搜索方式，语音识别一键完成搜索需求。 3、汇聚权威新闻热搜、流媒体视频： 中央重点新闻网站权威新闻、资讯不间断更新。作为您的私人新闻顾问，为您挑选出最热真新闻，让您随时看到国内外所有大事。200家地方媒体作为数据支撑，让您的需求一站直达。 中国搜索网络主流新闻资讯类视频直击当下最新热点，让您身临其境，不错过每一个现场细节。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 86,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "资讯",
      "新闻",
      "阅读",
      "中国搜索"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/24/79/a1/2479a1ee-0cb6-05b1-a6c5-7338c65cc1c5/9a1a0d95-fd9a-4445-8c2a-536916f9d156_iOS-1242x2208-_U641c_U65b0_U95fb.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/36/aa/6d/36aa6da2-ec5f-9f51-cc5a-0a1ece3e3d7d/95357363-f41e-4383-bb6e-e81533fae70a_iOS-1242x2208-_U641c_U7f51_U7ad9.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/a1/59/6a/a1596aec-eb1b-efd7-f069-4fe59c1fed84/361971d3-fa88-45da-abd5-6cf996511def_iOS-1242x2208-_U641c_U62a5_U520a.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/60/a1/e6/60a1e688-1b06-f3a7-0c07-c6f1a137c5ca/f5b445e3-bfae-4fe9-91e2-c1c9de2f6cda_iOS-1242x2208-_U641c_U6545_U4e8b.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%B8%AD%E5%9B%BD%E6%90%9C%E7%B4%A2-%E6%96%B0%E5%8D%8E%E7%A4%BE%E6%97%97%E4%B8%8B%E6%96%B0%E9%97%BB%E8%B5%84%E8%AE%AF%E6%90%9C%E7%B4%A2%E5%B9%B3%E5%8F%B0/id1155888011?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/da/a6/3a/daa63a69-41d3-8836-261c-03b190f65c65/AppIcon-0-1x_U007emarketing-0-6-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Chinaso Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 88,
    "slug": "id1312864700",
    "name": "天九老板云",
    "description": "天九老板云  一站式企业在线服务平台，与全球创新企业共享商机。  交朋友、话商机、做生意， 超百万老板在此汇聚， 合作互补，挖掘商机，利益共享。   ——用天九老板云，生意还能这样做—— 「高端人脉」：与实力老板在线沟通，一键关注约谈，优质人脉高效打通； 「商机发布」：线上发布好商机，吸引拓展好资源，切实解决合作痛点； 「项目直播」：直播同台对话创新企业，获取全球创新企业商机，把握前沿创新企业动态； 「老板头条」：商业情报速递，行业热点追踪，实时呈现老板们都爱看的资讯；   ——用天九老板云，特色功能这样玩儿—— 担心项目不真实？顾虑合作不盈利？ 天九老板云采用「实名认证」。 信息透明，沟通安",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 986,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dd/c3/19/ddc3197c-23f0-aab2-28dd-13c8a62f9194/1-1242X2688.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2e/55/3d/2e553d6a-233e-4516-0682-fcc8afc3eab7/2-1242X2688.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ad/e1/db/ade1db07-4591-2027-b059-d3020ea9cbc5/3-1242X2688.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/38/d0/b8/38d0b84e-4557-a44a-157c-6a851801bf88/4-1242X2688.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A4%A9%E4%B9%9D%E8%80%81%E6%9D%BF%E4%BA%91/id1312864700?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b2/23/7b/b2237bda-52b8-04d1-b906-608db96d5aac/AppIcon-0-0-1x_U007ephone-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Tojoycloud Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 89,
    "slug": "id6767075757",
    "name": "少年环球视野-英语时文分级阅读点读跟读答题精讲每日更新",
    "description": "少年环球视野是专为小初高、四六级、考研、雅思、托福打造的全球素养与时文学习平台，适配全学段视野拓展、素养提升与写作素材积累需求。  平台内容聚焦环球素养通识+优质原创时文两大核心。素养内容涵盖世界人文地理、历史文化、前沿科技、国际热点等通识知识，以动画短视频、趣味课程形式呈现，通俗易懂，贴合学员认知节奏。同时依托权威外刊及主流媒体素材，持续更新适配学生的原创时文内容，涵盖科技热点、文化故事、榜样事迹、全球议题等，可直接作为语文写作、阅读理解的优质素材。  产品核心功能齐全，可点读、跟读配音、复读、双击查词、生词本等功能，提高学习效率，通过听-说-读-写-练-思，形成 “学 - 练 - 测” 闭",
    "category": "Book",
    "price": "免费",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 158,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4d/1a/13/4d1a1337-ac62-fa1f-4d51-d4adac15636f/5.5_U5907_U4efd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/77/ee/ce/77eecef3-1ed4-d54d-c6f2-753ed14c9346/5.5_U5907_U4efd_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/94/11/5f/94115fc2-52bb-2a91-2ceb-3682d0945e39/5.5_U5907_U4efd_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3c/b6/3b/3cb63b35-256e-8019-8cd8-b4dd82478c73/5.5_U5907_U4efd_3.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%91%E5%B9%B4%E7%8E%AF%E7%90%83%E8%A7%86%E9%87%8E-%E8%8B%B1%E8%AF%AD%E6%97%B6%E6%96%87%E5%88%86%E7%BA%A7%E9%98%85%E8%AF%BB%E7%82%B9%E8%AF%BB%E8%B7%9F%E8%AF%BB%E7%AD%94%E9%A2%98%E7%B2%BE%E8%AE%B2%E6%AF%8F%E6%97%A5%E6%9B%B4%E6%96%B0/id6767075757?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/04/40/65/044065a0-767a-748f-65a5-6520c8bcc548/AppIcon-0-0-1x_U007epad-0-11-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Zhengzhou Xingdu Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 90,
    "slug": "id1205952707",
    "name": "柠檬云财务",
    "description": "柠檬云财务APP是一款超600万家企业使用的专业财务记账软件  核心功能 【电脑手机同步做账】 支持电脑、手机、平板等所有设备使用，只需登录账户即可随时随地快速记账  【账簿及报表自动生成】 账簿及报表自动生成，电脑手机随时随地查看，还可一键打印及导出  【资金流水智能记账】（电脑端功能） 支持一键导入微信、支付宝及银行交易数据，并可智能生成凭证  【轻松查验发票】 扫一扫就能秒查发票真伪，更有会计分录大全，财税法规库，税率查询，增值税计算等实用工具  【发票自动生成凭证】 扫一扫发票，就可以智能生成凭证，高效工作不加班  【一键生成工资条】（电脑端功能） 支持自动计提工资并生成凭证，一键生成",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 8060,
    "platform": "iPhone / iPad",
    "tags": [
      "理财",
      "记账",
      "金融"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9a/53/22/9a53223c-389d-53ce-25b9-d02336f5c2bd/1ead5a68-85a0-4544-9ff8-559273379896_3@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0d/df/c3/0ddfc330-df0e-4ff3-c778-5ac7d9a3e7f0/e9ec309f-0571-4fb7-9367-5efac69e290b_1@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1d/aa/d0/1daad07b-61dd-c1c6-549b-4184e7cae011/ac247e30-fbbd-4626-bd07-994d0f9d3f3a_2@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9a/ff/a9/9affa974-be1d-9722-6bef-f51e2b5ff1be/c1cceb28-7dce-4f89-894e-0c1882773680_5@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7c/50/89/7c508950-6179-e158-d8cb-496202606915/75d30d4b-b44d-4ce2-a1ce-1e170ba666a1_4@1x.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9F%A0%E6%AA%AC%E4%BA%91%E8%B4%A2%E5%8A%A1/id1205952707?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7f/af/2f/7faf2f69-9785-7450-821a-1ad254855093/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Yicai Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 91,
    "slug": "workday",
    "name": "\"Workday\"",
    "description": "Workday 应用可以让您随时随地通过移动设备来安全地访问您的 Workday 应用程序。   作为员工，通过使用简单流畅的界面，您可以实现： • 快速查看薪资、查看或申请短期休假、工作打卡、提交工时表以及提交费用报告。  • 接收关于考勤、重要更新以及审批的推送通知、警报和提醒。使用 Workday 应用立即执行操作。 • 浏览公司名录、安全地查看同事的个人资料、提供反馈以及随时随地参加学习课程。  作为经理，无论身处何处，您都可以实现： • 轻松批准员工申请。 • 查看您的团队或团队成员个人的相关资料，立即执行与您的角色相关的操作，例如：执行职务变更、进行薪酬变更或提供绩效反馈。  • ",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 25438,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/8e/12/528e128a-499a-09c3-4895-50e724e2654b/1_iphone_6.5-inch_1242x2688_Home.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9d/33/49/9d334994-935a-5002-d811-fc17980d3053/2_iphone_6.5-inch_1242x2688_TimeTracking.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5b/a8/f2/5ba8f200-f17d-f6b1-0686-905f12b56f9f/3_iphone_6.5-inch_1242x2688_Chat.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bf/04/e0/bf04e042-e8c6-9bf3-606f-c1a4a6e9e61d/4_iphone_6.5-inch_1242x2688_BenefitsPay.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3f/26/dc/3f26dcaa-bb75-c516-d925-e4a6a8379c7a/5_iphone_6.5-inch_1242x2688_Expenses.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/workday/id316800034?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/18/62/16/186216d7-d2e9-ca5d-cceb-5c0afcb6f674/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Workday, Inc",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 92,
    "slug": "dailybill",
    "name": "DailyBill-精致优雅的随手记账工具",
    "description": "DailyBill 是一款简洁优雅的理财记帐应用。只需下拉，点击等几个简单的动作，它就能轻松为您整理好每日的开销，让您对自己的个人财务和收支情况有更详细的了解，让您的消费变得更聪明。 整个记账app操作精致伴随动效及音效。如果您喜欢极简模式可以在设置中心随心关闭或打开。  重点是：我们绝对不会搜集您的私人信息，也不会做与记账无关的功能。  记账不止是记录个数字，同时还可以拍摄定格的瞬间，写下美好的事物。 图表的展示不仅可以按 日/月/年 时间段统计，还可以自定义任意时间。 分类预算让你更好的控制自己的消费情况，做到心中有数。  ••• 主要功能 ••• ○ 完美支持云同步和云备份 ○ 预算设置",
    "category": "Finance",
    "price": "免费",
    "originalPrice": "¥18.00",
    "rating": 4.6,
    "reviewCount": 1236,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/f2/f0/ee/f2f0eeaf-a2e2-b9c1-08ef-c8faf7eb9991/c8e856bd-aef8-4a03-9d34-308e6d4b16ac_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/30/9b/4c/309b4c60-5720-caf0-f813-1188c9d5e8ea/0255dcb7-1fee-4ae8-82e3-7afa224bb684_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/bc/78/84/bc7884a5-5087-2ba2-1503-9913c6b325e9/a129b13a-b257-442e-a426-bdc67605c9e5_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/be/70/d0/be70d008-1ab1-7a68-591a-e217830a3af1/3918e0fe-ae0a-4cfb-a7eb-a1fc53809154_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/6f/48/64/6f48648d-28dc-ff76-d758-1ba58fc0b033/6d2288e4-01c0-405e-a1f8-5f8f772f117b_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/dailybill-%E7%B2%BE%E8%87%B4%E4%BC%98%E9%9B%85%E7%9A%84%E9%9A%8F%E6%89%8B%E8%AE%B0%E8%B4%A6%E5%B7%A5%E5%85%B7/id1378858306?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/c2/e6/bd/c2e6bdab-dfd1-e919-b5c2-9f0148a8cbe7/AppIcon-0-1x_U007emarketing-0-7-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "坚涛 陈",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 93,
    "slug": "id1662298467",
    "name": "来记账本-养成财务管理好习惯",
    "description": "「来记账本」是一款完全根据个人定制的资产管理记账App，无广告！无社区！无理财！ 每天下班后回家后，整理一天的资产开支、收入情况，记录到来记账本App  【丰富的功能】 ①基础记账功能，支出、收入、转账，还支持退款，单笔可操作多个退款，支持关联图片 ②内置丰富的收支分类，什么？不够你用？没关系！你完全可以自定义想要的分类！我们会定期更新自定义图库！ ③超级强大的统计功能，针对账单支持年、季、月、周、日不同维度的统计，自由度相当高！ ④配合强大的基础统计功能，从而展示完美的统计图表，一目了然！ ⑤支持几乎所有类型的资产管理方式，现金账户、信用账户、充值账户、投资账户、债务，悄悄告诉你，输入股票、",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 44,
    "platform": "iPhone / iPad",
    "tags": [
      "理财",
      "记账",
      "金融",
      "来记账本"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/16/42/1f/16421f86-3423-2b78-8bd3-ecf9ed36f6f2/650f8c1d-bc94-4803-9f43-0ce1c3f43625_5.5_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/b4/71/ca/b471caf8-05c3-32cd-a4fc-3505d4e3166f/b2a27010-3a00-443a-8a2f-1b0bb703c4a5_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/2f/eb/57/2feb574c-8536-3ddb-2461-aae1fcc2cf94/e70467ff-27b7-407d-a3bc-9e2c26429057_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/9f/97/cb/9f97cb8f-aafb-35df-f2e0-b19eab0c3af6/6f247c7d-4834-45cd-9fd1-1cb41d8f58f7_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/f3/b5/68/f3b568ce-8e9b-b2b6-0c38-6e032c28dcd8/0ab49ab9-1bcf-48a2-bf58-b5df1c07f728_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9D%A5%E8%AE%B0%E8%B4%A6%E6%9C%AC-%E5%85%BB%E6%88%90%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86%E5%A5%BD%E4%B9%A0%E6%83%AF/id1662298467?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/64/4d/3a/644d3ab3-064a-aaf1-ecef-1edf6520811c/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "百强 陈",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 94,
    "slug": "id1172161344",
    "name": "启航教育-专注考研辅导28年",
    "description": "启航教育致力于为大学生群体提供个性化、互动化、智能化的在线学习体验。  启航教育APP 全新界面：主流的视觉界面，人性的用户体验，完善的功能体系。 海量课程：海量的学习资源，高清的学习课程，智能的分类讲解。 高清课件：高清的视频课件，稳定的教学网课，完善的配套服务。 高效备考：科学的学习计划，灵活的学习时间，系统的规划指导。  【产品服务】 启航教育提供高质量录播课、直播课、一对一、面授等学习资源，辅以由专业化、高学历的教辅团队提供的规划咨询、班级督学、知识答疑、阶段测评、作业批改等周边服务，利用一站式解决方案帮助学员完成学习目标。 【发展历程】 启航教育，成立于1998年，是国内从事考研培训",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.9,
    "reviewCount": 5722,
    "platform": "iPhone / iPad",
    "tags": [
      "学习",
      "教育",
      "知识",
      "启航教育"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cf/4e/a4/cf4ea4c6-1def-6d20-0615-a64c9bc47b4c/_U56fe_U4e001242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f6/af/b1/f6afb1cb-cc28-6076-d930-4e623f1ea03b/_U65b0_U5efa_U9879_U76ee777.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ae/c3/53/aec3530d-5436-79b6-21ff-65b1d82651b5/_U56fe_U56db1242x2208.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%90%AF%E8%88%AA%E6%95%99%E8%82%B2-%E4%B8%93%E6%B3%A8%E8%80%83%E7%A0%94%E8%BE%85%E5%AF%BC28%E5%B9%B4/id1172161344?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/03/8c/17/038c1762-3909-67e2-f9aa-04fa58733c5a/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Aiqihang Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 95,
    "slug": "mba",
    "name": "MBA智库—让管理者执行力知识得到提升的学习教育视频听书软件",
    "description": "MBA智库——管理者专业学习成长平台，创立于2006年，以让学习更有效，更便捷为经营理念，围绕内容、媒体、教育三种形态，打造职业经理人立体式生活圈，对其学习成长路径，提供全方位服务。旗下有百科、课堂、文档、资讯、培训、商学院等频道。致力于帮助企业管理者、创业者及MBA学员增强管理经营能力，提高管理经营水平。 作为专业经济管理学习成长网站，历经18年的发展，网站已拥有超过1000万+企业管理者、创业者、专家学者、MBA学生等对经济管理感兴趣、对自我职业成长有强烈需求的用户群体。  在MBA智库，你可以体验： *智库课堂：1000+职场线上课程，职场人晋升的研修院 *智库百科：43w+经济管理百科",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 11392,
    "platform": "iPhone / iPad",
    "tags": [
      "学习",
      "教育",
      "知识"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8a/85/8d/8a858d8e-7d98-a6e7-7087-35ad93e5817e/b0f419fd-98d4-4bc6-ada2-74c9a76494f5_1242-2208-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/93/79/31/937931ec-ad88-feb0-e167-feb7acae6b33/08c29931-e945-4fea-9598-69216d7afe65_1242-2208-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/05/21/90/05219076-f47a-d507-f8bd-dc5a5d4978d7/a6e9864b-1073-4789-a9a5-391358be87fb_1242-2208-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/70/b9/47/70b947ec-e8c8-5649-ce12-14396b1afca0/85e00a6d-c682-4b55-9a01-04a1b66ce68f_1242-2208-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/73/85/1a/73851a07-cad7-622a-0336-39f2d2a6b328/211cbecf-5609-4e4d-9792-59d25efd9663_1242-2208-3.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/mba%E6%99%BA%E5%BA%93-%E8%AE%A9%E7%AE%A1%E7%90%86%E8%80%85%E6%89%A7%E8%A1%8C%E5%8A%9B%E7%9F%A5%E8%AF%86%E5%BE%97%E5%88%B0%E6%8F%90%E5%8D%87%E7%9A%84%E5%AD%A6%E4%B9%A0%E6%95%99%E8%82%B2%E8%A7%86%E9%A2%91%E5%90%AC%E4%B9%A6%E8%BD%AF%E4%BB%B6/id908915361?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/34/2b/64/342b64fa-1102-0a27-f327-8abc2b3f012c/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "mbalib",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 96,
    "slug": "id591578609",
    "name": "高顿-成就年轻梦想",
    "description": "高顿教育—成就年轻梦想 提供专业教育、职业考试培训、职业技能培训等，多元化的学习服务和全周期的人才服务  内容覆盖： 【国内财会证书培训】初级会计职称考试，中级会计职称考试，注册会计师，注册税务师，管理会计师 【国际财会证书培训】ACCA，CMA，USCPA 【金融证书培训】CFA，FRM，证券从业资格考试，基金从业，期货从业，银行从业，中级经济师 【考研/公考培训】考研，公务员 【职业能力培训】薪酬管理，PMP，心理咨询师，一级建造师 【语言能力培训】能力英语，托福，雅思，日语，韩语，法语，德语  功能特点： 1.直播课堂：专业的名师大咖给你更高效的考试辅导和财经热点解读 2.题库：海量题库",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 8375,
    "platform": "iPhone / iPad",
    "tags": [
      "高顿"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0f/ce/e3/0fcee3ce-b316-4f24-65ba-d295c17f17a2/17312868-5f82-4ee9-a3fd-868bb51e55ca_1242_U002a2208_Uff082_Uff09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/36/29/61/3629617a-de9b-8147-05ba-fb2c03648705/7d3fa9c3-f79b-4e5b-bcd2-e21f9e018aee_1242_U002a2208_Uff084_Uff09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/53/21/97/532197d1-3155-a487-187d-c3a85f41339c/1069b0a3-fd59-49d4-a2b2-3cb27d60b0f5_1242_U002a2208_Uff085_Uff09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5c/12/78/5c127873-b7e8-0c69-a68f-d99d33f4d1a4/aeeda7b6-fabf-4dd2-b85b-15e563c5e4a7_1242_U002a2208_Uff087_Uff09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/11/9a/81/119a81c1-ee8f-894a-c82b-a8b80ed90ad8/ba02effc-a8f6-4882-90ef-529c9ff9cf46_1242_U002a2208_Uff086_Uff09.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%AB%98%E9%A1%BF-%E6%88%90%E5%B0%B1%E5%B9%B4%E8%BD%BB%E6%A2%A6%E6%83%B3/id591578609?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/de/3e/61/de3e618e-065c-3961-ef8f-a130a518e448/AppIcon-1x_U007epad-0-1-0-85-220-0.jpeg/512x512bb.jpg",
    "developer": "Shanghai Golden Education Technology Co., Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 97,
    "slug": "edjing-mix-dj",
    "name": "Edjing Mix: DJ打碟混音器",
    "description": "想成为嗨翻全场的DJ大师吗？edjing Mix 能将你的设备瞬间变为专业DJ调音台。轻松玩转数百万首曲目，创作惊艳的混音作品，点燃派对气氛！  无论你是经验丰富的高手，还是刚刚起步的新手，edjing Mix 都能满足你创作超凡混音的一切所需。准备好释放你内心的DJ之魂吧！  爱上它的理由： • 海量曲库：无缝访问 Beatport、SoundCloud Go+、iTunes 等平台的数百万首歌曲！ • 即时Remix：超过20种专业DJ效果，让你的混音更具创意。 • 深度玩法：支持采样器和外部硬件集成，像专业人士一样搓盘。  核心功能： • 自动BPM检测：精准匹配歌曲节奏，实现完美无缝的",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 45538,
    "platform": "iPhone / iPad",
    "tags": [
      "Mix:"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d1/17/85/d1178533-db54-d5f7-b95d-bd0de61f451a/zh-Hans_iphone69_01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9c/15/a4/9c15a43d-0602-4e63-309d-5a7047d53831/zh-Hans_iphone69_02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/51/4c/ac/514cac6c-31f9-6b46-8d56-38845dea6729/zh-Hans_iphone69_03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1f/ef/5b/1fef5b08-9a9a-e3d0-fa9c-cf8286561b14/zh-Hans_iphone69_04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c8/73/f9/c873f963-c963-6d0b-2021-060577e1bcc4/zh-Hans_iphone69_05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/edjing-mix-dj%E6%89%93%E7%A2%9F%E6%B7%B7%E9%9F%B3%E5%99%A8/id493226494?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c2/4b/ab/c24babc9-ae76-4d33-e5c1-adab8fc7e20e/AppIcon-0-0-1x_U007emarketing-0-7-0-0-85-220.png/512x512bb.jpg",
    "developer": "MWM",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 98,
    "slug": "id6774826335",
    "name": "简约音乐播放器-纯净本地音乐播放器无损高音质简音乐音频播放器",
    "description": "[简约音乐播放器] - 你的全能本地音乐伴侣，开启纯净高音质聆听之旅。 ※ 全格式支持，无损播放 • 无论 MP3、AAC 等常用格式,还是 DSD (DFF/DSF)、FLAC、WAV 等高解析度音频，，均可完美解码，呈现原始音质。 ※ 多样化导入，轻松管理 • 无需数据线？没问题！支持 Wi-Fi 传输、隔空投送、本地音频文件、USB 数据线等多种便捷方式，轻松将电脑或其它设备的音乐导入 App。 ※ 丰富音效，精准调控 • 提供环绕、重低音、蝰蛇、人声增强、黑胶模拟等多款专业音效，针对不同曲风和个人偏好自由调节，随心切换，打造专属听感。 ※ 简洁界面，专注体验 • 告别广告与冗余功能，极",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.5,
    "reviewCount": 2,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4f/e3/4c/4fe34c3a-3671-6b8a-3c80-00b7cd6c0768/1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/36/ba/cf/36bacf0e-3a17-3bb9-3686-a18d8316b811/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/54/89/71/5489714e-ef10-648a-85fd-f3e43153d7b5/3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6f/50/a8/6f50a807-26d3-f4e0-cf8b-67586e8ac078/4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%AE%80%E7%BA%A6%E9%9F%B3%E4%B9%90%E6%92%AD%E6%94%BE%E5%99%A8-%E7%BA%AF%E5%87%80%E6%9C%AC%E5%9C%B0%E9%9F%B3%E4%B9%90%E6%92%AD%E6%94%BE%E5%99%A8%E6%97%A0%E6%8D%9F%E9%AB%98%E9%9F%B3%E8%B4%A8%E7%AE%80%E9%9F%B3%E4%B9%90%E9%9F%B3%E9%A2%91%E6%92%AD%E6%94%BE%E5%99%A8/id6774826335?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/66/ae/0b/66ae0bc5-6530-398a-4499-a68d45235091/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "凤梅 邹",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 99,
    "slug": "id1339124759",
    "name": "音频剪辑 – 手机铃声制作&mp3音乐剪辑",
    "description": "想制作属于自己独特炫酷的苹果手机铃声吗？或者有时会想把多首歌曲拼接起来当串烧，合并成自己想要的音乐？还是想知道不同歌曲混音后效果？ 音乐剪辑（幂果）是一款操作方便的音乐mp3剪切合并混音工具。简单出色，功能实用！不管你是专业音乐人还是音乐小白，都能轻松玩转。  功能特点： 1、专业的铃声剪辑：可自由剪辑，已为您设定铃声最大时长为40s（符合手机铃声特点）！ 2、简单的音乐拼接：歌曲剪辑拼接为一体，串烧喜欢的歌曲吧！ 3、独特的混音合成：随意剪辑两首曲子，混合一起播放，可以感受不一样的音乐效果！  订阅说明： - 订阅VIP后，您可以无限制使用所有的功能 - 订阅提供4个时间段的VIP服务，包括",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 9801,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "音频剪辑",
      "–"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/29/49/11/29491182-5df7-ad1e-c9b0-ac2a24f48a2e/1e304ac9-b23f-4e72-95d7-932218b86dd7_5.5_U82f1_U5bf81_cn.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/3f/13/3a/3f133a57-559b-71d3-17f5-f735b3e3d016/d917d6b6-78fc-4dbc-b995-dfbb45058b10_5.5_U82f1_U5bf82_cn.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/08/aa/e8/08aae87f-0536-f70e-2305-f48103fe08ec/13ed63c2-0e3c-4332-95cd-195f01145a81_5.5_U82f1_U5bf83_cn.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/0a/70/a4/0a70a4c4-54e0-8acc-e3ef-8b5b8b46b6c6/294c541f-8023-449d-8c07-5a02b47dd8df_5.5_U82f1_U5bf84_cn.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/58/18/0a/58180a1a-3f35-a19a-0309-a95f7a7c9c29/f0e65d15-4c0b-46d3-8286-20c61ba8e2ca_5.5_U82f1_U5bf85_cn.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9F%B3%E9%A2%91%E5%89%AA%E8%BE%91-%E6%89%8B%E6%9C%BA%E9%93%83%E5%A3%B0%E5%88%B6%E4%BD%9C-mp3%E9%9F%B3%E4%B9%90%E5%89%AA%E8%BE%91/id1339124759?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c4/de/a5/c4dea5d9-c978-d542-17c4-6a31f84b5634/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Wuhan Net Power Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 100,
    "slug": "groovepad",
    "name": "Groovepad - 用于创建电子音乐的移动应用",
    "description": "Groovepad助你成为DJ！创作律动旋律，轻轻松松让音乐梦想变为现实！  Groovepad是一个简单易用的音乐工作坊，一定能最大限度地激发您的艺术潜力。其卓越的功能包括： - 庞大的资料库中充满了独特而奇妙的乐曲，您可以搜索并选择喜欢的乐曲作为起点。流行的体裁包括嘻哈、电子舞曲、浩室音乐、杜波斯特泊、鼓和贝司、电子乐等等 - 释放您内心的DJ：用Live Loops打造一流的音乐，将各种声音完美融合 - 借助一些精彩的FX特效，例如过滤、翻边、混响和延迟，您可以让派对重新注入活力，一切只靠音乐就可以 - 分享和启迪：分享您的作品，用您的DJ才华给亲朋好友带去启发和惊叹  用Groovep",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 4688,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2f/17/ee/2f17ee63-e230-6582-5fa6-c17579a784f1/iphoneX_Chinese__U0028Simplified_U0029_01@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fe/46/d9/fe46d91c-8a5d-06cb-24cc-21a0a1452ed8/iphoneX_Chinese__U0028Simplified_U0029_02@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f2/9e/03/f29e0313-5593-fcc1-3514-eab5a3690c54/iphoneX_Chinese__U0028Simplified_U0029_03@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/be/8f/9d/be8f9de5-3d3c-4c6a-1b3d-7a448cf3e865/iphoneX_Chinese__U0028Simplified_U0029_04@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/0b/1b/5e0b1b35-937c-a206-c2eb-02dd6e5839ef/iphoneX_Chinese__U0028Simplified_U0029_05@3x.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/groovepad-%E7%94%A8%E4%BA%8E%E5%88%9B%E5%BB%BA%E7%94%B5%E5%AD%90%E9%9F%B3%E4%B9%90%E7%9A%84%E7%A7%BB%E5%8A%A8%E5%BA%94%E7%94%A8/id1454398991?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5b/0f/29/5b0f29ec-8fc3-9b84-2e82-00fe4f7110e5/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
    "developer": "Easybrain Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 101,
    "slug": "titack",
    "name": "TiTack国际版 : 海外短视频剪辑外国图片随心编辑助手",
    "description": "This is a multifunctional material editing software that integrates image editing, video editing, sound effects, image information viewing, and ISBN generation. Supports various editing functions such as cropping, filtering, texture mapping, and speed adjustment, making it easy for you to use. Fun v",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 3773,
    "platform": "iPhone / iPad",
    "tags": [
      ":"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0c/41/46/0c414661-70b2-3b62-53ec-985892c575ab/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/54/51/63/545163b8-db05-4f85-19c3-0bf8c07a7b5b/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d6/71/b9/d671b91d-9508-d045-e9fb-54d83bb03928/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/60/bf/b9/60bfb995-6be0-792a-cbfd-91d9723c7211/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d2/cb/a9/d2cba974-52e6-a7a5-8791-b0ff955ca7d0/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/titack%E5%9B%BD%E9%99%85%E7%89%88-%E6%B5%B7%E5%A4%96%E7%9F%AD%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91%E5%A4%96%E5%9B%BD%E5%9B%BE%E7%89%87%E9%9A%8F%E5%BF%83%E7%BC%96%E8%BE%91%E5%8A%A9%E6%89%8B/id6754385831?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a3/b9/de/a3b9deab-27ac-874a-4ac8-63316da6366c/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
    "developer": "特 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 102,
    "slug": "id1458061021",
    "name": "视频剪辑精灵 - 证件照换底色&视频剪辑编辑vlog制作",
    "description": "视频剪辑精灵，为手机用户量身打造，只需要一台手机，人人都可以是视频剪辑大师，海量电影级主题模板任您挑，视频剪辑裁剪、音乐剪辑、vlog视频制作更简单，更有范！ 视频剪辑精灵，一款专业手机视频剪辑工具，注于视频剪辑、视频编辑、视频制作、视频美化领域，可以为您的视频添加滤镜、特效、字幕、配音，音乐，更有超多效果等你创造，让您掌上就做自己生活的“导演”。视频剪辑精灵还让视频变得更美更有趣，帮助你在手机上制作VLOG视频，还可以制作个大视频网站短视频，助你快速上热门。更支持音频剪辑，让你轻松设置自己的专属铃声。 [功能介绍] *新增证照换底功能：一键换底换背景，智能美颜，免费制作，轻松制定属于自己的证",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 14072,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f8/7d/f2/f87df227-7eac-0006-4d67-c0f53a31acc2/1242_2688-01__U00281_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/99/cf/42/99cf4237-b8af-8c0a-6346-04cdace5217d/1242_2688-02__U00281_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ec/ae/03/ecae03bc-121c-d4b7-b853-11ffa601eaaa/1242_2688-04__U00281_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3c/7f/8d/3c7f8dc3-5892-7f13-5fbf-da2db975a5cf/1242_2688-03__U00281_U0029.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91%E7%B2%BE%E7%81%B5-%E8%AF%81%E4%BB%B6%E7%85%A7%E6%8D%A2%E5%BA%95%E8%89%B2-%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91%E7%BC%96%E8%BE%91vlog%E5%88%B6%E4%BD%9C/id1458061021?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/95/5c/05/955c050f-d064-2eb3-0ff7-c198d2bdf4f5/AppIcon-0-0-1x_U007emarketing-0-11-0-0-85-220.png/512x512bb.jpg",
    "developer": "Changsha Fugui Bamboo Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 103,
    "slug": "id1522859632",
    "name": "视频编辑精灵—视频剪辑&AI成片&全能视频神器",
    "description": "视频制作，是专业为爱剪辑之人打造的视频剪辑软件，专注于视频剪辑，视频编辑，抖音剪辑等领域，用户能够在视频剪辑精灵里快速剪辑，分割视频，也可以进行配音，添加字幕，音频剪辑等，帮助您快速剪辑出你受喜欢的，受欢迎的热门视频。甚至你是剪辑小白还是大佬，都能在爱剪辑大师中找到对剪辑的热情。  功能概要： 1.不同的剪辑功能：视频剪辑精灵提供了全面剪辑功能，关键帧动画，剪切功能，分割，变速等，多样的功能总有一件满足你的要求。  2.优秀的音频服务：视频剪辑精灵完全提供了丰富的剪辑功能，对于音频剪辑也很容易理解，为了让用户能够让视频更加丰富，我们提供了背景音乐添加等功能，让用户的视频更加绘声绘色。  功能介",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 901,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/a2/62/d8/a262d8e1-c5c5-fd8d-c07b-37e43d01d89d/729c7ad0-85bd-4e49-9abf-43abc14a1f00_1242_2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/11/9d/37/119d37b8-a27e-50bd-efe6-b103fdd5dd7b/717f03df-0dbb-4ebe-aea3-6aae70c1d396_1242_2208-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/5f/ac/32/5fac3239-f456-454f-d4cd-c802e41dd36e/70183135-7419-4105-8787-6cce304ed851_1242_2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/7e/9d/d6/7e9dd69a-b921-b8a0-ad53-e4db5b2642ab/2c2e98e1-4d23-4264-9a26-47e61cf1b994_1242_2208-5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/69/2f/ff/692fff69-8b2c-3199-9f8e-98d668369a74/4e99497c-99b8-4e54-b024-d726445a7e14_1242_2208-4.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%86%E9%A2%91%E7%BC%96%E8%BE%91%E7%B2%BE%E7%81%B5-%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91-ai%E6%88%90%E7%89%87-%E5%85%A8%E8%83%BD%E8%A7%86%E9%A2%91%E7%A5%9E%E5%99%A8/id1522859632?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a3/e0/8d/a3e08d67-51a9-0d12-682e-b504f0c118a2/AppIcon-0-0-1x_U007emarketing-0-6-0-0-85-220.png/512x512bb.jpg",
    "developer": "Changsha Years Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 104,
    "slug": "id655516874",
    "name": "去哪儿旅行Pro-订旅游行程，特价酒店机票火车票轻松订",
    "description": "去哪儿旅行Pro—总有你要的低价！  去哪儿旅行APP可实时搜索约9000家旅游代理商网站，搜索范围覆盖全球范围内超过68万条国内及国际航线，超过580家航空公司，其中，与国内外超过100家航空公司进行了深度合作。平台的搜索范围还覆盖了全球范围内超过约147万家酒店、120万余条度假线路、1万个旅游景点。  通过移动客户端的全平台覆盖，去哪儿旅行提供吃住行游购娱一站式解决方案，随时随地为旅行者提供国内外机票、酒店、度假、门票、租车、接送机、火车票、汽车票和团购等旅行信息的深度搜索和预订。超过80%的低价占比和全面丰富的旅行产品，帮助旅行者找到性价比高的产品和优质的信息，聪明地安排旅行。  主要",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 4928,
    "platform": "iPhone / iPad",
    "tags": [
      "旅游",
      "出行",
      "导航"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/58/f0/91/58f09135-dac1-993f-be27-70102e504c41/f353d477-f11d-49bf-847d-a9bb1383a3f4_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e8/52/08/e8520827-e28f-0712-d734-481d3eb6c794/55cf3ad1-6152-4cb3-b2d6-3c5071b613d7_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7c/b5/41/7cb5419a-bc90-30bd-d93f-b2c7df35a25a/bd519db8-9e94-4c16-9861-b38d37e0f001_5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e4/51/c5/e451c5a1-0db6-7e99-29c8-59ee454e75b5/67710b3a-eb05-483c-be04-93e8bcc04d7a_5_U5907_U4efd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/41/48/8f4148d1-1bd6-3544-c349-032c3cbbcaf3/eea04896-aa78-4211-9ea9-35003acbbf8b_6.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8E%BB%E5%93%AA%E5%84%BF%E6%97%85%E8%A1%8Cpro-%E8%AE%A2%E6%97%85%E6%B8%B8%E8%A1%8C%E7%A8%8B-%E7%89%B9%E4%BB%B7%E9%85%92%E5%BA%97%E6%9C%BA%E7%A5%A8%E7%81%AB%E8%BD%A6%E7%A5%A8%E8%BD%BB%E6%9D%BE%E8%AE%A2/id655516874?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/80/5b/e8/805be87c-5233-b2cd-927a-1084e28ce5c4/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Beijing Qunar Information Technology Company Limit",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 105,
    "slug": "gps",
    "name": "GPS状态",
    "description": "此小工具包含以下功能： - 3D地球以及街景地图（包含国内以及国外几十个国家） - GPS定位 - 多种卫星的轨道以及实时位置3D展示（包括GPS卫星、北斗卫星） - 速度计 - 语音播报速度 - 指南针 - 水平仪 - 加速度测量 - 海拔高度 - 手机姿态 - 可以猜测所在楼层，当然只是个游戏，如果猜的差不多，别忘记给个好评哦！ - 可以记录您的运动轨迹 - 运动轨迹会自动保存到云端（需联网） - 可以与朋友分享您的运动轨迹（支持新浪微博、腾讯微博、微信等社交平台） - 可以分享自己的位置给好友 - 可以拍照分享照片给自己的好友 - 应用在记录运动轨迹的时候可以切换到后台，不影响其他应用的",
    "category": "Navigation",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 4912,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/c0/38/7b/c0387bc1-7d60-1f7e-c7f8-c61eff110fca/34b574af-1c05-467a-ae06-90bbac0fe336_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/d8/44/de/d844def6-cdd8-f80c-9a18-af037d57c6f0/1ce33f70-00a2-42e4-b202-d78cd66b9429_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/34/c1/32/34c13250-9ba3-10ae-66c1-922dc4e28bd8/4dbcc968-edd6-4ee2-af27-30f9839f032e_6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/a8/9c/13/a89c13be-d43d-2e7b-6155-b23c5e4b4e82/99ffea36-f1e7-4f0b-8c34-348928582d3c_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/5e/c2/93/5ec2932c-b9b7-bda4-d0ec-6d9b1c8803b3/cb44ed27-1bf6-4c8a-b292-d05a708f8c2d_7.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/gps%E7%8A%B6%E6%80%81/id831152887?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/d4/c2/82/d4c28219-2e51-b7a6-ac67-dd6935302e1a/AppIcon-2-0-0-1x_U007emarketing-0-0-0-8-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Beijing Zhiyue Information Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 106,
    "slug": "id6739420101",
    "name": "维斗实况地图-北斗卫星5G导航",
    "description": "维斗实况地图，集高清卫星影像、北斗智能导航、专业钓点信息、便捷停车查找和精准天气预报于一身，为您提供全方位、实时贴心的位置服务。  核心功能亮点： 1、超清卫星地图，俯瞰城市脉络： ·提供高清卫星地图视图，清晰呈现街道、建筑、绿地等地形细节。 ·多图层切换，轻松掌握城市街景全貌，规划行程更直观。 2、智能北斗导航，规划最优路线： ·依托北斗卫星导航系统 ，提供精准、可靠的定位与路线规划。 ·灵活路线选择：根据实时路况、距离、偏好（如拥堵）智能推荐多条路径。 ·全程语音导航：清晰播报指引，解放双手，驾驶更安全便捷。 3、一键探索周边钓点，垂钓爱好者的福音！ ·一键获取您当前位置周边的所有热门钓点",
    "category": "Navigation",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 6831,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b4/4d/3e/b44d3e1e-2525-a949-5a2d-58334a6092ce/7.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ab/cc/57/abcc5715-b74d-5650-451f-ec157ee5f948/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/0a/36/890a3698-b400-3f12-1360-e9f7f917b935/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d0/db/e1/d0dbe103-5f2d-559b-7aad-b3c56bfba706/6.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/58/a5/7b/58a57b9f-5a74-d90b-d5f4-6fe91879ef7b/4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BB%B4%E6%96%97%E5%AE%9E%E5%86%B5%E5%9C%B0%E5%9B%BE-%E5%8C%97%E6%96%97%E5%8D%AB%E6%98%9F5g%E5%AF%BC%E8%88%AA/id6739420101?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/08/69/59/08695953-a67f-b1f3-b866-936306a92aa2/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Jishu Network Technology Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 107,
    "slug": "id1265404088",
    "name": "极简时钟",
    "description": "极简时钟 Zen Flip Clock  一款多主题的极简时钟与专注计时工具，让时间更清晰、更有节奏。  支持全屏时钟显示，适用于学习、办公、桌面展示等多种场景。打开即可使用，专注每一刻。  为什么选择极简时钟  不只是一个时钟，更是你的时间管理工具。从专注学习到日常生活记录，帮助你更高效地使用时间。  核心功能  多主题极简时钟 提供多种风格时钟主题，包括翻页、数字和极简设计。适合作为桌面时钟或全屏时钟使用。  番茄钟 内置番茄工作法，帮助提升专注效率。  正计时 适用于运动、冥想和日常计时。  整点报时 支持自定义提醒，建立规律作息。  数据统计 记录专注时间与使用情况，帮助你了解时间分配",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 15965,
    "platform": "iPhone / iPad",
    "tags": [
      "极简时钟"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d0/58/ff/d058ff86-b03a-ce92-515c-253024d8d9f2/79465cf7-f125-46b5-97bd-524ee4a6d108_iPhone6.5-_U65b0_U98ce_U683c-_U7b80_U4e2d.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/21/a5/b8/21a5b85f-6800-d21f-529b-f3089af3ccfd/iPhone6.5-DigitalWall-zhs.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/01/fa/43/01fa43e7-235a-7cd9-36f8-071bdaa519ff/iPhone6.5-_U6781_U7b80-_U7b80_U4f53.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/74/11/8f741105-8b30-6f0e-cb4a-c5407e3b3434/06989671-da25-4a52-a345-64d387c1b830_iPhone6.5-_U8ba1_U65f6-_U7b80_U4e2d.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/92/52/4f/92524f80-3a90-e562-1eef-8901f2e22161/34c3c7a5-5991-4fff-8d34-b1e4fd84661d_iPhone6.5-_U5c0f_U7ec4_U4ef6-_U7b80_U4e2d.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9E%81%E7%AE%80%E6%97%B6%E9%92%9F/id1265404088?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/09/18/a5/0918a5f1-4f55-1f9f-1638-cbc50698a66d/zfc-glass-icon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Chaoyang Minimal Software Studio",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 108,
    "slug": "desket",
    "name": "Desket - 桌上天气日历时钟",
    "description": "让一天更加简单和智能！ Desket是一款必备的桌面应用，它结合了简洁美观的翻页时钟设计，天气、空气质量信息、D-Day倒计时、日历以及帮助专注的计时器功能。 体验Desket，感受时间管理带来的便利吧！  1. 翻页时钟  通过大数字显示的数字翻页时钟，一目了然地查看时间。支持AM/PM显示，方便区分昼夜。  2. 天气和空气质量信息  屏幕左上角显示当前位置的天气和空气状态。天气图标直观显示天气状况（晴天、多云等），还有温度和湿度信息，方便出行准备。  3. D-Day倒计时  提供D-Day功能，可以统计距离特定日期的剩余天数，轻松掌握重要日程和纪念日的时间，非常实用！  4. PM2.",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 3,
    "platform": "iPhone / iPad",
    "tags": [
      "天气",
      "时钟",
      "日历"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0f/d6/cc/0fd6cc91-4a54-fdbb-4b8f-feb86423f774/IMG_7759.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ec/86/2d/ec862d81-7ab9-ebd5-8402-1ac4a4e7846c/IMG_7760.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/2b/63/2d2b63d5-c54d-3d59-e776-da65da803790/IMG_6964.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/desket-%E6%A1%8C%E4%B8%8A%E5%A4%A9%E6%B0%94%E6%97%A5%E5%8E%86%E6%97%B6%E9%92%9F/id6474268279?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b2/79/c8/b279c88d-0817-a874-b55b-fadb72f4c2dd/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "hoon jung",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 109,
    "slug": "id434209233",
    "name": "墨迹天气-让未知可先知",
    "description": "墨迹天气，让未知可先知。 全新品牌形象，全新视觉升级，从预报天气服务，到提供智慧生活方案。助力全球用户先人一步洞悉气象变化，实现智慧决策。 稳居QuestMobile 2024年天气类赛道用户规模榜首。  【AI指数】覆盖运动、骑行、洗车、跑步场景，结合小时级天气数据与大模型，清晰展示未来24小时每个时段的适宜程度，并给出专属建议与智能提醒，为您的户外生活提供智能决策。 【大雨定点速报】提供“雨前-雨中-雨后”全周期内逐小时的决策保障。在暴雨影响的关键56小时（-8小时至+48小时），给出详细提醒和可行建议，准确指引每一步行动。 【台风实时预报】实时显示台风位置、强度与路径，整合多个预测模型，",
    "category": "Weather",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 2912382,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "天气",
      "时钟",
      "日历",
      "墨迹天气"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/da/d2/84/dad284f1-4f74-dd67-4f5d-15ca47224a4d/1242-2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f4/72/cc/f472ccaf-7589-a74a-a678-208ac9182063/1242-2208-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/41/e5/b6/41e5b64a-92e2-0256-00d4-e46791427bc3/1242-2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8b/b1/17/8bb1173a-c69b-e011-50fe-4a26f959a52a/1242-2208-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/64/33/c3/6433c3cd-5f39-e15a-9827-2fcc973e21f4/1242-2208-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A2%A8%E8%BF%B9%E5%A4%A9%E6%B0%94-%E8%AE%A9%E6%9C%AA%E7%9F%A5%E5%8F%AF%E5%85%88%E7%9F%A5/id434209233?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2f/f0/1c/2ff01c07-006b-c027-52cd-20764a8ad287/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing MojiFengyun Technology Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 110,
    "slug": "id1449972815",
    "name": "希望之村：你是希望",
    "description": "重燃生命之火，续写你的希望。你将有机会在此踏入神秘的史前世界，历经人类从原始社会迈向文明社会的史诗旅程。一时一生，游戏中的时间有它独特的流转方式，每一生与你共度的人也不尽相同，发展更长远繁荣的家族与时代也将成为你每一生的奋斗目标。  【生存挑战，智勇并存】 面对有限的时间与自然的严酷考验，你需要智勇双全，从狩猎采集到农耕养殖再到建造家园，每一次决策都是对生命力量的证明。 【自由建设，专属家园】 你可以自由规划并建设自己的家园，不断解锁海量科技，从零开始打造你的家园！这将是对你创造力与生存能力的多重考验。 【科技探索，探索奥秘】 游戏内设有海量可供解锁的科技，从基础的工具制造到高级的农业技术再到",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 35117,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/bb/9c/34bb9c81-a096-45df-7931-9052d5f4ee7a/5.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8c/92/d3/8c92d3d7-05ae-ecf5-4d75-53f00e846aae/3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b6/5c/04/b65c0479-9f02-2820-2947-ac6ab45f2c83/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7f/fe/ad/7ffead4b-d0f4-7d68-6ac1-e1acfb9bed2a/4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1f/88/c4/1f88c4f9-e3db-7f3d-3363-89b23d99704b/_U007d_U0028GSOFRDF@7AD9_U007dHGJ1O3TK.jpg11_U00281_U0029.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B8%8C%E6%9C%9B%E4%B9%8B%E6%9D%91-%E4%BD%A0%E6%98%AF%E5%B8%8C%E6%9C%9B/id1449972815?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7d/af/80/7daf8010-ec1f-04ab-7773-e51a2950c4af/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Xiamen Kaleyoubi Network Technology Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 111,
    "slug": "id1561903786",
    "name": "心动小镇",
    "description": "《心动小镇》是一款慢节奏生活模拟游戏。无论拥有什么样的爱好、个性，在这里都能随心所欲展示。现在就放松心情，在小镇悠哉度日，遇见生活的美好吧！  【游戏特色】 ▷不断尝试每一种可能 ◁ 丰富爱好，自由发展！ 钓鱼、烹饪、养猫、园艺、捕虫、观鸟…没有体力限制，也没有“今天应该做什么”；抛开束缚与规则，只关注自己的感受。  ▷认真置装每一寸空间 ◁ 装修建造，理想居所！ 从收集资源，到垒砌砖瓦；从点缀鲜花，到摆正挂画…一花一草、一砖一瓦都可以随心创造。你的每一次精心设计，都让小镇一点点更靠近你梦想中的样子。  ▷随心开启每一次快乐 ◁ 时间自由，拒绝束缚！ 心动小镇没有每日任务的束缚，也不存在每天完",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 209007,
    "platform": "iPhone / iPad",
    "tags": [
      "心动小镇"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/69/73/346973f6-d4bc-9857-6bf6-db12a9fe20df/6_U6708-_U5fc3_U52a8_U5c0f_U9547-_U4e09_U4e3d_U9e25_U8054_U52a8KV-_U82f9_U679c_U5546_U5e97_U56fe-2796x1290.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9a/da/c2/9adac2ca-b14a-9eba-56d5-196cd3c237ea/_U5bfb_U9cb8_U5b63-_U7b80_U4e2d.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3d/8d/49/3d8d4904-19db-447b-543b-c6afc298969a/_U6d77_U5e95_U5730_U56fe-_U7b80_U4e2d.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e9/80/ac/e980ac37-d29a-536f-5f5a-99b8d15b037a/1-_U88c5_U4fee_U81ea_U7531.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e1/09/02/e10902e0-30e9-64b0-e1f8-d699b2101c40/2_U751f_U6d3b_U4f53_U9a8c.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%83%E5%8A%A8%E5%B0%8F%E9%95%87/id1561903786?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/07/77/cc/0777ccff-4f60-e3ef-6c5e-f7509b64e112/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "X.D. Network Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 112,
    "slug": "id1636239131",
    "name": "解压模拟器-ASMR减压&换装改造",
    "description": "什么是沉浸式体验？ ASMR 是什么意思？下载这个游戏，你就知道啦！  你看过沉浸式视频吗？沉浸式护肤？吃播？ 沉浸式的声音会让你感到极度舒适吗？沉浸式小游戏你玩过没有！？我们针对生活中的各种各样的场景制作了这款游戏，让你在玩游戏的同时享受沉浸式体验带给你的舒适感。  晚上的派对结束后，丽莎疲惫地回到了家。她需要做一次深层的皮肤清洁和护肤。善待自己也是一个释放的过程呢！  这里有一只流浪狗，身上到处都是泥巴和寄生虫。狗需要温暖和照顾。经过彻底的身体清洁和狗毛修剪后，一只可爱的小狗狗出现了！你很高兴也放心了许多，内心充满了成就感！这款游戏也好想是个养宠物模拟器一样哦！你可以照顾各种可爱的小动物！",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.8,
    "reviewCount": 85249,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fa/ec/c0/faecc044-f21e-a7a7-e55a-edd25c701003/546a5a70-efad-475b-8e78-914a8198de5f_1242x2208_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/82/72/cd/8272cd99-610b-62a2-c264-08f3d39eb39f/1ff7134c-c55e-4b92-8485-d5049b7ebc3e_1242x2208_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/87/96/48/879648aa-c6e6-073b-49c8-96347ab08856/23f54627-33da-459b-b019-d11cd28b2b5a_1242x2208_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a5/5f/b6/a55fb666-db22-bc77-42be-7e998fc565ca/89f1db5d-d497-4088-a9fc-38bff0c0906a_1242x2208_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/86/a2/c0/86a2c0a3-1b89-289d-71aa-459d8bf3a8dc/63248635-fec8-4dc8-8c70-50adf1a79678_1242x2208_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%A3%E5%8E%8B%E6%A8%A1%E6%8B%9F%E5%99%A8-asmr%E5%87%8F%E5%8E%8B-%E6%8D%A2%E8%A3%85%E6%94%B9%E9%80%A0/id1636239131?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/89/ea/75/89ea754d-6bb9-aaf2-5e64-6f8136bfe4a6/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Xian Diankou Software Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 113,
    "slug": "id1577874288",
    "name": "梦境漂流瓶-成人树洞聊天交友倾诉社交APP",
    "description": "是否在寻找一款好用人多的漂流瓶？是否在因为没地方认识更多可爱活泼的人而发愁？是否因为满肚子的心事情感无处倾诉而烦恼？《漂流瓶》想你所想懂你所需！  单身的你，或是想寻找生命中的那个TA，或是想认识有意思的人，或是想排解漫漫长夜的空虚，无奈生活圈子太小！  在繁忙的城市里，每天都有无数的人在擦肩而过，却又没有方法彼此相识！  《漂流瓶》是一种全新的相遇方式：简单、心动、惊喜，相遇本就该如此美好......   【非自动续费VIP会员说明】 -- 订阅周期：1个月，12个月。 -- 订阅价格：1个月40元；12个月300元。 -- 付款：通过用户的iTunes账户扣款，用户确认购买后即付款。 --",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 72754,
    "platform": "iPhone / iPad",
    "tags": [
      "社交",
      "聊天",
      "社区"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a0/a9/7c/a0a97c7b-bfbe-1686-17cc-3683c9d2e47e/6ab27b35-f7b1-4152-9bd7-3900289bb355__U5546_U5e97_U56fe01_Uff081242_U002a2208_Uff09@3x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a7/a9/6a/a7a96a32-3fa3-6dcf-065a-d4676ce60094/5598a389-5f80-4faa-9504-ac24ca254291__U5546_U5e97_U56fe02_Uff081242_U002a2208_Uff09@3x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d4/76/c1/d476c1f3-9b2e-b851-36d0-7befa439b21e/26907b2b-c01c-40f6-975f-ffcc132cc25d__U5546_U5e97_U56fe03_Uff081242_U002a2208_Uff09@3x.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%A2%A6%E5%A2%83%E6%BC%82%E6%B5%81%E7%93%B6-%E6%88%90%E4%BA%BA%E6%A0%91%E6%B4%9E%E8%81%8A%E5%A4%A9%E4%BA%A4%E5%8F%8B%E5%80%BE%E8%AF%89%E7%A4%BE%E4%BA%A4app/id1577874288?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b9/cd/a0/b9cda0fb-3675-8ed9-a866-28f63f74af99/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Lingbao CoolLemon Technology Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 114,
    "slug": "id6468895305",
    "name": "知聊-一对一视频聊天",
    "description": "附近真人一对一视频聊天软件  深夜加班后想打视频？周末一个人不知道干什么？  知聊，专注附近一对一视频聊天的同城交友软件。每条消息都有人秒回，每次倾诉都有回应，告别“已读不回”的失落感。  你可能正在经历：  ▸ 加班到深夜，回到家空荡荡，想找人打视频说说话 ▸ 周末宅在家不知道干什么，或节假日一个人不想刷短视频 ▸ 刚搬到新城市谁也不认识，或出差晚上在酒店不知道找谁 ▸ 深夜翻来覆去睡不着，或心情不好想找个人视频聊聊天 ▸ 周末约不到人，想找搭子一起看电影、吃饭、徒步 ▸ 想打游戏找不到队友，或下班后想找人说说话放松一下  不管你是哪一种，知聊都能帮你快速匹配在线聊得来的真人，不冷场，聊得起",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 23198,
    "platform": "iPhone / iPad",
    "tags": [
      "知聊"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/45/d5/2d45d5e9-c6fc-9dc0-67b0-ddcdf0c5c70c/e1902b1f-4544-4cdc-8f81-de386b37e083_1242_2208_6@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1c/86/9b/1c869b28-1b31-8c61-643c-7902d52b0ba8/016f20b2-4fdc-4a1f-b0e2-dba7a0a18f01_1242_2208_5@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/66/a8/8b/66a88bc8-e320-c733-72e5-7f2898171713/ea577069-69ac-4b0c-8cd1-7c1593f36f75_1242_2208_4@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/df/40/fa/df40fa61-b1c2-8c9b-9687-c8acf6a12b60/8eec2b0c-4650-44ae-8f97-9c2461b45de5_1242_2208_3@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c8/b2/a1/c8b2a14b-454c-7708-ee80-a9e52abcbbfb/b364d809-0be1-45ee-a38b-adc71fede68a_1242_2208_2@1x.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9F%A5%E8%81%8A-%E4%B8%80%E5%AF%B9%E4%B8%80%E8%A7%86%E9%A2%91%E8%81%8A%E5%A4%A9/id6468895305?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0e/53/46/0e53460b-cd5a-7b60-9bdf-9345d7ef2be0/AppIcon-0-0-1x_U007ephone-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Zhiliao Information Technology Wuhan Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 115,
    "slug": "id1417815172",
    "name": "暮瑟-视频互动交友软件",
    "description": "暮瑟APP是一款基于智能设备的社交交友和远程控制工具APP，专注解决异地伴侣情感问题。 开启蓝牙将设备连接到我们的app应用程序,使用者可通过视频、音乐、手绘、摇一摇、游戏、远程互动等多种方式满足私密探索和愉悦需求。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 2.7,
    "reviewCount": 1603,
    "platform": "iPhone / iPad",
    "tags": [
      "暮瑟"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/90/6e/64/906e6478-c2bd-02b1-1883-2f2bd593ea56/1290_2796-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c3/f3/f6/c3f3f6c9-c33d-51b3-cd03-d9117cbc9caf/1290_2796.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9A%AE%E7%91%9F-%E8%A7%86%E9%A2%91%E4%BA%92%E5%8A%A8%E4%BA%A4%E5%8F%8B%E8%BD%AF%E4%BB%B6/id1417815172?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5a/77/07/5a7707c3-7756-05d4-5555-f163654291e1/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "涛 郑",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 116,
    "slug": "id1463260661",
    "name": "文撩-随时随地有人撩你",
    "description": "月老红线~天定姻缘~；这是一个多元化的恋爱、聊天、暧昧、交友社区，~欢迎各位小可爱的加入！ 文撩是一个暖心的年轻人聊天交友社区，各种可爱的小哥哥小姐姐等你来文聊~ 姻缘红线 恩爱双心结，姻缘一线牵。通过姻缘红线功能，每一段不期而遇，或许都是天定姻缘。开启姻缘红线，文撩将会为您牵线搭桥，促成您的美好姻缘。 假装情侣 恋爱从假装情侣开始，在文撩，每个人都可以向喜欢的小哥哥/小姐姐发起情侣申请，一起做亲密的情侣约定任务，满七天即可申请结婚，获得亲密称号等奖励~ 亲密关系 文撩支持建立各种有趣的亲密关系，男朋友/女朋友,备胎，闺蜜，秘书，女仆，爸爸等搞怪好玩的亲密关系，支持自定义关系名称，好玩不停~~",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 130861,
    "platform": "iPhone / iPad",
    "tags": [
      "文撩"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b6/5f/d2/b65fd28e-6531-8d9b-1725-ae74efa71d72/1284-12.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7e/95/ce/7e95ce5d-58d5-9bcd-b810-744fac099e2d/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/4a/bb/524abbea-ac38-7751-5696-e62801eedd52/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/13/b9/03/13b903be-52bb-8dc2-b73d-008d7d210fcb/1284-4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/76/34/dd/7634dd8b-9297-02bf-60a1-1119d7925110/1290-5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E6%92%A9-%E9%9A%8F%E6%97%B6%E9%9A%8F%E5%9C%B0%E6%9C%89%E4%BA%BA%E6%92%A9%E4%BD%A0/id1463260661?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9f/fa/86/9ffa86ed-71a0-b092-1755-c3da7def96fb/AppIcon_1-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Weinan Xinfeiyue Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 117,
    "slug": "id1462418495",
    "name": "淘券返利 - 优惠券购物比价平台",
    "description": "领取淘宝京东拼多多优惠券再下单，购物更省钱。  ●每日上新，百万张淘宝优惠券限时抢，享独家优惠 ●券额大，优惠大，各种优质商品仅售价5折就能买到 ●天猫、淘宝月销过万商品，很多都能领到优惠券  【功能亮点】 分享赚钱：高佣选品，佣金可达售价一半以上！ 9块9包邮：优质商品，低价超值，包邮还返利！  极速提现：一元提现，闪电到账，安全可靠！  【产品特色】 1.佣金比例可查，比同行多30%！ 2.提现闪电到账，无需人工审核！ 4.门槛低，佣金满一元即可提现！",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 315,
    "platform": "iPhone / iPad",
    "tags": [
      "购物",
      "比价",
      "电商",
      "淘券返利"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/23/2b/9f/232b9f86-b21d-e104-0e11-a4f4f751e7cf/15f462db-f192-4cd4-b2f0-0849256e5e3c_104465a2-8593-4a3b-95c1-363ee4f26871.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B7%98%E5%88%B8%E8%BF%94%E5%88%A9-%E4%BC%98%E6%83%A0%E5%88%B8%E8%B4%AD%E7%89%A9%E6%AF%94%E4%BB%B7%E5%B9%B3%E5%8F%B0/id1462418495?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/d9/da/37/d9da37a8-8900-5f7d-7599-15ad77029701/AppIcon-1x_U007emarketing-0-5-0-85-220.png/512x512bb.jpg",
    "developer": "Suzhou Baoruihong Trading Co. Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 118,
    "slug": "id1212182562",
    "name": "小米有品",
    "description": "小米有品是小米旗下新生活方式电商平台， 致力于成为用户追求品质生活的首选平台，小米有品坚持用小米模式做生活消费品，为用户提供高品质、高颜值、有科技感的好产品，为生活提供全场景解决方案。 【小米新品全在售】小米手机、小米电视、小米小爱、小米空调、净化器、洗衣机、平衡车、电动车、摄像头、小米电脑、路由器等全系小米商品货品充足，官方渠道，正价保真！ 【科技新品众筹尝鲜】前沿炫酷的科技智能商品精彩纷呈，大小家电、厨电、卫浴、…脑洞大开，创意无限！ 【优选科技生活好物】小小指甲刀、超软乎毛巾、透气吸汗袜、…优选日用商品，科技感好物款款贴心！ 【新人专享福利】新注册就送超值大礼包，购物直接抵现金。上小米有",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 212039,
    "platform": "iPhone / iPad",
    "tags": [
      "小米有品"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f1/11/57/f1115701-9132-5371-eae1-671d12d67378/2208_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d8/37/ff/d837ff40-43b7-e047-5e6f-b723d2e34ec3/2208_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5b/66/33/5b6633bf-64af-a7c7-4640-fd9baf8d804a/2208_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e1/27/c9/e127c97b-1670-ff0b-87dd-1c57bea5279d/2208_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bb/a6/3f/bba63f89-5a61-3b32-2986-d2120a2a9ad9/2208_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E7%B1%B3%E6%9C%89%E5%93%81/id1212182562?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/48/f4/9b/48f49b76-4e24-40a2-5dfb-8c618e4863a8/AppIcon-1x_U007emarketing-0-6-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Beijing Xiaomi Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 119,
    "slug": "id802627559",
    "name": "折买-购物省钱助手一淘返利网",
    "description": "折买Zhemai.com-专注购物省钱13年，累计为用户省钱超过100亿元的购物返利APP。   • 超高返现比例，远超同类APP  • 先领优惠券再下单，比在淘宝、京东、拼多多、抖音等平台直接买更省钱；   • 下单就拿高返利，0手续费0门槛极速提现；    • 点外卖、打车、电影票都能领红包再返现，一省到底。  1. 购物返利——持续更新淘宝、天猫、京东、拼多多、抖音、唯品会等国内优秀电商平台优惠券折扣信息，省钱如此轻松！ 2. 生活优惠——尊享外卖、电影票、打车等百余项吃喝玩乐优惠券和返利权益，省钱无处不在 3. 一键搜券——比价领优惠券更方便  复制链接，2步找到内部大额优惠券+返现 ",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 6310,
    "platform": "iPhone / iPad",
    "tags": [
      "购物",
      "比价",
      "电商",
      "折买"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6f/78/04/6f780468-74d6-f92e-ab66-3be93aa36f65/1290x2796-_U7701_U94b1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/6e/f4/526ef4e1-ac30-b9f3-4ab2-d722b7ef07ac/1290x2796-_U65b0_U4eba_U798f_U5229500_U5143.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/95/9b/1f/959b1fe4-75e1-f830-b249-925ed901a887/1290x2796-_U6700_U9ad8_U8fd4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/bf/57/89bf570b-9df6-cce8-3815-975c29959d4e/1290x2796-_U7b7e_U5230_U9886_U7ea2_U5305.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cb/a5/7c/cba57ca4-9350-1391-ac87-8d302b95fc0f/1290x2796-_U5403_U559d_U73a9_U4e50.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8A%98%E4%B9%B0-%E8%B4%AD%E7%89%A9%E7%9C%81%E9%92%B1%E5%8A%A9%E6%89%8B%E4%B8%80%E6%B7%98%E8%BF%94%E5%88%A9%E7%BD%91/id802627559?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e2/0f/1f/e20f1f56-9df9-43b8-5a84-a1dbdfcfe605/AppIcon__2024_7_4-0-0-1x_U007epad-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Chengdu Keji Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 120,
    "slug": "id1464481676",
    "name": "包小省-网购优惠券省钱神器",
    "description": "包小省APP-网购导购返利隐藏优惠券搜索工具，领券后下单在返回优惠，省钱可达90% 【购物领补贴】 通过包小省购买淘宝/天猫商品，可享受返利，极速到账，随时随到； 【商城返利】 引入了唯品会，京东等购物平台，更多返利更多优惠，等你发现； 【搜索工具】 海量优惠券，购物之前先搜券，大额优惠券随领随用，有些甚至可节省90%； 【快捷查券】 复制淘宝商品标题，链接，淘口令，打开包小省APP为您自动查找优惠信息； 【每天10点上更新】 每天人工精选百款优惠商品，专业买手为您推荐，性价比高； 【在线客服】 有问题？找人工客服！机智活泼的客服小姐姐全天在线为您服务~",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.3,
    "reviewCount": 260,
    "platform": "iPhone / iPad",
    "tags": [
      "包小省"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/e6/c9/cb/e6c9cbb5-7298-11e0-0114-321b1178ddd6/b10980c4-659f-4084-a9d0-edcf01831b82_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/56/4a/ba/564abac5-5b56-a9b5-6c13-1e14ad5e9a6a/c5c3ab79-f299-4743-9c4a-68b26f3fb22b_1242x2208bb-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/23/8a/fd/238afdee-7a16-29cc-3cc9-9f4d667df290/a3e764fb-33fb-45cb-b941-a06650cd45cb_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/c2/be/d1/c2bed18e-00bb-1f5d-44d1-6270403091aa/bef2b035-671e-48c3-87bc-c4664277f10d_1242x2208bb.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8C%85%E5%B0%8F%E7%9C%81-%E7%BD%91%E8%B4%AD%E4%BC%98%E6%83%A0%E5%88%B8%E7%9C%81%E9%92%B1%E7%A5%9E%E5%99%A8/id1464481676?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9b/b7/f2/9bb7f216-88c7-eecb-759e-6dd77bc78438/AppIcon-1x_U007emarketing-0-6-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Taizhou Clearly Understand Network Technology Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 121,
    "slug": "id1386975827",
    "name": "全能扫描王-扫描文件全能王",
    "description": "全能扫描王是一款功能强大的扫描软件，提供文档扫描、文字识别、证件扫描、创建PDF、表格提取、格式转换、拍照翻译等实用功能。利用先进的图像处理技术，自动裁边，透视矫正，批量、高效的处理各种文档，是您的工作、学习的超强帮手。   主要功能 - 快速扫描文档，自动裁边，透视矫正，提供多种滤镜。 - 高精度批量文字识别，支持手写，准确率高达95%。 - 快速创建PDF文件，提供签名、加密、水印等PDF处理工具包。 - 表格提取，精准还原表格内容，支持常规有线、无线、含单元格等复杂表格。 - 格式转换，支持转Word、Excel、PDF、PPT、TXT、图片等格式 - 证件扫描，精准切边，1:1还原到A",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 128304,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/c7/5d/0e/c75d0ea3-56cd-b24e-acab-477d4bd1d5d5/60deeaed-a7d7-40a5-b5be-86ef1b5e3235_1_U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/99/40/f0/9940f091-688b-ad6f-0970-14e7582a07f1/8d6ac301-649f-4e4a-9016-af8e191b98e8_2_U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/47/42/3f/47423f4a-e81f-b7f4-21ff-418a4b68de66/0dac654a-b027-4369-8742-44cdb1e31901_4_U00281_U0029.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%A8%E8%83%BD%E6%89%AB%E6%8F%8F%E7%8E%8B-%E6%89%AB%E6%8F%8F%E6%96%87%E4%BB%B6%E5%85%A8%E8%83%BD%E7%8E%8B/id1386975827?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/86/5c/7e/865c7e7c-961a-b0f0-d7c2-4f7108570a84/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "阳杰 刘",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 122,
    "slug": "id1435573338",
    "name": "全能图转文-OCR文字识别全能扫描王",
    "description": "《全能图转文》专业文字识别扫描工具，是“全能扫描仪”的文字识别版。继承了“全能扫描仪”的强大文件管理系统和智能自动切边优势，专业深挖文字识别的用户需求，推出以“OCR文字识别”为核心的全新APP。  ——【应用特色】—— 【全能扫描】快速扫描图片/文档/PDF/身份证/书籍等！ 【批量扫描】支持批量选图识别，批量处理简单高效！ 【精准识别】十万次识别测试，准确识别率高达99%！ 【智能分段】开启自动分段模式，识别结果智能分段！ 【识别语言】支持中英日韩等12国语言文字识别扫描！ 【文件管理】文件夹分类管理，超便捷文件增删改查！ 【PDF生成】自动切边去杂乱背景，图片转PDF导出！ 【二次编辑】",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 1438,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/28/6c/7e/286c7e55-d5fe-4147-b6cc-6b64e3d6a675/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/5c/5c/c0/5c5cc0a9-865c-ab1a-0374-ce6bfb0d78eb/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/fd/09/48/fd094846-6668-33bd-6579-f26078665509/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/a3/ed/78/a3ed78f3-ebef-96bf-be7b-5b5fce17782b/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/19/5e/96/195e96a9-9baa-a146-bff9-85d95e3b8483/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%A8%E8%83%BD%E5%9B%BE%E8%BD%AC%E6%96%87-ocr%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB%E5%85%A8%E8%83%BD%E6%89%AB%E6%8F%8F%E7%8E%8B/id1435573338?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/fe/48/97/fe48975c-c94a-643b-2bef-e86462e6c614/AppIcon-1x_U007emarketing-0-5-0-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Quentin network technology co. LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 123,
    "slug": "id1447579724",
    "name": "图片转文字-OCR文字识别扫描翻译",
    "description": "图片转文字，一款图片文字识别和翻译软件。随身拍照取字，扫描翻译器。精准的文字识别，104种语言互译，助力高效文本整理、外语学习。  ——【应用特色】—— 精准识别：高达99%以上的标准文字识别准确率。 智能分段：识别结果支持智能自动分段 全能翻译：支持104国语言翻译。 全能识别：支持中英日韩等12国语言文字识别。 便捷分享：一键复制、直接导出TXT/PDF。 便捷操作：识别结果支持拨打电话、发送邮件、访问网址、查地理位置等。  ——【联系我们】—— 如有任何问题欢迎撩骚，您的建议和反馈，是我们产品改进的巨大动力，感谢每一位使用产品支持我们的小伙伴们，我们一直在努力做到最好！联系邮箱：cxy0",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 1227,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/eb/b6/c1/ebb6c16b-ff48-90f0-4569-9090f73fecdd/mzl.cpyecgjg.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/54/87/e3/5487e3a4-2c71-e361-8751-6555dfa274bc/mzl.jdzdbbap.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/f7/c0/13/f7c013ce-bb93-01f6-d53e-630625bdc38d/mzl.zxmjchsb.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/b4/65/4d/b4654d71-4c7d-27ab-481b-65ecdb450d19/mzl.uexcmmlq.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%9B%BE%E7%89%87%E8%BD%AC%E6%96%87%E5%AD%97-ocr%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB%E6%89%AB%E6%8F%8F%E7%BF%BB%E8%AF%91/id1447579724?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/64/30/be/6430be42-2d2d-494d-9e32-ce3467d272be/AppIcon-0-1x_U007emarketing-0-0-85-220-0-5.png/512x512bb.jpg",
    "developer": "Shanghai Quentin network technology co. LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 124,
    "slug": "id1595039555",
    "name": "手机扫描王-扫描计数、智能测距、文字OCR识别、文档增强",
    "description": "本软件是一款多格式文档图片互转的全能转换器！为学习、办公等多场景提供支持。  1.扫描计数：拍摄工地建材，扫描数数，方便实用； 2.智能测距：手机变身测距仪，测直边长度，场地面积； 3.文字OCR识别：识别纸质或电子文字，支持多种语言； 4.文档增强：拍摄并扫描文档，增强纸张效果，使得不清楚，泛白的变黑的文字能够再现； 5.证件扫描：支持身份证，驾照、护照、银行卡等多种证件，扫描后生成A4纸格式，可直接打印使用； 6.格式转换：支持PDF与Word、Excel、PPT格式一键互转，同时还支持图片转化PDF，转换结果精准清晰，且质量可靠； 7外部.导入：支持外部文件导入PDF转化器APP进行文档",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2827,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/ce/70/d4/ce70d464-b62f-3179-3b39-ebd927288edf/eca7846f-0f00-4487-a2b2-b3be9959fbb1_8-4_U5907_U4efd_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/4f/8f/58/4f8f5826-34c0-8b5e-7ac8-dd4fbd1e4d4d/82c1e5e2-dca0-468f-9f0a-bfa7354af320_8-4_U5907_U4efd_15.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e7/e8/ce/e7e8ce95-e12c-7e5d-727d-dc8b43d74eb6/65de5624-37d3-49a0-8699-514dc14f6ccc_8-4_U5907_U4efd_13.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/61/d5/22/61d5227a-1501-34ff-78b4-d1e345e30ef9/dc42d2d6-81b1-4f75-ad3e-7c014765fbf1_8-4_U5907_U4efd_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/a8/39/93/a839939a-3cfa-8b0a-ebe0-efe79e0a6581/722fd51c-89e9-4793-bf68-d706fea4e9d8_8-4_U5907_U4efd_7.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%8B%E6%9C%BA%E6%89%AB%E6%8F%8F%E7%8E%8B-%E6%89%AB%E6%8F%8F%E8%AE%A1%E6%95%B0-%E6%99%BA%E8%83%BD%E6%B5%8B%E8%B7%9D-%E6%96%87%E5%AD%97ocr%E8%AF%86%E5%88%AB-%E6%96%87%E6%A1%A3%E5%A2%9E%E5%BC%BA/id1595039555?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/67/45/6a/67456a3f-ea57-e71d-658b-042d20c6d6c2/AppIcon-0-0-1x_U007emarketing-0-9-0-85-220.png/512x512bb.jpg",
    "developer": "小英 吕",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 125,
    "slug": "id388627783",
    "name": "扫描全能王-手机扫描仪 & PDF图片转文字",
    "description": "扫描全能王是一款集文件扫描、图片文字提取识别、PDF 内容编辑、PDF 分割合并、PDF 转 Word、电子签名等功能于一体的智能扫描软件。自动扫描，生成高清扫描件，支持JPEG、PDF 等多格式保存，还能将扫描件一键转换为 Word/ Excel/ PPT 等多种格式文档，通过手机、平板电脑、电脑等多设备同步查看。  -----功能亮点----- 【手机扫描仪】 手机拍纸质文档，智能去除杂乱背景，生成高清JPEG、PDF文件。默认自动扫描，对准纸质文档自动拍照，解放双手。 支持多种图像优化模式，可手动调节图像参数，将纸质文件快速转为清晰的扫描件。  【图片转文字利器】 智能 OCR 识别文字",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 6421715,
    "platform": "iPhone / iPad",
    "tags": [
      "&"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/d6/2d/ff/d62dff6a-ef11-a914-9ba1-b14817fa3a8d/dccb29a2-d232-4fd7-99b5-208d86fc3333__U5c0f-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/7f/74/b6/7f74b6b4-4786-2204-01c1-5be0b52b1e36/a1cbf020-bf89-40d5-9afb-71760a26eaf3__U5c0f-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/0f/5b/b7/0f5bb7e9-3603-8335-49cc-407c9a2d9c63/3b149114-2356-451b-9a2a-0fa710f4bd29__U5c0f-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/50/90/e3/5090e3ed-a9a1-b517-2459-cd1f0212f8d7/e9098bb4-06bd-4be8-aca3-94173c870e43__U5c0f-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/fe/d4/b2/fed4b27f-fc9e-7add-40eb-6d4d952f39b2/984564e6-ed89-41ef-82d0-45d43d6734a7__U5c0f-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%AB%E6%8F%8F%E5%85%A8%E8%83%BD%E7%8E%8B-%E6%89%8B%E6%9C%BA%E6%89%AB%E6%8F%8F%E4%BB%AA-pdf%E5%9B%BE%E7%89%87%E8%BD%AC%E6%96%87%E5%AD%97/id388627783?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f7/ae/9f/f7ae9f20-d5ed-fdb8-c75e-7b5844536878/AppIconLite-0-0-1x_U007ephone-0-6-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "INTSIG Information Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 126,
    "slug": "id1460078746",
    "name": "口袋扫描仪Pro - 专业PDF编辑、文字识别",
    "description": "被知乎日报、少数派、最美应用等30多家媒体和KOL推荐过的口袋扫描仪Pro，是一款扫描效果强大、文字识别准确度极高的扫描工具，可以将您的设备瞬间变成功能强大的扫描仪。万元机械级别的扫描质量，98%以上的文本识别准确度，一键转换成PDF/图片，随时随地多端同步，还支持各种第三方应用分享，比如电子邮件，Dropbox，Google Drive，OneDrive，Evernote等等。   可以扫描什么：  -账单，发票，合同，收据，名片、报告、文件、身份证.......  -手稿，网页，PPT，书籍，笔记、琴谱、白板、试卷.......  -备忘录，便笺，论文  -你能想到的，我们都能扫描   好",
    "category": "Business",
    "price": "¥8.00",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 899,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/f4/82/1b/f4821b58-25b5-982b-aeb8-9268ae356770/3335983d-9f9c-4660-8a41-12c3e94fe408_1242_2208-_U4e2d_U65871_.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/21/fb/04/21fb0450-0405-bf93-de94-7a7eeee6bdbe/f43f55dd-ddd0-43aa-8f8c-b6baf0f6e7e2_1242_2208-_U4e2d_U65872_.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/a9/41/fe/a941fe68-f6ad-7a58-86f9-eda85108b38b/c33c8a14-17ee-4c35-a2f3-7809aeeefe58_1242_2208-_U4e2d_U65873_.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/cf/0a/44/cf0a4434-0cce-f344-d2ad-ff92e4e45280/89c26a2c-fb16-4ad0-a5f2-081b74dd3240_1242_2208-_U4e2d_U65874.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/04/67/f3/0467f3fc-e6be-7b46-2ef9-b23b6f9f70a0/2eb3627a-3eb8-43e9-82a4-28faad4f92f8_1242_2208-_U4e2d_U65875.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8F%A3%E8%A2%8B%E6%89%AB%E6%8F%8F%E4%BB%AApro-%E4%B8%93%E4%B8%9Apdf%E7%BC%96%E8%BE%91-%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB/id1460078746?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/9b/04/5c/9b045c05-4dfb-8b34-45dd-04b22618d901/AppIcon-1x_U007emarketing-0-7-0-0-85-220.png/512x512bb.jpg",
    "developer": "HiThink Financial Services Inc.",
    "updatedAt": "2026-12-22"
  },
  {
    "id": 127,
    "slug": "craft",
    "name": "Craft - 笔记与文档编辑器",
    "description": "用Craft释放创造力，掌控自己的计划，这是一款强大的应用程序，能彻底改变您写作、组织和完成任务的方式。无论是个人日志、工作项目还是日常计划，Craft都能帮您用自己的方式创建令人惊艳的文档、管理任务、构建动态集合、组织整理自己的想法。它可以在iPhone、iPad和Mac之间无缝同步，让您无论在线还是离线都拥有随时准备就绪的完美工作空间。  随时随地写作 您的绝佳想法不会等待网络连接。离线时也能无缝工作，全面访问所有功能，所做更改会在下次连接网络时自动同步。Craft提供iPhone、iPad和Mac版本，无论您选择哪款设备，都能确保为您带来一致而强大的写作体验。  独属于您的个性化风格 创",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 4109,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a2/0a/65/a20a6541-7cca-3b3e-e0cb-9164436a4eb1/0_APP_IPHONE_69_0.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4c/71/2b/4c712b6f-037a-d1f2-7fe6-cac04627ac72/1_APP_IPHONE_69_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d7/2f/d3/d72fd3b1-1aa3-6c69-ccf5-d71beb16e06e/2_APP_IPHONE_69_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/bf/07/a0bf07fa-950e-e8de-c558-e184aa4e263d/3_APP_IPHONE_69_3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6c/1d/56/6c1d5688-0f0b-ccd8-5788-31461a1833cf/4_APP_IPHONE_69_4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/craft-%E7%AC%94%E8%AE%B0%E4%B8%8E%E6%96%87%E6%A1%A3%E7%BC%96%E8%BE%91%E5%99%A8/id1487937127?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/bc/3b/41/bc3b4145-8e8e-d1e5-9296-8f79a4a964ab/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Craft Docs Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 128,
    "slug": "id568266312",
    "name": "密码管家 - 密码管理器",
    "description": "• 账号密码太多记不住? 让密码管家为您效劳吧! 有了它, 从此挥别遗忘账号密码的窘境! 密码管家是一款「安全加密」的账号密码管理器, 储存于里面的数据均受「密码」及「加密」保护, 确保私密数据不外流!   • 功能特色:   • 采用高规格的AES256位加密技术, 有效防堵黑客入侵  • 内置功能强大的浏览器, 支持自动填充和一键填充登录信息(账号密码), 快捷易用, 从此无需再去记账号密码  • 多重锁保护: 登录上锁, 文件夹上锁, 密码区域上锁, 内置浏览器上锁等  • 支持密码锁、图形锁和指纹锁三种上锁方式  • 支持多级文件夹, 以更好地组织你的私密数据, 你还可以为每个文件夹设",
    "category": "Productivity",
    "price": "¥38.00",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 285,
    "platform": "iPhone / iPad",
    "tags": [
      "密码管家"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/99/00/b1/9900b1a0-4ae1-1fe0-5cb6-4da063d62a42/mzl.ovlmqxlr.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/f8/48/97/f848975b-8eaa-81b4-319a-0b4f3933999d/mzl.kpawjckb.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/61/e4/5b/61e45bd3-7b57-cdb6-83c0-63570d02cac7/mzl.wviaszym.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/8e/a8/48/8ea848f4-0133-1352-b8a6-2e3bac4b3501/mzl.pfefmtvi.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/ca/4a/0c/ca4a0c23-a363-2d72-d99f-cc66d43f51f3/mzl.ijedpdqo.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AF%86%E7%A0%81%E7%AE%A1%E5%AE%B6-%E5%AF%86%E7%A0%81%E7%AE%A1%E7%90%86%E5%99%A8/id568266312?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/bc/88/71/bc887165-07af-4a81-3c0e-75638312485d/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "广栋 莫",
    "updatedAt": "2026-12-19"
  },
  {
    "id": 129,
    "slug": "id1633197438",
    "name": "账号本子 - 随身账号密码管家",
    "description": "超简洁、不联网、无广告、采用 PBKDF2 和 AES-256 混合加密，只做最好的账号密码管理体验。",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 761,
    "platform": "iPhone / iPad",
    "tags": [
      "账号本子"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2e/ba/44/2eba443d-f45d-6330-0753-17be147f322f/39645d7a-2b3d-4273-a547-cb41267a56bb__U7ec4_5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e3/4d/da/e34dda47-d3e4-a577-3dcb-f4ba74981b6a/6dd0b0fc-bebd-44cc-b475-651b47fd8c04__U7ec4_6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/33/85/5c/33855c09-5c9f-9e86-71cf-d80923dc3e06/488d728e-a19e-432f-b9b0-d24dd8423565__U7ec4_7.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/98/38/79/98387957-00a7-8560-d39f-e21c65ac78aa/1fab8ea0-4e9f-493b-a2bc-67eb9b3996bd__U7ec4_8.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/85/0b/ab/850bab6e-7837-742d-7393-0b0ba6c55d0e/281726e5-e12c-4bc7-80d1-ed977308ed0f__U7ec4_9.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B4%A6%E5%8F%B7%E6%9C%AC%E5%AD%90-%E9%9A%8F%E8%BA%AB%E8%B4%A6%E5%8F%B7%E5%AF%86%E7%A0%81%E7%AE%A1%E5%AE%B6/id1633197438?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/80/70/83/807083f8-97a0-3f6e-77d2-43ed70d42c45/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "日伟 何",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 130,
    "slug": "id954830708",
    "name": "密码管家-保护隐私",
    "description": "你是否有过忘记账号密码的烦恼？密码钱包来帮你解决这个烦恼。 密码钱包是一款账号密码管理工具，旨在为iOS平台用户提供专业、完善和高效的密码保护管理服务。其主要功能和特性有： - 支持各种社交平台、邮箱、银行卡、身份证的信息管理 - 最强级别的加密保护你的数据安全 - 同步备份到iCloud数据永不丢失 - 丰富的账号模板 - 支持Touch ID",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 66,
    "platform": "iPhone / iPad",
    "tags": [
      "密码管家",
      "保护隐私"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple1/v4/10/04/bc/1004bc13-4275-b039-4d90-a7396a7bd5db/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple3/v4/ad/a1/dc/ada1dc2f-9a3b-a0a5-3999-6a57fe9393bf/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple3/v4/a0/1f/ef/a01feffd-9d62-5774-a1b3-38be69391037/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple5/v4/ac/d0/d3/acd0d398-49bf-0913-b258-eec5e8d48bed/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AF%86%E7%A0%81%E7%AE%A1%E5%AE%B6-%E4%BF%9D%E6%8A%A4%E9%9A%90%E7%A7%81/id954830708?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/12/52/10/125210cf-aa23-88f9-772a-777e57b07c75/AppIcon-0-1x_U007emarketing-0-0-GLES2_U002c0-512MB-sRGB-0-0-0-85-220-0-0-0-5.png/512x512bb.jpg",
    "developer": "益 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 131,
    "slug": "id1214209009",
    "name": "超级档案(便签)  文件管理 信息录入",
    "description": "超级档案(便签) 1,可根据存储需求自定义档案模版 2,档案模版内容支持五种模式输入,方便添加与管理 3,拍照,录像,并备份到系统相册,方便查看与管理 4,支持手机端,电脑端的信息同步与管理 5,支持一键发送到邮箱,导出csv文件 6,支持蓝牙打印档案",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 13,
    "platform": "iPhone / iPad",
    "tags": [
      "文件管理",
      "信息录入"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/60/34/70/60347031-6d54-1bd6-049e-fd5dbcd807ad/mzl.qraxgvfg.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/e0/15/1b/e0151be3-4439-d239-4a36-d99eea5e777e/mzl.gwejtcwy.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/15/c9/13/15c913b3-4eeb-cf24-9eea-5246991edb92/mzl.mmexgwmf.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/b4/bc/97/b4bc976f-9527-fca0-a8f7-f85577bef591/mzl.jqshhqfk.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/90/72/6c/90726ce0-94ad-f9d5-a1ef-654aa1516955/mzl.ugisdsek.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B6%85%E7%BA%A7%E6%A1%A3%E6%A1%88-%E4%BE%BF%E7%AD%BE-%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86-%E4%BF%A1%E6%81%AF%E5%BD%95%E5%85%A5/id1214209009?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/1b/dd/25/1bdd25bb-e732-51d1-923b-e5806fd893dd/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "henanyizhilianEducation technology co., LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 132,
    "slug": "id1529708679",
    "name": "压缩专家 - 文件压缩、照片图片视频压缩格式转换工具",
    "description": "文件的压缩和解压缩 1.支持将一个或多个文件压缩zip、7z 文件 2.支持解压 .zip、.rar、.7z、.7zip、.xz、.tar、.tar.xz、.tar.7z、.tar.gz、.tgz、.tar.bz2、.tbz2文件 3.支持在压缩或解压缩时显示当前操作进度 4.支持在生成压缩文件时设置密码 5.支持解压带有密码保护的 zip、rar、7z 文件  照片压缩 1.在保证清晰度的前提下能够极大地缩小文件体积。 2.支持压缩 JPEG、PNG、HEIC格式的照片。  音视频压缩 支持常见音视频格式，提供多种压缩选项。  文件管理 1.支持文件夹的创建、复制、移动、改名、删除 2.支持",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 10834,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷",
      "压缩专家"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/c2/63/61/c2636146-67a6-614b-3967-38690dec4a69/5a2cb765-a2b8-447c-b0f4-65be33fcdd68_page-0.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/0f/ef/c1/0fefc1e2-5d96-5b88-8bf5-2fd6dfb42d2a/5a7f6552-617d-415b-b62c-705bb31eaf71_page-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/26/e3/1a/26e31a83-e2c7-c28b-d7ad-180d1d8a51e8/61657cb9-79b9-404b-9bf1-efad9af88d9a_page-2.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8E%8B%E7%BC%A9%E4%B8%93%E5%AE%B6-%E6%96%87%E4%BB%B6%E5%8E%8B%E7%BC%A9-%E7%85%A7%E7%89%87%E5%9B%BE%E7%89%87%E8%A7%86%E9%A2%91%E5%8E%8B%E7%BC%A9%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%E5%B7%A5%E5%85%B7/id1529708679?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ce/95/51/ce955139-3844-a75f-3dd9-0029681de937/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "涛 罗",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 133,
    "slug": "id1310286260",
    "name": "文件大师 - 图片、音视频文档管理器",
    "description": "File Master 是您高效组织、存储和管理所有文件和文档的可靠工具。您可以传输文件、安全备份数据、从云盘打开和下载文件。您还可以轻松读取局域网中文件服务器的文件。 主要功能： - 音频和视频播放器，支持的文件格式：mp4、avi、mkv、rmvb、flv、wmv、wav、3gp、mov、swf、mpeg、mp3、wma、wav、dts、aac ...... - 播放视频时投射到电视：AirPlay、Chromecast、DLNA。 - 文本阅读器：支持浏览 txt、chm、pdf、epub、srt、doc、ppt、xls、rtf...... - 解压工具，支持提取存档文件：zip、rar",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 1218,
    "platform": "iPhone / iPad",
    "tags": [
      "文件大师"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/13/41/96/13419647-9e79-bffa-4032-b64fa3d5c628/0d266c0b-c827-47da-a544-56d1fa15832d_5.5_Device_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/11/ee/5f/11ee5fb5-d919-99b0-7cb1-a134851dd8f6/1854bd4c-9d14-4b03-8119-068ab5944f96_5.5_Device_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e8/28/1a/e8281a7e-0973-d22e-8671-881dc425fac6/ae0431d8-3a68-406d-8387-564165d2a126_5.5_Device_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fc/a8/32/fca832ca-cf01-cb05-6c80-f887155b5d90/e7f0ded0-d07a-4641-9ee6-44e378a2fb9c_5.5_Device_5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/57/3f/2e/573f2ebc-9648-3d0d-0d52-c90fd2c8f017/9e7957d0-ce24-4f3b-8582-0e7c54b67986_5.5_Device_4.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E5%A4%A7%E5%B8%88-%E5%9B%BE%E7%89%87-%E9%9F%B3%E8%A7%86%E9%A2%91%E6%96%87%E6%A1%A3%E7%AE%A1%E7%90%86%E5%99%A8/id1310286260?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ab/6c/6a/ab6c6a54-074d-3f36-ea4d-b8b6a9216a06/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "俐 马",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 134,
    "slug": "id1232058109",
    "name": "文件",
    "description": "通过“文件”访问和整理设备上或云端中的文件。“最近使用”视图会显示您近期所处理文件的高分辨率缩略图。使用强大的“浏览”视图来浏览文件夹、使用标签整理文件、跨文件夹移动文件以及搜索。“文件”还可轻松访问 iCloud 云盘和第三方云储存服务，如 Dropbox、Box 和 OneDrive。  功能  • 按压程序坞或主屏幕中的“文件”图标来快速打开 iOS 设备中的文件。  • 使用标签来整理储存在不同云服务提供商以及不同应用中的文件。  • 在“浏览”视图中将喜爱的文件夹置顶以快速访问经常使用的文件夹。  • 从“文件”应用中共享链接给其他人，以便他们可以访问储存在 iCloud 云盘中的任",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 2.5,
    "reviewCount": 6415,
    "platform": "iPhone / iPad",
    "tags": [
      "文件"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/0c/8e/35/0c8e359e-652d-9f53-3b84-a151a8a08dea/mzl.serbtkms.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6/id1232058109?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cf/a1/e7/cfa1e733-abf2-2a89-394f-1de4a5043743/files-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Apple Distribution International",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 135,
    "slug": "id6475712639",
    "name": "蜜享视频-私人专属 & 隐私视频播放器",
    "description": "蜜享视频，私人专属，隐私保护，支持多种视频格式播放。  自动订阅服务说明如下：  1、订阅价格：我们提供周订阅、月订阅，具体价格：¥28.00/周、¥58.00/月。  2、付款：用户确认购买并付款后计入iTunes 账户。  3、自动续费：苹果iTunes账户会在到期前24小时内扣费，扣费成功后订阅周期顺延一个订阅周期。  4、关闭服务：您可以在苹果手机“设置”--> 进入“iTunes Store 与 App Store”-->点击“Apple ID”， 选择\"查看Apple ID\"， 进入\"账户设置\"页面，点击“订阅”，管理自动订阅服务，如需取消，每个计费周期结束前24小时关闭即可，到期",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 507,
    "platform": "iPhone / iPad",
    "tags": [
      "蜜享视频",
      "私人专属",
      "&"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/06/b1/dd/06b1dd4e-2076-ed84-b852-b073c122bac3/f878df6c-9914-4590-be7a-324a9a1f81fb_1.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%9C%9C%E4%BA%AB%E8%A7%86%E9%A2%91-%E7%A7%81%E4%BA%BA%E4%B8%93%E5%B1%9E-%E9%9A%90%E7%A7%81%E8%A7%86%E9%A2%91%E6%92%AD%E6%94%BE%E5%99%A8/id6475712639?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/12/05/64/12056481-93a4-269e-ccdd-c79f97451881/AppIcon-1x_U007ephone-0-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "广志 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 136,
    "slug": "id1575319294",
    "name": "滴呀小号-安全隐私小号网络电话软件",
    "description": "滴呀电话为何备受青睐？   【一卡多号】   无需换卡，一个手机也可拥有多个手机号码，同时待机 。 【传话筒&短信】  短信、抖音、微信、QQ等多平台传话，通过平台手机号码发送，信息内容通过哈希一对一加密处理，杜绝任何形式的隐私泄露，让您的短信变得更加安全。  【隐私保护】  用小号拨打电话，对方显示自选的手机号，实现本机号码隐藏，防止信息泄露，保护个人隐私，杜绝骚扰电话、垃圾短信 。 【杜绝拉黑】  不用担心因本机号码被客户标记、拉黑而错失工作机会，多个副号，随机换号！  【多个城市&海量号码】  全球海量号码池，随意选择！ 【应用场景】  1、房屋:购房、租房咨询中介，电话泄露骚扰不断。 ",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 2062,
    "platform": "iPhone / iPad",
    "tags": [
      "滴呀小号"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/82/41/cf/8241cf20-d49b-ba12-b8fb-d88dd2a135d7/4c40fb61-1670-4a2c-af63-02cf2cb68eb5_3-_U4e00_U5361_U591a_U53f7-_U5e94_U7528_U5546_U5e972208__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/41/13/48/411348be-e134-06a0-d4a3-0e98ecc68254/1a03585a-9db8-49d4-acae-33fcd08183c7__U5c0f_U5c3a_U5bf8-_U7545_U4eab_U9ad8_U6e05_U7535_U8bdd-_U5e94_U7528_U5546_U5e972208__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/48/66/f5/4866f52d-80a8-bdbd-837c-befa232890f6/4c0f5e39-e0df-4baa-892b-81bf56d242ac__U5c0f_U5c3a_U5bf8-_U53d1_U9001_U77ed_U4fe1-_U5e94_U7528_U5546_U5e972208_.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/9a/b2/cf/9ab2cf85-9ffb-f97c-af44-bd2c6e8690c3/ad18f8a3-2fec-494d-b37c-8e32a5b2ed99__U5c0f_U5c3a_U5bf8-_U6d77_U91cf_U53f7_U7801-_U5e94_U7528_U5546_U5e972208_.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%BB%B4%E5%91%80%E5%B0%8F%E5%8F%B7-%E5%AE%89%E5%85%A8%E9%9A%90%E7%A7%81%E5%B0%8F%E5%8F%B7%E7%BD%91%E7%BB%9C%E7%94%B5%E8%AF%9D%E8%BD%AF%E4%BB%B6/id1575319294?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/eb/80/de/eb80de6f-3849-24e8-2664-16e140ef4d64/AppIcon-1x_U007emarketing-0-7-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Beijing Zhengtongrenke Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 137,
    "slug": "360",
    "name": "360手机卫士-电话短信骚扰拦截助手",
    "description": "360官方倾力出品的：生活守护助手！ 9亿用户信赖，让守护成为生活，让生活成为一切！ 守护中心全新改版，24小时实时守护你的室内外安全 骚扰拦截全新改版，新增垃圾信息过滤  女性安全守护中心：24小时男友式守护你 【夜路守护】实时行踪监控，亲友同步，附近派出所提供，110对接，突发也不怕！ 【室内守护】使用伪装声音改变性别，避开陌生人敲门安全隐患；使用伪装来电保护隐私，隐瞒独身 【针孔摄像头检测】通过WiFi检测，让酒店针孔摄像头无处可藏，保护你和亲友隐私  骚扰拦截：一次拦截  六重守护 【陌生电话识别】海量号码库及商家黄页信息储备，极大提高陌生来电识别率。 【骚扰电话拦截】精准细分来电类型",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 167287,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e1/75/4c/e1754c71-5bc0-5000-ffc2-7334bb54f108/a5e2c53b-ee57-4db7-bd7f-8b8b5a64db9a_5.5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/43/31/ac/4331acf4-5625-f6ef-5378-3ae790cd91e3/f415b725-2b42-4d5d-a559-0b44434806c8_5.5-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/74/4e/db/744edb5d-fd08-860d-ed24-2614d5079d28/55d4f697-b168-4d4c-99ba-62e81e49ab3f_5.5-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5c/c2/e3/5cc2e331-c413-279b-0010-ebc80cb9d8b0/1b11afec-c191-42fe-a25a-32c9858c8d7d_5.5-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8d/7b/87/8d7b878d-aaf7-6905-4d9f-3eec54606769/95cd1d1c-c632-4d34-845b-abd801fe8cbc_5.5-5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/360%E6%89%8B%E6%9C%BA%E5%8D%AB%E5%A3%AB-%E7%94%B5%E8%AF%9D%E7%9F%AD%E4%BF%A1%E9%AA%9A%E6%89%B0%E6%8B%A6%E6%88%AA%E5%8A%A9%E6%89%8B/id441216572?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/74/90/1a/74901ae7-dafe-7d73-e685-b96d2b2d7463/AppIcon-0-0-1x_U007emarketing-0-5-0-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Qihoo Technology Co Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 138,
    "slug": "id6764861323",
    "name": "日程管理助手-提醒事项&日程计划&日历记事&目标打卡行程表",
    "description": "日程管理助手是一款简洁、方便、好用、易懂的日程管理工具，适合快速记录每天的安排和重要事项。 没有复杂操作，没有多余干扰。打开 App，就能快速新增日程、查看今日安排、浏览日历计划，让你用更轻松的方式管理时间。 无论是工作会议、学习计划、生活提醒、周期任务，还是临时想到的小事，都可以快速记录下来。界面清爽直观，操作简单易懂，新用户也能很快上手。  主要功能：  快速新增日程，记录更省时间 今日视图清楚查看当天安排 日历视图浏览每日计划 支持重复日程，适合固定安排和周期任务 支持提醒通知，重要事情不容易忘 支持 iCloud 日历同步 支持Apple Watch 支持桌面小组件，打开手机就能看日程",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 6,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7a/75/a0/7a75a0f1-6b96-2e29-9391-6207589b52a6/IMG_1349.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5a/9c/07/5a9c079f-45f3-dfd2-60f7-825262ee98d5/IMG_1347.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/34/3f/8f343fbd-d388-e57e-a09d-0eb70ef937f4/IMG_1348.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/17/4c/4e/174c4e90-edd2-5e9b-4fbf-aaccb61205d3/_U7e415.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/46/e4/dd/46e4ddc5-9c3e-1e54-8eec-3d4e83b2afcb/IMG_1346.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%97%A5%E7%A8%8B%E7%AE%A1%E7%90%86%E5%8A%A9%E6%89%8B-%E6%8F%90%E9%86%92%E4%BA%8B%E9%A1%B9-%E6%97%A5%E7%A8%8B%E8%AE%A1%E5%88%92-%E6%97%A5%E5%8E%86%E8%AE%B0%E4%BA%8B-%E7%9B%AE%E6%A0%87%E6%89%93%E5%8D%A1%E8%A1%8C%E7%A8%8B%E8%A1%A8/id6764861323?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ef/1a/cb/ef1acbef-e114-d1ab-73cd-7464235f47e7/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "青 杨",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 139,
    "slug": "id1633244019",
    "name": "轻历: 任务打卡日历番茄钟和时间管理提醒事项",
    "description": "轻历，一款轻便的待办事项(Todo)应用。 它可以帮你制定每日工作计划、保持工作专注，还能用于记录备忘、整理购物清单。 轻历是你高效办公、目标管理、习惯养成及便捷生活的得力助手。  【添加每日Todo】 添加Todo不用弹窗，直接输入，更加方便。 完成的任务，左边打钩，自动置顶，CheckBox变成索引。已完成的任务第二天自动移入历史记录。  【年计划、月计划、周计划】 可以按照年、月、周分别添加计划。 随时回顾、复盘，掌握工作节奏。  【数据统计 协助复盘】 每日完成任务数量趋势清晰可见，任务Tag分布一目了然，让你的努力与进步更直观的呈现。  使用条款： https://www.apple",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 193,
    "platform": "iPhone / iPad / Mac / Apple Watch",
    "tags": [
      "轻历:"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f7/ff/d3/f7ffd3d6-0ba5-1b27-f610-2770c2773ef1/fe3886e8-04ea-49be-b025-6c6a0a1ba059_iPhone_8_Plus_-_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4d/87/57/4d875759-7256-a2dc-e9a2-140d3f7a790d/01bee9cc-6a92-474a-9488-de93a15e160f_iPhone_8_Plus_-_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/30/2c/e2/302ce27a-4f6f-d224-5a98-3dc4f5557983/2df45eb7-3e87-4153-a77f-e57a73253698_iPhone_8_Plus_-_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/07/32/13/073213cc-a390-ca09-7b10-969e1eb504e1/703d6ee9-f5cc-4890-a4cc-d1715788867e_iPhone_8_Plus_-_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8a/93/da/8a93da3a-9bda-ef75-6d03-a279b8a177b6/43a14eba-93a9-458e-bc94-638bb132b580_iPhone_8_Plus_-_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BD%BB%E5%8E%86-%E4%BB%BB%E5%8A%A1%E6%89%93%E5%8D%A1%E6%97%A5%E5%8E%86%E7%95%AA%E8%8C%84%E9%92%9F%E5%92%8C%E6%97%B6%E9%97%B4%E7%AE%A1%E7%90%86%E6%8F%90%E9%86%92%E4%BA%8B%E9%A1%B9/id1633244019?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/52/65/41/526541b3-4586-823b-c6ed-3e342485cc70/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "文长 侯",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 140,
    "slug": "id6478577318",
    "name": "小熊日历 - 日历农历万年历·日程提醒·倒计时·调休日历清单",
    "description": "小熊日历，一款界面简洁、无广告的日历与日程管理工具。从可爱风到极简风，多种主题随心切换，帮你高效管理时间，不浪费每一分钟。  **简洁易用的日历** - 月视图支持详细与紧凑两种模式，按需切换 - 界面清爽直观，上手即用，零学习成本 - 自定义每周第一天（周一/周六/周日）  **日程管理** - 创建、编辑、搜索日程，轻松管理待办事项 - 灵活的重复规则：每天、每周、每月、每年、自定义间隔 - 智能提醒通知，不错过任何重要安排  **纪念日与倒计时** - 记录生日、结婚纪念日等重要日子 - 支持农历纪念日，传统节日不遗漏 - 纪念日倒数提醒，随时查看距离重要日子还有多少天  **农历与节假",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 65,
    "platform": "iPhone / iPad",
    "tags": [
      "小熊日历",
      "日程提醒",
      "倒计时"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/24/b8/20/24b8204a-f3ae-9072-64f5-331a1a233908/01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c3/4c/9b/c34c9bd7-6147-a8be-112d-747162b0589d/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/59/41/4d/59414d8e-517e-7cd0-caa4-dba6c3b09a91/03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e1/6c/1f/e16c1fee-c4ff-cc5d-20c4-6f528414075b/_U4e2d4@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/71/16/11/71161107-e8b2-e2a0-6833-d3e9dc06d183/05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E7%86%8A%E6%97%A5%E5%8E%86-%E6%97%A5%E5%8E%86%E5%86%9C%E5%8E%86%E4%B8%87%E5%B9%B4%E5%8E%86-%E6%97%A5%E7%A8%8B%E6%8F%90%E9%86%92-%E5%80%92%E8%AE%A1%E6%97%B6-%E8%B0%83%E4%BC%91%E6%97%A5%E5%8E%86%E6%B8%85%E5%8D%95/id6478577318?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cb/2e/47/cb2e47de-e2ba-20cd-15c1-0d37dd13b497/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
    "developer": "At Ease Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 141,
    "slug": "id406170251",
    "name": "倒数日 · Days Matter",
    "description": "-=App Store 中国免费排行榜 Top 1=-  「倒数日 · Days Matter」是一个帮你记录生活中重要日子的小工具，例如:恋人生日还有多少天？还信用卡还有多少天？发工资还有多少天？宝宝出生已经多少天？距离世界末日还有多少天……  =主要功能= · 万年支持：支持从公元元年 1 月 1 日到公元 9999 年 12 月 31 日的倒数/正数日期，你可以计算诸如美国独立多少日、与女朋友交往多少日、宝宝出生多少日…… · iCity 云端同步：保护你的重要资料 · 农历支持：支持从 1901 年至 2049 年的农历日期 · 通知中心挂件、Apple Watch & iMessag",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2699499,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "倒数日",
      "Days"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b6/ae/66/b6ae6670-f7e3-0a0e-5ca8-c0ec0cb86d36/b7a3709e-a8fb-43c9-8356-320ff4bcec1e_daysmatter_414x736_01_opaque.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dd/51/f4/dd51f4b8-a810-64d1-07ae-771c5274416a/5c8ee04f-243b-4563-8cf2-6dc2ccf62074_daysmatter_414x736_02_opaque.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d8/3e/d8/d83ed871-2225-ca12-bdec-18fb4d320acb/ea384900-a88c-4b64-8a8c-1178d132291c_daysmatter_414x736_03_opaque.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/00/34/37/0034375e-120d-fd0b-d063-5d89da44e1f2/7f3d1434-01e7-4ce2-a441-2f2f56a2a59b_daysmatter_414x736_04_opaque.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e8/45/d1/e845d1e8-13dd-5e0c-9f15-4a630ae02cf4/903695ee-796c-491d-b29f-ef9d75038947_daysmatter_414x736_06_opaque.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%80%92%E6%95%B0%E6%97%A5-days-matter/id406170251?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3c/f3/d5/3cf3d5b3-9bea-1e23-744b-9926577ca431/AppIconDefault-0-0-1x_U007epad-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "iDaily Corp.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 142,
    "slug": "todo",
    "name": "Todo清单 - 跨平台待办事项与番茄钟",
    "description": "Todo清单是一款强大的跨平台GTD待办事项与番茄专注软件。 基于Ivy Lee时间管理法量身打造，完美融入全球知名的Pomodoro番茄工作法，搭配强大的数据复盘系统，为学习、工作和生活，带来翻天覆地的全新改变。  优雅，极致之美。 由知名设计团队耗时半年打造，创新的交互方式，简约而不简单的视觉结构，带来了令人耳目一新的体验。主色调采用了一种叫「马尔斯绿」的颜色，一种令人心旷神怡的颜色。  清单，掌控时间。 我们将艾维利时间管理法，量身打造到了产品之中。 安排今天和明天的待办事项，拖动调整重要性次序，从每天的起床闹钟开始，完成它们！  专注，成就效率。 将GTD待办事项与番茄工作法，进行了巧",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 4594,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b9/c0/cc/b9c0cc38-237e-ad90-0044-56d7039d82f8/9a065729-b8aa-4a94-aa77-7a81e17ff603_1284_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5a/bb/26/5abb2672-5c50-f9b5-ee9e-337ce8530b39/b559c89f-5229-438c-a719-478485a7fbfa_1284_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/41/e7/20/41e72007-1c67-252e-9536-93e8d36baf18/d88c941f-7e7c-44e8-984e-d3b4e47dfad9_1284_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cf/67/50/cf675071-6d51-b4fb-3409-15e0cb2e0329/e9118c89-510a-40f6-af88-18c18c0ea9f6_1284_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/24/50/5f/24505f17-b62a-efd1-09a1-7512de05e696/adc75e3f-9438-49f8-bf2d-fc3ac1532f3d_1284_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/todo%E6%B8%85%E5%8D%95-%E8%B7%A8%E5%B9%B3%E5%8F%B0%E5%BE%85%E5%8A%9E%E4%BA%8B%E9%A1%B9%E4%B8%8E%E7%95%AA%E8%8C%84%E9%92%9F/id1566997654?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/99/b3/bf/99b3bffd-b9a6-439c-8854-7276bcdcd2d2/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Hangzhou EveTech Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 143,
    "slug": "better-notes",
    "name": "Better Notes - 轻松制作备注、列表和提醒",
    "description": "轻松制作备注、列表和提醒  这是一款与众不同的备注应用程序：更简单、 更智能、 更好用。  您可以在备注中键入#主题标签以进行组织。  #主题标签将所有被标记的备注关联起来 —— 点击任何一项都能看到全部关联备注。  我们还能找到备注中的电话号码、邮箱地址或者链接，您仅需将其点击便可拨打电话、发送电子邮件或者进入网页。  短横线加空格就能形成列表 —— 随后，点击短横线就能划掉相应项目。  添加您想记住事物的#照片作为附件 —— 收据、说明截图、鞋店里的美鞋等等。 只要您觉得有意义的事物，都能添加入内！ 点击小照片，可将其放大。 在大照片上向下滑动，可将其缩小。  我们真诚希望此应用程序能助您",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 83,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple20/v4/02/f8/72/02f87206-baa4-3778-bd72-0bdb1ad81236/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple30/v4/e8/ae/c5/e8aec521-a6e8-4231-12ed-0740a931e663/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple20/v4/13/d6/a7/13d6a782-b0d5-dac7-2a1e-7f143026a264/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple60/v4/be/ca/63/beca63f7-dd5b-b4bb-a90d-51217ac5450f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple30/v4/24/fc/12/24fc12d6-30f5-f539-f837-a34bbb6f485c/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/better-notes-%E8%BD%BB%E6%9D%BE%E5%88%B6%E4%BD%9C%E5%A4%87%E6%B3%A8-%E5%88%97%E8%A1%A8%E5%92%8C%E6%8F%90%E9%86%92/id980887055?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/85/40/fc/8540fc33-d015-91a2-e968-0465d629023b/AppIcon-0-1x_U007emarketing-0-4-0-85-220.png/512x512bb.jpg",
    "developer": "Better Notes, LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 144,
    "slug": "id6504275156",
    "name": "简计-记录时间待办事项",
    "description": "献给我的610个宝子，感谢她们的支持和帮助 简计是一款记录时间和待办事项的时间管理应用，支持多端实时同步。",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 28,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "简计"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a3/75/54/a3755441-92bd-2a7d-55a3-31867d0612f6/0093ba53-edd0-4b97-b7b9-d99353d5f43e_Frame_40.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b8/81/60/b88160b6-06a6-bba1-ba56-159b7471a986/151632bf-c1e4-451c-85a2-e945e5f123c8_Frame_42.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/42/93/08/42930856-1b7d-f65c-12a9-8c3ac1d257fb/a7cec4a3-1444-46af-91ae-aede23b44696_Frame_41.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%AE%80%E8%AE%A1-%E8%AE%B0%E5%BD%95%E6%97%B6%E9%97%B4%E5%BE%85%E5%8A%9E%E4%BA%8B%E9%A1%B9/id6504275156?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4e/f3/6c/4ef36c05-d894-16fc-32ae-952a946bf02b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Rural Rhyme Technology Co., LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 145,
    "slug": "id1563126946",
    "name": "清单 － 待办清单",
    "description": "Todo清单是一款记录生活和工作中待办事项，以及帮助用户养成习惯的效率APP   1. 可添加多种清单分类。今日清单、购物清单、工作清单，等等  2.可根据需要设置时间提醒。每日、每周、每月，等事项提醒  3.重要事件可重点标记，可用不同颜色标记事件，不错过任何一件重要事件  4.支持iCloud，可多设备间自动同步  5.画面简洁，使用流畅，无多余操作  6.无广告  Todo清单，让我们处理事情更加高效快捷",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 131,
    "platform": "iPhone / iPad",
    "tags": [
      "清单",
      "－",
      "待办清单"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/28/f4/3e/28f43e72-c375-86ed-60c9-3bea7bc97e2e/21cbf98a-7537-42a8-ad96-1debc37d15f8_2208_U002a1242-1_U4e2d_U6587.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/43/d0/8d/43d08d2c-49cb-e1b3-77f4-ed2aee0d37ea/256c04a8-d697-4d72-a437-fd80213e3fac_2208_U002a1242-2_U4e2d_U6587.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/03/d1/37/03d137a1-0d4f-f817-ffa6-d9b12aa913f5/33d8ce8d-95cf-4e7a-96e5-632cf3ec60d9_2208_U002a1242-3_U4e2d_U6587.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/3f/4b/be/3f4bbef6-fc10-4851-07ee-816b64ae75d5/6d93f6ac-553c-4e82-bc82-4622c277f18f_IMG_0310.PNG/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/04/b5/d3/04b5d3b1-00db-3cf7-4343-35681f3c0dbf/542cad00-f6d4-4f24-9151-45f80a1b0ad5_IMG_0311.PNG/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B8%85%E5%8D%95-%E5%BE%85%E5%8A%9E%E6%B8%85%E5%8D%95/id1563126946?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/38/c6/b5/38c6b53f-def2-7ca5-8145-f3dd0ebcbc0e/AppIcon-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Free Calculator Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 146,
    "slug": "breethe",
    "name": "Breethe - 冥想和睡眠",
    "description": "与其在您的待办事项列表上增加更多的冥想和健康项目，不如让它轻松地融入您的日常生活中，而我们会尝试以幽默感来做到这一点。我们希望成为您一天中最好的“和平”；）。 ， 您会得到什么：  我们不断增长的有效内容图书馆（超过1500条曲目！）包括：  ¥到Zzz的方式的A到Z：  Breethe为您提供了最多的调音，调音和调音的方法，包括冥想，催眠疗法（我们是唯一拥有此功能的人！），敲击，睡眠故事，睡前可视化，音乐和声音。  ¥‍‍您的日程安排中的自我护理：  该应用程序的组织结构非常直观，可让您轻松适应忙碌的一天，包括“开始您的一天”，“休息一下”和“进入睡眠”。无论您是下午的不景气还是深夜的烦恼，",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 60,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/38/17/35/38173550-a4e2-8d12-64fd-08ae292ac129/BR_NEW_-_apple_01_5.5__U2013_8.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e1/9b/d3/e19bd34a-4977-0a79-ba66-29ba869588fb/4ff144e9-489d-49e5-813d-61307167920c_2_BR_NEW_-_apple_02_5.5__U2013_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0c/9d/56/0c9d56d2-e221-0beb-f1b2-fe5e768deaf0/3_BR_New_Anxiety_-_apple_01_5.5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b9/88/f8/b988f886-2630-e96d-d190-11a225e9ad49/64cf4275-79ea-432f-a153-cf92216a4e06_5_BR_NEW_-_apple_05_5.5__U2013_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a9/3c/f2/a93cf2fa-555d-e8f5-3b34-f60fbc7a66ba/CO_Feel_Better_5.5_-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/breethe-%E5%86%A5%E6%83%B3%E5%92%8C%E7%9D%A1%E7%9C%A0/id920161006?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5f/a9/ba/5fa9bacb-2a68-3abe-3047-835dcf3caae1/AppIcon-0-0-1x_U007emarketing-0-8-0-0-0-85-220.png/512x512bb.jpg",
    "developer": "OMG. I Can Meditate! Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 147,
    "slug": "taomix-2",
    "name": "TaoMix 2 - 睡眠声音与焦点",
    "description": "放松自己，用TaoMix 2获得更好的睡眠。 让自己置身于放松和身临其境的大自然氛围。个性化您的创意，并与您的亲人分享。  立即下载TaoMix 2，进入无限的声音世界。   使用方法：   TaoMix 2提供一种独特、简单的方式，让您可以创建自己的放松音景，音景可以随时间不断变化，带您沉浸其中。  1. 将令人放松的声音添加到音景。 从中国高品质声音中选择或者输入您自有的声音。您可以根据喜好添加任意数量的声音，这些声音会以色盘的形式呈现。  2. 修改您合成的作品。 移动色盘和白色光标：一种声音距离光标越近，它的音量就越大。  3. 坐下来，放松自己......  在大自然的神奇歌声中迷失",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 12636,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "2"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/e0/b3/6f/e0b36f45-bea3-e231-ddec-2585cc9bed7c/dec80bbe-9d83-45f9-968c-42c524fe5610_zh-Hans-01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/6c/a6/ec/6ca6eccb-0eb1-04bd-34df-eda4d6de4644/12bb2ed3-b755-41ff-ba87-79031d1a08f7_zh-Hans-02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/b4/62/21/b4622112-2fc1-f11f-6a4d-23078e46ffea/b5707dc0-000f-4bad-a311-ee72599454cc_zh-Hans-03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/5c/ed/be/5cedbe1a-90c6-4a5e-645e-fa20e7a77724/3db2b788-dae5-4c28-911e-4ed9faa6502f_zh-Hans-04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/c3/9d/3f/c39d3fba-efda-2449-a975-927f8f693e8b/2bc9ed1c-bfaf-434c-92ba-4c7bf330fa43_zh-Hans-05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/taomix-2-%E7%9D%A1%E7%9C%A0%E5%A3%B0%E9%9F%B3%E4%B8%8E%E7%84%A6%E7%82%B9/id1032493819?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/39/60/d0/3960d054-cafb-5852-3656-fa587b4689f2/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "MWM",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 148,
    "slug": "id6443619958",
    "name": "睡眠记录Tracker",
    "description": "这是一款助眠神器，倾听自然之音，尊享高品质睡眠我们精选优质助眠音频，让失眠人群在冥想静心缓缓入睡，养成健康的早睡习惯，使你保持作息规律，将生物钟调节到最佳状态，令生活工作增强动力，保持效率的同时心情舒畅给您一个暖心的睡眠体验。 这个世界每天有成千上万种的声音，海底之谜、风吹麦浪、夜窗听雨、山海间纯净的自然之音，一起来聆听这个世界的声音吧，沉浸享受在当下，不再因为忧虑焦虑而无法安睡 记录睡眠功能可以监测睡眠时长，周围的噪音及设置提醒闹钟。  高级订阅： •确认购买时，将向iTunes帐户收取费用 •订阅会自动续订，除非在当前期间结束前至少24小时关闭自动续订 •帐户将在当前期间结束前24小时内收",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 140,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/43/6a/3c/436a3c05-89d4-52a8-11af-c14ab0ec677e/79094306-c22f-4506-bc5b-7c6b737173da_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/c0/6f/34c06f5f-19fc-fcfa-8cee-5a54f5eecc53/a0629ef3-30b1-4030-9e66-a521dde9f654_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/93/4e/2d/934e2d68-411c-ef01-43b0-4ea5ebb135b0/f9ab661a-38a8-46d3-bafa-29e45b25be1c_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f4/22/f5/f422f581-7e2d-ecdc-df3c-90b3883c32ee/249f2d5d-7e77-41e4-a036-0d53e8ef8936_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/56/73/56/56735642-2cd8-f97c-6d6e-bc5d098b1c53/b8d14973-ba19-4de6-8be6-eb77ec80eb35_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9D%A1%E7%9C%A0%E8%AE%B0%E5%BD%95tracker/id6443619958?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2a/e2/46/2ae2467d-a00c-e382-baf2-51acd58a63df/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "ShenZhen Meiyinet Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 149,
    "slug": "id6748277959",
    "name": "我的食谱 -食谱管理 采购清单 烹饪计划和记录 食谱大全",
    "description": "「我的食谱」是一款专注于解决食谱管理与食材采购的应用。帮助您轻松管理食谱，直接把食材加入采购清单，提升烹饪效率。  主要功能： - 自由创建食谱：图文结合记录独家秘方，步骤分解清晰易懂。 - 灵活分类体系：支持自定义分类（如中餐/烘焙/低卡）与多标签标记（#快手菜 #儿童餐）。 - 多维度浏览：按分类、标签或关键词快速检索。 - 采购清单：将食谱中的食材一键加入采购清单，方便购物。还可以手动添加其他食材。支持小组件，不用打开 app 也能轻松买菜。 - 烹饪计划：安排一日三餐，食材自动加入采购清单。 - 烹饪记录：记录每次烹饪的食谱、图片与心得，支持按列表或日历查看。 - 点菜单：多人协作决定",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 11,
    "platform": "iPhone / iPad",
    "tags": [
      "我的食谱",
      "食谱管理",
      "采购清单",
      "食谱大全"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1c/6b/50/1c6b5053-e3c0-fca9-5671-2b49ac08187a/_U9996_U9875.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cb/03/44/cb034411-dd91-69ef-2576-62c4df695e76/_U70f9_U996a_U8bb0_U5f55.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4e/14/82/4e14828d-ea12-3418-247c-88b6bb5b9645/_U98df_U8c31_U5e93.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6e/ec/3d/6eec3dca-eda3-64e9-03f1-542a459f655a/_U91c7_U8d2d_U6e05_U5355.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/10/bb/1a/10bb1a02-fbec-55ca-b969-1b618d9bc671/_U5c0f_U7ec4_U4ef6.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%91%E7%9A%84%E9%A3%9F%E8%B0%B1-%E9%A3%9F%E8%B0%B1%E7%AE%A1%E7%90%86-%E9%87%87%E8%B4%AD%E6%B8%85%E5%8D%95-%E7%83%B9%E9%A5%AA%E8%AE%A1%E5%88%92%E5%92%8C%E8%AE%B0%E5%BD%95-%E9%A3%9F%E8%B0%B1%E5%A4%A7%E5%85%A8/id6748277959?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/36/a3/b0/36a3b0b7-225e-827a-67b9-dcb5fdcb0f4c/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "文志 曾",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 150,
    "slug": "id1145744790",
    "name": "健康锅食谱|烹饪和学习",
    "description": "现在的生活方式使得很难有家庭烹制的营养美味的食物。我们似乎从来没有时间转向现成的食物作为替代品。这就是健康瓦罐可以采取行动的地方，只需最少的准备和烹饪时间，您就可以烹饪和学习简单而健康的瓦罐食谱。  健康瓦罐食谱应用程序包含具有广泛成分含量的食谱，例如最小  成分到健康成分。  以下是此应用程序的功能：   1. 易于遵循的食谱  2.离线访问和同步食谱一旦有新的食谱给你  3.按类别浏览食谱  4. 根据季节、趋势和浏览次数最多的食谱和类别获取特色食谱和类别。  5. 将食谱标记为以后烹饪的最爱或容易找到。  6. 在 Facebook、Twitter、Whatsapp 或任何其他社交媒体上",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/9b/6e/38/9b6e3814-49c6-791d-4d30-13cfb0f5ae4d/fdfb9195-be78-4bd4-befd-55ec67a3f152_iPhone_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/08/50/89/0850893a-107c-64ea-1ced-2c59a2711495/59e357bf-20de-40dc-a1e2-9af6a628a0dc_iPhone_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/c6/d3/d3/c6d3d3b7-6a16-b9d6-b985-35d1f3f94c32/ca919825-3ca1-4edf-b41e-d0727e1609dd_iPhone_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/5f/f3/72/5ff37241-e256-cc12-b033-ed9ff0e62eb4/fa63d746-dd80-4804-9eda-02adc1f7a922_iPhone_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/65/d4/63/65d4636e-4e09-e91c-8611-f1019fd5eeb1/7b45146b-130c-4d65-9851-037b26c5039d_iPhone_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%81%A5%E5%BA%B7%E9%94%85%E9%A3%9F%E8%B0%B1-%E7%83%B9%E9%A5%AA%E5%92%8C%E5%AD%A6%E4%B9%A0/id1145744790?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/87/9f/9e/879f9e99-ebbd-0740-50cc-057e9958f4ce/AppIcon-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Supercharged Bytes LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 151,
    "slug": "id434212566",
    "name": "豆果美食-菜谱食谱视频菜谱大全",
    "description": "汇聚 3 亿美食用户，精选 300 万道美食菜谱，迸发美食灵感，尽在豆果美食。  【主要功能】 ——发现热门内容：  从吃货日常“家常菜”到全球各国 “各地美味”，有无辣不欢“下饭菜”，也有新手小白“快手餐”在这里找到你365天的每一餐，海量食谱、菜单任你挑选！千万厨娘、厨神在此集结，各种生活相关优质内容呈现，品质趣文，想看就看！   ——在线课堂：  美食视频在线教学，直击现场，大咖0距离面授厨房秘籍，在线互动问答，助你扫清烹饪路上的所有难题。  ——笔记：  美食爱好者的交流平台，分享你的生活点点滴滴，与千万爱吃的灵魂们一起，缔造美好生活！  ——商城：  帮您严格甄选品质好物，把关商品质",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 199430,
    "platform": "iPhone / iPad / Mac / Apple Watch",
    "tags": [
      "豆果美食"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/07/2e/a1/072ea1eb-2053-15d2-056f-9b8387a93808/651c4f3d-5d5b-4cba-a21f-194f0c15ba11_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4b/e6/86/4be68693-c424-6c2c-72fc-033286bb5e0c/26491c75-5e2c-4bc3-b68f-bf60314fb122_02-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2f/ce/fa/2fcefacc-b7b0-bd5f-b255-5eb7eab68891/ae91abf4-683a-4fe3-9f59-e72e53b94c83_03-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ab/74/48/ab7448bf-b8a9-9b6f-0087-5ee96b654f63/25e8a979-c004-4ce7-99a5-fdc07aafeffa_02-_U4e09_U4ebf_U98df_U53cb.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7b/cd/33/7bcd33fa-cacc-b4de-6f12-712fdf37a8e6/26d28de0-da8d-47fd-84ed-537ef0b91362_04-_U7f8e_U98df_U8fbe_U4eba.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B1%86%E6%9E%9C%E7%BE%8E%E9%A3%9F-%E8%8F%9C%E8%B0%B1%E9%A3%9F%E8%B0%B1%E8%A7%86%E9%A2%91%E8%8F%9C%E8%B0%B1%E5%A4%A7%E5%85%A8/id434212566?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0f/f8/a2/0ff8a28a-689f-3ace-8f45-039a0fbe64f3/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Douguo Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 152,
    "slug": "id6445985283",
    "name": "俄语翻译-零基础俄语学习词典翻译软件",
    "description": "俄语翻译是专门为俄语零基础的用户学习俄语而开发的一款专业&简洁的俄语学习翻译app，地道发音、精准语音识别、准确ocr图片识别能够更好的帮助喜爱去俄国旅行的用户与当地朋友畅享交流，很好的在生活、工作、学习、旅行等方面帮助用户的的俄文翻译助手。  APP功能全面，界面也很清爽简洁，其主要核心功能包含：  ===中俄语音对讲翻译==== \t特别受俄国旅游的小伙伴的喜欢，能准确的把语音转化为文本内容，并快速翻译成中文与俄文，支持中俄语对讲互译。  ===中俄拍照翻译==== \t超级精准的ocr图片识别，支持手机拍照及相册中俄文照片，轻轻一按结果就显示，绝对是出行的必备工具。  ===中俄文本翻译==",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 245,
    "platform": "iPhone / iPad",
    "tags": [
      "俄语翻译"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/ce/13/29/ce13293a-1837-837f-f892-1a94d3e27136/2eff9388-c7b3-4a25-bd22-47c057536062_5.5-ru-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/8e/ab/78/8eab7838-7b89-66e0-8297-3f8fcf4a6824/445ca4bf-bc0f-4747-a779-c61a55600cc6_5.5-ru-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/db/d6/52/dbd65208-8379-668e-f271-96ee1b831924/ec03abed-a91a-4774-b0d9-c1badde9e210_5.5-ru-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/0a/07/a9/0a07a946-df50-2351-2c48-8de233703ce5/a74a963e-1298-4d65-a371-772ec7ef9212_5.5-ru-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/29/7d/ca/297dca42-9b40-324e-d940-471b5e86088c/dfa01e0e-d6f2-4a90-b312-cbde8de90858_5.5-ru-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BF%84%E8%AF%AD%E7%BF%BB%E8%AF%91-%E9%9B%B6%E5%9F%BA%E7%A1%80%E4%BF%84%E8%AF%AD%E5%AD%A6%E4%B9%A0%E8%AF%8D%E5%85%B8%E7%BF%BB%E8%AF%91%E8%BD%AF%E4%BB%B6/id6445985283?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/62/46/9e/62469ef0-afc3-6876-f2db-e83826798f04/AppIconru-0-0-1x_U007ephone-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "德优 林",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 153,
    "slug": "id353115739",
    "name": "网易有道词典-专业查词翻译学习助手",
    "description": "网易有道词典，10亿+用户在用的专业AI查词翻译助手，支持124种语言翻译 依托网易有道20年教育科技积累、有道子曰大模型和权威词典资源，为学习、办公、考试、留学、出国等跨语言场景提供一站式服务  【权威词典，专业查词、地道发音】 ·覆盖《全新牛津词典》《新牛津英汉双解大词典第2版》《韦氏大学英语词典》《柯林斯高级英汉双解大词典》《世纪汉英大词典》、《韩中大词典》《中韩大词典》、《现代汉语规范词典》《古代汉语字词典》等权威词典，覆盖词汇量185万+ ·内置六大专业术语库，覆盖经济、金融、医学、数学、物理、化学领域 ·提供专业释义、网络释义、地道发音指导、双语例句等查询能力，帮助理解真实语境、固",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 585581,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/77/69/49/7769496f-20c1-1b04-c736-6fea9337d842/iPhone_6.9_01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/b7/24/5eb7249d-b691-38f2-6d6f-70ebc1a20e76/iPhone_6.9_02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ff/67/81/ff67810d-fda1-0079-fe59-15f624206617/iPhone_6.9_03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/26/27/1a/26271ad6-1d60-6f9f-e275-7fd20cfcd301/iPhone_6.9_04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/93/3c/b3/933cb314-25fa-679e-8dbf-7ef47a5cc115/iPhone_6.9_05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BD%91%E6%98%93%E6%9C%89%E9%81%93%E8%AF%8D%E5%85%B8-%E4%B8%93%E4%B8%9A%E6%9F%A5%E8%AF%8D%E7%BF%BB%E8%AF%91%E5%AD%A6%E4%B9%A0%E5%8A%A9%E6%89%8B/id353115739?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/26/31/ea/2631ea46-2287-cd54-53c4-ea872883489b/AppIcon-0-1x_U007epad-0-11-0-85-220-0.png/512x512bb.jpg",
    "developer": "Beijing NetEase Youdao Computer System Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 154,
    "slug": "id1373655407",
    "name": "智慧宫翻译-阿汉词典",
    "description": "智慧宫翻译是宁夏赛洛丝网络科技有限公司面向全球推出免费的中文阿拉伯语翻译、阿汉词典、中阿词典软件，包含阿拉伯语学习、阿汉单词查询、汉语阿拉伯语在线翻译、汉语阿拉伯语语音识别、汉语阿拉伯语语音朗读、拍照翻译、人工翻译等功能，并支持中文、英语、阿拉伯语三种语言界面。为广大学习阿拉伯语学生、中阿双语从业者、阿拉伯语爱好者提供查词、翻译、学习等一站式服务。",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 91,
    "platform": "iPhone / iPad",
    "tags": [
      "阿汉词典"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/55/45/44/55454412-00b6-e80b-5c42-c4c0dd9e802c/_U4e2d_U963f_U53cc_U8bed_U8bcd_U5178.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cc/3c/5b/cc3c5bb1-3cfb-76dc-a8ef-d902fa674495/_U4e2d_U963f_U4e92_U8bd1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ae/f2/71/aef271d0-58fd-1138-e6df-decb679cbc89/_U7545_U80cc_U5355_U8bcd.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dd/27/81/dd27811c-962e-c729-0fdb-5e205ae65479/_U53cc_U8bed_U77ed_U6587.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d4/91/f3/d491f342-da14-4535-0c24-aebc583c57c5/_U56fe_U4e66_U5546_U57ce.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%99%BA%E6%85%A7%E5%AE%AB%E7%BF%BB%E8%AF%91-%E9%98%BF%E6%B1%89%E8%AF%8D%E5%85%B8/id1373655407?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3b/ae/a3/3baea3d8-b8b4-e0d2-ffd6-04d6500c8ebb/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Ningxia Wisdom Palace Internet Culture Communication Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 155,
    "slug": "id1055328426",
    "name": "我要自学网一专业的职业技能学习软件",
    "description": "学办公、学设计、学编程、学会计...什么都有，我要自学网苹果客户端， 随时随地轻松学！ 我要自学网成立于06年，是国内最早最专业的视频学习平台之一。至今拥有六百多套原创的教学课程，两千多万的注册会员，每天为数十万的用户提供便捷的学习机会。普及技能，我们一直在努力！今天，苹果客户端的推出，将使学习不再受时空的限制，随时随地轻松学。更多课程，更多功能，快来体验吧！“掌”握知识 我要自学网！  【电脑办公】word,excel,vba,ppt,wps,visio,windows,计算机等级考试等人人自学的电脑入门教程。  【平面设计】ps,cdr,ai,UI设计,摄影修图,精雕教程,人像磨皮,手绘板",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 2847,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/12/59/9b/12599b1a-aa77-89df-c3f8-7401ef87b93b/a812ed08-44f4-4f86-ba34-feb3ed5d6277_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/0d/a2/83/0da283f1-521e-02e2-4fa7-b479d76ecaf5/5a39b77f-c6ba-4ac5-aa1d-17b812598b83_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/99/f7/55/99f75517-3e66-00d1-ab48-4db1eb36cf97/a995d000-6dd2-495f-b3d8-9cc77dc0916e_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/a0/93/78/a093789d-7d52-0a07-e36e-25ae04d9c437/607b0ee8-9aad-4c31-ba4e-b7ab66b39881_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/3e/e2/e7/3ee2e7cc-ce0b-f1e4-dfe1-e3d3390ced08/b1c0f441-35a8-45f6-a074-6b4c2e942013_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%91%E8%A6%81%E8%87%AA%E5%AD%A6%E7%BD%91%E4%B8%80%E4%B8%93%E4%B8%9A%E7%9A%84%E8%81%8C%E4%B8%9A%E6%8A%80%E8%83%BD%E5%AD%A6%E4%B9%A0%E8%BD%AF%E4%BB%B6/id1055328426?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4e/20/ec/4e20ec32-1768-456c-6e4f-eee31a61845f/AppIcon-0-1x_U007emarketing-0-8-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Foshan Fzisen Education Advisory Service Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 156,
    "slug": "vicoa-codex-claude-ai-ide",
    "name": "Vicoa: Codex & Claude AI IDE",
    "description": "Vicoa (Vicoa Code Anywhere) is the best agentic IDE for running Claude Code, Codex, and other coding agents in parallel on any device. Start coding on your laptop, continue seamlessly on your phone or tablet, and never miss an important moment when your AI agent needs your input.  Vicoa was built fo",
    "category": "Developer Tools",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 23,
    "platform": "iPhone / iPad",
    "tags": [
      "&",
      "AI",
      "IDE"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/38/d4/61/38d461e8-e201-917b-2fd5-8738bfd398a6/4cn@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0d/6f/4a/0d6f4a6e-a619-4e44-138a-f7c02d05b930/2cn@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/07/2d/e7/072de7da-30ff-4baf-74f5-692baa37f5ce/5cn@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e5/c6/50/e5c650c3-a8e8-2135-d2e3-3439158ffade/1cn@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/68/e6/d4/68e6d43c-6d12-e39c-15e2-0444a7af53f6/3cn@3x.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/vicoa-codex-claude-ai-ide/id6751626168?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/65/f5/69/65f56909-6d1b-d1d3-dc05-8cc871c4e6e6/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "BETTERBIT PTE. LTD.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 157,
    "slug": "id6449191339",
    "name": "程序员单词 - 计算机编程入门必备软件&英语学习宝典",
    "description": "程序员单词提供了学习计算机术语的最简单方式。此应用的设计初衷是使英语学习成为一种享受的过程。有了这款工具，您可以轻松愉快地掌握与计算机相关的英语词汇。 学习过程非常简单： * 每节课学习10个新词 * 每天只需投入5分钟来学习 * 3个月内累积学习1000个词汇 在程序员单词的学习旅程中，您将体验到科技与语言学习的无缝融合。对编程初学者而言，它是必不可少的工具，对希望提高英语水平的人而言，它是真正的宝藏。坚持每日英语学习，提升您的英语水平。计算机编程的世界正在您的指尖等待，今天就开始您的语言学习之旅吧。  【内购说明】 自动订阅服务描述：无限制访问所有功能，移除所有广告 月订阅:CNY¥18.",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 365,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/25/92/04/25920463-b26c-d49c-f5fb-749b3abc5671/9cef3614-1b32-49a8-a86e-a1e93e85c53d_0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/d0/4b/db/d04bdb23-b7c0-c42f-d213-3f0c0008e3d6/646c81bb-5677-4c46-bd78-9efea9d5e453_15.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e1/f4/85/e1f48557-0a40-8d5e-1e12-dc137add8b1e/860dca36-db8c-4d6b-af7f-3ddcd295c776_16.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/4b/e1/d3/4be1d356-816a-fe95-ceef-af3aada25108/682bcebd-8b2a-479e-a12d-260522ea2484_17.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/de/ec/7a/deec7a9c-f800-0bdd-97a6-f127e4dfda56/92a04e43-e73f-442e-acc5-9f79fa35bf41_18.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%A8%8B%E5%BA%8F%E5%91%98%E5%8D%95%E8%AF%8D-%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BC%96%E7%A8%8B%E5%85%A5%E9%97%A8%E5%BF%85%E5%A4%87%E8%BD%AF%E4%BB%B6-%E8%8B%B1%E8%AF%AD%E5%AD%A6%E4%B9%A0%E5%AE%9D%E5%85%B8/id6449191339?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/5d/65/63/5d65632d-9976-9f13-b53d-33731ded1257/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "淑环 关",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 158,
    "slug": "panecal",
    "name": "Panecal 科学计算器",
    "description": "[描述] Panecal是用于诸如信息工程，机械工程，动力学，测量和构造等技术工作的科学计算器应用程序，对工程师和理科学生而言是必不可少的项目。  Panecal科学计算器可以显示数学公式并轻松校正。输入时显示公式，可以防止输入错误和计算错误。 Panecal具有诸如编辑和重新计算过去输入的计算公式之类的功能，以及使用变量存储器仅更改特定值并进行计算的功能。  您可以点击屏幕上的过去公式，将光标移动到要编辑的位置。 Panecal允许您滑动以滚动浏览公式，以及复制和粘贴文本公式。 Panecal是一款功能强大且灵活的应用程序，具有直观的用户界面。  [特征] - 使用过去的公式重新计算 - 通",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 7460,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/41/02/ee/4102ee92-f6ff-6ade-145d-2fbd30bc290f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/25/cc/fd/25ccfd4d-ab16-17a4-39d6-8d8117368c8f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/70/50/27/70502707-f94e-0936-e313-8c8a791c278f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/89/85/ab/8985ab74-6788-001d-326c-f1c08afda38b/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/panecal-%E7%A7%91%E5%AD%A6%E8%AE%A1%E7%AE%97%E5%99%A8/id668500803?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/84/89/ce/8489ce5b-82e6-b024-a7fb-c219bc0560a8/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "Noriyasu Kutsuzawa",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 159,
    "slug": "calculator",
    "name": "Calculator # - 科学计算器",
    "description": "◉ 全球下载超过11,000,000次 ◉ 美国、英国、澳大利亚、加拿大、德国等国最好的免费实用应用 ◉ 在ILoveFreeSoftware.com获得评分和评价  Graphing TI-83、TI-84、TI-89、卡西欧FX(Casio)、夏普Sharp EL等计算器的免费替代之选  Calculator # – 专门针对iPhone/iPad推出的免费、简洁、多功能计算器，现隆重推出能满足各类用户需求的多种功能：无论您是基本计算用户，还是高级用户，如科学计算用户、程序员、工程师和数学专业学生等，本应用配备强大的数学核心和代数引擎，支持数学演示，是所有用户的理想工具。Calculato",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 61962,
    "platform": "iPhone / iPad",
    "tags": [
      "#"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/70/10/57/7010574e-b881-2f23-ed70-91092c6d632f/00e3362e-18aa-4149-8a42-db8fac3ae340_iP8_FREE_Chinese_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/51/df/81/51df819b-999f-7cae-5749-88df373cd410/4fe8800b-8bbd-4731-afd6-626aa74a7584_iP8_FREE_Chinese_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/ee/3f/bc/ee3fbc37-ddce-8115-a67a-cf99355af5ba/f60665e6-6661-4240-968f-fcb37bc84996_iP8_FREE_Chinese_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/44/e7/82/44e782f2-456f-59d8-f43b-0b1949411455/ae78aa7d-f316-4f91-980b-09958bed0807_IP8_Export_Chinese_Sim_06.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/f8/1d/7b/f81d7bdb-d682-1004-74b8-e926556bc2ab/29d0c40b-4050-4ae0-a534-9c9470f1815b_IP8_Export_Chinese_Sim_07.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/calculator-%E7%A7%91%E5%AD%A6%E8%AE%A1%E7%AE%97%E5%99%A8/id458535080?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/53/d4/38/53d4388b-6e4c-811c-101f-591b51347092/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-0-85-220.png/512x512bb.jpg",
    "developer": "An Truong",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 160,
    "slug": "id580778301",
    "name": "分数计算器 Plus - 万能木工计算器",
    "description": "分数计算器，是处理日常分数问题最好的、最简单的工具。计算分数：加减乘除。轻松将分数转换为小数：   - 找不出时间来检查孩子的数学作业吗？ 现在可以了: 检查分数作业只需几秒钟。  - 需要为更多的嘉宾调整菜谱数量？ 它会以杯子和茶匙为单位计算数量。  - 正在处理尺寸计算的工艺品或居家工程？ 不用在纸上进行双重或三重计算：用分数计算器进行正确的计算。  这是一款易于使用的分数计算器，带有超大显示屏和大按钮。  功能：   - 数字和按钮都清晰而巨大，从远处就能一目了然。  - 方便的三重键盘显示让你可以快速输入！ （输入三又四分之三只需点击屏幕3次！）。  - 每个分数结果会自动精简为它的最",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 1413,
    "platform": "iPhone / iPad",
    "tags": [
      "Plus"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/de/59/12de5947-17e6-6d48-3dd6-512862f84c1c/zh-CN_01.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fb/14/1b/fb141b7e-64f8-fa36-c8c0-014bbec3194a/zh-CN_02.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/cf/41/52cf41ff-42b4-5175-138f-8966bcc82458/zh-CN_03.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/66/32/d3/6632d342-3220-ac65-62cd-4ec71016395f/zh-CN_04.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b6/32/21/b63221a8-86f0-0af1-668c-cafe1d30150c/zh-CN_05.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%88%86%E6%95%B0%E8%AE%A1%E7%AE%97%E5%99%A8-plus-%E4%B8%87%E8%83%BD%E6%9C%A8%E5%B7%A5%E8%AE%A1%E7%AE%97%E5%99%A8/id580778301?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/29/6d/c4/296dc4e1-df6f-e148-7126-c5e547c4596f/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "DigitAlchemy LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 161,
    "slug": "id6448638438",
    "name": "计算器 - 无广告更流畅",
    "description": "计算器Max，计算简单生活。 0、超棒的科学计算器 1、实时计算 2、现实输入过程 3、显示计算历史记录（带回收站功能） 4、各类快捷操作，助您高效使用    【VIP 会员】 - 一次性购买，后续不会在有任何费用。无订阅持续扣费。   - 付款： 用户确认购买并付款后记入iTunes账号。 - 取消续订： 如需取消续订，请在当前订阅到期24小时以前，手动在iTunes/Apple ID 设置管理中关闭自动续订功能。 - 续订： 苹果iTunes账户会在到期前24小时内扣款，扣款成功后订阅周期顺延相应期限。 - 会员协议：https://www.kdocs.cn/l/cbPOPTT96TZ3 ",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 10100,
    "platform": "iPhone / iPad",
    "tags": [
      "计算器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/05/40/46/05404667-b297-2922-2833-6130012473bf/fb6197b0-1c1d-4905-bce0-6eb575e532a9_491709624610_.pic.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/28/f0/4d/28f04dd8-2d38-18b1-90c7-972bdbd5244e/af9bd343-6255-41a4-9ff9-5e84ef3e92c4_501709624610_.pic.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/48/1c/cd/481ccd8d-5a46-845e-035f-1c2137fba8f5/2076b835-c2c2-46d3-940c-6b83babed0fe_1971711736621_.pic.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%A1%E7%AE%97%E5%99%A8-%E6%97%A0%E5%B9%BF%E5%91%8A%E6%9B%B4%E6%B5%81%E7%95%85/id6448638438?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/40/e5/45/40e5451a-23aa-ac97-cd0e-51c96c85cd3a/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Chengdu Cangmo Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 162,
    "slug": "id6471782542",
    "name": "写作机器人-AI写作机器人与文案生成器软件",
    "description": "一款专业万能AI创作APP，您可以用来写文案、写作文、写小说、写诗词、写周报等等，也可以向AI问答解决您的各种难题，也可以AI绘画，创作自己喜欢的画作。主要包括以下功能： 1.AI创作     写文案、写作文、写脚本、写文章、写公文、写小说、写诗词、写周报，帮您写各种作品 2.AI问答     有问题问AI，AI帮您解决各种复杂问题，无论工作还是生活问题都可以向它求助 3.AI绘画     输入绘画内容，AI帮您创作精美图片 4.发现   浏览推荐内容，热门文章每日更新  隐私政策：http://dashiwenan.xyz/privacy-policy.html 服务条款：http://da",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 65,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/98/46/08/98460820-26d4-c1db-5e17-30465f424ddb/131b4743-b7d5-4240-ad09-b9eea0330bc5_WADS_iPhone15_Pro_0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/be/d9/ab/bed9abb5-9d1b-b4dd-09f9-a3888a152327/16e80ee9-ec43-47c6-965d-c7f0ab711afb_WADS_iPhone15_Pro_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/41/8e/5b/418e5b2a-337f-6bfc-b202-8bb009bfbccb/f90372ca-c3ca-4de1-8fb8-fe5542fd2297_WADS_iPhone15_Pro_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/f1/14/51/f114519f-1f89-3b21-e150-9d4b0c72b8b2/a5eeee89-5bbb-4244-83ad-8d5c3b4aa865_WADS_iPhone15_Pro_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/ba/1a/55/ba1a559c-6ed0-e644-9179-191c90d4ce08/8883a213-d832-481d-9cfb-33ed4e021a4b_WADS_iPhone15_Pro_4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%86%99%E4%BD%9C%E6%9C%BA%E5%99%A8%E4%BA%BA-ai%E5%86%99%E4%BD%9C%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%B8%8E%E6%96%87%E6%A1%88%E7%94%9F%E6%88%90%E5%99%A8%E8%BD%AF%E4%BB%B6/id6471782542?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e3/68/6c/e3686cf3-ee96-ad1e-b332-ea63cbef9ebe/AppIcon-0-0-1x_U007epad-0-0-0-85-220.png/512x512bb.jpg",
    "developer": "国文 许",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 163,
    "slug": "id6446750752",
    "name": "喵巫AI-一只神奇的小猫猫，ai文案写作工具，小说对话专家。",
    "description": "************喵巫AI，做完美的AI工具************ 喵巫AI是一款AI工具大合集，基于超专业的AI大数据计算模型，提供任何您想要的创作、写作、娱乐、聊天、解答、文案以及其他高级AI功能，可以帮助您完成生活、工作、娱乐、学习上的任务。 喵巫AI可以完成许多任务，拥有无限的可能性： * 写任何东西：顶尖文案，作文，创作标题，探店任务，抖音文案，小红书文案等等 * 创意：诗歌、歌曲、头脑风暴的想法、研究 * 基于现有知识回答问题。 * 提供给您最佳法律和维权的建议。 * 给您的论文降重，是论文写作的利器。 * 将英文文本翻译成其他语言。 * 将文本翻译成编程命令，翻译成计算机",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 8,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷",
      "喵巫AI"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/60/91/aa/6091aa41-d4e6-6a95-d42d-1515c611b66d/9e26ca9a-1957-4dd9-9733-3d371995151f_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/65/7b/00/657b0057-eaf8-3a5c-aa7c-d2ca2135db9f/812b0c7a-8cc5-42f7-8e0d-05d63ab72548_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/18/fc/8a/18fc8a7c-5e6c-e275-f0a1-d9b555bf695d/eb842685-dbcc-4bea-86e5-fd149f87caef_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/77/a5/2c/77a52cef-8950-c884-9070-98128e46701f/c93a8527-7ba8-4fc8-b3e3-e93ab06632ed_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e3/83/68/e3836801-33e5-8af2-f5bd-4f32b391bc46/5d3ead52-2ea6-439a-af8e-6cd266dab883_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%96%B5%E5%B7%ABai-%E4%B8%80%E5%8F%AA%E7%A5%9E%E5%A5%87%E7%9A%84%E5%B0%8F%E7%8C%AB%E7%8C%AB-ai%E6%96%87%E6%A1%88%E5%86%99%E4%BD%9C%E5%B7%A5%E5%85%B7-%E5%B0%8F%E8%AF%B4%E5%AF%B9%E8%AF%9D%E4%B8%93%E5%AE%B6/id6446750752?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/db/9c/26/db9c26e9-f60b-4fb6-1f54-03bd2df63182/AppIcon-0-0-1x_U007epad-0-0-85-220.png/512x512bb.jpg",
    "developer": "静 赵",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 164,
    "slug": "id6466733523",
    "name": "千问 - 阿里AI助手",
    "description": "千问APP是体验最新、最强千问大模型的第一入口，“回答聪明，帮你办事”，旨在成为你在工作、学习、生活中的AI助手。  【对话问答】 超强大模型，回答更聪明； 拥有优质知识源，更擅长专业领域问答； 答案结构化呈现，主动推荐图表、视频辅助理解。 思考研究全新升级，面向复杂专业问题，提供研究级的深度回答。 【工作助理】 全新上线工作助理，支持复杂任务交付，从回答问题升级为完成任务； 可直接交付网页/应用/PPT/Word/Excel/图片等格式的成品文件，打开即用； 依托专业数据，严选skills技能，人机协作交付结果更可靠。 【定时任务】 全新上线定时任务能力，到点自动触发执行并交付结果； 支持周",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 295466,
    "platform": "iPhone / iPad",
    "tags": [
      "千问"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f2/5c/ea/f25cea9f-9cf3-0351-c9b9-a18d232369b6/iOS5.5-1242x2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/70/55/c5/7055c50d-60d5-26c7-1686-68f2d7b6a8ea/iOS5.5-1242x2208-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fb/88/93/fb88935e-3b25-76cc-f521-531c0f898957/iOS5.5-1242x2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/65/4a/e5/654ae51e-4f2a-4332-24b8-e919e7618993/iOS5.5-1242x2208-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f1/15/28/f11528c4-b7ac-6fbc-b6d3-7352395f3203/iOS5.5-1242x2208-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8D%83%E9%97%AE-%E9%98%BF%E9%87%8Cai%E5%8A%A9%E6%89%8B/id6466733523?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/da/c6/36/dac6362f-90ae-85fa-f485-f613026e5e8f/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Zhixin Puhui Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 165,
    "slug": "id6755778624",
    "name": "AI创作喵-写作文案与脚本助手",
    "description": "AI创作喵——让每个人都能写出爆款内容  还在为写作发愁？AI创作喵基于顶尖AI大模型， 帮你秒出口播脚本、小红书爆文、论文报告、营销文案…… 输入一句话，AI替你写完剩下的。 首次订阅立送50万字，马上开始创作！  ================================  【智能续写】 给个开头，AI接着写——小说、脚本、论文、周报， 风格一致，逻辑流畅，告别卡壳。  【智能改写】 粘贴原文，一键升级表达。 口水话变专业范，平淡句变吸睛文案。  【智能扩写】 内容太短？细节不够？ AI帮你充实内容，让文章有料有深度。  【多语言翻译】 中文、英文、日文互译， 出海内容、跨境文案，一",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 24,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/46/ee/41/46ee41b2-2fbc-5296-0ab1-1f4aafae1e97/screenshot1.jpeg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f7/5c/ef/f75cef69-64dc-c5ec-f7c6-f2f1703ea663/screenshot2.jpeg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4d/64/7d/4d647dd2-5502-a962-6bd5-0b8c17ee8c96/screenshot3.jpeg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/35/46/e2/3546e223-4f85-c0d0-20e7-d296632fc25f/screenshot5.jpeg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/52/06/b4/5206b447-ada5-7b37-fcc2-d2a234fccf3b/screenshot4.jpeg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/ai%E5%88%9B%E4%BD%9C%E5%96%B5-%E5%86%99%E4%BD%9C%E6%96%87%E6%A1%88%E4%B8%8E%E8%84%9A%E6%9C%AC%E5%8A%A9%E6%89%8B/id6755778624?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/6d/e8/df/6de8dfc1-2dc7-0190-a95d-49f6985fd49b/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
    "developer": "青青 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 166,
    "slug": "id1480523278",
    "name": "壁纸大全-超清主题动态壁纸制作墙纸精选桌面小组件",
    "description": "壁纸大全，让你的手机每一天都焕然一新！ 壁纸大全为你提供丰富多样的高清壁纸、动态桌面、个性主题和精美头像，让锁屏与主屏更有格调。支持AI智能搜图、桌面组件、铃声制作等多种功能，一站式打造你的专属手机风格。  【核心功能】 • 精选超清壁纸 - 每日更新海量高清壁纸，涵盖游戏、明星、萌宠、古风、情侣、风景、炫酷、唯美等多个分类 - 超高清画质，细节清晰，满足不同风格需求 • 炫酷动态壁纸 - 海量热门动态壁纸与个性锁屏随心选择 - 支持自定义生成动态壁纸，打造专属动态视觉体验。 • AI智能搜壁纸 - 输入关键词即可快速找到心仪壁纸。 - AI智能推荐最符合你审美的个性风格。 • 个性主题装扮 ",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 60412,
    "platform": "iPhone / iPad",
    "tags": [
      "壁纸大全"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/23/fb/6c/23fb6c44-99e4-7eff-9472-6b2777e5c59a/1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/55/d1/f8/55d1f8d6-79a4-7e42-6e6d-60a24847f9f9/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7f/9c/69/7f9c69ff-2976-5967-0663-c656bbb23089/3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/25/87/f5/2587f5ea-3fd4-7e9d-812b-792a94a11ebc/4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/18/c7/a018c733-2966-be54-4fe3-00507660b3c6/5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A3%81%E7%BA%B8%E5%A4%A7%E5%85%A8-%E8%B6%85%E6%B8%85%E4%B8%BB%E9%A2%98%E5%8A%A8%E6%80%81%E5%A3%81%E7%BA%B8%E5%88%B6%E4%BD%9C%E5%A2%99%E7%BA%B8%E7%B2%BE%E9%80%89%E6%A1%8C%E9%9D%A2%E5%B0%8F%E7%BB%84%E4%BB%B6/id1480523278?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c3/0e/75/c30e7524-8681-3de2-2db3-079e7730bf7d/AppIcon-1x_U007ephone-0-1-0-85-220-0.png/512x512bb.jpg",
    "developer": "Hong Kong Runhe Industrial Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 167,
    "slug": "moyo-widgets",
    "name": "MoYo Widgets - 万能桌面小组件锁屏壁纸图标",
    "description": "MoYo Widgets 是一款创新的 All-in-One 小组件应用，提供桌面、锁屏、控制中心、实时活动等多种小组件功能，全面提升你的设备使用体验。通过多种个性化编辑选项，你可以轻松定制每个小组件，让屏幕更美观、更实用，随时随地彰显个人风格！  【新功能】  - 支持小组件无跳转快速启动App  - 适配 iOS 26 系统，享受最新的系统优化  - 支持iOS26小组件透明模式  - 支持最新的CarPlay 小组件  - 灵动岛小组件：灵动岛支持动画、日期、天气小组件  - 控制小组件：专为 iOS 18 设计，独特功能等你体验  - 图案装饰控制小组件：让控制小组件更具创意  - 图",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 3606,
    "platform": "iPhone / iPad",
    "tags": [
      "MoYo"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ff/04/77/ff047706-5e6a-5bf9-1969-4e637741a14e/_U65b0_U9996_U9875-_U4e2d_U6587-_U5546_U5e97_U56fe.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/64/f4/85/64f48540-0d79-5dee-896b-ea6c558e3f37/d27ba8a5-6386-4f85-ac73-27285cfa6f24_App_U9884_U89c8_U56fe-1-_U4e2d_U6587.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/56/d5/30/56d530c3-3d78-a9de-0273-be17516741a0/_U7075_U52a8_U5c9b-_U4e2d_U6587-_U5546_U5e97_U56fe.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/15/1e/04151e48-5aa9-ab78-8a92-f29faf362fcd/ios26.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/83/30/30/833030d6-060c-7211-0952-7f1875083135/c87a6d97-f3b3-4600-b8f3-bc963597042f_App_U9884_U89c8_U56fe-_iOS18-cn.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/moyo-widgets-%E4%B8%87%E8%83%BD%E6%A1%8C%E9%9D%A2%E5%B0%8F%E7%BB%84%E4%BB%B6%E9%94%81%E5%B1%8F%E5%A3%81%E7%BA%B8%E5%9B%BE%E6%A0%87/id6469784726?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8e/88/aa/8e88aaa3-7b78-cdbc-2165-349612868b39/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "MoYo Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 168,
    "slug": "iwidget",
    "name": "iWidget-万能小组件 手机主题商店 灵动岛多彩桌面美化",
    "description": "iWidget - 把每一块屏幕，变成你的风格名片 iOS 专属壁纸美化神器｜专业设计团队打造｜极致视觉体验｜隐私安心无负担 你的手机，是你的风格名片。iWidget 由资深设计团队倾力打造，打破“壁纸只是好看图片”的认知，从交互到质感，全方位打造专属手机美学，适配 iPhone 全机型，让你的手机告别千篇一律，彰显独特格调。它不只是壁纸 App，更是你手机美学的长期伙伴，让每一次点亮屏幕都成为美学享受。  核心亮点 · 每一处细节，都为美学而生 精选高清壁纸库 · 小众不撞款 拒绝网图敷衍，每一张壁纸均经设计师精修调色，涵盖极简、写实、插画、渐变等全风格，每周上新、每月推出主题系列。所有壁纸",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 559,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4c/00/a4/4c00a497-2741-4b31-40e3-d9a00a010ce6/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/56/b2/e8/56b2e863-a33b-29d6-cf4e-8b09101b36f6/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/97/cd/5f/97cd5f17-64a2-77be-4330-4e0d13d436e5/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a2/4c/4c/a24c4c6f-ce7c-cce4-1302-3feb87644f3f/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1d/93/c5/1d93c519-f234-ba56-2558-f37568d1e445/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/iwidget-%E4%B8%87%E8%83%BD%E5%B0%8F%E7%BB%84%E4%BB%B6-%E6%89%8B%E6%9C%BA%E4%B8%BB%E9%A2%98%E5%95%86%E5%BA%97-%E7%81%B5%E5%8A%A8%E5%B2%9B%E5%A4%9A%E5%BD%A9%E6%A1%8C%E9%9D%A2%E7%BE%8E%E5%8C%96/id6760329799?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7f/ff/1f/7fff1f50-6ad9-71e5-233c-62b44e9a4369/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Light Space (jinan) Information Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 169,
    "slug": "id966489322",
    "name": "生辰 — 桌面时间小组件",
    "description": "这是一款关于生、死、心愿与延续的App。  小时候，我以为自己是不会老去的彼得·潘，却终究敌不过健康磨损，容颜老去。 时针转动，生命流逝，但每一次心跳都可以更加有力。  有时候，生命只是一连串的数字，多少年，多少月，多少小时，多少分钟。当你意识到这个时，往往陷入巨大的虚无感之中，惶恐不能自拔。 而现在，这些数字可以成为你重塑生命的坐标，指引你走向更健康、更长久的未来。  生辰 2.0 通过 AI 分析和科学判断，不仅预测生命的终点，更为你铺就延长生命的道路：  - 探索你的生命时钟：了解当下的预期寿命，直面生命的有限与珍贵。 - 发现延寿的可能：看见改变健康习惯能为你带来多少额外的生命时光。 ",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 10122,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "生辰"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ec/a7/d7/eca7d7d1-3e87-b91a-ac18-f9b36735c035/WhatsLife_watch.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a1/a2/9a/a1a29a49-8191-63ff-54b3-a068af6f6809/WhatsLife_01.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/47/69/7a/47697ab0-2635-e3dd-7895-492d366c5f2b/WhatsLife_03-2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/92/cf/d4/92cfd481-2877-d67d-906f-c910a1e80151/WhatsLife_02.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c8/b0/03/c8b0033a-cc9c-9e7b-7757-d664413603ad/WhatsLife_03-1.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%9F%E8%BE%B0-%E6%A1%8C%E9%9D%A2%E6%97%B6%E9%97%B4%E5%B0%8F%E7%BB%84%E4%BB%B6/id966489322?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5c/56/78/5c56783e-a8bf-a5ab-ef5f-c9a2a35237b4/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Ningbo If Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 170,
    "slug": "id384922950",
    "name": "超高清壁纸-壁纸主题锁屏墙纸精选",
    "description": "超高清壁纸 — 让你的手机屏幕焕然一新！  超高清壁纸提供上千种高清壁纸，让你的手机在每一个瞬间都保持新鲜感。我们的壁纸种类丰富多样，包括自然风景、可爱动物等，总有一款能够满足你的需求。  特色功能：  小组件：支持将任意壁纸设置成小组件。支持iOS17待机显示小组件，桌面小号、中号、大号小组件设置。  自动随机壁纸：应用提供9张壁纸为一个相簿，利用iOS17自动随机壁纸功能，实现同一主题的壁纸随机显示。支持点击切换壁纸，解锁手机切换壁纸，每天切换壁纸，每小时切换壁纸。  AI壁纸：利用人工智能技术，制作个性化壁纸。比如：AI海报壁纸，AI头像壁纸，玻璃壁纸等。  每日更新：我们的应用每天都会",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 515165,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/5d/2a/18/5d2a1843-271e-6791-cdac-a376ac6e1062/884a2678-1327-46d0-8a37-c57c1d577316_Apple_iPhone_8_Plus_Screenshot_0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/2d/02/98/2d02988e-3c13-0c1c-1f69-02ed96861354/5e3f1387-b690-4c85-a3a9-ad44bd972ae6_Apple_iPhone_8_Plus_Screenshot_7.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/87/0c/95/870c957f-afd0-6246-5791-71fe76e05001/b30670f4-2733-4f49-9d16-aa68b5f1c2eb_Apple_iPhone_8_Plus_Screenshot_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/2a/e9/94/2ae99454-6a56-105a-ecbb-bd88a28b2f58/e3dba77b-ca65-4314-a1e7-37ede74f2576_Apple_iPhone_8_Plus_Screenshot_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/74/f1/45/74f14562-cea7-4e84-fddc-16c8580a2d89/08e99bcd-b21a-4bd4-bff0-f03b28ee7cbf_Apple_iPhone_8_Plus_Screenshot_6.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B6%85%E9%AB%98%E6%B8%85%E5%A3%81%E7%BA%B8-%E5%A3%81%E7%BA%B8%E4%B8%BB%E9%A2%98%E9%94%81%E5%B1%8F%E5%A2%99%E7%BA%B8%E7%B2%BE%E9%80%89/id384922950?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1d/2b/f6/1d2bf6f4-30f9-b2cb-5223-576b1c2a1f1e/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "红 陈",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 171,
    "slug": "id953753168",
    "name": "壁纸 - 精选高清墙纸图片和背景主题",
    "description": "全新亮点：iOS 26空间景深壁纸支持 1、独家收录大量支持3D空间景深效果的精选壁纸，让时钟、图标与前景自然融合，立体感十足。 2、智能识别人像、宠物、物体等主体，自动生成层次分明的景深效果。 3、提供多种空间主题：极简、星空、胶片、插画、幻想、霓虹等，让每次锁屏都焕然一新。 4、每日上新景深系列，体验真正“有空间”的视觉艺术。 5、让您的锁屏不再只是平面，而是充满层次与生命力的视觉享受。  特色功能介绍： 1、精选海量的高清精美壁纸 2、每日更新，让您紧跟潮流壁纸的步伐 3、提供数十个类别和数百个主题专辑以供筛选 4、左右划屏快速切换预览，享受全屏无死角视觉盛宴 5、独家提供壁纸缩放功能，",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 90343,
    "platform": "iPhone / iPad",
    "tags": [
      "壁纸"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c2/9b/f1/c29bf1f4-c57c-659e-8658-cae55d5114bb/Simulator_Screenshot_-_iPhone_14_Plus_-_2026-04-11_at_17.51.00.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c8/37/ed/c837ed36-0052-9cff-19dc-626b7a208f42/Simulator_Screenshot_-_iPhone_14_Plus_-_2026-04-11_at_17.52.13.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/09/65/05/09650579-43e7-17e9-65b8-bf6926d7cd0d/Simulator_Screenshot_-_iPhone_14_Plus_-_2026-04-11_at_17.53.49.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/3e/e3/323ee37d-f60c-8bc3-c8ba-d9420641219d/Simulator_Screenshot_-_iPhone_14_Plus_-_2026-04-11_at_17.55.13.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/50/b8/44/50b844bb-12b8-59c1-6031-b09e5a4c7370/Simulator_Screenshot_-_iPhone_14_Plus_-_2026-04-11_at_17.54.39.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A3%81%E7%BA%B8-%E7%B2%BE%E9%80%89%E9%AB%98%E6%B8%85%E5%A2%99%E7%BA%B8%E5%9B%BE%E7%89%87%E5%92%8C%E8%83%8C%E6%99%AF%E4%B8%BB%E9%A2%98/id953753168?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/61/8c/e1/618ce148-1d30-ec49-50f7-697c5d676af4/AppIcon-1-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "久海 周",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 172,
    "slug": "id666172186",
    "name": "壁纸主题大全10000+每天更新",
    "description": "美图高清壁纸简介： ios平台上最好的壁纸软件，界面最美，图片最清晰，图片速度最快！   特色介绍： 1、精挑细选 专业打造 专门针对iPhone和ipad设计,优化  2、强大预览功能 锁屏壁纸和主屏壁纸预览功能, 保存之前先预览一下, 保证保存到的都是最适合的! 强悍的预览功能， 锁屏和主屏效果预览时，滑动即可切换壁纸  3、热门的优质壁纸推荐 每日更新优质壁纸并为您推荐最热门的壁纸,让您紧跟潮流壁纸的步伐。  4、离线浏览 对于您浏览过的壁纸图片, 软件会自动缓存一定的时间, 避免由于看到重复的图片而浪费流量",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 1205,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/25/3f/5c/253f5cbd-5c88-2afe-0269-7edb989e4f1f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple111/v4/9e/d9/4d/9ed94d34-1ac8-15ed-1a12-c71aa47c1b89/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/a5/f3/81/a5f3817b-c794-b693-0476-85e03140566c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/d2/5a/3f/d25a3f31-a9ad-fec2-a5bf-958a6bce76f3/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/f0/82/23/f08223bb-721e-3cdd-5c29-69b447c3fbf8/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A3%81%E7%BA%B8%E4%B8%BB%E9%A2%98%E5%A4%A7%E5%85%A810000-%E6%AF%8F%E5%A4%A9%E6%9B%B4%E6%96%B0/id666172186?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple111/v4/bf/0c/16/bf0c168c-1739-b119-11bc-3eeaee3544f0/pr_source.png/512x512bb.jpg",
    "developer": "林 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 173,
    "slug": "id6762321369",
    "name": "百度搭子",
    "description": "百度搭子DuMate，你的办公学习全能搭子。只要一句话，即能实现全网搜索、文件处理、操作网页、跨应用调度，帮你做PPT、分析报告、处理数据、生成代码、定时任务、自动化工作流等全能任务，百度搭子DuMate具备持续记忆与学习能力，了解你的习惯，高效交付任务结果，成为你的真正生产力。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 3195,
    "platform": "iPhone / iPad",
    "tags": [
      "百度搭子"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ba/da/e2/badae25e-8a06-a261-3e9c-d238a956e2c9/7.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1d/68/a3/1d68a360-2a80-f246-7d4d-15bd0cf873a5/11.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0b/9e/ae/0b9eae23-9e1c-3b16-072a-0e5d1ba1a599/16.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b2/1c/db/b21cdb0f-450c-bab3-4957-ddca194f7cc1/20.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ba/a5/0c/baa50cd8-f776-1adf-d54f-4c51c0b04ecc/24.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%99%BE%E5%BA%A6%E6%90%AD%E5%AD%90/id6762321369?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/80/23/bd/8023bd62-3373-28fa-ad7d-a91ce6e83048/AppIcon-0-1x_U007ephone-0-1-0-85-220-0.png/512x512bb.jpg",
    "developer": "Beijing Baidu Netcom Science & Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 174,
    "slug": "id1462947752",
    "name": "快捷指令",
    "description": "在“日历”、“相机”和“提醒事项”等喜爱的 App 中创建自定义自动化操作或从数以百计的内建操作中选择，通过从主屏幕轻点、询问 Siri、甚至自动助你完成日常任务。  使用“快捷指令” App，你可以：  • 添加致电亲友的主屏幕图标 • 制作动画 GIF • 从 Safari 浏览器制作 PDF  以及更多功能…  “快捷指令”为自动执行 iPhone和iPad 上的日常操作带来了无限可能。",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 64497,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "快捷指令"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f5/b6/8a/f5b68a00-7a76-33a6-c8ea-8d5a1b5c1cae/8a54440a-76a3-4ec2-8168-7bc90e3828bd_45354f3b-55e8-45fd-ab33-6bee8af7075b_1_My_Shortcuts.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d5/a8/df/d5a8df70-d027-5555-86cc-8ddd882dc4e2/a41f6fd0-c835-40e6-8dd0-b4c9cee84957_5a630d34-8d71-4c61-86e9-ae05023bc229_3_Gallery.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/23/89/8e/23898e75-c439-c7ea-55d5-5b3e949f587c/1613538c-96dd-4696-9b72-ecc7164a04ae_928be008-9b07-488b-b766-e1491df5b22b_2_Automations.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7e/60/29/7e6029c9-dac8-65c6-17fd-f7031e8de9f8/7a327a25-38c6-4276-8cb9-834c9f411764_9519c235-ae00-481d-a67d-34296cd470df_4_Editor.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0d/6c/1d/0d6c1deb-c047-b34c-7c0f-cdf5be2445f9/ff38472a-7d59-4ce7-aa5e-749bd1ec8721_fb0dbbf1-8168-4c3b-96d7-235b1e407e3a_5_Widget.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4/id1462947752?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7a/0c/b4/7a0cb40c-4ed2-4d65-fd2f-45b3584cf3d2/shortcuts-0-0-1x_U007epad-0-1-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Apple Distribution International",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 175,
    "slug": "actions",
    "name": "Actions",
    "description": "Supercharge your shortcuts with lots of useful actions.  It provides additional actions for the Shortcuts app.    IMPORTANT: Because of an iOS bug, to make the actions show up in the Shortcuts app, you need to first launch the app and then restart your device.  重要提示：由于 iOS 错误，要使操作显示在“快捷方式”应用程序中，您需要先",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 215,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/8f/6e/05/8f6e05c8-cc5c-d021-b5c4-01aa56fdeeff/fdbb0868-17fa-4172-9bd1-d3240d81cd8b_Simulator_Screen_Shot_-_iPhone_8_Plus__U00285.5_U0022_display_U0029_-_2021-10-31_at_13.30.10.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/09/8e/b0/098eb063-9621-085a-5fb8-c5d8e72ac01c/c79c626c-849c-4f93-8bd8-33e64e309050_Simulator_Screen_Shot_-_iPhone_8_Plus__U00285.5_U0022_display_U0029_-_2021-10-31_at_13.39.32.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/actions/id1586435171?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/50/6a/19/506a19ee-e1e8-df2c-9df9-aee0265e07dd/AppIcon-0-0-1x_U007epad-0-1-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Sindre Sorhus",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 176,
    "slug": "id1532220797",
    "name": "充电动画 - 手机快捷指令自动化充电动画",
    "description": "一款配合IOS 14 快捷指令自动化使用的充电动画软件，当手机连接数据线或放置无线充面板时程序将自动启动并开启充电动画显示，当拔掉数据线或从无线充电面板移开时，程序将自动退出，方便又实用。 程序将根据您的充电数据自动校准充电百分比小数位数据，自动学习校准让设备更懂你 该软件需配合IOS 14 快捷指令自动化实用才能达到完美体验，请根据配置流程进行设置。低版本系统请添加启动至快捷中心，然后手动启动充电动画",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 35219,
    "platform": "iPhone / iPad",
    "tags": [
      "充电动画"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/cf/01/c7/cf01c7f9-7232-974b-1a27-b03b36ebd2a7/4d62445f-6838-40c0-a86d-7a086d555a65_NEWB@3x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/0f/c2/68/0fc26811-6293-1bc2-5436-e6c5581cd2f0/3840aae6-0cf8-4e76-8b97-0c7ed6162277_8a@3x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/0c/f2/ae/0cf2ae60-e4d6-7889-5ff7-04cc52ac2852/69c327f7-070f-4f35-9851-b70bbf5f13a9_yusheng8a@3x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/df/30/b0/df30b0f4-0bd5-4fd9-41fe-7a256be33562/a1093bbc-92d8-4002-a3ef-e28741cbaa54_8b@3x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/1e/69/47/1e6947ad-8b03-781a-2efc-c8ad166a6a43/c0f749c4-eb2d-48e1-919c-1dfc682f2891_NEWB@3x.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%85%E7%94%B5%E5%8A%A8%E7%94%BB-%E6%89%8B%E6%9C%BA%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4%E8%87%AA%E5%8A%A8%E5%8C%96%E5%85%85%E7%94%B5%E5%8A%A8%E7%94%BB/id1532220797?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/76/e1/83/76e183da-179d-8c35-817a-d02c78f585c4/AppIcon-0-0-1x_U007emarketing-0-7-0-0-85-220.png/512x512bb.jpg",
    "developer": "妮琳 张",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 177,
    "slug": "novascale-tailscale",
    "name": "NovaScale，专为 Tailscale 打造",
    "description": "NovaScale 是专为 Tailscale 打造的远程工作与服务器运维工具。在一个 App 中使用 SSH、主机监控、私有网页、SFTP 与远程 Codex，无需反复打开或关闭单独的 Tailscale VPN 连接。  内置 Tailscale 让 tailnet 在 NovaScale 中随时可用，同时完整支持传统 SSH 主机和 Headscale 等自定义控制服务器。  SSH、监控、网页与远程 Codex 等核心工作流可在合理限制内免费使用。NovaScale Pro 提高使用额度，并加入 SFTP、灵活的 iCloud 同步、远程推送、容器部署与高级自定义。  SSH 终端  ",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 25,
    "platform": "iPhone / iPad",
    "tags": [
      "打造"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/10/1e/d6/101ed6a7-8d34-94d0-cf0c-a3ff6a24a219/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3c/7a/cf/3c7acfaf-8964-679c-e7b0-328acfc559aa/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/84/fe/3a/84fe3a4c-1350-ea2c-c54d-6d0702541dc2/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7a/9e/5c/7a9e5c0c-5d78-a9d7-6859-5ba536984185/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e3/bf/b8/e3bfb882-5038-5b06-a02a-8d7d13d7b528/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/novascale-%E4%B8%93%E4%B8%BA-tailscale-%E6%89%93%E9%80%A0/id6749938291?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a0/81/51/a0815157-7f00-b22f-e6c9-eb3998a881e3/NovaAccessIconGE-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "GalaxNet Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 178,
    "slug": "id1548618569",
    "name": "数育帮家长-手机防沉迷监控管理守护软件助手",
    "description": "【告别手机争夺战，让手机变身提分利器】 数育帮是一款专为家长定制的“手机管控+高效学习”系统。通过“任务解锁”逻辑，培养孩子自主管理能力，彻底告别网络沉迷。  核心功能 任务解锁： 完成英语单词或运动任务，奖励娱乐时长。 超级学习机： 一键开启纯净模式，屏蔽干扰，内置全国名师讲解。 精细管控： 远程锁定手机，精准限制易沉迷APP与微信小程序。 安全守护： 实时定位告警，自动过滤不良网址与骚扰电话。 物理防卸载： 厂商深度合作，防刷机、防删除，管理更稳固。 权威保障 教育部、公安部双重认证，给孩子一个健康的绿色上网环境。 限时福利 立即注册，免费领取“普惠版”功能包！ 专业的售后服务能力，使用上",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 848,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5b/79/ac/5b79ac0c-e184-6425-8131-1daf6b1c7b71/b90c6109-a3b5-4df2-b9bc-3699efa0c91d_i1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a3/6a/01/a36a015b-3609-121c-cc2f-d745f803767a/b9bbe8e7-eb52-404e-9482-be22382a3325_i3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/e6/ec/73e6ec45-55a6-a418-6ba9-b1850364ffcc/93ef61a1-0b66-432d-84ea-d81d37548366_i2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/50/bd/50/50bd50f3-1403-3a78-0bf4-b86c72a56647/13379d8c-d817-457c-be77-67784505da07_i4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/75/6a/4d/756a4d20-1002-eecd-75d6-ebba93132f58/fd813077-a712-4a43-b7a4-e057c3f2c90e_i5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%95%B0%E8%82%B2%E5%B8%AE%E5%AE%B6%E9%95%BF-%E6%89%8B%E6%9C%BA%E9%98%B2%E6%B2%89%E8%BF%B7%E7%9B%91%E6%8E%A7%E7%AE%A1%E7%90%86%E5%AE%88%E6%8A%A4%E8%BD%AF%E4%BB%B6%E5%8A%A9%E6%89%8B/id1548618569?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d6/06/85/d60685db-17f1-129b-e78a-c297f46619a3/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Shuzi Fuyu (Guangxi) Technology Co. LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 179,
    "slug": "anydesk",
    "name": "AnyDesk 远程桌面软件",
    "description": "AnyDesk是一款功能强大的软件，可用于远程维护。 不论是在隔壁办公室，还是在世界的另一端，都能通过 AnyDesk 远程访问建立连接。并且AnyDesk 安全、可靠，完全适用于专业IT人士以及私人用户。   AnyDesk 免费供个人使用。   无论您是从事 IT 支持，居家办公，还是作为学生进行远程学习，AnyDesk 远程桌面软件都能为您提供解决方案，使您能够安全地无缝连接到远程设备。   快速入门指南  1. 在两个设备上安装并启动 AnyDesk。 2. 输入远程设备上显示的 AnyDesk-ID。 3. 确认远程设备上的访问请求。 4. 完成！ 您现在可以远程控制远程设备了。  ",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2723,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/51/c0/1e/51c01e28-98b3-aea1-c53c-6d17b9bad98e/01e19af5-be43-47f2-b8a9-7702b8a5c5c4__Mockup_iOS__iPhone_AnyDesk_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/70/eb/a2/70eba220-9466-8047-e084-0c2dd023b546/026cb160-b9ad-489b-90f8-cced49d592e7__Mockup_iOS__iPhone_AnyDesk_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/67/b0/98/67b09812-04b0-15aa-e910-61f9493dbb1e/b92dc02e-b89f-4b67-9057-f97009f0bb13__Mockup_iOS__iPhone_AnyDesk_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/86/39/d2/8639d2fc-bdc0-9909-df6b-8d957191fd5e/b923618e-9f6f-4deb-b1bf-38115e902367__Mockup_iOS__iPhone_AnyDesk_4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/anydesk-%E8%BF%9C%E7%A8%8B%E6%A1%8C%E9%9D%A2%E8%BD%AF%E4%BB%B6/id1176131273?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/00/ee/be/00eebe50-7337-f778-ce46-ab965ab20f76/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "AnyDesk Software GmbH",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 180,
    "slug": "id1470089111",
    "name": "全能工具箱 - 多合一效率工具",
    "description": "全能工具箱是一款聚合诸多实用功能的多合一效率应用，为效率控、颜值控和工具党打造的实用小工具集合，致力于为广大用户提升生活，学习，工作各个方面的效率。诸多实用功能，触手可及，用完即走。  在这里，我们有丰富简洁易用的小工具为您节省时间提升效率。  ◆白噪音  白噪音让您专注于手头的工作，也能为一个浪漫的夜晚设定气氛，或者哄你入睡，确保你整夜都能做梦。还可以开启多种环境白噪音，创建一个混合环境声音。  15种白噪音： 雨天，咖啡屋，雷雨，篝火，风，海浪，河流，夜晚，大自然，太空，帆船，火车地铁，农场，风铃，蓝鲸。  ◆二维码扫描  我们提供一种快速，不间断的二维码扫描体验，可以分享，复制扫描结果。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 173,
    "platform": "iPhone / iPad",
    "tags": [
      "效率",
      "工具",
      "生产力"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/6e/e6/d5/6ee6d538-a7ba-9b77-6be0-aa74f191c791/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/6c/85/6a/6c856a52-021e-db97-4085-6106eb1b0043/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/3b/bf/cb/3bbfcb6f-8c24-e34e-e60a-66338795f2b5/1448dafb-5cd0-4321-a7a5-776800eaa951_5.5_copy_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/aa/0b/67/aa0b670d-7a7d-a5e5-35a3-899c00a73fc5/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/d3/13/b9/d313b903-c41a-3abb-25d1-d16ec9ff347f/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%A8%E8%83%BD%E5%B7%A5%E5%85%B7%E7%AE%B1-%E5%A4%9A%E5%90%88%E4%B8%80%E6%95%88%E7%8E%87%E5%B7%A5%E5%85%B7/id1470089111?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/f0/a5/04/f0a5047b-1325-cb7d-0746-78812e9aaeda/AppIcon-1x_U007emarketing-0-5-0-85-220.png/512x512bb.jpg",
    "developer": "Webhunter Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 181,
    "slug": "id1661494265",
    "name": "小巧工具箱 - 常用工具合集",
    "description": "小巧工具箱，一款汇集 200+ 实用功能的效率工具 App。  一个 App 集合日常工具、桌面工具、图片工具、计算换算、生活查询、文字处理等多种实用功能，覆盖工作、学习和日常生活中的不同使用场景。  计算器、图片压缩、图片格式转换、OCR文字识别、二维码生成、实时汇率、尺子、白噪音、提词器、网页截图、海拔指南针……需要的时候，打开小巧工具箱就能快速找到。  200+工具，一个App搞定。  【为什么选择小巧工具箱】  • 功能丰富：10 大分类、200+ 实用功能，一个 App 满足多种使用需求。 • 小巧实用：减少重复安装各种单一功能 App，为设备节省空间。 • 简单易用：页面简洁清晰，",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 3500,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2e/52/9a/2e529a99-6b59-66c0-4ec6-30b8b491d940/01-iOS_U5de5_U5177_U603b_U89c8-1242x2688.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/aa/e1/53/aae15370-8706-d689-45ef-daab97fad685/02-iOS_U56fe_U7247_U5904_U7406-1242x2688.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/65/1c/5f/651c5f8c-9ec2-e7fc-e386-3640f6e6ce78/03-iOS_U751f_U6d3b_U67e5_U8be2-1242x2688.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f2/a5/57/f2a5578a-be2e-057a-37d8-5edb8b964118/04-iOS_U6bcf_U65e5_U8d44_U8baf-1242x2688.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ac/1b/78/ac1b7872-e4a4-0ff0-ec15-238be04f5ea3/05-iOS_U8da3_U5473_U5de5_U5177-1242x2688.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E5%B7%A7%E5%B7%A5%E5%85%B7%E7%AE%B1-%E5%B8%B8%E7%94%A8%E5%B7%A5%E5%85%B7%E5%90%88%E9%9B%86/id1661494265?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c3/ff/60/c3ff60b8-e549-f46d-404c-19edb73ca4f1/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "鑫 史",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 182,
    "slug": "metion-markdown",
    "name": "Metion: Markdown 写作与笔记工具",
    "description": "Metion 专注写作的体验，懂中文，也懂 Markdown，在乎数据的自由，也在乎文字如何再呈现给您读者的形式。  ## 好看好用的小组件 在 iOS 14、iPadOS 14 上，可以添加“写作统计”的小组件，看到自己最近 7 天、最近一年的写作情况。特别是整年的写作统计，对于坚持写作的人，既是努力的一种缩影，也会是日常催更的一种动力。  ## 为中文优化 中文输入法不抖动、中英文字词之间自动空格、中文的词性分析、为区分中英文标记符的 Shift 键两种用法、Markdown 语法下的行首缩进、大小写特定的专有名词快捷输入、写诗的模式、导出为公众号格式……  ## 构建自己的知识库 Met",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 2744,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "工具",
      "实用",
      "便捷"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/f5/41/0d/f5410d0c-b0e6-b62a-a8f3-54bd6b674d6c/d03fc300-a0e2-4a45-ac25-23418f13637d_iPhone_Widgets.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/24/30/06/2430068f-cf43-f6bf-acc1-348b13d38ff3/b24ff0f7-710d-4c37-a656-62b751b4d23a_iPhone_Knowledge.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/16/05/c3/1605c3d7-3551-3d40-bffe-c4ce4fda4f06/32917cf3-2329-418b-8ec7-535253fbd478_iPhone_CN_Words.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/d6/08/c1/d608c1ec-570d-f0e6-7aec-f4b1fe7277bc/9e1d0aee-621b-48f7-a912-f92e79ffd489_iPhone_Files.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/1b/73/af/1b73af7b-b9ea-bfd4-b8b0-8093397bddef/4f6dfde6-5631-474a-b8a1-de6380a3cefc_iPhone_Export.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/metion-markdown-%E5%86%99%E4%BD%9C%E4%B8%8E%E7%AC%94%E8%AE%B0%E5%B7%A5%E5%85%B7/id1530965242?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9a/e3/65/9ae36504-d2a3-d8a7-7815-89f1d9e8db90/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Hangzhou Quanduan Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 183,
    "slug": "photo-retouch-p",
    "name": "Photo Retouch:消除笔及p图修图软件,神奇橡皮擦",
    "description": "Photo Retouch 是一款照片与视频编辑工具，旨在帮助用户去除画面杂物、精修人像并打造精致的视觉效果。 主要功能： • 物体移除：涂抹并移除画面中干扰视线的物体或背景中的路人。 • 照片与视频修饰：进行局部调整、模糊选定区域，以及追踪视频中的移动主体。 • 人像工具：调整面部比例、眼、鼻、口、肤色、肤质及细纹外观。 • 妆容、发型与发色：预览各种妆容风格、发型及发色。 • 背景编辑：自动分离主体，并进行背景替换或模糊处理。 • 创意编辑：添加文字、滤镜、特效、布局及拼贴效果。 • AI 辅助工具：扩展图像、修复旧照、上色、预览发型。 • 照片修复：提升旧照或模糊照片的清晰度与色彩质感。",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 55109,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ec/7c/3d/ec7c3d8d-7717-caba-aa50-17208548dc9c/0fdbac8e-5cb5-4ea0-a472-c4f4ee2efc6f_1242_2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/83/64/cf/8364cf13-cf86-08a2-9051-9c4cafb6bd92/0x0ss.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0d/e2/c2/0de2c229-01c8-ce58-18c9-4e5dcd4599a3/0x0ss__U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9c/09/3d/9c093d78-4fd9-0dac-2e9e-72ca534e68a3/f03f2135-0e40-4e3e-95c3-6521ff40447f_1242_2208-10.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a7/49/70/a74970ee-f24a-feaf-33b5-72959c0f8228/296cceff-cc3e-4254-8876-49969792ca26_1242_2208-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/photo-retouch-%E6%B6%88%E9%99%A4%E7%AC%94%E5%8F%8Ap%E5%9B%BE%E4%BF%AE%E5%9B%BE%E8%BD%AF%E4%BB%B6-%E7%A5%9E%E5%A5%87%E6%A9%A1%E7%9A%AE%E6%93%A6/id1230394683?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0b/4c/33/0b4c3351-9e94-4194-7a1c-335d6c813151/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Tushi Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 184,
    "slug": "id1121943475",
    "name": "拼图酱-治愈系拼接海报修图软件",
    "description": "「拼图酱」夏夜里吹来一丝和煦凉风○◑ 一张照片怎足以讲出我们的故事？ 图片组合所传达的照片声音， 远比完美的一张更重要。  通过布局、磁贴、滤镜等元素重新组合照片，充满乐趣。拥有简单流畅的操作体验，无论是调整图片大小、修改布局或是反转照片都只需要简单的点击拖动即可完成。  ◆创意磁贴 “我在台北，加个定位”“今天下雨，加个忧郁标识”“为此刻的特别加个时间标签”……生动有趣的创意磁贴代替老式贴纸，定期更新。磁贴中一个个生动形象在各种少女系马卡龙颜色的搭配下，元气满满； ◆随意切换经典模板 根据选择的照片自动生成各式模版，模版可依据不同需求切换至不同比例； ◆长图拼接 提供“全局”和“大图”两种预",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 33179,
    "platform": "iPhone / iPad",
    "tags": [
      "拼图酱"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/46/dd/7e/46dd7e2c-7798-8404-2d7a-7e38abc12022/02826d98-746b-428e-ae80-0f6d1a61d41e_CN__U6cbb_U6108_U7cfb_U62fc_U56fe_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/fc/a8/ce/fca8ce0f-a819-3006-95b3-bb27e958148c/4598e2d6-5d69-41d9-927e-d295972dab8d_CN__U591a_U6837_U6d77_U62a5_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/b3/68/71/b368715a-f1b0-0129-97aa-fafa56bfabbd/533d43a4-41fa-43ad-9fdb-9a9a6f1a6695_CN__U957f_U56fe_U62fc_U63a5_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/2a/61/12/2a6112ed-76af-48c1-ecb3-0ba719bd616e/d33f510c-60ba-41cf-8732-786f6b6295df_CN__U5feb_U901f_U5e03_U5c40_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/6a/fa/4d/6afa4d62-5673-77aa-5124-495198d35635/98257803-a1d3-481e-92c0-ef2297278ed3_CN__U6e05_U65b0_U6ee4_U955c_1242x2208.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8B%BC%E5%9B%BE%E9%85%B1-%E6%B2%BB%E6%84%88%E7%B3%BB%E6%8B%BC%E6%8E%A5%E6%B5%B7%E6%8A%A5%E4%BF%AE%E5%9B%BE%E8%BD%AF%E4%BB%B6/id1121943475?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c1/0a/1d/c10a1daa-2283-6ea5-e0b0-781114d2cb5d/AppIcon-0-0-1x_U007emarketing-0-6-0-0-85-220.png/512x512bb.jpg",
    "developer": "ChengDu PinGuo Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 185,
    "slug": "prettyup-p",
    "name": "PrettyUp视频P图-修图修视频美颜美体",
    "description": "PrettyUp是一款好用出色的人像视频和修图瘦脸美颜美体软件。拍出来的视频效果不理想？想拥有更完美自然的效果？这款功能强大的人像视频美化神器和图片编辑工具不容错过！PrettyUp同时支持视频和图片的导入编辑，自然美颜美白，轻松还原美貌，修出高级美。画发丝、Live2D木偶动画结合AI美容、AI修手、cos涂鸦等功能，从建模脸蛋身材到完美动效，coser还原角色完美成片只需动动手指，轻松修出官图级漫展高清大片。  还在为拍摄视频和照片时表情不佳、肢体僵硬而烦恼吗？ 镜头畸变导致脸歪腿短？总拍出尴尬表情或小短腿？Prettyup帮助您一键还原美貌+优化身材脸部，秒解修图难题！简单几步即可手机精",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 38978,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a5/a5/f8/a5a5f8d0-e829-156f-f09b-07887eaeb7c0/51118c38-6512-4104-95e7-ed2b27cbd059_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/36/8f/6c/368f6c87-b5ea-ef02-794b-a700842df479/872d6c7d-9e70-4cbf-9531-e8eca67a51c6_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ea/50/84/ea50840f-fd1a-e9c0-c284-ade25a36fb54/66513aae-22c8-40c1-a668-12c040f11cff_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/27/a7/9c/27a79cd1-03da-b28e-d21f-4a754e849313/98a528de-ae41-4ed2-b6c7-c465f014e0dd_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/88/23/05/88230561-5143-4244-4160-b0ca7ad9ee32/b922c7ca-5d07-4229-a233-49706fa0d980_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/prettyup%E8%A7%86%E9%A2%91p%E5%9B%BE-%E4%BF%AE%E5%9B%BE%E4%BF%AE%E8%A7%86%E9%A2%91%E7%BE%8E%E9%A2%9C%E7%BE%8E%E4%BD%93/id1544211932?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9a/02/fd/9a02fd7b-0b41-fd0c-0d68-536b83b1b61a/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Pixl Concerto Technology Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 186,
    "slug": "paintwork",
    "name": "Paintwork • 手写笔记&手绘画图",
    "description": "Paintwork全能画图板是一款简单且强大的创新无限手写笔记手绘画图软件。它包含功能有：画笔列表（几百种笔刷效果，可自定义画笔的粗细大小、颜色、透明度，动态强度权重等属性），橡皮擦列表（每种笔刷效果都可以做为橡皮擦），矢量图形工具（有套索，矢量橡皮擦，矢量笔，标注笔，荧光笔，波浪线笔，双直线笔，文本框，插图，虚线，水平垂直虚线，曲线，封闭形状，文字笔，矩形，椭圆，直线，箭头，三角形，五角星，多边形等）而且还包含很多相关的属性设置，颜色列表（颜色丰富的调色板，也可以自定义手动配置自己常用的颜色），复制剪切页面指定区域的内容，也可以导入图片或者素材，还有PDF标注浏览，简易的计算器，手写辅助，拍",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 165149,
    "platform": "iPhone / iPad",
    "tags": [
      "•"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/98/fc/aa/98fcaadb-53da-be40-dc39-1008003c04c0/IMG_4902.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/58/df/46/58df46b9-6d02-c265-e30a-9a5b757c3f40/IMG_4903.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b4/4d/82/b44d8207-9f2c-d575-077f-ef27f7c6207d/IMG_1624.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7f/11/09/7f1109c0-ba18-8ea4-4a4b-0a482f479fd4/IMG_1625.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fe/4a/bf/fe4abf39-62e8-f0b9-4a67-2c8b092c81f0/IMG_1626.PNG/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/paintwork-%E6%89%8B%E5%86%99%E7%AC%94%E8%AE%B0-%E6%89%8B%E7%BB%98%E7%94%BB%E5%9B%BE/id1052957498?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1d/a9/89/1da9897b-5df6-086d-09c5-b95083659b61/AppIcon-2-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "伟典 苏",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 187,
    "slug": "id6447472220",
    "name": "Ai 绘画-设计师助手",
    "description": "【关于我们】 这是一款设计师都在用的设计 APP，全面提升设计师们的效果图出图效率； 使用简单，适用于专业人员、新手、教师和学生等各类人士。只需一个速绘或一些基本的单 元，即可将创意变为现实并在几秒钟内生成伟大的艺术作品，增强和表达您的创造力。   【产品功能】 帮助您实现工业设计、产品设计、建筑、室内设计、时尚、平面设计、用户体验设计、美术、 等领域的愿景。   @@建筑师可以使用这个 app 来制作 3D 模型和渲染效果图，通过 app 内提供的各种建筑风格，可以设计出精美的建筑模型效果图。同时，这个 app 也支持导入和编辑现有的建筑 设计图纸，使得设计过程更加便捷和高效。   @@室内",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 1806,
    "platform": "iPhone / iPad",
    "tags": [
      "Ai",
      "绘画"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/49/29/df/4929df22-cd86-22df-ebcc-04427a94bbee/44f53a4c-9fa3-4347-82ec-e0ea030cca55_5.1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/a4/b8/c1/a4b8c1c3-8dcf-9a06-4347-da6f2b789bb3/dbb604d0-b328-4136-8205-b9dfc1a5b808_5.2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/c3/52/13/c3521334-accc-a1a5-d5d0-930435d9bcd3/4a6aafc0-6765-41ee-bf2f-86cd84371c72_5.3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/fc/9f/0c/fc9f0c07-5756-c67e-036e-c88e670e8c8d/9a78f247-f7aa-4548-a8ae-338376aed416_5.4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/ai-%E7%BB%98%E7%94%BB-%E8%AE%BE%E8%AE%A1%E5%B8%88%E5%8A%A9%E6%89%8B/id6447472220?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/23/d5/b2/23d5b222-f2a2-005d-640e-3d8b2566ef6c/AppIcon-1x_U007emarketing-0-7-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "琼 程",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 188,
    "slug": "id1552410759",
    "name": "益智拼珠子画板-球球涂色绘画画画游戏",
    "description": "欢迎来到《益智拼珠子画板》，在这里，你可以亲自动手，用彩色珠子制作各式各样有趣的拼图。你可以从零开始，构建奇妙拼图。另外，游戏里还有各种有趣的拼图模板供玩家参考，水果、建筑、蔬菜、动物，应有尽有，新手玩家也可以快速上手。完成拼图后别忘了分享给你的好友哦。 游戏特色： 1、【奇妙珠子】游戏里有各式五彩斑斓的珠子，你可以用它们拼凑出各类有趣的拼图； 2、【各式模板】游戏里有各种类型的拼图模板可供参考，边看边拼，新手也可以快速上手； 3、【模板加工】不想从零开始？那就试试模板加工，在现成的拼图上进行加工，稍加想象，就能成为新的杰作。 4、【拼图相册】随时随地浏览或编辑你的作品 5、【视频分享】完成作",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 2396,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/b0/5d/99/b05d9944-f8f7-7510-cd8b-3da6a1d12874/dcfe3f6d-1b5c-4031-b226-2c5a8483f4c2_10.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/2a/f9/24/2af92443-742e-f404-2460-3d17f5c12e92/a688f9c1-935e-455b-a134-34b9ed76a04c_9.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/db/b4/49/dbb4492a-c7fd-d5e3-1025-d130d6e31d16/4ad840a2-f770-473f-8368-d81600a7fb16_8.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/cd/b7/34/cdb734c8-8191-1dee-17df-842467171952/01b18047-0dab-42bf-9948-24216108dc11_7.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/d1/8e/46/d18e4663-6e8f-1f43-e017-8bbec4d6a215/751089af-347e-41ee-a611-d8f84c917b33_6.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9B%8A%E6%99%BA%E6%8B%BC%E7%8F%A0%E5%AD%90%E7%94%BB%E6%9D%BF-%E7%90%83%E7%90%83%E6%B6%82%E8%89%B2%E7%BB%98%E7%94%BB%E7%94%BB%E7%94%BB%E6%B8%B8%E6%88%8F/id1552410759?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/23/8f/8c/238f8cb0-f151-fc3c-3398-0a91ea1a11b3/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Wai Chin Ng",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 189,
    "slug": "id453480684",
    "name": "咕咚-跑步骑行健走训练马拉松赛事活动",
    "description": "2亿人都在用的健身跑步骑行软件，一站式运动健身和马拉松骑行赛事活动平台，不论“运动小白”还是“马拉松大神”，你的运动健身需求咕咚倾力满足。上咕咚开启精彩运动人生，从第一步到每一步。  「独特、精准和稳定的数据记录和分析算法」 无论是用GPS还是内置各种运动健康传感器，咕咚通过独特的算法保证你无论是5K、10K、半马、全马跑步，还是骑行、健走、登山、越野、徒步、健身等都能获得精准的数据记录和实时分析，让你全面了解自己的运动和身体数据，更科学更安全的运动。  「运动手表管理」 轻松绑定多品牌运动智能手表，支持佳明、松拓、华为、高驰等运动手表数据连接，运动中获得心率等数据实时监测和语音指导，运动后数",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 336703,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "咕咚"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/85/c5/f0/85c5f002-9f66-304d-a357-eb09ed59e8af/_U753b_U677f_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a9/e7/de/a9e7dec0-c3a1-000a-3641-98382a6283c3/_U753b_U677f_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3d/07/b6/3d07b623-19d1-7808-f12f-fbacc38f85e2/_U753b_U677f_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/37/1d/70/371d708c-ebe6-222e-0655-f026c4845811/_U753b_U677f_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/62/55/59/62555902-f174-9bbe-6231-d7f2f26590da/_U753b_U677f_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%92%95%E5%92%9A-%E8%B7%91%E6%AD%A5%E9%AA%91%E8%A1%8C%E5%81%A5%E8%B5%B0%E8%AE%AD%E7%BB%83%E9%A9%AC%E6%8B%89%E6%9D%BE%E8%B5%9B%E4%BA%8B%E6%B4%BB%E5%8A%A8/id453480684?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5c/94/19/5c9419be-a4e6-d450-06c7-e5f2283841c4/AppIcon-0-1x_U007emarketing-0-7-0-85-220-0.png/512x512bb.jpg",
    "developer": "Chengdu Ledong Information & Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 190,
    "slug": "change",
    "name": "Change - 健身智能教练",
    "description": "【火爆全球的健身软件，数百万会员用户的选择】 Change健身-您的专属健身伙伴，不管是火辣夏日，还是数九寒天，在家庭，在健身房，或是在户外，让Change健身陪伴您，开启减脂、塑形、增肌之旅！  【智能训练计划】 -数百套智能定制健身计划，包含：健身、减脂HIIT、增肌、塑形、腹肌撕裂、胸肌锻炼、改善圆肩、Be fit私人教练等等，根据您提供的身体数据和需求，智能生成参数可调节、强度适中、科学合理的训练计划。 -超过1000个训练动作，卧推、深蹲、硬拉、臀冲、拉伸、有氧、热身等等。 -精准的动作展示，学习科学的健身方法。 -各项锻炼数据全记录，可视化图表精准记录和分析您的身体数据还有健身成果",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 13243,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ac/16/98/ac1698fe-4ecf-8bb8-07d2-c8cd0d1d8452/d254ca03-4396-4e3a-b875-e1981586ec4c_5.5inch1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f2/ee/56/f2ee5656-bd0d-661e-79f2-fe7ebb6a7997/1c9250e0-d595-4436-8121-710165c422bf_5.5inch2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d7/9d/12/d79d125d-fcde-bee2-9f00-4fe688797f27/05727368-8eac-4e4e-8be7-ca746d926f71_5.5inch3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/88/89/95/88899524-b548-98e9-9f10-5f32559bab8a/1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6b/70/84/6b70843d-fd80-7553-8d48-ea1aedfb31a5/2.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/change-%E5%81%A5%E8%BA%AB%E6%99%BA%E8%83%BD%E6%95%99%E7%BB%83/id1081061856?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/22/eb/0e/22eb0e7a-ef9d-6f7b-0acf-5e3e3bf71a27/AppIcon-0-0-1x_U007emarketing-0-8-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Dagou Sports Development Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 191,
    "slug": "betterwe",
    "name": "betterWE星球  健萌健身",
    "description": "betterWE星球，健萌集团会员专属服务社区，提供线下一对一明星同款私教服务，海量专业教练为您量身定制科学训练计划；线上真人营养师服务团队，明星同款教授定制课程，让您吃练结合，收获健康好身材。 【健萌健身：明星同款健身房】 app一键约课，线下专业认证私人教练一对一提供明星同款健身服务(限长沙、南京、苏州、深圳地区) 【AI营养助手】 自研营养大模型，随时随地，精准饮食识别与营养分析支持文字与图片输入，营养素分析，热量、营养成分与价值、个性化健康建议5秒生成，保障你全家的餐桌营养。 【明星同款私人营养师定制服务】 1、针对性体质评估，找到减脂加速开关 2、明星同款私人营养师在线指导，一对一定",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 646,
    "platform": "iPhone / iPad",
    "tags": [
      "健萌健身"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/ab/3e/52ab3e38-f925-418b-b661-d84067e51767/1290x2796_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b4/de/91/b4de91d4-14a6-e540-0a94-2142cdb53aea/1290x2796_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6c/b4/8c/6cb48cc0-c997-7e93-a1ae-15ce6832dc8e/1290x2796_3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/37/e2/aa/37e2aa0a-deef-6399-c8d1-15fd2436990b/1290x2796_4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bf/a2/c2/bfa2c2a1-e0a8-26db-adcb-4c846386c42f/1290x2796_5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/betterwe%E6%98%9F%E7%90%83-%E5%81%A5%E8%90%8C%E5%81%A5%E8%BA%AB/id1578889450?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a9/b0/72/a9b0722b-f620-470f-63d4-3e7eff7f2e1a/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Changsha jianmeng Network Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 192,
    "slug": "id6473883596",
    "name": "浮生记-时间轴日记笔记",
    "description": "《浮生记》是一款强大的日记和记录应用，旨在帮助您轻松捕捉生活中的每个珍贵瞬间。无论是记录日常琐事，追踪重要事件，还是纪念特殊时刻，我们都为您提供了全方位的功能和令人愉悦的使用体验。  主要功能：  时间线记录： 以直观的时间线形式展示您的每一篇日记和记录，让您一目了然地回顾生活点滴。 多媒体支持： 不仅支持文本，还能轻松插入图片、地点、标签、分类、人员等，让记录更加生动有趣。 提醒功能： 设置多个提醒，帮助您及时纪念重要日子，不再错过任何值得庆祝的时刻。 多条笔记： 每个记录项都可以包含多条笔记，以时间线方式展示，让您更灵活地组织和查看信息。 时间线图片生成： 将某段时间线制作成精美图片，方便",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 289,
    "platform": "iPhone / iPad",
    "tags": [
      "浮生记"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/a9/79/e8/a979e82f-f4d4-e6af-ca38-9e5d6447434a/1a4ddcff-a4d6-418c-80e8-a3ec15b1564e__U9996_U9875.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/63/f3/17/63f31716-0ae4-bf00-ae47-b3789ecd0320/e735f804-66dc-45ed-9e07-0f82b1ebc7a6__U8ddf_U8e2a.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/c5/47/15/c54715ac-1885-05b9-4357-caa755dc7c3e/25ab5228-9592-4016-b5f0-643e92345e35__U65e5_U5386.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/ca/a5/09/caa509f4-8796-63f3-2a28-bb656dec93ed/d01b40d5-3c7c-4f7b-be3b-e87f34bfce66__U4eba_U5458_U9875_U9762.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/d4/ac/1e/d4ac1e2c-e8de-96ad-834e-5b9ad015911f/a316756f-378f-4815-9b8d-36c61bb9eb05__U4eba_U5458_U5217_U8868.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B5%AE%E7%94%9F%E8%AE%B0-%E6%97%B6%E9%97%B4%E8%BD%B4%E6%97%A5%E8%AE%B0%E7%AC%94%E8%AE%B0/id6473883596?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4a/73/9e/4a739ea0-de44-e239-ed69-76284aeebba2/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "峰 胡",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 193,
    "slug": "id1341161719",
    "name": "青橙日记-日记本·记事本·笔记本·备忘录",
    "description": "始于2013年，历史最久的日记应用，千万用户支持，经久不衰。\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t 青橙日记不仅专注于写日记的体验，更在用户可能忽略的日记保存上做足了功课。同时支持在线备份和离线备份两种方式。确保您的日记得到永久保存。\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t 记事，日记，笔记，备忘，便签，相册，日历，纪念日，十年今日，多功能于一身。\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t 私密，加密，安全，简约，可爱，字体，主题，信纸，搜索，标签，个性化任你选。\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t \t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t \t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t 用户评价：\t\t\t\t\t\t\t\t\t\t",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 3530,
    "platform": "iPhone / iPad",
    "tags": [
      "青橙日记",
      "日记本",
      "记事本",
      "笔记本",
      "备忘录"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/7a/45/50/7a4550c8-b9e5-524c-2eee-059b50d1136d/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/7c/eb/e6/7cebe66f-19e8-b154-0ccf-7fae1c998634/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/2a/c3/4f/2ac34f95-2fb0-708c-2913-dd082cb734e1/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/22/ed/4f/22ed4f06-81f9-a9c5-1684-ed09d968a1d4/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/e2/8b/df/e28bdf79-fe17-16f5-af26-16c75eae61b6/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9D%92%E6%A9%99%E6%97%A5%E8%AE%B0-%E6%97%A5%E8%AE%B0%E6%9C%AC-%E8%AE%B0%E4%BA%8B%E6%9C%AC-%E7%AC%94%E8%AE%B0%E6%9C%AC-%E5%A4%87%E5%BF%98%E5%BD%95/id1341161719?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/21/16/a1/2116a16b-e45b-86f8-e5cc-5de188187587/AppIcon-1x_U007emarketing-85-220-6.png/512x512bb.jpg",
    "developer": "明超 谢",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 194,
    "slug": "id1530659604",
    "name": "宇宙人日记 - MOODA心情日记本·手帐笔记情绪树洞",
    "description": "宇宙人，你好！  欢迎来到属于你自己的心情宇宙，  这里是你温暖的精神角落和私密树洞。  每一天的感受，无论开心、难过、孤独这些心情，  都将化成星星保存在属于你的心情宇宙中~  同时还可以满足你的笔记、便签、计划、备忘录等需求。  希望在这里，可以治愈你的孤独，分享你的快乐！",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 14764,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/1f/a5/7c/1fa57c96-a845-8b02-1f8f-3de8b73fa8f7/08f0da60-695d-4944-99e1-d7d363c3f786_page-plus-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/ac/98/a5/ac98a546-9e71-71db-87db-18b0a9a74563/f3ce026e-192f-4ae5-b7ab-9527e4eee79a_page-plus-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/5a/2b/43/5a2b4365-7d7a-1ba1-8ffc-54aa43e051c3/12470a1e-4d39-41ae-b6fa-bfdbb03950f3_page-plus-widget.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/6f/2e/69/6f2e69aa-d23b-8a33-1085-6b1a29ad5430/36e6fea2-1398-4191-bce1-963d4676c3e8_page-plus-chart.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/3a/68/3f/3a683fd9-2bf3-458c-c2ab-cf72024c5df6/178df01a-987d-49e3-98e4-8446f2f93d90_page-plus.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AE%87%E5%AE%99%E4%BA%BA%E6%97%A5%E8%AE%B0-mooda%E5%BF%83%E6%83%85%E6%97%A5%E8%AE%B0%E6%9C%AC-%E6%89%8B%E5%B8%90%E7%AC%94%E8%AE%B0%E6%83%85%E7%BB%AA%E6%A0%91%E6%B4%9E/id1530659604?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/ae/dd/8d/aedd8d49-33d6-06cd-721a-f38fe745d71b/AppIcon-0-0-1x_U007emarketing-0-0-0-6-0-0-P3-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "月红 韩",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 195,
    "slug": "id1068045574",
    "name": "唔哩头条-热点头条新闻阅读平台",
    "description": "【产品简介】 唔哩是非常受年轻人喜欢的趣味新闻资讯客户端,我们将打造年轻的轻社交新闻媒体平台。唔哩始终致力于满足用户获取新闻资讯,并提供除此以外的有趣的使用体验。唔哩是没有态度的,因为你的态度就是唔哩的态度。唔哩全心全意地为大家服务,在这里,为了给大家提供足够舒适的体验,唔哩还为大家提供了个性推荐、热门视频、美图、私信、等等...唔哩一直在为打造年轻人喜爱的新闻资讯客户端NO.1而努力。   l  WeMedia2016年度资讯平台大奖 l  创业黑马2016年创新突破企业奖 l  云测产品质量50强   【产品特色】 唔哩为您提供实时资讯,海量的热门短视频,让您足不出门,便可掌握天下动态 唔",
    "category": "News",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2162,
    "platform": "iPhone / iPad",
    "tags": [
      "资讯",
      "新闻",
      "阅读",
      "唔哩头条"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/2c/09/b5/2c09b5ab-3c83-ac87-4e23-b4e30d98f49d/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/b1/89/e9/b189e9bc-9e25-850e-4ed5-70c8f3e16544/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/10/fa/82/10fa820d-ade5-4452-634e-fd6116384b25/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%94%94%E5%93%A9%E5%A4%B4%E6%9D%A1-%E7%83%AD%E7%82%B9%E5%A4%B4%E6%9D%A1%E6%96%B0%E9%97%BB%E9%98%85%E8%AF%BB%E5%B9%B3%E5%8F%B0/id1068045574?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/79/6f/04/796f0492-f625-ad1f-69ab-68dcb5f1a8e2/AppIcon-0-0-1x_U007emarketing-0-6-0-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Wuli Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 196,
    "slug": "id1041891085",
    "name": "南方Plus-广东头条新闻资讯平台",
    "description": "“南方+”（南方Plus）客户端是南方报业传媒集团官方新闻客户端，是广东省委省政府权威移动发布平台。南方Plus全天候生产与播发原创新闻、权威资讯和深度分析，第一时间传播广东官方与社会动态，21个城市频道全方位全时段提供广东21地市区域新闻和生活资讯，是用户了解广东发展大势最及时、最权威、最具公信力的移动传媒。视频直播热点内容，突出独家、尊重原创、传递思想，24小时为用户提供贴心政务及生活服务。南方报业集团2000名专业记者编辑，全天候为用户提供原创新闻、权威资讯和深度分析。 【南方号】广东权威新媒体分发与办事服务平台，汇聚了全省政务与服务精选订阅号，覆盖21个地市最新的政务动态和服务窗口。 ",
    "category": "News",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.6,
    "reviewCount": 4585,
    "platform": "iPhone / iPad",
    "tags": [
      "资讯",
      "新闻",
      "阅读"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/42/22/45/42224514-eeeb-f87a-aedf-302cf2261d38/c9169e9d-4931-4170-b9dd-a5e76b525d33_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/84/c0/73/84c07303-2295-e369-2b3d-20ab7ffce19c/b365c70c-b814-4f63-8289-540384eb692c_WechatIMG1d7f0e6655276c755226543a9f84f0a4.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/79/61/e9/7961e932-bf59-7e22-bb68-31892d6d5d9f/813a95cf-51db-419b-883c-7cc11d2ed2ef_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4f/04/9c/4f049c5f-386b-ceb8-5bfa-0e50d77f8c46/1660a69e-b3ca-4ae8-babc-e503dfc400e8_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3a/b7/f7/3ab7f7e9-36e6-6406-4c0b-1d63cc2976a8/a488ccae-7bfe-4522-a01c-af34ca4bfaea_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8D%97%E6%96%B9plus-%E5%B9%BF%E4%B8%9C%E5%A4%B4%E6%9D%A1%E6%96%B0%E9%97%BB%E8%B5%84%E8%AE%AF%E5%B9%B3%E5%8F%B0/id1041891085?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/02/94/44/029444cc-b13c-af85-18ea-4a38f1d0c526/AppIcon-0-0-1x_U007emarketing-0-6-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Mobile Media Co., Ltd. of Guangdong Southern Media",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 197,
    "slug": "id1160249028",
    "name": "简讯 - 全领域知识速览",
    "description": "信息爆炸，没时间筛选？刷了一天手机，好像什么也没记住？ 简讯开门见山，只说重点。平均10秒搞懂一件事，等人、等车、等电梯的碎片时间，就能快速积累全领域知识。  为什么会有简讯这样一款产品？ 灵感源于生活里一个扎心的现象：很多糟糕的事情，都是因为缺乏跨行业常识导致的。 一位金融专家可能不知道婴儿发烧不能捂汗，一位高学历的同学可能不知道84消毒液和洁厕灵混用会产生剧毒氯气。这些知识很重要，但平时就是接触不到——大家习惯通过抖音、知乎、头条获取信息，而兴趣算法已经把每个人困在了信息茧房里。  反大数据，主动破茧 抖音、知乎、头条都在猜你喜欢什么，算法把你困在信息茧房里。简讯不做兴趣分类，随机推送你可",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 5778,
    "platform": "iPhone / iPad",
    "tags": [
      "简讯"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c7/b5/18/c7b518bc-6d2a-9a4d-13c1-f359e899b084/iOS_U5546_U5e97_U56fe0727_r1_c1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4d/2d/fc/4d2dfcfe-a819-bcec-3660-8b07eb1a742f/iOS_U5546_U5e97_U56fe0727_r1_c2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/02/da/99/02da9990-85bf-0d94-bfcc-433955946899/iOS_U5546_U5e97_U56fe0727_r1_c3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/91/b0/0e/91b00ecf-a928-51e6-af86-c291f5b66d7e/iOS_U5546_U5e97_U56fe0727_r1_c4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/aa/0b/74/aa0b74a9-af7d-1720-7bd4-fec586773102/iOS_U5546_U5e97_U56fe0727_r1_c5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%AE%80%E8%AE%AF-%E5%85%A8%E9%A2%86%E5%9F%9F%E7%9F%A5%E8%AF%86%E9%80%9F%E8%A7%88/id1160249028?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c1/c4/aa/c1c4aa30-6c1e-1e75-4806-e6da9f6553ee/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Chengdu Black Collar Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 198,
    "slug": "pennies",
    "name": "Pennies – 个人资金、预算和财务管理工具",
    "description": "“将个人比财务看得更重要的个人财务管理工具” – Wired杂志  “像费雪玩具一样直观和易于使用” –《时代》杂志  “市面上的最佳iPhone预算应用” – Gizmodo  –  欢迎来到iPhone、iPad和Apple Watch版Pennies的精彩世界。  预算编制不应该是苦差事或者无趣的事情。这也是为何您在Pennies中不会找到任何图表、图形或复杂图解的原因。它让个人理财变得容易，让您的资金情况简单明了。  Pennies让您可以在iPhone、iPad和Apple Watch上以任何适合您自己的方式管理预算和支出。该应用的主要特点是简便和灵活，以便您能够愉快地使用它。Pen",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 1488,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "理财",
      "记账",
      "金融",
      "–"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/31/64/89/316489e2-f330-8b22-dc41-7703e93bc929/Pennies_4_CN-6.7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/45/67/c1/4567c1a7-1f18-f27a-8e27-b86a94b082a4/Pennies_2_CN-6.7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c9/24/e7/c924e745-06d7-667f-fa07-a14988ef60ce/Pennies_3_CN-6.7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c5/27/31/c52731d9-8ed4-00e0-88f3-2c2f76d52a66/Pennies_5_CN-6.7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/70/88/6c/70886c7f-0872-0aae-ebad-b3604bdecdb5/Pennies_7_CN-6.7.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/pennies-%E4%B8%AA%E4%BA%BA%E8%B5%84%E9%87%91-%E9%A2%84%E7%AE%97%E5%92%8C%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86%E5%B7%A5%E5%85%B7/id916741290?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2c/eb/21/2ceb21b0-0260-d237-6d0c-042d63fe9555/AppIcon-0-0-1x_U007emarketing-0-10-0-85-220.png/512x512bb.jpg",
    "developer": "The App Shop, Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 199,
    "slug": "id1643482334",
    "name": "发票生成器 & 账单制作者 - 会计组织者 : 财务管理",
    "description": "发票生成器和生成器 - 是您轻松管理账单、付款和财务的数字解决方案。 这款多功能应用程序旨在简化您的财务运营，提供一套全面的工具来帮助您掌握收入和支出。 使用我们广泛的发票模板轻松创建专业发票。 监控发票状态并无缝跟踪付款，一切都在一处完成。 无论是标准发票、形式发票还是税务发票，我们都能满足您的需求。 以前所未有的方式掌控您的财务。 应用程序充当您的个人财务经理，让您轻松跟踪支出、收入和付款。 立即生成交易收据，确保您始终拥有财务交互的清晰记录。 无论您是小企业主、自由职业者，还是只是想更有效地管理个人财务，这款简单的应用程序都能满足您的所有发票、账单和财务需求。 告别手动计算和文书工作 -",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 2,
    "platform": "iPhone / iPad",
    "tags": [
      "理财",
      "记账",
      "金融",
      "&",
      ":",
      "财务管理"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/53/43/40/534340ac-f313-4b9e-f954-c3946da821ed/71833657-fd25-470b-ba8d-12d70037cb2f_Chinese_-_iPhone_8__1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/ca/47/51/ca4751a5-ab2c-6bfa-76c9-9727dcef7336/ab4c9503-be2b-4953-aa21-57eefb8aed7e_Chinese_-_iPhone_8__2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/63/b2/9b/63b29b90-6fb4-2aa8-2a24-3c6f1cfa7cc1/94889870-43c6-40e3-81a8-ceda0e4feac4_Chinese_-_iPhone_8__3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/16/b1/20/16b120cf-7335-3d2a-8224-ca963f163224/6bc32228-ccaf-4b21-be8b-651db105c318_Chinese_-_iPhone_8__4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/0e/29/63/0e2963e2-aa82-1ddf-b689-e42dea130890/6e45abe2-749e-40c2-9b6b-8394a395e929_Chinese_-_iPhone_8__5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8F%91%E7%A5%A8%E7%94%9F%E6%88%90%E5%99%A8-%E8%B4%A6%E5%8D%95%E5%88%B6%E4%BD%9C%E8%80%85-%E4%BC%9A%E8%AE%A1%E7%BB%84%E7%BB%87%E8%80%85-%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/id1643482334?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/d7/5b/e6/d75be69f-546f-a439-6613-119bd64fe376/AppIcon-1x_U007emarketing-0-10-0-85-220.png/512x512bb.jpg",
    "developer": "Shevket Saidakhmetov",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 200,
    "slug": "id963018275",
    "name": "账王记账-企业生意记账单库存管理",
    "description": "记账就用账王，您的生意流水记账管家！ 生意盈利第一步，各大企业商家记账的共同选择！ 把生意记账装到手机上，随时随地记流水、记收支、管库存、管资产！ 一对一客服，提供云同步、报表等VIP服务，并能直接升级为VIP旗舰版。 应收应付、库存管理、报表汇总、协调记账 比用友、金碟更加简单 比管家婆更加全面  【他们在用】 快递网点代理商、淘宝店主、广告公司、贸易公司、建筑公司、汽车租赁等。  【产品优势】 让不懂会计的老板自己也能轻松记账，同时可以让企业合伙人自由查账对账，让流水账、财务、财税、报税、做账更简单！  从此告别糊涂账！生意账目，就要随手记一笔！ 比用友，金碟，销售进销存等专业软件更加简单",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 1569,
    "platform": "iPhone / iPad",
    "tags": [
      "账王记账"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0c/51/1f/0c511fdd-af9f-a677-0baa-d68edab84fa3/71f532ae-39cc-40fc-b0a4-3806d84e55b6_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a7/11/16/a7111600-4fb2-aa48-3ac7-9ea7a9e05a6e/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c0/2c/61/c02c61e2-9234-f4ad-d487-5dc3534fb68c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/14/8b/19/148b19b1-d216-5ef4-7ad2-bd3ba8b8abfd/8ad23214-9d67-480d-9c82-9f3b93e75e9d_1242x2208-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B4%A6%E7%8E%8B%E8%AE%B0%E8%B4%A6-%E4%BC%81%E4%B8%9A%E7%94%9F%E6%84%8F%E8%AE%B0%E8%B4%A6%E5%8D%95%E5%BA%93%E5%AD%98%E7%AE%A1%E7%90%86/id963018275?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3e/b0/ae/3eb0ae22-68b0-8b13-10c0-865952187fc0/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Caimiao Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 201,
    "slug": "id1500357492",
    "name": "轻鼎库存管理-erp记账软件",
    "description": "轻鼎库管王是一批技术专家和管理专家历经多年精心打造的，专为中小微企业提供移动库存管理的智能化云SAAS平台。实现了多仓库统一管理，线上线下交易系统无缝对接，经销商、门店、移动商城等渠道与总部同步，共享共存，避免库存压力。  轻鼎库管王三屏合一，PC端、手机端、平板都可以便捷访问，满足了企业移动化办公、异动办公的需求，是装在口袋里的库存管理专家。 库存和营销结合。库存可一键转发至朋友圈，无缝对接商城，让库存管理多了一个营销利器。 轻鼎库管王为企业数字化管理仓库，减少库存风险，打造成本竞争优势提供了可能，是企业管理赋能、技术赋能、营销赋能值得依靠的信息化工具。  【功能亮点】 1、\t库存管理：出库",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 508,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/d0/4e/99/d04e9929-a097-9782-83a4-5df147cf422d/402a9735-b93f-448c-991a-092038bf5df3_3._U626b_U7801_U51fa_U5165_U5e93.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/f7/4e/99/f74e99a8-0f6e-2205-011a-0bd16f23ec84/818d4dd2-f5a4-4d9d-b106-74e1e5bfa8e2_4._U667a_U80fd_U9884_U8b66.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/dd/42/d3/dd42d3d0-c1f8-59eb-270c-d5381c1e4b1e/ad636e61-bdff-4814-8a30-ab5f534f0627_2._U900f_U660e_U4ed3_U50a8.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/c3/bc/3e/c3bc3e4b-90df-9d0b-7099-7da8b19d797c/7b4ba8b6-e577-4a29-8f6a-038e9c550558_8._U591a_U884c_U4e1a_U9002_U7528.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BD%BB%E9%BC%8E%E5%BA%93%E5%AD%98%E7%AE%A1%E7%90%86-erp%E8%AE%B0%E8%B4%A6%E8%BD%AF%E4%BB%B6/id1500357492?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f6/f2/e7/f6f2e7d3-70e1-1547-842d-65252a2cb7df/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen MicroBridge Networking Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 202,
    "slug": "id963152777",
    "name": "帆书-「原樊登读书」精选好书，轻松阅读",
    "description": "帆书是一款以书籍讲解为主要功能的APP，由各个行业的专家学者担任讲书人，深入浅出，解读好书精华，让用户轻松省时地领悟一本好书。另外，帆书APP还涵盖了众多优质课程、训练营等内容版块，为用户提供丰富多样的阅读相关服务。  【书籍解读】 各领域专业人士，深入浅出，提炼书中重点，让用户轻松领悟一本书。核心书籍解读产品：樊登讲书、非凡精读馆、李蕾讲经典。  省时：平均45分钟*，听懂一本好书 易懂：提炼重点，解读深入浅出 优质：专业选书团队，甄选高分好书 有用：收获实用知识和处世智慧  樊登讲书：轻轻松松，听懂实用新知！ 樊登本人主讲的内容板块，以通俗易懂的方式，每周解读一本好书，帮助你轻松领悟书中精",
    "category": "Book",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 54553,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "帆书"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d6/6b/be/d66bbec2-e342-956b-0064-c05d698d1da7/1320_2868-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d4/21/72/d42172f9-dfe8-9829-9507-23d531d3dc44/1320_2868-1.5.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/79/aa/b0/79aab0e6-5d69-a16f-4150-658cc5fad96c/1320_2868-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/b7/2e/a0b72e9f-708b-7d9d-0eba-ef403d076cb5/1320_2868-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/51/15/43/51154329-df83-b5aa-f82d-02b7b5b8765f/1320_2868-4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B8%86%E4%B9%A6-%E5%8E%9F%E6%A8%8A%E7%99%BB%E8%AF%BB%E4%B9%A6-%E7%B2%BE%E9%80%89%E5%A5%BD%E4%B9%A6-%E8%BD%BB%E6%9D%BE%E9%98%85%E8%AF%BB/id963152777?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/30/43/6c/30436c1f-066e-9de9-2426-d3db2214bd66/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Soybean Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 203,
    "slug": "id1041306741",
    "name": "早道网校-日语韩语德语西语法语英语学习",
    "description": "“早道网校APP”是一个由早道教育打造的多语种在线学习平台，早道教育获腾讯网教育盛典\"2018年度知名在线教育品牌\"殊荣。 专业的老师、丰富的课程、走心的直播教学方式……让你在考级、考研、职场、留学中可以更胜一筹！ 学员足不出户，就能和老师实时互动，来这里学习日语、英语、韩语、德语、法语、西班牙语等多语种吧！  —— 精彩亮点 —— 【日韩德语旁听课】 甄选早道名师好课，可旁听正式学员课程，学习日语、韩语、德语初级到高级课程。 【真人直播互动】 和老师实时互动提问，创新互动课件，课后配套录播学习资料；搞定日语学习，五十音图、日语单词、日语语法、日语翻译、日语听力和日语口语等知识，英语、韩语、德",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.7,
    "reviewCount": 854,
    "platform": "iPhone / iPad",
    "tags": [
      "早道网校"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/b8/85/89b88502-f92e-34f5-edc4-d46ada5e3ac2/1290x2796_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/25/a3/bb/25a3bbdc-2452-882d-bb57-bf162abbf72e/2796_3__U526f_U672c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3e/01/16/3e011660-6608-6f2f-35c8-d07d91e2f533/2796_5__U526f_U672c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3d/7c/83/3d7c83d7-dba3-eb77-711f-2be5d13c3e02/2796_6__U526f_U672c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0d/ec/f8/0decf896-2fcb-b69a-b1b3-9f30c8f3b74c/2796_7__U526f_U672c.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%97%A9%E9%81%93%E7%BD%91%E6%A0%A1-%E6%97%A5%E8%AF%AD%E9%9F%A9%E8%AF%AD%E5%BE%B7%E8%AF%AD%E8%A5%BF%E8%AF%AD%E6%B3%95%E8%AF%AD%E8%8B%B1%E8%AF%AD%E5%AD%A6%E4%B9%A0/id1041306741?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/98/69/d9/9869d921-5dc7-3a11-8e99-506fbcc7fa06/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Zaodao (Dalian) Education Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 204,
    "slug": "id862280922",
    "name": "菁优网-中小学全学科AI组卷",
    "description": "菁优网，专注服务教师、学生、家长，一站式满足小学、初中、高中全学段组卷、备课、刷题、练习、考试全场景试题试卷需求。覆盖语文、数学、英语、政治、历史、地理、物理、化学、生物全学科，适配人教版、北师大版等多教材版本，名校名师联合供题，题库超 3000 万道、试卷超 200 万套，日均更新超万题，紧贴中高考命题趋势。 【AI 组卷备课】 支持AI 组卷、拍照组卷、知识点挑题、章节挑题、试卷挑题、智能组卷、细目表组卷等多种模式。可快速生成优质试卷，支持 Word/PDF下载打印，公式排版无损，公式可再编辑，提升备课效率。 【AI 教学工具】 拍照组卷、AI试卷擦除、AI 智能备课，AI试卷分析，AI试",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.9,
    "reviewCount": 6735,
    "platform": "iPhone / iPad",
    "tags": [
      "菁优网"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1d/f8/0c/1df80c99-473f-2dba-29f0-9f2b26d1239d/f04eb351-2e4d-4914-a5e9-5bb557f2ca67_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a1/64/d6/a164d68f-77ab-1b07-2c39-8b3df7906a74/f1db90b5-9f20-4cf1-bbc9-1786a5d489e5_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b0/0f/6f/b00f6f06-b289-370e-efc0-dcaf2f3bbfb1/2b1295d6-d0dd-4b9b-95e2-b7d5273a8d14_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5b/76/c0/5b76c0fc-2cef-b4f5-cae2-80b19a42d9d7/7e6ffda2-2a5e-4a10-89b5-62aca17e6120_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/58/8a/be/588abec2-8d36-645e-bb3c-0f7d14bc3fc7/f801b9ab-b2c0-484a-af0a-4c84bdb9b119_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%8F%81%E4%BC%98%E7%BD%91-%E4%B8%AD%E5%B0%8F%E5%AD%A6%E5%85%A8%E5%AD%A6%E7%A7%91ai%E7%BB%84%E5%8D%B7/id862280922?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/62/9d/f3/629df3ec-0ac1-bcc2-ad02-9799753db910/AppIcon-0-0-1x_U007emarketing-0-8-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Jyeoo Wisdom Education Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 205,
    "slug": "id1568842642",
    "name": "伴奏提取-人声消除&背景音乐分离",
    "description": "可将音乐歌曲中的人声与伴奏分离提取，可以提取视频中的人声和伴奏，也可以更换视频中的人声和伴奏！  特色功能： - 支持分离歌曲音乐中的人声和伴奏 - 支持提取视频中的音频的人声和伴奏 - 支持更改视频的伴奏或人声 - 支持音乐剪辑",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 11264,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "伴奏提取"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/ec/37/ff/ec37ff1c-d8fa-705e-5f4b-44f92a9e5a8f/8702c1b5-272d-40d5-a0d2-62e393a473e7_1__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e2/73/15/e273154d-4771-f74f-6a30-4ff346605d90/d9f0cc81-074a-41f3-a06d-b146d6d70a6f_2__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/31/a3/a6/31a3a671-19a2-05e9-b6ad-43b071afb460/ceafc437-e56b-4c2a-b16f-593c2e93a185_3__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/3e/46/a0/3e46a059-afaa-3edc-92c8-37ab4673149c/ac391669-ee20-481e-8aa7-e272f3da5291_4__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/0e/56/f7/0e56f7ff-d5cd-ea7e-c9cd-bdb03412d11d/a61cda28-6bfe-404c-9696-5394c585e649_5__U62f7_U8d1d.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BC%B4%E5%A5%8F%E6%8F%90%E5%8F%96-%E4%BA%BA%E5%A3%B0%E6%B6%88%E9%99%A4-%E8%83%8C%E6%99%AF%E9%9F%B3%E4%B9%90%E5%88%86%E7%A6%BB/id1568842642?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a0/47/ca/a047cad8-4638-3327-9af1-6782a80668f7/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "磊 聂",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 206,
    "slug": "djay-dj",
    "name": "djay - DJ 打碟 & 混音器",
    "description": "*** Apple Design Award 获奖者 2024 ***  欢迎来到djay！这是一款获得多项苹果设计奖的#1 DJ应用，现在与Apple Music整合——即刻混音超过1亿首歌曲！  djay将您的iOS设备变成一个功能齐全的DJ系统。它与您的音乐库无缝整合，让您可以混合您最喜爱的歌曲和播放列表。您可以现场表演，混音曲目，或启用Automix模式，让djay自动为您创建无缝混音。无论您是专业DJ还是只是喜欢玩音乐的初学者，djay都能在iOS设备上为您提供最直观而强大的DJ体验。  APPLE MUSIC整合  • 访问超过1亿首歌曲 • Match：基于当前播放歌曲的推荐 •",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 4829,
    "platform": "iPhone / iPad / Mac / Apple Watch",
    "tags": [
      "djay",
      "DJ",
      "打碟",
      "&",
      "混音器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/aa/3c/87/aa3c87d3-7709-cd9c-60c5-f3730429b391/iPhone_0.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/08/ec/7f/08ec7fcf-6ba5-9eea-25d6-f4e9d8a10852/iPhone_1_01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a8/4b/b1/a84bb199-03f2-cc1c-5220-d3f6660a45b3/iPhone_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/64/8a/9b/648a9bc2-15dd-200d-46db-893a9492b3f7/iPhone_3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/73/e2/eb/73e2ebef-4743-9fa9-d962-d7ffd671a1a6/iPhone_4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/djay-dj-%E6%89%93%E7%A2%9F-%E6%B7%B7%E9%9F%B3%E5%99%A8/id450527929?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8d/a9/30/8da9302f-f969-6d97-ba1a-a9a844e4da1d/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-0-0-85-220.png/512x512bb.jpg",
    "developer": "Algoriddim GmbH",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 207,
    "slug": "id583849812",
    "name": "古典音乐与收音机",
    "description": "- 目前世界上最好的古典音乐收集！  - 收听古典音乐的最佳广播电台！   有了这个应用程序，你将随时随地拥有最好的古典音乐和最好的电台！-古典音乐最佳杰作！   * * * * 信息  ================  - 不管你在哪 所以时间都能听着最好的音乐！  - 无论您身在何处都可以随时收听最好的广播电台！ - 当你去上班的时候 去上学的时候 路上堵车的时候都可以听着舒坦轻松的音乐   在此应用软件中得所有复制件都是经过精心挑选，由专家提供最好的歌曲载入史册的杰作！   - 古典音乐的最佳杰作  - 贝多芬，巴赫，莫扎特，肖邦，柴可夫斯基，勃拉姆斯，汉德尔等等   * * * * ",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 759,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/99/41/54/99415470-06f7-927c-a0ea-5eca3d2522ca/d93b8e9c-91d8-4c93-919c-99299122d278_5.5-inch_Screenshot_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/44/f5/2a/44f52add-00c2-ace4-5c02-71b798e7e85f/eba17c9d-c8a2-4f61-9e49-a1a31fcbca16_5.5-inch_Screenshot_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/4a/4c/bd/4a4cbd0e-f675-0e85-a7ba-2f2d483b997b/4b4d8f84-cf39-4c5b-959d-0344c0474290_5.5-inch_Screenshot_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/28/fa/6b/28fa6b30-bfb3-153b-194b-3d1cda9f8e54/51a7023a-1fff-419c-979d-d8a69dd66335_5.5-inch_Screenshot_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/e4/c7/46/e4c74601-83fa-5865-2ea7-b9bbb9ba8903/90659863-3458-45c3-a5ec-51e320ebec5c_5.5-inch_Screenshot_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8F%A4%E5%85%B8%E9%9F%B3%E4%B9%90%E4%B8%8E%E6%94%B6%E9%9F%B3%E6%9C%BA/id583849812?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/6d/3c/0d/6d3c0da3-2a29-30e2-302b-1977fcb1f929/AppIcon-0-1x_U007emarketing-0-7-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Daniele Cristofori",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 208,
    "slug": "id6757844411",
    "name": "音频剪辑 -音乐剪辑大师",
    "description": "音频剪辑——手机也可以剪辑音乐  一款集专业性与易用性于一体的全能音频编辑工具，让你随时随地轻松剪辑、创造属于你的独特音乐。  重要功能 音频提取：一键从视频文件中提取纯净的音频轨道，高效保存喜爱的BGM或精彩对话，是你创作素材的宝库。 音频裁剪：精准的裁剪工具，轻松去除多余部分，保留你最想要的精彩段落。 音频拼接：将多个音频片段无缝连接，轻松制作串烧音乐、故事连载或长篇语音备忘录。 音频分割：一键将长音频按时间或段落自动分割成多个小段，便于管理、分享或重新编排。 音频倍速：支持0.1倍至5倍自由调速，慢放细品每一个细节，快进快速获取关键信息。 多音融合：强大的多轨道混合功能。可自由添加背景音",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 227,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "音频剪辑"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f6/78/0b/f6780b39-c568-cb59-9636-ae485a50cca1/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/97/71/bb/9771bb35-1ec6-616e-9bb8-d5499ba088a7/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/09/c5/47/09c547ff-a97e-a850-0121-d2f63224475b/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e5/d8/c3/e5d8c3dc-aafb-ad27-9f6a-0b4b266315f8/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/78/de/c5/78dec56d-510c-b677-fd6a-a951f334af88/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9F%B3%E9%A2%91%E5%89%AA%E8%BE%91-%E9%9F%B3%E4%B9%90%E5%89%AA%E8%BE%91%E5%A4%A7%E5%B8%88/id6757844411?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fd/82/30/fd8230e0-65bb-ca36-0b05-cba7446f6d85/AppIcon-0-1x_U007ephone-0-1-0-85-220-0.png/512x512bb.jpg",
    "developer": "宁波 孙",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 209,
    "slug": "id1077242674",
    "name": "视频拼接 - 影音编辑合并剪辑大全",
    "description": "这个应用是一个非常有用的工具软件。它可以帮助你剪辑，分割，拼接你使用系统相机捕捉到的视频。它可以用来进行视频的剪辑，将多个视频碎片制作成一个连续的视频。   特点: 1. 可以用来对相机录制的视频进行剪辑 2. 支持裁剪和拼接视频  你还可以看看我们提供的其他两款视频编辑软件",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 555,
    "platform": "iPhone / iPad",
    "tags": [
      "视频拼接"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/db/e4/de/dbe4de4c-90af-0802-fb53-74b864d72e9a/mzl.pjrqjruz.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/95/b4/09/95b40918-3ea1-dc66-4b28-8e28193a6b31/mzl.cdawskrh.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple62/v4/9c/18/d4/9c18d496-487b-9e0f-dd03-9cf05581f1f3/mzl.rrfgauqr.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%86%E9%A2%91%E6%8B%BC%E6%8E%A5-%E5%BD%B1%E9%9F%B3%E7%BC%96%E8%BE%91%E5%90%88%E5%B9%B6%E5%89%AA%E8%BE%91%E5%A4%A7%E5%85%A8/id1077242674?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/6d/28/7a/6d287a14-b9e0-87ad-b028-be808c6b5a10/AppIcon-1x_U007emarketing-0-85-220-0-3.png/512x512bb.jpg",
    "developer": "云涌 段",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 210,
    "slug": "id1222466418",
    "name": "视频剪辑 - 视频剪裁 & 视频拼接神器",
    "description": "视频太大怎么办？ 录了极端视频想拼接起来怎么办？ 视频加配乐怎么办？ 调整视频速度怎么办？ 给视频配音怎么办？  这些统统都能够在视频剪辑大师中搞定，这是一款非常好用的视频编辑工具。 快来下载玩起来吧。",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 184662,
    "platform": "iPhone / iPad",
    "tags": [
      "视频剪辑",
      "视频剪裁",
      "&"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/56/b9/da/56b9da39-7bbe-d26a-52e9-21f76d2b04df/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/31/c4/ab/31c4ab6d-dd9e-af70-49f5-edb5c7b0bd5c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/cd/9b/4b/cd9b4b9b-8e21-e491-8da6-4bc5f3415d5e/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/e1/70/7f/e1707f52-8586-21ab-4dcc-faf56ccef71a/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91-%E8%A7%86%E9%A2%91%E5%89%AA%E8%A3%81-%E8%A7%86%E9%A2%91%E6%8B%BC%E6%8E%A5%E7%A5%9E%E5%99%A8/id1222466418?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/db/68/0e/db680ee5-1e30-587f-970d-123a3cb57eb8/AppIcon-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "立乾 董",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 211,
    "slug": "id1290045795",
    "name": "快剪辑-AI图片&AI故事视频&AI特效&视频编辑一键制作",
    "description": "快剪辑是一款好用全能的视频剪辑工具，AI写真、卡通脸、AI抠图、AI擦除、老照片修复、AI视频原声翻译、智能加字幕等AI能力助力创作，剪辑视频又快又专业，令你爱剪辑、爱创作！ 海量视频模板、超多版权素材持续更新，视频玩法教程已就绪，等你来用~  快剪辑上线以来受到【抖音、快手、小红书、B站、微博、微信视频号】等平台用户的强烈推荐和好评，无论你是视频剪辑初学者，还是视频创作高手，都可以用快剪辑制作出热门视频。专业易用的视频剪辑工具，博主up主学生素人宝妈必备的视频创作软件~  【快剪辑特色功能】 「卡通脸」全网爆火的丑萌粘土风、动漫风、迪士尼、卡通脸、3D手办等多种效果一网打尽，轻松一按，照片秒",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 257174,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "快剪辑"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9c/71/b4/9c71b4b5-723d-eaa3-b34e-65c6b6bf8d8e/7153f71c-7ea8-430b-90bd-0808e34ef289_IOS5.5-_U98ce_U683c_U5316.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/49/42/32494218-7932-66ac-5314-e8e3555887ab/27401970-b267-4f9b-9b0b-5ed1b9c783b5_IOS5.5-AI_U5199_U771f.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e8/87/df/e887dfb5-c604-1236-f578-9d692f0f6401/3db8c104-1b35-431d-ada3-06e8a47df254_5.5-_U4e00_U952e_U526a_U540c_U6b3e.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cf/f5/40/cff54028-2664-79ac-60ed-fcde71e7cc91/e4d9aecf-9a8e-4c7c-a980-82d24a2d96f2_5.5-_U4e00_U952e_U81ea_U52a8_U62a0_U56fe.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/75/8f/03/758f031e-a387-0ead-8f5e-d8afbaf8b89b/31bed041-500e-42bc-92a4-486264b29c44_5.5-_U7cbe_U7ec6_U5316_U64e6_U9664.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%AB%E5%89%AA%E8%BE%91-ai%E5%9B%BE%E7%89%87-ai%E6%95%85%E4%BA%8B%E8%A7%86%E9%A2%91-ai%E7%89%B9%E6%95%88-%E8%A7%86%E9%A2%91%E7%BC%96%E8%BE%91%E4%B8%80%E9%94%AE%E5%88%B6%E4%BD%9C/id1290045795?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9a/95/26/9a952629-422a-1c25-cc0a-0ea534edf648/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Wenzhou XunChi Digital Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 212,
    "slug": "id1392275612",
    "name": "视频剪辑大师-短视频编辑制作软件",
    "description": "视频剪辑大师，支持快速剪辑拼接视频。 此外，你还可以： - 旋转视频方向 - 添加背景音乐并调节音量大小 - 添加自定义转场文案 - 添加录音  快来体验吧~  获取订阅内容： 解锁所有滤镜并获得不定期更新，生成无水印视频，以及移除广告！  * 我们的标准订阅选项为： 每周订阅，提供 3 天免费试用。订阅期间可免费使用全部滤镜，生成无水印视频，以及移除广告。  * 在您确认购买时和每个续费周期开始时，我们会从您的 iTunes 账户中收取订阅费用。 包含免费试用期的订阅将自动续订为付费订阅。 在免费试用期结束前至少 24 小时，您可以在 iTunes 设置中取消您的订阅或免费试用。 取消订阅将",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 3556,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/c3/4e/6e/c34e6ef7-ee3f-7681-78b2-beb248474dcf/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/05/2c/9a/052c9afe-a473-a8fc-2cc1-ee5e8c00458e/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/09/cb/d7/09cbd795-427e-606a-9953-94d6e68a4968/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91%E5%A4%A7%E5%B8%88-%E7%9F%AD%E8%A7%86%E9%A2%91%E7%BC%96%E8%BE%91%E5%88%B6%E4%BD%9C%E8%BD%AF%E4%BB%B6/id1392275612?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/ba/09/7b/ba097b52-614d-f1aa-2358-7168b8d5117d/AppIcon-1x_U007emarketing-0-0-GLES2_U002c0-512MB-sRGB-0-0-0-85-220-0-0-0-4.png/512x512bb.jpg",
    "developer": "彬彬 岳",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 213,
    "slug": "omio",
    "name": "Omio-全球旅行火车巴士机票船票预订",
    "description": "【预订欧洲、北美、东南亚、日本旅行交通，国际火车票，巴士，轮渡船票以及欧洲廉价航空】  【Omio正式开启日本全境火车与巴士预订，作为JR官方合作伙伴，无论您是从东京到大阪、京都乘坐新干线，还是前往北海道、富士山或名古屋，均可在Omio上预订新干线车票、JR Pass铁路周游券及日本长途大巴和轮渡】方便搜索比价全日本交通价格，找到最适合你的火车班次，新干线, 巴士及机票。在Omio可以轻松预订日本JR Central，JR West，JR East等日本新干线车票，以及Willer巴士全日本交通，让日本旅游更加便利。  【支付宝/银联/Apple Pay/Paypal/信用卡多种支付选择】  ",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 36602,
    "platform": "iPhone / iPad",
    "tags": [
      "Omio"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/47/e8/ac/47e8ac1d-43d2-0eb5-2f85-86915daa4ec8/Omio_ASO_Production_SC_Apple_1290x2796_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3e/41/1e/3e411ee5-b57f-2532-d036-7edd11e208fe/V1_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c2/c7/1d/c2c71d5a-53e2-0275-41ee-af012e76bc4f/Omio_ASO_Production_SC_Apple_1290x2796_3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5e/f4/3a/5ef43adc-cc0f-6055-d442-9cddd15b6370/Omio_ASO_Production_SC_Apple_1290x2796_4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d2/4b/63/d24b636c-51f8-3d78-e319-ed6b8a1a65ff/V1_5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/omio-%E5%85%A8%E7%90%83%E6%97%85%E8%A1%8C%E7%81%AB%E8%BD%A6%E5%B7%B4%E5%A3%AB%E6%9C%BA%E7%A5%A8%E8%88%B9%E7%A5%A8%E9%A2%84%E8%AE%A2/id885372509?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e4/26/7d/e4267df1-09c4-68cd-b32b-3a4d7375d4e7/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Omio Corp.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 214,
    "slug": "id1173439555",
    "name": "日本换乘-旅行必备交通乘换案内",
    "description": "日本换乘APP —1000万赴日华语游客的首选交通换乘查询工具 —全中文输入，为华语游客量身定做   【为什么要用日本换乘】 1. 支持全中文站点输入 起点、终点全中文输入，不再担心语言问题！   2. 路线查询更精准 使用全新路线数据，包括10745个日本全国的车站（含地下铁）、595条线路，不限于地铁、电铁、JR、新干线、巴士等交通工具，只要是您想去的地方，我们都能帮您设定完美路线！  3.多条出行路线选择，总有一条满足你 提供“最快到达”、“最少换乘”、“费用最少”等多种出行方案，您还可以按交通工具、付费方式等进行路线筛选。同时，还为您提供了票价、出行时长、日本全国各地车站时间表查询，新",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 8925,
    "platform": "iPhone / iPad",
    "tags": [
      "日本换乘"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3b/da/ca/3bdacad0-dabe-afd8-37bf-f1069994b8a8/p0-chs-1290x2796.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/18/b6/cd/18b6cdc1-919d-e9fd-80e0-1c96374dfbba/p1-chs-1290x2796.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d4/d3/bd/d4d3bddc-4554-e218-7dbc-bf6aab1c1dbc/p3-chs-1290x2796.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/07/6e/23/076e237a-d6b8-fac8-4874-c88b0c5cbb59/p2-chs-1290x2796.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2f/39/3d/2f393df7-d938-336f-54c4-98bd7dc9a269/p4-chs-1290x2796.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%97%A5%E6%9C%AC%E6%8D%A2%E4%B9%98-%E6%97%85%E8%A1%8C%E5%BF%85%E5%A4%87%E4%BA%A4%E9%80%9A%E4%B9%98%E6%8D%A2%E6%A1%88%E5%86%85/id1173439555?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/50/88/40/508840fb-b332-d126-ac6e-922a85d47812/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "研 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 215,
    "slug": "id883031246",
    "name": "穷游行程助手",
    "description": "穷游行程助手成功入围App Store“2015年度精选”并在2017年入驻苹果零售店。App Store官方推荐的旅行必备工具。另，感谢App Store一年中的多次推荐。穷游网出品，旨在为全球旅行者提供美妙的境内外行程规划体验。此次版本更新，希望给您的出行带来更多惊喜。  【功能特性】 - 海量数据，精品行程 覆盖境内外200多个国家、10000多座城市的几百万条境外行程供你自由搜索和复制。懒和忙都不是事儿，旅行就要说走就走！ - 数据离线，不费流量 没有Wifi担心流量？行程助手多设备一键同步，海外离线看行程，无网络条件下轻松查看无压力 -送签表单、一键生成 手机端也能一键导出Excel",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 1021,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/af/1f/e9/af1fe965-2f8b-30d2-dbd6-3fc3e7cc7b20/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/3b/d5/32/3bd53264-f3ef-32d8-ab66-42455361957d/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/53/a3/3a/53a33a75-7a08-ac7a-4da7-f56e4786e067/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/7a/16/06/7a1606ab-1d07-a6c4-c4cf-554829acc02e/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/df/b6/70/dfb67060-0d49-282f-dcfd-208afba1e268/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%A9%B7%E6%B8%B8%E8%A1%8C%E7%A8%8B%E5%8A%A9%E6%89%8B/id883031246?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0c/28/72/0c2872a6-3a4b-cfa8-4788-a60b5e5bb200/AppIcon-0-0-1x_U007emarketing-0-6-0-0-85-220.png/512x512bb.jpg",
    "developer": "QYER Inc",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 216,
    "slug": "id1001883340",
    "name": "韩游网",
    "description": "韩游网致力于做最专业的韩国旅游中文平台，总部位于韩国首尔，在中国青岛设有分公司，拥有专业资深的在线旅游创业团队，同时在韩国拥有规模最大的专业记者团队，确保第一时间提供鲜活的韩国资讯。凭借网站独有的核心优势，以及广大网友的鼎力支持，韩游网不断发展壮大，形成了以韩国资讯和产品预订为主的专业韩国旅游平台，包括韩国旅游攻略、酒店预订、景点演出门票预订、韩国无线WiFi预订、商家优惠券等核心业务。  【主要功能】 1，旅游资讯：提供丰富的韩国旅游信息，有包括护照，签证等旅游材料准备的信息；也有韩国旅游攻略，景点，餐饮，美食，购物，退税，中文地铁图等旅游中大家所必须了解的资讯信息，十分全面； 2，景点以及",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 158,
    "platform": "iPhone / iPad",
    "tags": [
      "韩游网"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a3/71/3d/a3713dbc-4956-caba-157e-5ff1f59cb4f2/bffbc1f0-06e8-4fd5-bd59-ea9500d00c57_0x0ss__U00281._U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ca/da/be/cadabe96-32b0-cdd2-7ac0-448840d3ae92/6c73f481-1a31-44f8-a3bf-a6bac6c925b7_0x0ss__U00282._U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9b/f4/73/9bf47301-6c35-abc1-8798-c3a02d4218fe/e7165186-0463-418f-8caa-0e62e9fc4b7d_0x0ss__U00283_U0029.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9F%A9%E6%B8%B8%E7%BD%91/id1001883340?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f3/be/4e/f3be4eab-49bf-9d1b-9216-2e6f377af18e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "HEART JOURNEY (QINGDAO) INTERNATIONAL TRAVEL AGENCY CO., LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 217,
    "slug": "timezo",
    "name": "TimeZo 世界时钟｜悬浮时钟｜天气预报｜时间换算",
    "description": "世界时钟小部件 - 时区是一款方便实用的时间转换工具，支持天气显示和多种自定义功能。应用不仅可以显示当前时间、世界时钟、日期和时区，还提供多种实用小部件，例如实时天气小部件、双时钟小部件、城市列表和时间转换器。您还可以自定义界面，切换温度单位（°C/°F）、时间格式（12/24 小时）并设置适配本地天气的外观。  使用本应用，您可以轻松在 GMT、UTC、ZULU 及全球各大时区之间进行时间转换。非常适合跨时区远程工作、旅行或安排国际通话的人群。无论白天还是夜晚，您都能查看当前城市的温度、天气状况，如晴天、阴天、雨天、雾、雪等。  该应用对于经常出差、协调会议或远程办公的用户尤其实用。在繁忙的",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 20,
    "platform": "iPhone / iPad",
    "tags": [
      "天气",
      "时钟",
      "日历"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2c/04/3e/2c043e8c-61ae-60a9-bc72-f8a64cadabaa/87be4d05-6773-42d9-83c7-298bb9c82ee8_5.5_1_CHN.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a5/cb/0e/a5cb0ee7-79e2-9720-efbb-444d956ed4fd/c86bd723-17fa-4918-b57c-2cb0132f360b_5.5_2_CHN.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c0/d1/ae/c0d1ae8a-a824-a65b-5685-746a06db9381/28a12f31-3d51-4c28-a5e4-45472bddeadf_5.5_3_CHN.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/02/58/c5/0258c5df-5f23-3958-f75a-5da58bc70647/48b00450-c24d-48bb-a148-495646f9a10e_5.5_4_CHN.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fb/f1/ba/fbf1baf1-b5cb-c6b6-9c24-3bb739d08736/6effff17-81ea-476d-a493-d8e1c0c1d9d8_5.5_5_CHN.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/timezo-%E4%B8%96%E7%95%8C%E6%97%B6%E9%92%9F-%E6%82%AC%E6%B5%AE%E6%97%B6%E9%92%9F-%E5%A4%A9%E6%B0%94%E9%A2%84%E6%8A%A5-%E6%97%B6%E9%97%B4%E6%8D%A2%E7%AE%97/id1621716913?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/47/22/04/472204ea-770d-7c38-abe0-6fa00f17f62d/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "MetaModern Dev, OOO",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 218,
    "slug": "id1538404513",
    "name": "充电秀-充电动画提示音铃声时钟",
    "description": "个性化充电显示软件！  【充电动画】 当插上数据线时，可以呈现与众不同的动画效果；还可以设置充电背景壁纸； 支持自定义动画及壁纸，从相册方便导入；  【充电提示音】 断电、低电量、充满电提示音，应有应有；  【充电信息】 快速查看剩余时间、快充、充电量、充电速度等参数；自动记录上次充电时间。  更多功能及充电动画敬请期待。",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 2933,
    "platform": "iPhone / iPad",
    "tags": [
      "充电秀"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/62/d5/0c/62d50cea-8035-a69d-8ef3-29fd850bd8c2/79d9d67d-74d9-4ad9-abd8-7dddc17ec70e_1242_U002a2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/d3/b6/8e/d3b68e72-1617-b2df-69d7-d887aa1e266d/22f011a1-1c1c-4ae5-8d3b-f2c969170fa0_1242_U002a2208-2.PNG/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/be/90/9a/be909acf-b258-c5a9-ec00-cbc6ef96b181/5d041c48-fef3-45d5-834d-a88659bd9f35_1242_U002a2208-3.PNG/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%85%E7%94%B5%E7%A7%80-%E5%85%85%E7%94%B5%E5%8A%A8%E7%94%BB%E6%8F%90%E7%A4%BA%E9%9F%B3%E9%93%83%E5%A3%B0%E6%97%B6%E9%92%9F/id1538404513?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/07/b5/fd/07b5fd96-f631-7d5e-65d7-99a11e92c8fc/AppIcon-0-0-1x_U007emarketing-0-7-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "俊芳 付",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 219,
    "slug": "id419805549",
    "name": "万年历-日历天气黄历农历查询工具",
    "description": "万年历，一门文化，又是一种传统。 看日历查农历知天气。 适合中国人的万年历，集日历、农历、记事、提醒于一身的生活助手。  【产品简介】 提供公历、农历、天气、日程、笔记，记事、生日、纪念日、节日等日历实用功能。 ①日历：农历、节日节气、班休、日期换算、历史查询； ②提醒：会议、记事、待办、日程管理、生日提醒、纪念日提醒、日记本、安全期; ③天气：天气动态、未来15天气、PM2.5污染、灾害预警等信息；  【产品特点】 ①全面的日历查看功能，随时掌握日期，您的时间管理专家! ②界面简洁不冗余，多种主题皮肤随时切换，做优质准确的中国日历万年历! ③更多实用功能，将时间与事件结合，高效生活! ④致力",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 1228506,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "天气",
      "时钟",
      "日历",
      "万年历"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f9/9a/2b/f99a2bee-f926-24cb-abfc-938e6c949a0d/23377aed-afdc-451f-8e81-cfa63b0a8776_0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/64/a9/d7/64a9d76b-624c-90f1-d556-7f5302991094/5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c8/ef/1d/c8ef1d21-a432-4f69-eef6-fd1e099de60a/8d6b3073-1ab4-429e-94ad-b75f35ca0188_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cb/a1/df/cba1dfa4-e67e-9c8a-295f-3932a6f83d12/3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1f/62/11/1f6211e5-12f8-b9a9-f37b-347ca2625ef5/8f8e24d5-7b6f-43c8-a802-7916abe2b838_3.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%B8%87%E5%B9%B4%E5%8E%86-%E6%97%A5%E5%8E%86%E5%A4%A9%E6%B0%94%E9%BB%84%E5%8E%86%E5%86%9C%E5%8E%86%E6%9F%A5%E8%AF%A2%E5%B7%A5%E5%85%B7/id419805549?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f6/b7/62/f6b76222-e114-58be-3f0d-9e0e79093b92/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Chongqing YouLoft Tech. Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 220,
    "slug": "id791532221",
    "name": "开心消消乐",
    "description": "《开心消消乐》，以三消游戏的方式，让国民连接在一起！2025年，8亿玩家的共同选择！  【App Store下载量名列前茅，多次精选推荐】 全民级三消游戏《开心消消乐》于2014年2月推出iOS版本，不仅是中国区App Store下载量名列前茅的游戏，还曾多次被 App Store精选推荐！8亿小伙伴都在玩哦~  【玩法丰富，创意无限】 12大关卡类型、100余种障碍设计、10000多个精心设计的关卡（持续更新中），每一关都竭力给您带来超爽的消除体验。乐在其中，其乐无穷！  【随时随地都能玩】 不用流量也能玩：开启手机，轻点图标，快乐一触即发！消除无聊、消除烦恼、消除距离，就在消消乐！    ",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 1634820,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/96/d4/60/96d4600e-12a1-e0c0-b391-5580d0b80f34/273cf32e-6191-4565-b98d-c88c2b1b0d26_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/56/46/7e/56467e3f-4f27-208e-13f7-c455c5e5b34e/5e803d05-4728-40a4-8763-f3b4cd905071_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/75/93/99/75939922-0a15-ad32-359c-79650d5e17a0/edbdc108-f965-4e69-b164-8b9632d57e29_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3e/08/3d/3e083dcd-ae4f-4e7c-9f1c-f45b3b726ed1/cb25ef1b-09d8-457d-b3de-624b9e70000c_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0c/b4/4f/0cb44f9d-b7d6-8308-c05f-e897ef930282/dd86ff12-1b3b-4cb0-a64a-c50adad4437c_1242x2208.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BC%80%E5%BF%83%E6%B6%88%E6%B6%88%E4%B9%90/id791532221?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6e/62/e6/6e62e66b-6301-5f61-8ac0-64a10352a2f1/AppIcon-1x_U007epad-0-1-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Happy Elements Technology (Beijing) Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 221,
    "slug": "id1470182559",
    "name": "米游社",
    "description": "米游社是米哈游（miHoYo）旗下游戏玩家社区，这里有实用游戏工具，新鲜全面的资讯攻略和每日可领的签到福利，助力你在原神、崩坏：星穹铁道、绝区零等游戏的快速进阶！   【产品特色】 ——定制工具 助力游戏 游戏数据轻松查看，实时进度一键阅览，攻略Wiki助力游玩   ——签到福利 点击即领 每日签到，社区活动，原石星琼菲林等你领取   ——游戏资讯 特色内容 官方资讯一手获取，同人内容围观分享，问答交流一呼百应",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 47278,
    "platform": "iPhone / iPad",
    "tags": [
      "米游社"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2b/5c/7f/2b5c7f39-7396-4ded-3e30-59a2fafb739d/f1fb5313-5288-49d7-823c-25869c6bef24_2208_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4c/67/9b/4c679b2e-4b84-5709-c62d-5a727e164f30/f572b39b-f418-4ba4-b213-46ac4a263382_2208_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b2/2d/b2/b22db218-d1bc-bd88-e349-b75440b35598/e76a5400-8618-4ee6-80a8-c0986c5ef6dc_2208_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/57/1e/a3/571ea3ce-23b9-bfd0-a20b-5b6d0df7dc79/a23a1079-443c-44fa-8e83-69123713d51e_2208_04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9d/0a/f2/9d0af20b-3838-1be2-cc32-ecc03337985f/a714a8d1-1e51-4ff1-bb2c-8e1e8ca22937_2208_05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%B1%B3%E6%B8%B8%E7%A4%BE/id1470182559?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fc/ff/5a/fcff5a70-2d3d-b0bc-39b2-a3adb6ddce20/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
    "developer": "Shanghai MiHoYo JiMiHua Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 222,
    "slug": "id1244505010",
    "name": "小黑盒 - 八千万游戏玩家社区",
    "description": "「小黑盒」是一款专为游戏玩家定制，集新闻资讯、百科工具、内容社区、战绩查询、游戏商城为一体的专业应用。上百种游戏定制工具，每日8000w+优质内容曝光，累计5000w+玩家的选择，一盒在手，游戏无忧，助你一站变身游戏达人！  【多平台数据绑定与战绩查询】 数据绑定：Steam、EPIC、Switch、PSN、Xbox等各大游戏平台数据轻松同步。 战绩查询：无畏契约、APEX、绝地求生、原神、永劫无间、命运2、彩虹六号、使命召唤、刀塔自走棋、CSGO、喷射战士、魔兽世界等热门游戏战绩查询一站搞定！  【STEAM、EPIC喜加一和史低不再错过】 小黑盒游戏库包含Steam、EPIC、Switch",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 146556,
    "platform": "iPhone / iPad",
    "tags": [
      "小黑盒"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/83/dd/5a/83dd5ab3-53b9-307c-3685-5003ff30ff84/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b8/29/3f/b8293f18-2d2c-933d-2ec4-530ad6e47ec9/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ad/f1/af/adf1af18-676b-209b-9b92-86d7aadccd82/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b7/3f/78/b73f785b-a856-aebb-430c-57740cb5f752/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/08/14/6b/08146bde-a852-51f8-3aaa-8ef9240642a5/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E9%BB%91%E7%9B%92-%E5%85%AB%E5%8D%83%E4%B8%87%E6%B8%B8%E6%88%8F%E7%8E%A9%E5%AE%B6%E7%A4%BE%E5%8C%BA/id1244505010?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c7/09/43/c709434e-bfe8-2738-8528-cdd5262e035d/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Qingfeng(Beijing)Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 223,
    "slug": "id6466985953",
    "name": "激情聊骚 — 成人交友，私密约会",
    "description": "一款专注兴趣爱好分享的社交 APP，让热爱不再孤单。 在这里，你可以随心分享美食、旅游、摄影、手作、游戏、运动、读书等日常，用图文记录专属热爱时刻。发现同爱好朋友，快速找到志同道合的伙伴，轻松愉快的交流心得，快来加入我们吧。  【订阅管理】： - 付款：订阅按周、月、永久收费，费用视所选订阅计划而定。确认购买后，订阅款项将从您的 iTunes 账户中扣除。 - 续订：包含免费试用期的订阅将自动续订为付费订阅。除非在当前订阅周期结束前 24 小时关闭自动续订，否则订阅将会自动续期，而费用将会从您的 iTunes 账户中扣除。续订的费用取决于您的订阅计划。 - 取消续订：如需取消续订，请在当前订阅",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 4660,
    "platform": "iPhone / iPad",
    "tags": [
      "激情聊骚"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c6/80/d7/c680d786-aa03-446a-60d0-32da3eaadb4f/Slice_60.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9b/92/4c/9b924cbe-f24b-d043-8898-5f446a7151c4/Slice_61.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/86/36/91/8636911b-b44d-1cf7-feb5-f8734d71a719/Frame_1000005089.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/90/41/e7/9041e7eb-d5f8-9d4a-ab4f-63fd01f1fbfd/Frame_1000005068.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/51/89/01/5189018f-68b2-f5b0-222a-0f323a4069e8/Frame_1000005088.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%BF%80%E6%83%85%E8%81%8A%E9%AA%9A-%E6%88%90%E4%BA%BA%E4%BA%A4%E5%8F%8B-%E7%A7%81%E5%AF%86%E7%BA%A6%E4%BC%9A/id6466985953?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/72/42/94/72429440-b8b8-23ca-4cae-969a1f66c847/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "兰珍 陈",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 224,
    "slug": "id539988420",
    "name": "他趣-主动就有故事",
    "description": "他趣——上亿单身用户都在用的脱单交友APP。 【附近交友】认识同城新朋友，发现身边有趣的人。 【真人认证】真人信息真实可靠，展现真实的自我。 【直播互动】海量高颜值主播，陪你度过快乐时光。 【动态广场】你和TA的故事，从点赞之交开始！ 下载他趣，找个喜欢的人吧~       9.9元订阅装扮会员月卡  拥有此会员，可以在购买商城中心的装扮时，享受9折会员专属折扣价； 自动续费装扮会员，尊享专属此会员折扣； 商城装扮会员服务协议： https://market-h5.taqu.cn/html/h5_page/1/1/202306161435126837.html",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.8,
    "reviewCount": 338624,
    "platform": "iPhone / iPad",
    "tags": [
      "他趣"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b8/5c/8a/b85c8a1d-e5e7-d40e-8748-438e7750eb9c/c1a2335f-9e60-4c37-a398-d4a7bfe1e2fe_2208-01@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/54/ee/7f/54ee7f4b-fe94-a4f5-bba6-48c78f107c81/c6e36ed7-f544-4abb-b7a3-cb020c2cd21e_2208-02@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/25/6c/5c/256c5cfd-6f67-08a3-52b9-62665a19ffcc/a69ec1d3-4b72-4d30-aae8-39c502b98683_2208-03@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5d/70/28/5d7028ee-b25f-74ea-6846-3d01e28d209f/f8972436-8401-481c-b843-0d5739fe5ed1_2208-04@3x.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BB%96%E8%B6%A3-%E4%B8%BB%E5%8A%A8%E5%B0%B1%E6%9C%89%E6%95%85%E4%BA%8B/id539988420?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/22/38/d4/2238d463-e480-57d2-f018-e8d2a0948f32/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Hubei Haibao Taqu Entertainment Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 225,
    "slug": "id1623786430",
    "name": "树洞小酒馆 - 倾听心事「聊天交友」",
    "description": "树洞小酒馆 - 一个人时总有人陪你说说话  这是一款快要被用户玩到稀碎的聊天app，无论你在哪个地方，在做什么，只要你想找人说说话，来小酒馆吧，懂你的人就在这里。  如果你平常面对面聊天比较恐惧，尴尬的不知道说什么好，来小酒馆吧，这里不用面对现实的压力。收条讯息，玩个小游戏，回应一条简讯，都可以让你结识更有趣的朋友   【产品特点】：  ·小酒馆，缘分铃响了，你匹配到ta了嘛？干杯之后即可无限畅聊。  ·发送瓶子，发一个你喜欢的瓶子类型，就会有温暖的人回应你  ·收一条，无聊的时候随缘收一条，回复对方的消息，相遇让你怦然心动的人  ·账号密码锁，极为安全可靠的账号加密  无论你觉得996乏味还",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 8358,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/81/96/99/8196994d-864d-a9a0-cdd7-e60cf6e4b916/b7cce2fd-ef63-4100-a79c-bd3a78564955_1-1242-2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f4/4a/de/f44adeba-8528-aa10-c2d3-873db06562da/898fa43f-f792-4101-b9e4-6ac357ef5df1_2-1242-2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6b/7e/06/6b7e0691-74e0-e47c-ad6e-24ab585c0fc9/c4f64851-c447-48ce-bce2-d0cc97210d21_3-1242-2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d9/7e/cc/d97ecc86-2047-ec3f-a686-a89784cc486d/1e394b7d-3405-4525-8a87-1ed0068bfb1a_4-1242-2688_U5907_U4efd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1a/8f/c9/1a8fc964-a7b3-3c0d-8bc2-e43c4fe15967/cb628e8f-5ddf-4152-8455-8170c6d7025b_5-1242-2208.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%A0%91%E6%B4%9E%E5%B0%8F%E9%85%92%E9%A6%86-%E5%80%BE%E5%90%AC%E5%BF%83%E4%BA%8B-%E8%81%8A%E5%A4%A9%E4%BA%A4%E5%8F%8B/id1623786430?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/74/80/04/748004de-d959-6b7a-f381-bb038321c772/AppIcon-1x_U007ephone-0-11-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Shanghai qisi Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 226,
    "slug": "dealmoon",
    "name": "DealMoon 北美省钱快报 全球版 - 折扣·攻略·社区",
    "description": "北美及海外商家最新折扣，一手掌握！  24/7实时更新美国、加拿大、澳洲、新西兰、英国最热购物优惠，覆盖女装、男装、鞋包、美妆护肤、家居、母婴、零食、数码等全品类，让你省钱省力一网打尽！  主要功能与特色： 海量折扣信息：汇集大牌化妆品、护肤品、潮流服饰、鞋包等时尚优惠，以及美食零食、家居厨卫、电器、电子数码、汽车旅游、影视演出等生活类折扣。 华人专属推荐：分享美妆护肤、时尚购物心得和晒货，推荐各国最受欢迎美食零食，提供旅游、移民、母婴、教育、运动保健、汽车出行、海淘等实用指南。 全球好物发现：覆盖美国、加拿大、澳洲、新西兰和英国，让你轻松找到优质生活好物，北美及海外省钱、海淘购物必备神器。 ",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 78528,
    "platform": "iPhone / iPad",
    "tags": [
      "全球版",
      "折扣",
      "攻略",
      "社区"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/a5/0e/52a50e72-7dc1-10b8-5cab-593c4d74b915/iwEdAqNwbmcDAQTRBNoF0QqABrBTNIFihn_x8gogoMwrWoUBB9IKqHQHCAAJomltCgAL0gACdow.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c3/54/df/c354dfdc-d984-1c10-df76-ddf63e3d2eaf/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/00/86/5f/00865ff8-a787-ad4b-3ee3-2a1c4b956211/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/77/96/d2/7796d271-5564-3592-8d39-1e2f76a7e93b/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/98/6f/de/986fdec1-6e7c-d350-cc52-f8fb88fd2b5a/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/dealmoon-%E5%8C%97%E7%BE%8E%E7%9C%81%E9%92%B1%E5%BF%AB%E6%8A%A5-%E5%85%A8%E7%90%83%E7%89%88-%E6%8A%98%E6%89%A3-%E6%94%BB%E7%95%A5-%E7%A4%BE%E5%8C%BA/id526273615?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b8/86/49/b88649b0-8b19-2728-ca9d-c1e80dbbcc09/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "PriceTrace LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 227,
    "slug": "id463460914",
    "name": "购物党-查历史价格比价搜券省钱助手",
    "description": "我们的目标只有一个：帮您省钱！ 购物党APP可以帮您查历史价格、全网货比三家防止买贵； 提供隐藏优惠券和独家的补贴红包，下单立减，能省则省！  购物党支持淘宝、天猫、京东、拼多多、抖音、苏宁、当当等数百家电商平台，让您轻松实现： 【全网比价】查询目标商品在淘宝、京东、拼多多等主流平台的同款价格，轻松实现货比三家，找到低价渠道； 【历史价格】查询任意商品近360天的历史价格走势及618、双11活动价，识别当前真假促销； 【AI价格预测】基于历史价格数据，预测未来价格走势，助您提前规划最佳购买时机； 【搜优惠券】只需复制查询商品链接，即可轻松找到该商品的隐藏优惠券，从此不再冤枉多付钱； 【降价提醒",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 272,
    "platform": "iPhone / iPad",
    "tags": [
      "购物",
      "比价",
      "电商",
      "购物党"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f1/72/de/f172de81-5d16-5a14-3f68-63ff63e3f18c/71cf598e-93d6-4561-9187-16c40f697145_iOS6.7-_U5386_U53f2_U4ef7_U683c_U67e5_U8be2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/66/e1/c9/66e1c966-1d67-e8f6-36ce-f27199782d30/6.9.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2c/30/fb/2c30fbc1-53e9-89c8-0082-263781699047/56a32ead-101b-4595-993c-d4b9c62f88b8_iOS6.7-_U5168_U7f51_U6bd4_U4ef7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/63/94/ee/6394ee6f-3158-81d3-1e04-73ba28db14e8/0c274493-da53-48a7-96d4-d8f7cd583821_iOS6.7-_U964d_U4ef7_U63d0_U9192.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b9/85/33/b985331a-c319-15c9-b8d4-f25abaa1429e/640b16bf-6cc8-4636-8131-bfa88f597ec1_iOS6.7-_U4ef7_U683c_U4fdd_U62a4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B4%AD%E7%89%A9%E5%85%9A-%E6%9F%A5%E5%8E%86%E5%8F%B2%E4%BB%B7%E6%A0%BC%E6%AF%94%E4%BB%B7%E6%90%9C%E5%88%B8%E7%9C%81%E9%92%B1%E5%8A%A9%E6%89%8B/id463460914?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f1/61/55/f16155b5-9b18-faa1-66b3-f1bb37149317/AppIcon-0-1x_U007emarketing-0-8-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Nanjing Smart Dog Network Technology Co.Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 228,
    "slug": "id1116025300",
    "name": "省钱快报-购物省钱返利助手",
    "description": "省钱快报-【优惠全返利高返现快的比价购物搜索App】各大应用商店115万真实5星好评的返利优惠券折扣特卖软件。  • 实时更新超级全的真实折扣信息，想买的都能省；  • 发现隐藏优惠券，比淘宝天猫京东拼多多唯品会直接买更省钱；   • 下单就拿高返利，体验0手续费极速提现的便利；    • 生活加油充话费点外卖都能领红包 【特色频道，为您提供省钱新资讯】 1. 首页精选优质大牌折扣——日常福利免费领 人工精选品牌优质好物，人气爆品低至0元。  2. 品牌盯住——大牌物价格锁定 爆款大牌帮你盯好价，高效省钱的好帮手。  3. 一键搜券——比价优惠更方便  复制链接，2步找到内部大额优惠券+返现 ",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 1151692,
    "platform": "iPhone / iPad",
    "tags": [
      "购物",
      "比价",
      "电商",
      "省钱快报"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/83/a4/38/83a438f1-f40c-d349-9f01-72bb21f72c0f/fade172e-e498-4312-8fe2-d0f0087502cc_iPhone-1242-2208-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3a/f9/e4/3af9e46c-dbd2-900b-b9f6-fbd3163746a0/iPhone-1242-2208-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/46/1a/88/461a884f-8765-efdb-8433-2aece67a411d/iPhone-1242-2208-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/4d/d9/294dd90d-6354-0f46-4172-f307afbbd190/iPhone-1242-2208-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5f/f5/86/5ff58612-5315-95f2-d192-402d54e22f2c/iPhone-1242-2208-6.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9C%81%E9%92%B1%E5%BF%AB%E6%8A%A5-%E8%B4%AD%E7%89%A9%E7%9C%81%E9%92%B1%E8%BF%94%E5%88%A9%E5%8A%A9%E6%89%8B/id1116025300?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4e/ac/0d/4eac0d87-f8cf-3813-21bd-5b64d0d7e026/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing JiuZhouYunDong Tech Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 229,
    "slug": "id527012586",
    "name": "淘粉吧-购物省钱领优惠券的返利APP",
    "description": "【淘粉吧-全网购物超高返利的省钱神器，七千万用户省钱首选】 官方推荐：全网返利领导者，深耕购物返利领域十数年，持续为消费者创造真实价值 支持淘宝、京东、拼多多、唯品会等100+主流电商平台网购省钱，年度女性喜爱购物助手APP  怎样购物才省钱？复制任意宝贝标题，上淘粉吧搜索隐藏优惠券，下单再拿超高返利 全新智能AI穿搭，模拟试衣效果｜生成专属穿搭报告，打造你的专属时尚试衣间！   【产品特色】 ＞专注购物返利十多年，实时聚合淘宝、天猫、京东、拼多多、唯品会、亚马逊等国内外优秀电商平台优惠券折扣信息，省钱如此轻松！ ＞大额返利：淘宝、京东、拼多多...主流平台全覆盖，购物返利比例行业顶尖 ＞极速",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 52869,
    "platform": "iPhone / iPad",
    "tags": [
      "购物",
      "比价",
      "电商",
      "淘粉吧"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/2c/24/342c242a-c1a0-a5ed-e844-b1c06e6deb43/0902e2dd-fd8d-4937-955a-b5d465d83294_1242x2208_-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/95/6f/be/956fbe6a-526c-6b77-19bd-5cc62f2c926c/dc556486-c8ad-4183-9405-c0d5df044dcb_1242x2208_-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/be/fa/9d/befa9dfe-3466-87cd-7452-75fd1468802c/274d189f-64a6-471c-adb4-30f08fcdea3b_1242x2208_-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d7/a7/dc/d7a7dcb8-1d0c-3152-f25d-1765cb08e966/9a104fc4-8de0-4012-966c-061748f520a8_1242x2208_-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/14/60/82/14608275-bc29-caac-c85d-acae0343db39/b25b5ff2-8c2c-4ccf-ad04-a3abb9c219ea_1242x2208_-6.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B7%98%E7%B2%89%E5%90%A7-%E8%B4%AD%E7%89%A9%E7%9C%81%E9%92%B1%E9%A2%86%E4%BC%98%E6%83%A0%E5%88%B8%E7%9A%84%E8%BF%94%E5%88%A9app/id527012586?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/93/cf/79/93cf7941-0cad-7c74-a3f0-81e7553811e1/AppIcon-0-0-1x_U007emarketing-0-7-0-0-GLES2_U002c0-85-220.png/512x512bb.jpg",
    "developer": "hangzhou taofen8 network technology co., ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 230,
    "slug": "id6789188388",
    "name": "纯净扫描 - 离线文档扫描仪与OCR文字识别",
    "description": "纯净扫描 —— 真正属于您的私人文档扫描、文字提取与资产管理中枢。  厌倦了扫描软件昂贵的月费套路、开屏广告、导出强制加水印，甚至担心商业合同与私密证件被上传到第三方云端服务器？ 纯净扫描专为「绝对隐私与极致纯净」而生：所有图像矫正、OCR 文字识别、全文检索、水印防伪与 PDF 加密均在您的 iPhone 本地由 Apple Neural Engine 硬件加速完成。不联网、不上传、不收集任何隐私数据。  【为什么全球用户信赖纯净扫描】 • 100% 本地离线运算 —— 文档不出手机，无需注册登录，零网络请求，飞行模式下功能完全可用 • 扫完即搜，毫秒直达 —— 自动在端侧建立全文索引，搜索",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 5,
    "platform": "iPhone / iPad",
    "tags": [
      "纯净扫描"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e2/bc/d2/e2bcd24d-10fc-d1dc-f7ea-ecbc9d9bef77/01-_U9996_U9875.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/91/09/e5/9109e5ee-5e8e-ab59-46cd-79facc5aa475/05-_U667a_U80fd_U626b_U63cf.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ff/13/0e/ff130ef1-93cc-944b-4c08-6e553899e105/06-_U56fe_U50cf_U589e_U5f3a.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/44/87/aa/4487aa56-7d2a-b11a-aeeb-302857215c61/02-_U8bc1_U4ef6_U62fc_U7248.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e3/4a/18/e34a182c-105c-a74a-dd3c-0f6ad5cd4839/03-_U9632_U76d7_U6c34_U5370.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BA%AF%E5%87%80%E6%89%AB%E6%8F%8F-%E7%A6%BB%E7%BA%BF%E6%96%87%E6%A1%A3%E6%89%AB%E6%8F%8F%E4%BB%AA%E4%B8%8Eocr%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB/id6789188388?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b4/43/77/b443775a-0709-230e-9deb-f07e710c60c0/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
    "developer": "Lianghua Liu",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 231,
    "slug": "id6754014597",
    "name": "智能扫描仪-AR测距拍照计数OCR文字识别",
    "description": "智能扫描是一款集多功能于一体的高效扫描工具，专为提升移动办公与学习效率设计。通过先进的AR技术和智能识别算法，轻松实现物体测距、自动拍照、数量统计和文字识别。支持扫描文档并转换为PDF，方便保存与分享。内置扫描翻译功能，跨语言沟通无障碍。支持图片上色，让老照片焕发新生。可精准识别颜色RGB值，辅助设计与创作。同时提供专业证件扫描模式，快速生成高清电子版身份证、护照等证件。无论是工作、学习还是日常生活，智能扫描都是您的全能助手，让信息采集更智能、更便捷。用户协议：https://docs.qq.com/doc/DQXpaVmpQSWJUZ2JO隐私协议：https://docs.qq.com/d",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 72,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/df/19/f2/df19f243-4c09-1e13-08f3-6d952f527267/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/27/64/98/27649875-b0fe-2f04-e138-2edb2e8ede0a/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/91/04/c6/9104c628-b6a4-2ea0-8475-e78c0ddd6f16/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/37/fa/ee/37faeec9-f817-cddf-c663-08c195cd6b89/5.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/54/c9/b8/54c9b85c-fb45-1a27-37b5-4a899f6eb2fa/3.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%99%BA%E8%83%BD%E6%89%AB%E6%8F%8F%E4%BB%AA-ar%E6%B5%8B%E8%B7%9D%E6%8B%8D%E7%85%A7%E8%AE%A1%E6%95%B0ocr%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB/id6754014597?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/12/5b/a7/125ba7d1-656d-2ddf-9f8d-13289419d20c/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "瑞 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 232,
    "slug": "id1216969875",
    "name": "小嘿扫描",
    "description": "一款全新设计的快捷提取图片中文字信息的OCR软件。适用于转纸质文档，实体书读书笔记，拍照记录信息，截图内容提取等场景。  主要特性： 1. 高精度文字识别技术。使用云端OCR引擎，识别效果卓越。 2. “先拍照，再对焦”。拍完再自由选择查看整篇内容或者单独一个段落。 3. 识别结果自动分段，尽可能方便重新排版。 4. 支持OCR快捷校对，可以在不离开编辑区域的情况下方便与原文对照修改，弥补OCR的不完美之处（即使这里的OCR效果已经非常好）。 5. 识别结果可编辑且自动保存为历史记录，方便后续快捷访问。 6. 支持多张图片识别结果合并。可按时间早晚顺序合并，且合并过程中还可以对多张原图同时进行",
    "category": "Utilities",
    "price": "¥8.00",
    "originalPrice": null,
    "rating": 3.3,
    "reviewCount": 678,
    "platform": "iPhone / iPad",
    "tags": [
      "小嘿扫描"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/a0/60/1b/a0601bb9-6e92-ea21-8748-2a994403d245/mzl.oymaziax.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/12/66/8f/12668fa7-b822-dde5-42b9-4bf1bf494118/mzl.ytdqbvyl.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/5e/93/3a/5e933acf-8436-475d-9a0f-bcb3ab864511/mzl.snougjsy.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/c9/50/86/c9508638-6916-4d6a-d045-f51d2eec585d/mzl.ctkgvgpi.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/db/01/a8/db01a82e-74f5-cbbd-f06f-cc6c08930c86/mzl.uysjuvbp.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E5%98%BF%E6%89%AB%E6%8F%8F/id1216969875?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/72/7c/f4/727cf499-7cd1-5816-dcd3-4cc7db53ea5b/AppIcon-0-1x_U007emarketing-0-85-220-0-10.png/512x512bb.jpg",
    "developer": "Can Sun",
    "updatedAt": "2026-12-17"
  },
  {
    "id": 233,
    "slug": "pdfix-pdf",
    "name": "PDFix：编辑、签名与 PDF 转换",
    "description": "PDFix 是一款适用于 iPhone 的高级 PDF 编辑器，帮助您在一个应用中完成各种文档操作。您可以编辑 PDF 内容、查看文件、签署表单、扫描纸质文档、转换文件、创建 PDF 以及整理页面，无需在多个应用之间切换。 主要功能 • 直接编辑 PDF 文档中的文本和内容 • 使用清晰易用的 PDF 阅读器阅读和查看文件 • 使用高亮和备注进行标记和批注 • 使用手写或输入的签名签署 PDF 并填写表单 • 使用 iPhone 摄像头扫描文档和照片并转换为 PDF • PDF 转 Word，以及 Word 转 PDF • 使用照片转 PDF 和 JPG 转 PDF 创建 PDF • 合并 P",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 2,
    "platform": "iPhone / iPad",
    "tags": [
      "PDF",
      "转换"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6a/91/7e/6a917e10-d5e7-08d8-2f35-ab84bc293d9d/Pdfix_Screenshots-1_no_alpha.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/56/7f/11/567f11b8-7be0-a83c-9afd-60bd57a58ad1/Pdfix_Screenshots-2_no_alpha.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3e/73/75/3e7375a2-7cef-98bb-fdcd-643ffc002ac4/Pdfix_Screenshots-3_no_alpha.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7f/b6/c4/7fb6c449-6cf5-57b8-8d55-477332865e41/Pdfix_Screenshots-4_no_alpha.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6a/6c/ad/6a6cad6f-9352-6266-d979-090bbad32ecc/Pdfix_Screenshots-5_no_alpha.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/pdfix-%E7%BC%96%E8%BE%91-%E7%AD%BE%E5%90%8D%E4%B8%8E-pdf-%E8%BD%AC%E6%8D%A2/id6768568142?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f5/c9/3e/f5c93ee1-b526-a4d3-3eec-57dc1ee7d4f7/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
    "developer": "ARTEVUS TECHNOLOGIES (PRIVATE) LIMITED",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 234,
    "slug": "pdf-pro",
    "name": "PDF Pro - 编辑、注释文档、查看文件",
    "description": "PDF Pro让你直接在iPhone和iPad上阅读、编辑和注释PDF文档。突出显示文本、记笔记、嵌入形状或用指尖绘图。你甚至可以嵌入录音或照片注释。在你的整个PDF库中搜索文本。 尤其是所有PDF Pro拥有全功能PDF格式并支持签名。  功能概览:  • 强大搜索: ∙ 在整个PDF库中全面搜索文本。 ∙ 用简单的导航在搜索结果中搜索内部指定文档。 ∙ 直接在维基百科或纳入的字典中查找选定的文本。  • 文件管理: ∙ 以文件夹形式组合PDF文档，并用彩色标签标记文档。 ∙ 从Dropbox®、Microsoft OneDrive®或Google Drive®导入PDF文档。 ∙ 通过US",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 8319,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "PDF",
      "Pro"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/40/ac/83/40ac8344-9b91-c2d9-ee01-5b466da2708c/iPhone6Plus-01.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7c/5b/9b/7c5b9b65-2ec9-c5be-e46d-515d12a907e5/iPhone6Plus-02.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3a/97/d7/3a97d7fa-6933-b9ec-778f-d1b2114e2c34/iPhone6Plus-03.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8e/18/a9/8e18a955-198b-d61d-b68b-62e15be2c73e/iPhone6Plus-04.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/25/99/d4/2599d4f3-f826-e090-b458-61f649b2c296/iPhone6Plus-05.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/pdf-pro-%E7%BC%96%E8%BE%91-%E6%B3%A8%E9%87%8A%E6%96%87%E6%A1%A3-%E6%9F%A5%E7%9C%8B%E6%96%87%E4%BB%B6/id454936656?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/00/de/4b/00de4bd0-fff9-d01c-e189-ea8bf56ee9a8/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Dominic Rodemer",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 235,
    "slug": "id1505441434",
    "name": "福昕PDF阅读器",
    "description": "看PDF就选福昕PDF阅读器！不只会标注，更会转换与编辑；  手机版PDF转换器，搞定PDF转Word、jpg图片、Excel表格、PPT等WPS Office文档格式；  新建PDF，PDF压缩、加密、合并、签名、翻译等文档处理功能一应俱全；  云文档多设备共享PDF文件，5G网络下也可打开处理，满足移动办公需求。  可兼容Adobe Acrobat Reader，PDF Reader、极速PDF、迅捷PDF、PDFelement 、PDF Expert、wps office手机版等其他阅读器文档。 【高效阅读】支持Word、Excel表格、PPT、TXT、Docx以及图像浏览兼容Adobe",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 16585,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/44/09/dc/4409dc87-deae-2c97-8a09-3b89a4c22c36/tns.fxgezjgg.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8a/ab/f9/8aabf90c-0cb5-9370-7de4-58b6144595f3/tns.lhpctiow.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/84/0a/44/840a4461-5dcd-eb9c-f777-3911f977c904/tns.hyhycffr.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8a/10/cb/8a10cb15-c5e8-a657-0bde-569ae40a8631/tns.tsjpjdlh.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/48/5a/f6/485af66d-dedf-bcfd-8e67-5c2b5a3bb8e6/470b5508-f159-4312-851b-ffd4280d4764__U9605_U8bfb_U5668ios_U5546_U5e97_U7f29_U7565_U56fe-iphone-_Uff081242x2208_Uff09-pdf_U8f6c_U6362.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%A6%8F%E6%98%95pdf%E9%98%85%E8%AF%BB%E5%99%A8/id1505441434?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/18/14/5d181421-3e80-84a5-92c9-c9bc6951215b/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "Fuzhou Foxit Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 236,
    "slug": "pdf-pdf",
    "name": "PDF转换器和编辑器 | 文档扫描 | 图片转PDF",
    "description": "直接用手机转换、扫描、编辑和整理文档。从文件、图片、文本、网页和扫描件创建PDF，将PDF转换为其他常用格式，一切文档管理都能在简单易用的流程中完成，满足日常办公需求。  主要功能： - 将文件、图片、文本、网页和扫描件转换为PDF - 将PDF转换为JPG、Word、PowerPoint和Excel - 扫描文件、身份证和护照 - PDF编辑：裁剪、滤镜、添加文本、签名、页码和水印 - 拆分、合并、压缩、增强、加锁、解锁PDF，提取文本 - 擦除页面上的文字、标记和手写内容 - 压缩和增强图片 - 文件保存、分享、打印、重命名、搜索、排序和删除 - 一站式查看文档详情和管理已保存文件  用这",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 29,
    "platform": "iPhone / iPad",
    "tags": [
      "|",
      "文档扫描"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bf/61/9e/bf619e9b-776a-3fba-c80d-25635aa92216/1320x2868_1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/5b/a5/a05ba564-56fb-5fc3-7585-51bd67f156d3/1320x2868_2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/94/eb/bd/94ebbd0a-543f-480a-0a00-b08150f71108/1320x2868_3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c0/ba/24/c0ba2495-a031-0cbc-ebcf-5a0c31fbe8d9/1320x2868_4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d3/5d/93/d35d93e6-0ed6-82d9-bee5-cea8d6220ef0/1320x2868_5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/pdf%E8%BD%AC%E6%8D%A2%E5%99%A8%E5%92%8C%E7%BC%96%E8%BE%91%E5%99%A8-%E6%96%87%E6%A1%A3%E6%89%AB%E6%8F%8F-%E5%9B%BE%E7%89%87%E8%BD%ACpdf/id6473789441?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5a/b2/37/5ab23704-6ee3-ab50-2526-e9d84880dabf/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.jpeg/512x512bb.jpg",
    "developer": "William Smat",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 237,
    "slug": "id1598861873",
    "name": "密码管理 - 密码锁 & 密码安全管家",
    "description": "简单实用的专业密码管理软件！  密码管理采用多重加密手段为您安全地存储各类账户和密码、应用、网站、备忘录等隐私信息。  ==安全可靠，简单便捷==  所有信息安全加密，仅存储在手机本地  自动锁屏、切屏、模糊屏幕，避免偷窥泄露密码  轻松复制，自动识别账号，告别查找密码的麻烦  一键生成新密码，复制使用，降低记忆负担  同时密码保护功能可以为您守护每个站点和应用的密码。拥有这个密码管理的好助手，您再也不用担心忘记密码！  【连续包月会员说明】 1.连续包月会员说明 —订阅周期：月度、年度  2.其他规则 —付款：通过用户的iTunes账户扣款，用户确认购买月度会员后即免费试用3天后自动付款，购",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.9,
    "reviewCount": 76,
    "platform": "iPhone / iPad",
    "tags": [
      "密码管理",
      "密码锁",
      "&"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/fe/68/cc/fe68cca9-f3d9-c1ac-dbed-40ec38deaef3/9fb33ec6-3736-4d31-a64e-11a6f98c83f2_IOS-5.5_U82f1_U5bf8_U7b80_U4f53_Uff081_Uff09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/ff/3e/f2/ff3ef2a1-8c1e-9216-df2b-b9871c422025/4e2a2d3c-062a-4f77-a238-57bbc53b29ab_IOS-5.5_U82f1_U5bf8_U7b80_U4f53_Uff082_Uff09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/8f/c7/88/8fc788ac-3d73-de4c-45b2-cda2947892c1/a28aaf9c-0a26-4c12-916c-32ecf90a3b5a_IOS-5.5_U82f1_U5bf8_U7b80_U4f53_Uff083_Uff09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/e4/de/1b/e4de1bbc-232a-02ce-83f8-3b55ce7b3500/667b92cb-f135-4cd0-9654-7fc8a11e2a3f_IOS-5.5_U82f1_U5bf8_U7b80_U4f53_Uff084_Uff09.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AF%86%E7%A0%81%E7%AE%A1%E7%90%86-%E5%AF%86%E7%A0%81%E9%94%81-%E5%AF%86%E7%A0%81%E5%AE%89%E5%85%A8%E7%AE%A1%E5%AE%B6/id1598861873?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/db/33/5e/db335e6d-2169-3c9e-61c0-1ffc398948a9/AppIcon-1x_U007emarketing-0-10-0-85-220.png/512x512bb.jpg",
    "developer": "伟文 贺",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 238,
    "slug": "pasuwado",
    "name": "Pasuwado: 密码管理",
    "description": "你的密码只留在你的 iPhone 里，不在别处。  Pasuwado 是一款只把一件事做好的密码管理应用：把你的账号密码安全地保存在自己的设备上，需要时替你填好。  你的密码不会挪动 不需要注册账号，也不需要登录任何服务器。你的密码在设备上以 AES-256 加密保存，绝不会上传到任何地方，开发者同样看不到。  帮你填写登录信息 打开自动填充后，在 Safari 和其他应用的登录页面，已保存的密码会出现在键盘上方。通过面容或指纹验证后，一次点按即可填入。  换新 iPhone 生成一个加密的备份文件，用你自己设定的 6 位数字保护，保存在你自己的 iCloud 云盘里。在新手机上恢复后，应用会",
    "category": "Utilities",
    "price": "¥38.00",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "密码管理"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4e/22/44/4e22440b-6e3b-3c4a-3d61-51fc805c1b97/zh-Hans-iphone-6.9-01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b8/bb/2f/b8bb2fcf-47d4-28fa-6dc2-15d14aa57b17/zh-Hans-iphone-6.9-02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/25/4c/43/254c4345-22fb-08aa-f133-347b313d9afb/zh-Hans-iphone-6.9-03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/be/74/cb/be74cbdb-2c11-ad7e-5826-7cc4be8a2d1f/zh-Hans-iphone-6.9-04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/61/fa/0f/61fa0fdd-5855-67dd-d46c-a8c7a2106a96/zh-Hans-iphone-6.9-05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/pasuwado-%E5%AF%86%E7%A0%81%E7%AE%A1%E7%90%86/id6792019763?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/74/9e/0e/749e0ec1-842b-8e5e-3dbe-26137f0bb78d/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
    "developer": "Jatupon Hongweing",
    "updatedAt": "2026-12-16"
  },
  {
    "id": 239,
    "slug": "id6755871729",
    "name": "密码管家-您的智能密码管理专家",
    "description": "密码管家-您的智能密码管理专家安全存储 · 一键生成 · 轻松管理所有账户密码在数字时代，每个人都有数十个账号——邮箱、社交、银行、购物……重复使用简单密码？手写记录在纸上？这些方式既不安全又低效。「密码管家」是一款专注隐私与效率的密码管理工具，帮您：安全保存所有账号密码自动生成高强度唯一密码一键填充登录信息，告别手动输入彻底告别“忘记密码”和“密码泄露”焦虑核心功能1、安全加密存储所有数据仅存于您的设备本地（可选端到端加密云同步）采用 AES-256 军用级加密，主密码永不上传服务器支持手势密码快速解锁智能密码生成器一键生成 8~20位高强度密码，支持自定义：字母（大小写）数字符号（!@#等",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 2,
    "platform": "iPhone / iPad",
    "tags": [
      "密码管家"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3b/94/24/3b942458-a53c-2a61-e11f-37d9de2e820a/_U53d1_U5e03_U98751.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/53/96/fa/5396faa0-1d5e-173e-e360-1259b00b1f4a/_U53d1_U5e03_U98752.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/98/90/fd/9890fd41-ef48-966f-09b1-e1f686d663e9/_U53d1_U5e03_U98756.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c4/45/41/c44541ad-7717-7910-a3f9-dc93251509f8/_U53d1_U5e03_U98755.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d0/23/2f/d0232f84-8850-9421-e112-fe718ea4372b/_U53d1_U5e03_U98753.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AF%86%E7%A0%81%E7%AE%A1%E5%AE%B6-%E6%82%A8%E7%9A%84%E6%99%BA%E8%83%BD%E5%AF%86%E7%A0%81%E7%AE%A1%E7%90%86%E4%B8%93%E5%AE%B6/id6755871729?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/00/e0/a3/00e0a32e-6807-5e9c-b4b5-dea5dcdb34bf/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "粉华 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 240,
    "slug": "id6747887462",
    "name": "文件管理器 kit - 照片视频文件管理",
    "description": "「文件管理器」APP 作为高效智能的文件管理工具，集文件管理、隐私文件加密、文件收藏等功能于一体，助你轻松整理文件、守护隐私安全、快速定位重要内容。​ 文件管理，井然有序：支持对手机、平板等设备内的图片、视频、文档、音频等各类文件进行全面管理。提供分类浏览、搜索查找、批量操作等功能，无论是按文件类型自动归类，还是通过关键词快速检索目标文件，亦或是一次性移动、删除、重命名多个文件，都能轻松实现，让杂乱的文件变得井井有条，大幅提升文件处理效率。​ 隐私文件加密，安全无忧：采用先进的加密算法，为用户的隐私文件提供强大的安全防护。你可以将重要的工作文档、私密照片、个人信息等文件进行加密处理，设置专属密",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "kit"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b7/5d/32/b75d3278-0893-00fc-acc2-ae6d842a8765/tab1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f7/4c/72/f74c7298-f9c9-62d8-17e6-1fa66960461d/tab2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0b/72/7a/0b727a7e-5194-f5c5-30b2-ce85e1e84b60/tab3.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86%E5%99%A8-kit-%E7%85%A7%E7%89%87%E8%A7%86%E9%A2%91%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86/id6747887462?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ca/d4/15/cad41599-43d1-9bc8-bb7d-15bd0597a86c/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
    "developer": "SMJ Jewellery (HK) Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 241,
    "slug": "id553888880",
    "name": "文件管理",
    "description": "文件管理，个人文档，文件夹系统。   1. 可创建文本文件、手写图形及表格样式。  2. 可分割屏幕，左边显示目录，右边显示文件。  3. 拖拽方式移动文件，长按弹出快捷菜单：改名、移动、删除。  4. 支持Dropbox上传下载。 5. 可用摄像头拍照机录像。  6. 可从照相簿中导入照片及录像。  7. 目录树结构，类似windows的资源管理器。  8. 压缩、解压缩，包括所有子目录。易于备份及回复。  9. HTTP共享，无线方式与电脑互传文件。  10. 密码锁屏。 11. 图形文件支持jpg, jpeg, bmp, bmpf, ico, cur, xbm, gif, tif, ti",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 8,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "文件管理"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/6f/e6/ca/6fe6ca5d-0005-e708-0175-d7ee3beb7df9/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/39/87/c6/3987c640-9349-2250-4be9-add2773e773a/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/fe/e9/86/fee9861a-970a-30ad-4bd3-7bf02af6dd08/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/0b/b0/b9/0bb0b948-bca8-a142-b685-f6e5b5525627/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/03/60/53/036053d6-f826-c97e-4af0-6db761a88886/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86/id553888880?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/af/72/51/af7251d6-d599-e68f-10f7-ec7e3064a009/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Heavenbrook Software Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 242,
    "slug": "id582219355",
    "name": "文件全能王 - 文件管理 & 隐私保护",
    "description": "＃最强大的文件传输管理工具，装机必备，不下后悔！＃  ＃PC、苹果设备之间自由传输图片、文件＃  ＃内置专业浏览器，离线播放，将流量节省到底！＃  ＃异地文件分享：长按要发送的文件，从弹出的菜单中选择“打开方式” 点击微信（或类似应用）即可分享文件给异地的好友。  您还使用连接线在手机和电脑之间拷贝文件吗？  您希望在手机上下载东西跟在电脑上一样简单吗？  您还在发愁电脑上下载的视频无法在手机上播放吗？  您还在担心手机上的照片或者视频等隐私泄露吗？  您还在郁闷无法打开邮件附件里的压缩文件吗？  您还在烦恼手机上的文件管理工具如此难用吗？   文件全能王的用途：  ＃ 从网盘搜索并下载文件，",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 2914,
    "platform": "iPhone / iPad",
    "tags": [
      "文件管理",
      "&",
      "隐私保护"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/e2/1f/84/e21f8466-8fb6-45eb-20a6-37ab7d3e048d/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/c1/a3/8b/c1a38b5a-d794-487e-c217-2af9684dc851/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/69/35/d4/6935d4dd-487e-4d26-0ca1-aa1e2f51b3b7/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/a9/98/13/a99813fc-9259-c218-d388-7daf03aab990/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/90/b4/fc/90b4fcda-ba57-6b00-adfb-26fe2a070981/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E5%85%A8%E8%83%BD%E7%8E%8B-%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86-%E9%9A%90%E7%A7%81%E4%BF%9D%E6%8A%A4/id582219355?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/31/f7/92/31f792ce-0501-411f-62e8-e7a578229b9f/AppIcon-0-0-1x_U007emarketing-0-0-0-9-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Shenzhen Youmi Information Technology Co. Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 243,
    "slug": "id6462813652",
    "name": "压缩专家-文件压缩解压",
    "description": "【主要功能】 1.独创文件导航功能，让查看文件和在电脑上一样轻松简单！ 2.文件夹加锁功能，私密文件只有自己能看! 3.面对面一键共享文件，让你彻底告别U盘网盘! 4.还有极速云盘，让文件随时随地访问，再也不怕文件丢失啦!  【订阅说明】 订阅会在您确认购买并支付后，将通过您的 iTunes 账号自动续订。苹果 iTunes 账户会在到期前24小时内扣费，扣费成功后订阅周期顺延一个订阅周期。如需取消续订，请在当前订阅周期到期前24小时以前，手动在iTunes/ApplelD 设置管理中关闭自动续费功能。如有试用期，iTunes 账户如不取消订阅，则会在试用期结束时自动开通订阅并扣款，未使用的试",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "压缩专家"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/64/58/0a/64580a60-2c8f-7b61-0f9f-57e69a78204a/422b30e7-807f-4670-9e45-170c53789f61_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2023-09-23_at_15.23.10.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/81/60/a9/8160a9ae-b5a9-cd7f-a0e6-b2fa510d8b58/1c05673c-5c10-4b95-a9f6-37ccd23e76bc_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2023-09-23_at_15.23.21.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/5a/5a/62/5a5a625a-25af-2af3-a84e-c89a029eaa41/0d1f6040-c7eb-4857-9bf0-3ff989f37009_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2023-09-23_at_15.23.44.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/4a/90/9d/4a909d7d-54ac-1fdf-ede1-b2857273d1a7/3ba90b92-d521-4bcf-9e97-feb854d71d16_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2023-09-23_at_15.24.02.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/f0/a8/75/f0a875cd-9e89-f152-0be2-20014e655002/01ae956d-ea24-4a82-883d-e186e04c7095_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2023-09-23_at_18.27.49.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8E%8B%E7%BC%A9%E4%B8%93%E5%AE%B6-%E6%96%87%E4%BB%B6%E5%8E%8B%E7%BC%A9%E8%A7%A3%E5%8E%8B/id6462813652?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/ce/1f/c9/ce1fc9ba-4fbe-fe63-9430-9ebeba5e9770/AppIcon-1x_U007ephone-0-10-0-85-220.png/512x512bb.jpg",
    "developer": "学鹏 张",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 244,
    "slug": "id6742276545",
    "name": "记账羊-隐私安全记账账本",
    "description": "「记账羊」——个人家庭生意账，AI自动记账。你的专业智能记账管家，百万用户的理财记账首选。轻松掌握每一分钱的去向，从清晰记账开始。私人记账，安全记账，像保险柜一样安全的数字账本。您的财务数据，仅您可见。记账羊是一款专业的记账软件，不仅可以帮您清晰明了的记录各项收支情况、也支持预算管理，您可以设置预算类别，如办公费用支出、差旅支出等，并自动生成可视化报表。专业、智能、简洁，重新定义个人/企业财务管理，记账不再繁琐。记账羊提供不同的可视化图表和报告，如收支对比图、费用构成饼图等，帮您精准把控收支‌，减少每月非必要支出，与传统记账方式相比，可以大量节约记账时间，是简单、方便、快捷的记账软件！界面简洁",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 5,
    "platform": "iPhone / iPad",
    "tags": [
      "记账羊"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6f/59/21/6f592139-52a4-7c91-427a-334e80de7c76/5.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b5/83/71/b583716b-9cc5-d423-73b6-e606b99cefdb/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/01/42/d4/0142d474-85bf-5605-db5b-b2e4e07c19b9/11.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d2/22/26/d2222689-dd66-9e40-030b-286f2e2fc6d3/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4e/94/f1/4e94f1e1-8349-82a0-f3fd-9fbdd13adb2a/33.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%B0%E8%B4%A6%E7%BE%8A-%E9%9A%90%E7%A7%81%E5%AE%89%E5%85%A8%E8%AE%B0%E8%B4%A6%E8%B4%A6%E6%9C%AC/id6742276545?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ad/a4/fb/ada4fbf4-af13-eb48-1844-fa12d17169e4/AppIcon-0-0-1x_U007emarketing-0-6-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Changsha Bangke Internet Information Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 245,
    "slug": "adpure",
    "name": "AdPure - 广告拦截与浏览器安全过滤 防跟踪隐私保护",
    "description": "AdPure —— 手机广告拦截与隐私防护助手,一款专注于手机广告拦截与网络隐私保护的工具，为你带来更清爽、更安全的上网体验。  【主要功能】 • 手机广告拦截 自动屏蔽网页弹窗广告、**网页内视频广告**、恶意跳转和垃圾推广，让浏览更干净流畅。  • 隐私跟踪防护 拦截跨网站与跨 App 的行为跟踪器，减少个性化广告推送，保护你的浏览数据不被收集。  • 恶意网址过滤 自动识别并拦截钓鱼网站、恶意下载链接，降低上网风险。  • 节省流量与电量 减少广告资源加载，提升网页打开速度，同时节省流量消耗。  【产品特点】 • **浏览网页数据纯本地处理，不收集、不上传**你的个人浏览数据 • 不干扰",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 2,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/de/3a/1d/de3a1d8c-d193-370e-8ffc-872ffe024b7d/image1_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2b/f3/cb/2bf3cbd7-7111-323c-bea4-6204fd410835/image2_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e8/76/4e/e8764ef0-e5c1-114e-8128-31bca103fa22/image3_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/20/c5/8920c59d-e333-4ed9-904e-a32b5f9742e9/image4_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fd/5e/1c/fd5e1c9b-1e94-43a9-2bdc-49637ff4a976/image5_1.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/adpure-%E5%B9%BF%E5%91%8A%E6%8B%A6%E6%88%AA%E4%B8%8E%E6%B5%8F%E8%A7%88%E5%99%A8%E5%AE%89%E5%85%A8%E8%BF%87%E6%BB%A4-%E9%98%B2%E8%B7%9F%E8%B8%AA%E9%9A%90%E7%A7%81%E4%BF%9D%E6%8A%A4/id6760997437?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/83/f8/92/83f89253-9c99-38fb-213e-2c60b2475529/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "秋菊 黎",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 246,
    "slug": "id1089969624",
    "name": "卡巴斯基 网络安全和个人隐私保护",
    "description": "尽享我们所有的最优 iOS 安全功能  卡巴斯基安全产品包括多项高级应用和功能，专为在您的 iPhones 和 iPad 上完美工作而设计。从反网络钓鱼和薄弱设置扫描等安全要素必要安全功能到扩展的隐私保护工具（密码管理、数据泄漏检查器等等），不一而足。  您为什么需要该应用 ►一个账号，众多福利 只需一个账户，即可使用众多强大的安全应用和技术，保护您的所有不同设备。 ►随需即享的保护 当在线危险来临时，我们的技术会自动做出反应以保证您的安全。它会调整您的设置、发出威胁警告并提醒您采取行动。 ►远程管理 由于该服务与您的卡巴斯基账户相关联，因此只要能上网，您就可以随时随地轻松管理您的安全和设置，",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 389,
    "platform": "iPhone / iPad",
    "tags": [
      "卡巴斯基"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/25/41/6e/25416e12-9652-36fb-e9cf-099040b5fa12/CH_1_ios_1284_U04452778_-_21.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/88/68/ac/8868acae-79ba-56cc-bd15-66bdd6c68ee9/CH_2_ios_1284_U04452778_-_21.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8e/a4/2d/8ea42d73-c347-f66e-bea9-ebe77ba288c4/CH_3_ios_1284_U04452778_-_21.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a8/ed/34/a8ed3406-bc5a-9f87-1470-fba1e65d9d0f/CH_4_ios_1284_U04452778_-_21.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3d/9f/b9/3d9fb9f5-1928-5607-b790-0429658591ba/CH_5_ios_1284_U04452778_-_21.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8D%A1%E5%B7%B4%E6%96%AF%E5%9F%BA-%E7%BD%91%E7%BB%9C%E5%AE%89%E5%85%A8%E5%92%8C%E4%B8%AA%E4%BA%BA%E9%9A%90%E7%A7%81%E4%BF%9D%E6%8A%A4/id1089969624?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ac/31/72/ac31727e-d7d2-2440-b06f-316003f67c18/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Kaspersky Lab Switzerland GmbH",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 247,
    "slug": "id1558798863",
    "name": "记得日历 - 共享日程提醒与待办清单备忘录",
    "description": "专为情侣、家庭和团队打造的多人共享日程表，一人创建，全员同步。 融合四象限、番茄钟、倒数日与桌面小组件，让您的时间管理极简且高效。 支持多端实时同步，iPhone、iPad 和网页端均可无缝互通！  【核心亮点】 一、好友共享，拒绝遗忘 - 多端无缝互通：支持 iPhone、iPad 与网页端实时同步，跨设备共享畅通无阻。 - 一键共享提醒：一键邀请伴侣/好友/同事加入日程。约会、会议、家庭琐事，让“帮我记得”变成“我们都记得”。 - 主题事线归档：独创“事线”功能。将宝宝疫苗、装修进度、团建安排串联在一条时间线上，进度一目了然。 二、科学视图，掌控全局 - 清晰时间线：直观的时间轴视图，清晰",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 410,
    "platform": "iPhone / iPad",
    "tags": [
      "记得日历"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9e/f4/59/9ef45951-84bd-174f-2cf5-f5d5997f3891/08d793a8-2eba-4999-97b4-1eb000706c55_01-_U65e5_U7a0b_U6e05_U5355.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1d/1e/2c/1d1e2cac-cab9-9070-730b-845b18ffc36f/7c2acdb5-e6b7-4086-9c69-427a6c2f6bac_02-_U5171_U4eab_U65e5_U7a0b.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3c/8d/3c/3c8d3c0f-817d-3d1b-da2d-1cac5d11dd29/ccff93ea-8181-4b86-85a2-e4df993bbb12_03-_U66f4_U591a_U89c6_U56fe.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d6/bd/09/d6bd0983-f92d-6ee5-5732-b9b2949a5301/2c03d72d-56bb-497e-b573-5ca29d81e5ea_04-_U5171_U4eab_U4e8b_U7ebf.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/30/9e/82/309e8257-436b-2d88-2d04-d83f7844caa8/3b269c55-00e6-42e3-b7f3-d89a16148c0d_05-_U56db_U8c61_U9650.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%B0%E5%BE%97%E6%97%A5%E5%8E%86-%E5%85%B1%E4%BA%AB%E6%97%A5%E7%A8%8B%E6%8F%90%E9%86%92%E4%B8%8E%E5%BE%85%E5%8A%9E%E6%B8%85%E5%8D%95%E5%A4%87%E5%BF%98%E5%BD%95/id1558798863?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9c/0f/3a/9c0f3a61-f1b5-f4b1-488e-1965b508a4a9/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing shuxiao Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 248,
    "slug": "id1343731648",
    "name": "时光序—日程备忘清单待办提醒",
    "description": "时光序，一款专注效率提升和自我成长的时间管理应用，无论是外在提升还是内在充盈，时光序帮你逆袭变优秀，让你体验自律的快乐。 时间总不够用？立下的目标总是倒？工作学习分心走神？习惯养成失败？总是忘记重要日子？熬夜成瘾，作息一片混乱？ 你工作学习生活的种种烦恼，时光序帮你解决 囊括18个生活应用场景，时光序帮你搞定  【事项】科学四象限法设计，将待办事项按重要紧急划分四个象限，帮你规划日程，摆脱“忙盲茫”！  【备忘录】记录琐碎事和灵感、建立素材库、添加学习笔记…随时随地速记，捕捉美好。 【倒数纪念日】帮你记录生日，纪念日，节日，生命日还有倒计时，不用错过生命中那些重要的日子~ 【目标】自己定个小目",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 17040,
    "platform": "iPhone / iPad",
    "tags": [
      "时光序"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a7/46/94/a746943e-090a-9348-a893-a3d036d2ecb8/c8d5b88d-399c-454b-a5e7-07465642f2f8_1-1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c4/54/c8/c454c879-828d-7485-2211-2708024a81ef/ccffd640-5363-4cce-981b-73b60f9294dd_8-1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5c/20/a8/5c20a8b9-7d08-b683-13b0-c656b58ff161/71dd286f-5fee-4ea2-923e-cc6876caa61d_7-1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1b/76/9c/1b769c88-6cf8-f561-4fae-61e635f9fca4/0499360e-9ada-4ac8-9802-5fd488aca6f4_1242x2208_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/36/ec/9e/36ec9ea7-2ab3-5ac8-97e3-38a45d6871b2/ce3036ee-f181-4dd4-b21c-f60e07983c81_iphone5.5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%97%B6%E5%85%89%E5%BA%8F-%E6%97%A5%E7%A8%8B%E5%A4%87%E5%BF%98%E6%B8%85%E5%8D%95%E5%BE%85%E5%8A%9E%E6%8F%90%E9%86%92/id1343731648?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ca/06/3e/ca063e85-fc06-d4b5-e117-f13f42621878/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
    "developer": "Peanut future Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 249,
    "slug": "google",
    "name": "Google 日历",
    "description": "官方 Google 日历应用可助您轻松创建活动，支持多个日历，并提供自定义视图、微件和任务功能，让您的生活井井有条，日程安排井然有序。  您可以通过 Google 日历执行以下操作： • 让 Gmail 中的活动自动添加到您的日历中，包括航班、酒店、音乐会和餐馆预订等。 • 只要登录同一 Google 账号，就可以在 iPhone、iPad 或 Apple Watch 与计算机之间无缝切换使用 Google 日历，所有信息都会自动同步。 • 将 Google 日历活动与设备上其他日历（包括 Exchange 和 iCloud）中的活动合并，进行并排查看。 • 通过共享日历，让家人、朋友和同事及",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 978,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "日历"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0a/e3/94/0ae3948f-43c8-a83d-76d7-cb9b45f859b4/APP_IPHONE_65-0.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0b/74/fe/0b74fe99-52c4-0f59-75a0-8b5d87cc7911/APP_IPHONE_65-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/eb/94/6e/eb946edd-73ae-ebc7-5f1d-1b13592054bf/APP_IPHONE_65-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5a/4d/21/5a4d2126-7784-bfe8-83c1-0bdbed8be508/APP_IPHONE_65-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f3/b0/f9/f3b0f90d-adba-8261-8817-285d3e8a618d/APP_IPHONE_65-4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/google-%E6%97%A5%E5%8E%86/id909319292?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9c/9f/8f/9c9f8fda-2f2e-c370-9750-b327fe5e8be3/calendar_2026_ios-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-0-85-220.png/512x512bb.jpg",
    "developer": "Google LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 250,
    "slug": "id538681095",
    "name": "小八日历",
    "description": "你忠实的朋友，让生活更有序。 15年，100W+用户。 如有任何问题或建议，欢迎添加我的微信：jiangxue 或者发邮件：hachi.iphone@gmail.com   纵向无限滚动管理日程；事件可当待办勾选；AI 解析创建与分析；悬浮卡片实时展示倒数与关键日期。  小八日历是把“日历 + 待办 + AI 助手 + 关键日期浮动卡片”融合到同一主界面的效率工具。纵向无限滚动浏览不用频繁切换；事件既能安排时间也能像待办清单一样勾选完成；AI 支持一句话创建、智能补全、统计分析与空闲时间发现；悬浮卡片固定倒数日、日期差、特定日期，随时一眼掌握重点。支持公历 / 农历 / 节气 / 黄历参考，并",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 665,
    "platform": "iPhone / iPad",
    "tags": [
      "小八日历"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/93/fb/e6/93fbe67e-f6a6-7c5c-1cf1-c56a0576d80f/1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ff/73/68/ff736850-d2f2-893a-a912-a2bcf56656e1/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/88/b9/b4/88b9b40d-1a18-8446-b732-b478bbc413bc/3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e4/6a/58/e46a585b-3fd0-1de0-2d52-74373af02c60/7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8d/bc/06/8dbc06eb-f0eb-1fcf-9ea5-b0910f03657c/4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E5%85%AB%E6%97%A5%E5%8E%86/id538681095?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/70/0a/42/700a4273-d6cf-8e97-1af7-6304f32d7e6e/AppIcon-1x_U007epad-0-1-0-85-220-0.png/512x512bb.jpg",
    "developer": "加明 严",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 251,
    "slug": "flink",
    "name": "Flink - 日程计划与待办",
    "description": "Flink是一款简洁美观的日程计划应用。无需复杂功能，只需专注于今天要做的事。  为什么选择Flink？  - E-ink风格，护眼设计 - 简洁的子弹式任务管理 - 无广告干扰  主要功能  - 日程计划: 用时间线视图规划你的一天，一目了然。  - 任务清单: 快速添加任务，完成后打勾，简单又满足。  - 搜索与筛选: 快速搜索历史任务，按日期、状态或关键词筛选。  - 小组件: 主屏幕小组件让你无需打开应用即可查看任务。  - 重复任务: 设置每日、每周或每月重复任务，养成好习惯。  极简设计  Flink追求简约之美。E-ink风格界面提供平静、专注的使用环境。没有花哨的颜色，没有繁杂",
    "category": "Productivity",
    "price": "¥15.00",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 135,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/ca/1a/e1/ca1ae158-2b5b-ce28-8731-f9737c9b0342/mzl.zwuaaauj.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/0c/a3/e8/0ca3e858-c834-59f5-8c0f-dde396a3147c/mzl.uktsrtaq.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/22/19/fa/2219fab8-befa-d265-847b-48a2cc15e57e/mzl.byeysprp.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/b6/9f/80/b69f8057-7b32-515e-1a72-9a4218d1ebf2/mzl.myqtoueu.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/flink-%E6%97%A5%E7%A8%8B%E8%AE%A1%E5%88%92%E4%B8%8E%E5%BE%85%E5%8A%9E/id1234490078?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e5/09/a9/e509a908-cf4c-0394-347a-1a1b34d5fd40/AppIcon-0-0-1x_U007emarketing-0-5-85-220.png/512x512bb.jpg",
    "developer": "EUIHYUNG JUNG",
    "updatedAt": "2026-12-22"
  },
  {
    "id": 252,
    "slug": "id1613679393",
    "name": "氢时光 - 日程表，Todo待办计划，打卡",
    "description": "氢时光，是一款集日程管理、番茄钟、计划清单、统计分析等功能为一体的好用极简待办清单APP。我们将番茄工作法、重要紧急四象限、艾宾浩斯记忆学习法、GTD等先进的时间管理理念与工具相结合，帮你把任务时间线梳理得整齐，界面清新，操作简单，成就更高效的你。  【待办清单】 事件列表：支持建立当日或长远计划，事件按时间先后顺序排列，一目了然； 分类管理：支持用不同的颜色把计划分门别类，学习、工作、生活？你想怎么分就怎么分； 任务分级：可以给每个任务设置优先级，不用再担心遗漏重要的任务了； 智能提醒：支持【多闹钟】、【强提醒】等多种自定义提醒方式，重要事件不错过； 支持子任务：每个日程里都可以设定多条子任",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 3482,
    "platform": "iPhone / iPad",
    "tags": [
      "氢时光"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/4d/c8/4b/4dc84b9c-398d-6d9c-a1ac-429e147565cb/c44dc063-49de-4d9c-9e5c-842a59e822c5__U4e2d2208__U2013_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/4f/52/53/4f525392-a34a-dc71-4e1a-724bae767b8c/4262f4b3-9b67-42a1-a1b4-1f59f18423d7__U4e2d2208__U2013_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/1a/4d/09/1a4d0928-12d6-bd43-b158-390e8b6a46b5/37890757-6ea7-42db-b589-4e696fa71fd5__U4e2d2208__U2013_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/95/a9/70/95a970e0-fde6-f455-f4ef-762dba2aad6e/52f2d08e-4745-4cb1-b97e-8cef6d65a9dd__U4e2d2208__U2013_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/42/d4/93/42d493c4-0545-70a7-c015-e28bcc015ba5/5579caa9-3220-4d0b-9e2f-4cf13b5455ad__U4e2d2208__U2013_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B0%A2%E6%97%B6%E5%85%89-%E6%97%A5%E7%A8%8B%E8%A1%A8-todo%E5%BE%85%E5%8A%9E%E8%AE%A1%E5%88%92-%E6%89%93%E5%8D%A1/id1613679393?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7c/65/5c/7c655cd1-b75e-de4d-6feb-f31ea18958dd/AppIcon-0-0-1x_U007emarketing-0-11-0-0-85-220.png/512x512bb.jpg",
    "developer": "Xiamen ShenZhuo Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 253,
    "slug": "id6474420406",
    "name": "番茄计划-待办提醒事项计划日程清单和每日待办学习计划打卡软件",
    "description": "番茄计划App 高效打卡计时软件，结合了用户最需求的清单打卡、月视图、番茄钟功能，帮助用户专注任务、按时打卡。 番茄计划重点开发的清单打卡及专注计时功能，配合规划任务的四象限、集合每月清单的月视图，结合热门的番茄钟计时规则，帮助用户掌握学习和工作生活的方方面面。  【四象限】科学划分任务紧急程度，每天打卡一目了然 【月视图】可爱又好看的每月清单视图，阅览每月任务 【番茄钟】科学合理的计时方式，配合翻页时钟、横屏样式 【统计数据】看到你点点滴滴的打卡记录和计时时间，成就感满满 【专注模式】学霸模式、翻转模式、严格模式，帮你远离手机 【更多计时】正计时、倒计时两种计时方式，计时更灵活 【自动同步】",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 3188,
    "platform": "iPhone / iPad",
    "tags": [
      "番茄计划"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/57/60/50/576050ec-ce74-d95c-85c5-dfc4894c09cb/5.5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/51/44/1d/51441dfc-fb47-758e-9aaf-78944c4d73ad/5.5-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/47/fc/e7/47fce791-7fc8-c269-ae6a-504362f19b05/5.5-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/70/c5/c8/70c5c8c8-4c37-101f-909b-dbbca6b0ba87/5.5-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c7/e8/8c/c7e88c59-03c1-bc43-7ce7-e17b33dbd95b/5.5-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%95%AA%E8%8C%84%E8%AE%A1%E5%88%92-%E5%BE%85%E5%8A%9E%E6%8F%90%E9%86%92%E4%BA%8B%E9%A1%B9%E8%AE%A1%E5%88%92%E6%97%A5%E7%A8%8B%E6%B8%85%E5%8D%95%E5%92%8C%E6%AF%8F%E6%97%A5%E5%BE%85%E5%8A%9E%E5%AD%A6%E4%B9%A0%E8%AE%A1%E5%88%92%E6%89%93%E5%8D%A1%E8%BD%AF%E4%BB%B6/id6474420406?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/93/09/aa/9309aa29-4d68-14e8-7e5b-fc962eaf804b/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Zhengzhou Moon Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 254,
    "slug": "id1077776989",
    "name": "潮汐 - 睡眠监测、助眠冥想、梦话打鼾、白噪音、HRV压力",
    "description": "潮汐是一个陪伴你睡眠、冥想、专注与放松的身心健康应用，为你提供高品质的自然白噪音、正念冥想、睡眠故事等海量精品内容，更有睡眠监测、梦话鼾声记录、番茄钟与心流计时器等强大功能，以极简主义产品美学呈现，从而帮助你「睡得更好、焦虑更少」，回归一种身心平衡、自然松弛的生活状态。  ◎ 专业团队研发的正念冥想 深度系列课程：正念冥想·入门、CBT正念减压、7 天焦虑缓解、晨间活力唤醒、7 天断舍离、自律、提升效率、晨间运动、应对压力、有效沟通、提升幸福感、一杯冥想... 场景化主题：专注、孤独、午休、减压、沮丧、晚安、通勤、一周晨间、缓解疲劳、醒后解乏、小憩、身体疗愈、三步呼吸空间... 助眠冥想专题：",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 151725,
    "platform": "iPhone / iPad / Mac / Apple Watch",
    "tags": [
      "潮汐"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1a/a2/74/1aa27451-605b-65d1-4e85-6c9af127f994/5.5_U5bf8_U7b80_U4e2d01_ios_26.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6d/08/46/6d08469d-2c3b-5544-ef0a-9ad426335302/011eabd4-2689-49a8-8c26-4c87749c8daf_5.5_U5bf8_U7b80_U4e2d02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/22/ec/d3/22ecd320-3d05-de6a-e015-fc6f1fb55f6f/5.5_U5bf8_U7b80_U4e2d03_ios_26.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6a/10/95/6a109509-a5f2-b159-0ce4-c20bb71e553b/60b311a8-f7f5-4c92-ae31-eee993375e79_5.5_U5bf8_U7b80_U4e2d04.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6b/1f/e4/6b1fe4ed-ac1d-3247-11fd-ad7ace5a63ce/0719b2b6-80b2-4e8e-ae8d-8fcbe7de08e8_5.5_U5bf8_U7b80_U4e2d05.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%BD%AE%E6%B1%90-%E7%9D%A1%E7%9C%A0%E7%9B%91%E6%B5%8B-%E5%8A%A9%E7%9C%A0%E5%86%A5%E6%83%B3-%E6%A2%A6%E8%AF%9D%E6%89%93%E9%BC%BE-%E7%99%BD%E5%99%AA%E9%9F%B3-hrv%E5%8E%8B%E5%8A%9B/id1077776989?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/23/f8/c2/23f8c29d-0f12-c350-fc4b-dfad5e5651e8/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Moreless Network Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 255,
    "slug": "id1571615121",
    "name": "中医精华-人体穴位针灸中药方剂大全药膳食疗健康营养食谱",
    "description": "中医是研究人体生理、病理以及疾病的诊断和防治等的一门学科。中医诞生于原始社会，春秋战国时期中医理论已基本形成，之后历代均有总结发展。 中医承载着中国古代人民同疾病作斗争的经验和理论知识，通过长期医疗实践逐步形成并发展成的医学理论体系。 中医学以阴阳五行作为理论基础，使用中药、针灸、推拿、按摩、食疗等多种治疗手段，使人体达到阴阳调和而康复。 中医APP将中医最精华的部分萃取出来，把人体经络穴位、传统中药以及中医药膳食谱结合起来，将中华传统医学发扬光大。 中医APP弘扬中华传统文化，把中国古代最经典的曲目列出来，提供播放和定时功能。",
    "category": "Medical",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 10072,
    "platform": "iPhone / iPad",
    "tags": [
      "中医精华"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/9b/f7/e1/9bf7e1c1-fc51-db24-adf4-5bc582c6335c/274a69c4-3163-4a7c-83c8-559f92d7a63a_5.5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/87/4a/1a/874a1a2c-1e37-1647-8cde-dd4e9944b46a/3cfd4c51-0273-481e-a22e-971504dfde4c_5.5-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/87/9b/06/879b0684-fe64-a166-d314-3a72c4769cc1/eb96a362-cac9-4fc9-b808-d9de86dc4824_5.5-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/ec/1e/32/ec1e3298-a31e-9dd2-786e-598f24c72e21/f57085bf-7dfd-4a06-8986-22a69de0b135_5.5-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%B8%AD%E5%8C%BB%E7%B2%BE%E5%8D%8E-%E4%BA%BA%E4%BD%93%E7%A9%B4%E4%BD%8D%E9%92%88%E7%81%B8%E4%B8%AD%E8%8D%AF%E6%96%B9%E5%89%82%E5%A4%A7%E5%85%A8%E8%8D%AF%E8%86%B3%E9%A3%9F%E7%96%97%E5%81%A5%E5%BA%B7%E8%90%A5%E5%85%BB%E9%A3%9F%E8%B0%B1/id1571615121?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/6e/ce/5e/6ece5e11-7794-72c1-ab0d-3b905a0f56e3/AppIcon-0-0-1x_U007emarketing-0-4-0-0-85-220.png/512x512bb.jpg",
    "developer": "艳霞 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 256,
    "slug": "id6444920320",
    "name": "正念羊驼 呼吸 专注 正念睡眠 呼吸运动 Mindllama",
    "description": "吸气... 呼气... 从你的主屏幕呼吸 5 次  成为正念达人！ 选择目标: • 冷静下来，休息一会 • 睡前放松一下 • 减轻压力 • 专心做一件事 • 少一分拖延  60 秒呼吸的好处： + 缓解压力 + 改善睡眠 + 提高工作效率 + 改善情绪 + 放松 + 增强注意力、注意力和记忆力 + 增强白天的精力 + 愉悦身心 + 舒缓焦虑 + 提升存在感 + 增强免疫系统 + 降低血压  在沉浸式音乐的陪伴下更快地放松下来并入睡 • 20+ 定制设计的舒缓旋律 • 专为白天和夜晚设计的真实场景 • 为你的场景选择各种地点的醇美意境：海洋、山脉、竹林…  借助有趣的角色缓解压力 • 每天完成目",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2574,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "正念羊驼",
      "呼吸",
      "专注",
      "正念睡眠",
      "呼吸运动"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f9/08/3d/f9083d58-074d-0217-857b-78040c14d881/b01b7b36-9131-462a-83ac-b734e50e63e8_1chs-breathe-widget-anxiety.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ab/2f/6b/ab2f6b7b-f0e2-d1d0-4f58-879d8aca36cf/0785956c-6a5b-4e0e-9266-1fe89b53ca40_2chs-relief-breathing-app.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/b8/f0/5db8f0a9-909d-959b-30b2-8ccdc1e9a202/7faa2b55-7cbb-43c0-b398-8fcb96c5c8c0_3chs-mental-exercises-calm.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/dc/d4/17/dcd417c4-27bc-b3b4-e0c8-1e9b9a2768d1/36e39c82-d407-4640-84c0-d301c16f9f0c_4chs-meditation-sleep-relax.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/59/6b/a0/596ba00d-e794-2b1f-5177-337447d1e1a7/7ce60ca8-0fd8-462f-a82f-1141fcf90bb8_5chs-meditation-sleep-relax.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%AD%A3%E5%BF%B5%E7%BE%8A%E9%A9%BC-%E5%91%BC%E5%90%B8-%E4%B8%93%E6%B3%A8-%E6%AD%A3%E5%BF%B5%E7%9D%A1%E7%9C%A0-%E5%91%BC%E5%90%B8%E8%BF%90%E5%8A%A8-mindllama/id6444920320?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ed/ad/5b/edad5b06-8a74-6d05-8deb-8dd6057a6b6d/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Llama Luna Apps Inc",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 257,
    "slug": "cookey",
    "name": "Cookey: 菜谱食谱 & 烹饪记录",
    "description": "Cookey 是你的私人菜本——收集自己的拿手菜谱，记录每一次烹饪的心得，为下一顿饭列好采购清单。  【打造你的菜谱集】 • 详细记录食材用量、烹饪步骤和调味配方 • 按分类和菜系整理菜谱（中国菜、日本料理、意大利菜等） • 关联抖音、小红书、B站、YouTube 的教程视频 • 用照片记录菜品的样子，见证厨艺的成长  【写你的烹饪日记】 • 每次下厨后记录日期、评分、照片和感想 • 写下重要心得——那些让菜更好吃的小发现 • 时间线回顾你的烹饪旅程，看见自己的进步 • 支持多位大厨档案，全家人一起记录  【列采购清单，轻松备菜】 • 从菜谱中一键规划每日菜单 • 自动生成食材清单，按类别分组",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 14,
    "platform": "iPhone / iPad",
    "tags": [
      "菜谱食谱",
      "&",
      "烹饪记录"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/f6/2f/5ef62f0b-7e3e-6ad6-29d9-1546aceb0338/en_01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8d/45/48/8d454873-fea7-76dc-7b01-17f13eda5742/en_02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/17/60/66/176066f8-2eb9-bfff-ee71-24ec1c8f7e5a/en_03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/34/e0/eb/34e0eb1c-18d5-2df9-d370-d6a84424698b/en_04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7b/b0/6e/7bb06eae-c975-0ca5-a0d6-46c40fad1918/en_05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/cookey-%E8%8F%9C%E8%B0%B1%E9%A3%9F%E8%B0%B1-%E7%83%B9%E9%A5%AA%E8%AE%B0%E5%BD%95/id6760086136?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/36/5b/3a/365b3a9c-ed2e-cc70-2c08-93eb8a5935b9/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "润康 祝",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 258,
    "slug": "id1058747457",
    "name": "中华美食-美食烹饪模拟餐厅厨房",
    "description": "美味的北京烤鸭、软糯可口的汤圆、麻辣过瘾的四川火锅，【中华美食】应用内各类美食的烹饪制作应有尽有。每一道传统美味都搭配详细的美食烹饪步骤和美食制作互动教程。  在【中华美食】中，儿童将化身美食厨师，跟随美食烹饪食谱，亲自选择食材、掌握火候、搭配佐料，制作烹饪一道道色香味俱佳的中华传统美食。每一道美食都蕴含着文化底蕴和制作工艺，儿童将在互动中学习到中华美食烹饪的精髓。  快来打卡【中华美食】的美食餐厅吧！让儿童在中华美食烹饪制作的同时，学习中华文化的博大精深，培养儿童对传统美食的喜爱。  选食材烹饪汤面，享营养美食 醇香浓郁的汤，是高汤面条的“灵魂”所在。儿童先烹饪制作汤底：倒入切好的牛肉，翻炒",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 18421,
    "platform": "iPhone / iPad",
    "tags": [
      "中华美食"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/1b/ee/321beed0-9be4-0c93-0456-ca8a216a598a/f3777af5-1748-43b2-807f-201c62e45037_1.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/13/ff/ae/13ffaea5-2ba6-5d83-a385-3805633fab8e/5b0d5572-bae1-4df6-a053-437034eb4149_2.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fb/c0/be/fbc0be40-5f84-953d-2baf-25200edc117c/8b55323f-d720-4ac6-a6fa-0011f37894a6_3.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dd/39/14/dd391449-716c-5ee9-c80e-3bd6e3edb812/1458b249-83cc-4c91-acac-d271a240f06a_4.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/93/7a/9f/937a9f95-24bc-5ce4-9070-6942a9940db6/bb040db1-9228-4270-b4a2-9a78b931967e_5.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%B8%AD%E5%8D%8E%E7%BE%8E%E9%A3%9F-%E7%BE%8E%E9%A3%9F%E7%83%B9%E9%A5%AA%E6%A8%A1%E6%8B%9F%E9%A4%90%E5%8E%85%E5%8E%A8%E6%88%BF/id1058747457?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/98/fb/38/98fb388a-3e96-df22-0ce4-ebc6ff7e7e01/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "BABYBUS CO.,LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 259,
    "slug": "id987065303",
    "name": "烘焙小屋-小白学烘焙必备视频食谱大全",
    "description": "烘焙小屋，一款专注于提供优质烘焙食谱的手机应用。在这里，你可以轻松地学习掌握各式烘焙技巧，尽情享受自己亲手做烘焙的乐趣。 烘焙小屋采用了温暖的设计风格，让您感受到扑面而来的清新，如午后的阳光，好不惬意。   我们的产品特色： （1）分类详细，想学什么这都有； （2）精品推荐，精品配方每日更新； （3）强大的搜索，随时搜搜搜； （4）浏览记录和收藏，贴心、好用；   快来和小伙伴们一起享受烘焙的乐趣吧！",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 55169,
    "platform": "iPhone / iPad",
    "tags": [
      "烘焙小屋"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/6e/2c/1e/6e2c1e9a-d845-3b79-4dd6-4b304c30c18b/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/59/66/b5/5966b5db-9344-cbf5-e6b0-06e8e1a8d69d/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/03/22/7d/03227dc4-4808-b77c-f2b4-d589f00f15ba/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/07/11/f7/0711f7df-3840-9492-b8c9-de4b5c68c1d1/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/5e/d9/a4/5ed9a466-4549-ebb8-c0fe-e12140a7599e/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%83%98%E7%84%99%E5%B0%8F%E5%B1%8B-%E5%B0%8F%E7%99%BD%E5%AD%A6%E7%83%98%E7%84%99%E5%BF%85%E5%A4%87%E8%A7%86%E9%A2%91%E9%A3%9F%E8%B0%B1%E5%A4%A7%E5%85%A8/id987065303?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/96/97/8e/96978ef3-d12a-44e9-f63b-61a880bb0b83/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Youyi Interaction Science and Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 260,
    "slug": "id6460934945",
    "name": "健康食谱 - 烹饪书",
    "description": "隆重推出“健康食谱 - FitFoodie”——您通过美味营养膳食实现更健康生活方式的终极伴侣。 该应用程序包含大量有益健康的食谱，包括沙拉、冰沙、汤、全麦菜肴、素食美食、低热量甜点、高蛋白膳食、恢复活力的果汁、信息丰富的烹饪视频以及一系列有用的功能。 支持您迈向健康饮食和感觉良好的旅程。  探索各种营养选择，满足您的味蕾并促进均衡饮食。 无论您是在寻找低热量食谱、减肥餐，还是只是想享受有益健康的烹饪，我们的应用程序都能满足您的需求。 一系列美味佳肴触手可及，您可以探索符合您健康目标的烹饪世界。 如果您想要一份清爽的沙拉、一份营养丰富的冰沙、一碗舒适的汤或一顿富含蛋白质的盛宴，我们的应用程序会",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "健康食谱",
      "烹饪书"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c4/01/c8/c401c897-a4fb-1de6-7a02-db1e657b1f84/b8dc4293-0f7e-4a9f-9706-154cca600476_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/20/40/ba/2040ba5b-a217-3b8a-bff4-13e40b5179f7/e483bdc5-c11b-46f7-b744-a5dff99b9826_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/be/94/a6/be94a659-b472-0320-ff0b-69596cb880c0/cea266f1-d2c1-4658-bf2a-b34f3a94cc38_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/88/d3/99/88d399da-da0d-9eef-8d2d-6a208a65231f/f3d99593-9105-4724-80ed-a0f0e5d96b75_6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3a/4c/69/3a4c6946-bd0c-1e3b-cb51-44dc949eedf0/72f4ceba-f4c4-49e3-8e84-c31680ee04a2_7.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%81%A5%E5%BA%B7%E9%A3%9F%E8%B0%B1-%E7%83%B9%E9%A5%AA%E4%B9%A6/id6460934945?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/53/85/dd/5385dd2a-ce8c-79e7-ddf9-6be3e8c4e793/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Elsa George",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 261,
    "slug": "id1396939210",
    "name": "法语翻译官-出国旅行法语学习翻译词典",
    "description": "《法语翻译官》专业法语翻译软件，地道法文翻译，高效拍照翻译，智能语音翻译，即时对话翻译，依托人工智能黑科技，法国旅行法语学习随身必备神器！  ——【应用特色】—— 地理地道翻译：接入法国本土标准法语，地道法文翻译，支持离线翻译。同时支持百度、谷歌、有道等翻译引擎翻译。 便捷智能翻译：准确拍照翻译，高精度图文识别，准确率高达99%！智能语音翻译，更懂国人语音，高效识别翻译。 Ai大模型答疑：最新人工智能帮你写法语句子/作文、批改纠错、答疑解惑。 权威离线词典：离线法汉/汉法词典查询，准确音标、标准发音、详解释义、经典例句。 语音个性设置：多个发音人切换，语速、语调、音量自由调整！  ——【法语学",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 4025,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bd/92/91/bd929184-9993-4435-c10c-3af2e91d7ee5/f8bfe6da-508b-4924-99b3-227e75efc024_0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ea/f5/42/eaf542de-fcec-14d6-4397-3a548c2eb861/4935fde4-397f-4072-9ce0-23efc9687e28_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b1/9b/f7/b19bf718-8b0d-11d7-049b-4d64bf429d61/2c375b60-cd84-4d80-8ce3-1523303a9edd_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1d/5d/56/1d5d560a-7106-65fe-b8a6-8f37eaa71960/97d1f984-22cb-4c7a-9091-7301ad991fa8_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cf/c0/23/cfc023e1-7f2e-9851-45bd-0852f68e04ad/811831df-ed50-443a-ad70-cbcc1364870e_1.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B3%95%E8%AF%AD%E7%BF%BB%E8%AF%91%E5%AE%98-%E5%87%BA%E5%9B%BD%E6%97%85%E8%A1%8C%E6%B3%95%E8%AF%AD%E5%AD%A6%E4%B9%A0%E7%BF%BB%E8%AF%91%E8%AF%8D%E5%85%B8/id1396939210?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/56/f3/1a/56f31acb-d219-d382-d97e-981e3bcbc899/AppIcon-1x_U007emarketing-0-6-0-0-sRGB-85-220-0.png/512x512bb.jpg",
    "developer": "Shanghai Baowu Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 262,
    "slug": "id1546036007",
    "name": "日语翻译-日本旅行学习中日语词典翻译神器",
    "description": "中日翻译是一款专门为了学习日语而设计的一款翻译软件，它拥有许多实用性的功能点： 一、支持平假名/片假名的转化，以及罗马音标注等。 二、支持语音翻译 能把说的话，快速转化为文本，并对其进行翻译。 二、支持拍照翻译 能把所见图片，可通过拍照或者相册选择图片，把图片高精度的ocr文本识别转为文字，能准确的转为目标语种。 三、支持对话翻译 与外国友人进行对话交流时，可以很好的使用到对话翻译功能，能清晰的查看对话记录。 四、支持中日词典 五、有趣的方式学习五十音图发表，零基础学习日语。 六、大量的日语口语听力学习资料，提高日语水平。 很好的支持中文词典与日语词典，能更好的学习日语。  还有更多功能哦..",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 281,
    "platform": "iPhone / iPad",
    "tags": [
      "日语翻译"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/e4/7f/8b/e47f8b95-687f-93a2-044f-9c962b8cee78/fe6cb347-7c6c-45c3-8e2f-814c9dfacb69_5.5-jp-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/a9/5c/ee/a95ceec1-d348-aa92-a309-df15ffb61e9c/b55242ca-64e0-44a1-9bb7-61a4f5da4dca_5.5-jp-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/57/ca/91/57ca9169-7c3f-5112-a2d8-fe2a314168bb/adc3263f-709f-4285-b9d1-81815818989e_5.5-jp-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/30/80/1f/30801fc3-c8ed-9969-e221-7330c5271f45/ea368a93-9ad7-4f10-bd7d-28f1d0b24229_5.5-jp-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/be/92/85/be92857f-10f4-0ae3-9023-2f76a48cd81f/c463f5ad-eec4-4e9b-9900-2d4a24afd182_5.5-jp-2.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%97%A5%E8%AF%AD%E7%BF%BB%E8%AF%91-%E6%97%A5%E6%9C%AC%E6%97%85%E8%A1%8C%E5%AD%A6%E4%B9%A0%E4%B8%AD%E6%97%A5%E8%AF%AD%E8%AF%8D%E5%85%B8%E7%BF%BB%E8%AF%91%E7%A5%9E%E5%99%A8/id1546036007?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/89/a2/17/89a217f0-a95d-ed0b-5d74-507091d9fbf4/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "德优 林",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 263,
    "slug": "id1476222027",
    "name": "意大利语翻译官-出国旅游意大利语学习翻译器",
    "description": "《意大利语翻译官》，一款专业意大利语翻译软件，助力意大利语学习，意大利旅游沟通交流。  ——【主要功能】—— 文本翻译：意大利语文本翻译，意大利本土语言库，给你最地道的意大利语翻译。 拍照翻译：支持意大利语图文识别，手机拍照图文识别翻译，高效准确的图文提取翻译。 语音翻译：支持意大利语语音识别，快速意大利语语音输入翻译。意大利旅行必备。 翻译收藏：意大利语学习，生字词，难记词，专业词汇都可以收藏起来，复习随时翻看。 常用口语：精选日常口语以及各类常用词汇，助力快速掌握基础意大利语。  ——【自动续费VIP套餐说明】—— 订阅周期：12个月/年VIP会员（连续包年）。 订阅价格：连续包年价格为每",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 3721,
    "platform": "iPhone / iPad",
    "tags": [
      "旅游",
      "出行",
      "导航"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a2/df/aa/a2dfaa11-d86a-52c9-7459-f0914ee2be32/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c3/05/f2/c305f2b1-70fd-368a-2caa-cab62d76f27f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5e/67/4f/5e674f1b-0af1-55ab-8bda-68075da7d78c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/10/57/5e/10575e8e-476a-3879-586d-dad9b35e8534/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ff/25/53/ff2553ee-1954-f180-47d7-fc568058c97e/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%84%8F%E5%A4%A7%E5%88%A9%E8%AF%AD%E7%BF%BB%E8%AF%91%E5%AE%98-%E5%87%BA%E5%9B%BD%E6%97%85%E6%B8%B8%E6%84%8F%E5%A4%A7%E5%88%A9%E8%AF%AD%E5%AD%A6%E4%B9%A0%E7%BF%BB%E8%AF%91%E5%99%A8/id1476222027?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/bf/f0/af/bff0af8c-7bf9-0860-13c3-c32aea978f07/AppIcon-1x_U007emarketing-0-6-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Shanghai Baowu Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 264,
    "slug": "id348737611",
    "name": "金山词霸-高中四六级考研等英语学习软件",
    "description": "金山词霸是一款专业权威免费外语学习软件，全面收录140余本权威词典500万条双语例句，支持英语、日语等多语言翻译，为用户提供听力、阅读、口语全方位英语学习训练，是受欢迎的词典翻译英语学习工具之一。   查单词、找翻译、学英语就用金山词霸，听、说、读、写，你想要的全在这，22年国民英语学习词典，数亿用户都在用！   应用介绍：   ——权威词典 收录140余本权威词典，500万条双语例句，单词词义解释专业准确，真人发音，满足小学初中高中四六级考研雅思托福商务英语人的学习翻译考试需求。   ——海量词汇 内含超大量词库，海量汉英、英汉词汇、近义词反义词相关词、双语例句，满足学习、翻译、考试需求。 ",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 529445,
    "platform": "iPhone / iPad",
    "tags": [
      "金山词霸"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/98/72/dd/9872dda0-7d06-2f93-7c4a-5a8399b275d0/218147dc-3b89-4a1d-985a-987846269a21_1242x2208-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/94/5a/db/945adbf9-3fbc-84b6-a53c-37ecb06ad06a/8e449941-fee8-4fab-9b12-c94150777053_1242x2208-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/80/b4/0e/80b40e6a-edf6-a38d-69c9-58f34e544e85/aa8edf5d-b833-468c-aecc-1421e4d0825a_1242x2208-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e4/fb/1b/e4fb1b5a-1816-37ae-8ce7-216ff9b326ac/c759e20c-69b7-4448-b07e-7974e5c56ae5_1242x2208-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3e/5a/d1/3e5ad16b-d622-9c3d-d036-956bea5d5b7c/30dc168f-a670-4727-a567-509ad96174fc_1242x2208-5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%87%91%E5%B1%B1%E8%AF%8D%E9%9C%B8-%E9%AB%98%E4%B8%AD%E5%9B%9B%E5%85%AD%E7%BA%A7%E8%80%83%E7%A0%94%E7%AD%89%E8%8B%B1%E8%AF%AD%E5%AD%A6%E4%B9%A0%E8%BD%AF%E4%BB%B6/id348737611?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/70/82/27/70822795-5114-c189-6841-ea0091345e30/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Kingsoft Software Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 265,
    "slug": "java-java",
    "name": "Java编程狮-Java编译器",
    "description": "Java编程狮是W3Cschool编程狮旗下专门为零基础Java编程爱好者打造的一款入门工具App，致力于帮助初学者入门，轻松迈入编程世界。学Java，从这里开始！ 【零基础也能学】初学者从0到1，轻松入门； 【微课即学即练】游戏化闯关学习，学练结合，快速掌握； 【免费教程】内容、知识点丰富，完全免费； 【Java题库】在练习中巩固，查缺补漏； 【在线编译】手机端写代码，随时随地轻松实践； 【碎片化学习】每天30分钟，碎片化时间想学就学。  也许你需要勾搭其他学习的小伙伴，一起来个思维碰撞，或者寻求帮助，可以加我们的客服微信号加入相关学习小组~ ● 客服微信号：bcshi666 ● 电子邮箱：",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 241,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/86/18/f7/8618f748-195f-b316-1f7c-871b9b82c0f9/c1f58842-b409-44cc-bafa-87661e803dca_5.5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/5e/72/c3/5e72c3eb-cc3d-adf1-7bfc-ec48196fc9ca/6b2fc4e6-774f-4ac5-b8eb-b0864b9c0b63_5.5-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/e1/6c/8b/e16c8b82-6487-21e0-efff-0a4f486349d6/df58cdd6-3556-41c7-8d7f-faf782e99d9e_5.5-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/40/e8/b4/40e8b46c-9f4f-0994-a31e-925b581daa19/f34a27b6-c1b5-48b4-8337-1f80b8f150c2_5.5-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/b4/16/1b/b4161b54-fceb-6018-68b9-8cfdbc2bb21e/ff23fe3c-5585-4bad-a413-0835373ac526_5.5-5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/java%E7%BC%96%E7%A8%8B%E7%8B%AE-java%E7%BC%96%E8%AF%91%E5%99%A8/id1476811366?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/a3/b6/a3/a3b6a3e4-79d9-51f7-be54-62fe08c7c9ee/AppIcon-0-0-1x_U007emarketing-0-0-0-4-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Xiamen Yidong Network Technology Company Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 266,
    "slug": "c-c-c",
    "name": "C语言编程狮-C/C++入门学习平台",
    "description": "C语言编程狮是一款专注C/C++编程入门学习App，覆盖C/C++编程语言的青少年考试考证内容及程序员就业方向内容，致力于帮助初学者入门及训练逻辑思维、计算思维和创造性思维，拥抱创造力。 学C语言编程，从这里开始！  特色功能： 【精品教程】涵盖C语言、C++等编程语言，教程详细，讲解清晰； 【编程微课】为初学者专门打造的游戏式学习课程，随时随地，想学就学，0基础也能轻松入门; 【编程实战】真正实现在手机上也能敲代码做实战，边学边玩。爱上编程、学会编程； 【编译工具】支持C/C++在线编译，无需依靠电脑设备和环境就可以进行代码编写和编译。",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 3,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource123/v4/0e/58/03/0e5803b4-c117-eb2d-e17e-05dd0a0ff09c/8dbca9a4-6b9a-4c62-b4eb-81fe350074f2_5.5-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource113/v4/db/6a/41/db6a4170-fef4-06ca-51fe-e751415544d7/e38c93e1-f919-4f3a-8c8b-946bb7703f51_5.5-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource123/v4/9b/5b/66/9b5b667a-c2b7-bf2e-e9a0-40ca0b118d6b/8a7e7db9-4997-4fac-8729-a79bbff5ca8c_5.5-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource123/v4/6a/77/73/6a7773d3-4045-68e7-e9bf-3ecd3b89810e/ed5297a3-6a06-4bf7-b8ca-fba45b922e15_5.5-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource113/v4/6c/b7/0d/6cb70d20-1fcb-5567-b3b7-b45671f3b702/0e5bb3bf-47c9-492c-8c6a-b0988d59b500_5.5-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/c%E8%AF%AD%E8%A8%80%E7%BC%96%E7%A8%8B%E7%8B%AE-c-c-%E5%85%A5%E9%97%A8%E5%AD%A6%E4%B9%A0%E5%B9%B3%E5%8F%B0/id1663407036?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/4d/ed/a9/4deda9d3-7332-cd8b-1b79-e99cbd342bab/AppIcon-0-0-1x_U007emarketing-0-0-0-4-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Xiamen Yidong Network Technology Company Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 267,
    "slug": "c-code-develop",
    "name": "C Code Develop",
    "description": "感谢您使用C Code Develop。如果您在使用中有疑问和建议，或者发现了什么Bug，欢迎加入我们的讨论QQ群 (QQ1群 347450143 2群901764415 3群921176479)。  -- 支持代码补全，代码自动格式化 -- 本地运行代码，支持调试（断点调试），支持同时运行多个程序，支持文件操作 -- 支持自动生成项目文档 -- 支持多项目间引用关系，支持跨项目连接源文件  一个精简的C语言开发环境，支持项目管理和头文件引用，支持在本机运行代码。包含深色模式和浅色模式两种主题，或可随系统深色模式自动切换。附带一些数据结构实验项目，可以在设备上运行测试体会优化算法带来的好处，也",
    "category": "Developer Tools",
    "price": "¥6.00",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 650,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "C",
      "Code"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c1/e2/48/c1e24871-421c-8d85-fc99-44458eca919d/04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/99/6d/99/996d993c-5e17-b156-84d4-1dddedf01909/03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0b/5d/dc/0b5ddc92-e179-8e12-9546-44b58d6f442e/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3e/f7/df/3ef7dfaa-638b-8019-8033-2a4b58df9103/08.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/80/fc/5f/80fc5faa-28f0-9ccb-d52a-a6e6b242e09f/05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/c-code-develop/id1503486606?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/17/0c/7f/170c7fd1-0a8d-6a93-df5b-bfe4c11317ca/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "铖 邢",
    "updatedAt": "2026-12-17"
  },
  {
    "id": 268,
    "slug": "objective-c",
    "name": "Objective-C语言应用开发互动教程",
    "description": "【Objective-C应用开发互动教程是什么】 Objective-C应用开发互动教程是一款简单、有趣、互动沉浸式的学习iOS开发的新工具。是第一款互动式学习Xcode的工具。此应用将向您展示基于Xcode 10的绝大部分功能点和Objective-C的绝大部分语法知识。 应用包含大量操作提示，指导您一步一步地实现Xcode的所有操作细节。就像有一名专业的教师手把手地教您最新、最实用的Xcode技巧。您将学会怎么使用Xcode来快速、直接地表达您的想法与创意。 另外，本应用190节课都包含互动模式，同时也支持观赏模式，当您在互动式学习中肢体疲劳时，可以切换至此模式，这样意味着您同时也拥有了节",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 105,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/9c/44/f0/9c44f0d4-9767-aa35-8fad-e80de0d7c2bb/mzl.yaiygacv.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/ba/d5/9c/bad59cee-4c95-2cf5-58c3-dffdbbd38bda/mzl.fswlsdhu.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/ad/3a/dc/ad3adc20-bad0-6614-97d1-e7186128b690/mzl.oglgfzqo.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/b3/86/d5/b386d5e8-fcab-2a5a-5347-2679d9642162/mzl.kfywfuiq.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/8f/6c/66/8f6c6657-e34a-459b-0ee2-2e9d9429ab43/mzl.aawykhax.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/objective-c%E8%AF%AD%E8%A8%80%E5%BA%94%E7%94%A8%E5%BC%80%E5%8F%91%E4%BA%92%E5%8A%A8%E6%95%99%E7%A8%8B/id838877136?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/ce/0a/42/ce0a42b4-4fdf-205e-9f00-f6f12b2cbb1c/AppIcon-0-1x_U007emarketing-0-85-220-0-7.png/512x512bb.jpg",
    "developer": "发展 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 269,
    "slug": "haseba-calculator",
    "name": "Haseba Calculator",
    "description": "在打造 Haseba 时，用户界面是我们的主要关注点之一。我们致力于提供美观且简洁的设计，与应用功能完美融合。  应用功能： • 科学计算器   • 语音计算器   • 历史计算记录   • 存储数值的记忆槽   • 复制与粘贴   • 多种颜色与图标   • 可放大的按键    ___________________________________________  条款和隐私政策： https://bit.ly/haseba-terms-privacy    需要帮助或有任何问题？联系我们：   haseba-app@hotmail.com",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 6770,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9d/9b/7b/9d9b7bb7-e1aa-2171-c41a-7f387107c225/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/87/61/ff/8761ffa7-e904-3666-5709-b5dbec101fa7/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ac/d3/99/acd39959-a2e9-217d-894b-1cc410d20cee/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/11/28/58/112858ff-825c-88e4-cc0a-e7f7daecafd2/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c9/41/89/c9418976-bd24-8c96-dbba-41a2bec5a622/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/haseba-calculator/id1121281655?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1a/eb/5b/1aeb5b9b-b994-27cb-3a65-ecc4302bbd71/AppIcon-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
    "developer": "Ahmad Almazeedi",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 270,
    "slug": "panecal-plus",
    "name": "Panecal Plus 科学计算器",
    "description": "[描述] Panecal是用于诸如信息工程，机械工程，动力学，测量和构造等技术工作的科学计算器应用程序，对工程师和理科学生而言是必不可少的项目。  Panecal科学计算器可以显示数学公式并轻松校正。输入时显示公式，可以防止输入错误和计算错误。 Panecal具有诸如编辑和重新计算过去输入的计算公式之类的功能，以及使用变量存储器仅更改特定值并进行计算的功能。  您可以点击屏幕上的过去公式，将光标移动到要编辑的位置。 Panecal允许您滑动以滚动浏览公式，以及复制和粘贴文本公式。 Panecal是一款功能强大且灵活的应用程序，具有直观的用户界面。  [特征] - 使用过去的公式重新计算 - 通",
    "category": "Utilities",
    "price": "¥22.00",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 683,
    "platform": "iPhone / iPad",
    "tags": [
      "Plus"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d4/ca/90/d4ca90a4-331a-5702-f9e5-700c1c2a5abc/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/07/4e/bf/074ebf59-076e-1158-b593-245ac423e9fe/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d2/cf/b5/d2cfb529-fde1-c513-5be3-990e525b85d3/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5b/7c/85/5b7c857a-d51d-d338-87af-50a885e6e955/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/panecal-plus-%E7%A7%91%E5%AD%A6%E8%AE%A1%E7%AE%97%E5%99%A8/id672649451?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7f/cb/41/7fcb4117-5591-b150-3af5-8ed71f7c3fab/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "Noriyasu Kutsuzawa",
    "updatedAt": "2026-12-21"
  },
  {
    "id": 271,
    "slug": "id6739609316",
    "name": "轻食记-轻断食卡路里热量计算器",
    "description": "APP为您提供科学减肥，高效增肌，热量计算，饮食、运动、体重记录服务。  每日食谱推荐，高效完成您的体重计划 访问您的步数，展示您的运动量 拍照准确识别照片中食物的热量、碳水、蛋白质和脂肪等 超多食物数据，营养热量随时查找 多项运动分析，快速为您制定健康计划  免责声明 App提供的方案仅供参考，若用户患有疾病、正在服药或其他因素影响方案的执行，请自行评估后做出决定，如必要可在医务人员的指导下完成。方案不可代替医务人员的诊断和建议，APP也不会提供任何关于医疗诊断和建议。 App仅提供体重记录管理功能，实际效果受多重因素影响，请理性看待和使用。  关于会员： 1.套餐种类 周 年套餐 2.自动",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 11198,
    "platform": "iPhone / iPad",
    "tags": [
      "轻食记"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b6/10/d2/b610d285-f599-5ea1-84e5-824fb08aad34/6.5-0.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5a/55/81/5a55814b-a924-209d-ca37-4d3b8febb905/6.5-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5f/cd/1f/5fcd1ff5-0eb8-537e-db29-1b5871ccdd7c/6.5-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c4/71/6d/c4716d6b-85b8-9690-8c79-0d2d426142c5/6.5-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8c/55/63/8c5563b4-df8c-1413-7103-431b5651cec1/714aa0a193f6e9aae5081e5606001532.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BD%BB%E9%A3%9F%E8%AE%B0-%E8%BD%BB%E6%96%AD%E9%A3%9F%E5%8D%A1%E8%B7%AF%E9%87%8C%E7%83%AD%E9%87%8F%E8%AE%A1%E7%AE%97%E5%99%A8/id6739609316?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/58/2f/8c/582f8c21-de18-8643-7cdd-24ae1c017a34/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Jiujiu Chuanglian Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 272,
    "slug": "id6743230137",
    "name": "自由计算器-高性能纠错计算器科学计算器极简计算器超级计算器",
    "description": "简洁，高效，方便修改，历史记录，自动纠错，带光标的计算器，能指出式子错误位置的计算器，可左右移动光标任意修改。自动纠错。强大的算法支持。",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 40,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e5/da/91/e5da91bf-81dc-397a-64b8-5f62a145bee8/IMG_9935.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c6/7a/5b/c67a5b84-0f63-11c9-c7fb-eb3788bbe7e2/IMG_9936.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/17/5d/93/175d934d-673f-d6b7-a13c-ac4c3e997646/IMG_9939.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ee/e8/ca/eee8ca7c-9737-3e60-9f05-242db59caa8f/IMG_9940.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d5/ba/39/d5ba39bc-9b22-0928-04a7-3039ec904af3/IMG_9941.PNG/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%87%AA%E7%94%B1%E8%AE%A1%E7%AE%97%E5%99%A8-%E9%AB%98%E6%80%A7%E8%83%BD%E7%BA%A0%E9%94%99%E8%AE%A1%E7%AE%97%E5%99%A8%E7%A7%91%E5%AD%A6%E8%AE%A1%E7%AE%97%E5%99%A8%E6%9E%81%E7%AE%80%E8%AE%A1%E7%AE%97%E5%99%A8%E8%B6%85%E7%BA%A7%E8%AE%A1%E7%AE%97%E5%99%A8/id6743230137?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/00/2a/70/002a7004-b1c7-b80b-6380-c2e858885029/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
    "developer": "淦民 方",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 273,
    "slug": "catai",
    "name": "CatAI-你的论文写作精灵和文案宝",
    "description": "CatAI是一款功能强大的应用程序，可以快速回答你的问题，帮助你更好地处理日常任务。它支持iPhone、iPad和Mac平台，可以在不同的设备上随时随地使用，让你的生活和工作更加便捷和高效。  它不止是你的写作、答疑解惑、周报和日报的完美伴侣，它还可以理解很多不同的语言，而且会通过与你的互动不断学习和改进，让你拥有更好的使用体验。除了能理解你的问题，它还能用通俗易懂的语言给出答案，不管你想知道什么，它都可以帮你解答。  该应用程序还具有智能写作功能，可以根据你的要求，帮助你创作，节省你在构思和写作上的时间。它还可以帮助你在写作过程中进行拼写和语法检查，确保你的文本内容准确无误。  除此之外，该",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 672,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f9/b2/86/f9b286af-893e-b3cd-a751-9eec27e9eaac/c4c8a8fb-1439-4c40-b41f-995e055a5cf4_iPhone5_1@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/81/6d/c5/816dc5de-f3ab-58c2-6ef0-b89b942a40be/1633f7ba-9269-4bfe-86e1-62b7ac80d26c_iPhone5_2@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3c/66/1d/3c661dd7-7b68-b57d-3d3a-215ba50c8395/a716eb57-dc2b-4fd8-b445-51810c22c0bf_iPhone5_3@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1f/b8/55/1fb85500-42fd-a87a-3483-332e28ba92d0/1d621f46-46b0-445b-a766-cb16bebe7716_iPhone5_2_2@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/12/1f/a5/121fa5f6-0e5b-ebb7-a6f7-c9bee2400a3a/5e4c4402-f3af-46e9-afc4-f12b8b048312_P7-5.5@3x.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/catai-%E4%BD%A0%E7%9A%84%E8%AE%BA%E6%96%87%E5%86%99%E4%BD%9C%E7%B2%BE%E7%81%B5%E5%92%8C%E6%96%87%E6%A1%88%E5%AE%9D/id6444237969?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0f/a9/f0/0fa9f0b6-e868-ebcd-0ade-b19c8aa4a157/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Xin Chen",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 274,
    "slug": "deasleak-ai",
    "name": "DeaSleak-AI对话智能助手",
    "description": "我们是一款包含AI绘画、AI创作、AI聊天的人工智能应用，特色功能： -AI绘画，你可以描述你想画的内容，我们会自动生成，还可以选择多种大师级绘画风格 -AI创作，你可以通过输入简单的内容，实现文章写作、工作日报、个人简历等丰富多样的内容 -AI智能聊天，可以和AI聊任何感兴趣的问题，还可以设置数十种话题，比如教你如何表白、如何成为社交达人等等   ***************************************************************************** 自动订阅服务说明： 一、订阅服务:周费会员（1周），月度会员（1月），年费会员（1年） 二、",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 228,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/61/b5/e2/61b5e2bc-a23a-2506-c0ad-901b9d5b24d7/1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ef/f9/80/eff9803a-7602-c647-3ad0-6c2799535ec4/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2a/0c/58/2a0c5834-7b83-e048-839e-5df512338872/4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1b/81/22/1b812244-711a-0553-f9eb-5408a8485fc8/3.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/deasleak-ai%E5%AF%B9%E8%AF%9D%E6%99%BA%E8%83%BD%E5%8A%A9%E6%89%8B/id6448322542?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4f/bb/87/4fbb873a-75e4-e9f4-f957-f2b8a76dd68e/AppIcon-0-1x_U007ephone-0-1-0-85-220-0.png/512x512bb.jpg",
    "developer": "玉如 胡",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 275,
    "slug": "id6447509803",
    "name": "写作鱼-AI智能写作& AI伪原创",
    "description": "写作鱼是一款AI智能写作工具，如果你是职场小白，方案报告、日报周报、年终总结、工作汇报等都能快速解决；使用它，您可以轻松地创建各种风格和语言的精美作品。只需输入几个关键词或主题，便会自动为您完成其余工作。  无论您是需要完成繁忙工作，还是仅仅在空暇时间想聊天，写作鱼都能为您提供帮助。  -----AI一键创作----- 只需提供一个写作主题，AI就能帮您写出文章，如：公众号推文、周报，再也不用咬笔头了。  -----AI聊天----- AI 智能机器人可以与人对话互动，回答问题，当遇到问题或产生感悟时，你可以使用它来探索答案。  -----特色工具----- 写作鱼还提供各种实用工具，如：AI",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 37370,
    "platform": "iPhone / iPad",
    "tags": [
      "写作鱼"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b8/64/0c/b8640c8a-f9b1-9f85-47ad-2c79d317d2c8/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2f/17/50/2f1750f0-0043-4dfb-1449-70d35711c166/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/d8/75/8fd87597-02f8-ee97-d916-c6f0e515103b/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6b/19/cb/6b19cb77-576a-d314-8f51-df0e6a39a3e7/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b6/70/04/b67004ef-3112-9233-56eb-7c3b3ecb1fb8/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%86%99%E4%BD%9C%E9%B1%BC-ai%E6%99%BA%E8%83%BD%E5%86%99%E4%BD%9C-ai%E4%BC%AA%E5%8E%9F%E5%88%9B/id6447509803?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1c/7a/25/1c7a25f7-c6cb-508c-103a-0c57ce0309af/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Oumi Information Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 276,
    "slug": "id6763239869",
    "name": "神图小组件-手机桌面主题美化工具",
    "description": "神图小组件，是一款专为手机桌面美化打造的个性化工具。 你可以自由搭配小组件、动态壁纸、透明组件、快捷启动入口、个性主题和锁屏组件，轻松打造更好看、更顺手的手机桌面。  【灵动小组件】 提供多种实用又好看的桌面小组件，支持时间、日期、天气、电量、日历、快捷入口等多种内容展示，让常用信息一眼可见。  【动态壁纸】 精选多种动态壁纸与个性背景，让手机桌面更有氛围感。无论你喜欢简约、可爱、科技感、治愈风还是潮流风格，都能找到适合自己的搭配。  【透明组件】 通过透明组件效果，让小组件更自然地融入桌面背景，打造干净统一的视觉体验，让你的主屏幕更高级、更整洁。  【快捷启动】 将常用 App、快捷入口和功",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/84/ca/b1/84cab118-4c13-cf8e-95b3-73ff4740dce7/_U5546_U5e97_U9875-1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/90/8f/1d/908f1dd3-7f27-fc2e-91f8-a9a782a010d9/_U5546_U5e97_U9875-2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b2/96/40/b29640eb-661d-56e3-1dbf-bbcd6f4f9aba/_U5546_U5e97_U9875-3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/66/fd/aa/66fdaab0-242e-0a3c-91dd-d068e206ff7e/_U5546_U5e97_U9875-4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e5/d8/2d/e5d82d28-84fc-25ef-146b-d9c80a02f52c/_U5546_U5e97_U9875-5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%A5%9E%E5%9B%BE%E5%B0%8F%E7%BB%84%E4%BB%B6-%E6%89%8B%E6%9C%BA%E6%A1%8C%E9%9D%A2%E4%B8%BB%E9%A2%98%E7%BE%8E%E5%8C%96%E5%B7%A5%E5%85%B7/id6763239869?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/17/25/7d/17257da6-6904-3f92-80b1-e22e28ed637f/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Xuzhou Youpeng Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 277,
    "slug": "in-widget",
    "name": "In Widget-超级小组件&桌面万能小组件",
    "description": "▶适配 iOS17，丰富待机组件、交互组件 ◀ ▶精美主题，高清壁纸◀ ▶灵动岛，锁屏启动◀  【全新适配 iOS17】 1.StandBy待机组件：横屏待机新玩法，多款样式自由设置 2.互动小组件：在桌面打地鼠、捏泡泡，更多玩法等你探索  【锁屏启动】 1. 各式各样的趣味锁屏组件，装点你的屏幕，开屏即享  【灵动岛】 1.宠物岛：熊猫、柯基、小兔子、北极熊，选择你喜欢的萌宠 2. 创意岛：面板、自定义，自由配置想要的灵动岛面板 3. 个性岛：独特的动画文字，自由搭配组合，构成属于自己的个性岛屿 4. 时间岛：自由计时，下班倒数、纪念日倒数，快捷方便 5. 快捷岛：常用软件、一键直达  【桌",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 9484,
    "platform": "iPhone / iPad",
    "tags": [
      "In"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f9/d6/5c/f9d65ced-7d0f-831b-9261-27e7ea12cc8c/0afbe933-9252-4b73-bc11-540bf8f12c8f_414x736_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e1/25/0a/e1250af6-1a42-edd7-a419-d994c5a113e2/737a93e0-c817-433d-a9ae-308d1ac730b1_414x736_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/50/54/cc/5054cc1a-7381-8832-bf2a-259297983328/d8f33e2d-e3a6-4c46-ae1d-594ee482f295_414x736_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0d/59/4d/0d594d79-34d9-4149-bcfd-db1c5dca31cf/d1727f47-cc49-4242-88a4-cfe441b6012d_414x736_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6b/8c/86/6b8c868b-d191-9d3b-b95a-b0931d5829a9/518ad350-4914-45b0-9c1a-b83a3bf9bbca_414x736_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/in-widget-%E8%B6%85%E7%BA%A7%E5%B0%8F%E7%BB%84%E4%BB%B6-%E6%A1%8C%E9%9D%A2%E4%B8%87%E8%83%BD%E5%B0%8F%E7%BB%84%E4%BB%B6/id1612649695?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/41/fc/03/41fc033a-1eee-598e-b9aa-817490774e2e/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Junji Network Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 278,
    "slug": "fun-widgets",
    "name": "Fun Widgets万象小组件-锁屏动态壁纸主题桌面美化",
    "description": "欢迎使用Fun Widgets万象小组件！我们是一款宝藏手机桌面美化APP，内含海量组件图标壁纸主题，还有丰富的DIY工具~期待同你一起沉浸在个性化的改造当中！Let's have FUN together! ---特色功能--- ●【OS26】趣味闹钟 花样的番茄闹钟玩法，自定义闹钟颜色文案，多款铃声包选择；陪伴型、效率性、甚至可以跟你的idol来通视频电话，陪伴感MAX ●【桌面宠物】组件，萌物占领你的手机 独创的桌宠玩法，随意挑选喜爱的角色或者自定义角色，让TA在你的手机中动起来 ● 【自定义透明图标】 想要改变图标形状？想要图标是透明背景？来这里，自由搭配DIY，每个小图标都可以很不一",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 112519,
    "platform": "iPhone / iPad",
    "tags": [
      "Fun"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ee/28/2d/ee282d15-6fd4-5e1f-37df-4dd87b4035a1/6dbd7d1d-32e9-4989-86fb-eef32c902d9d__U9501_U5c4f_U7ec4_U4ef6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ea/1d/a4/ea1da45d-8963-031b-b051-adbb163e8bc0/7697322c-96fb-435a-a55c-4d1afde68e76__U591a_U529f_U80fd_U7ec4_U4ef6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3b/e2/3f/3be23f99-3a80-a67f-8951-95cf3c49447f/3123c320-63f7-4adf-b971-c0dd3ffc13d1_diy_U58c1_U7eb8.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ae/d4/61/aed461cb-5e67-be70-b569-1a867479701d/3b43b9cd-513d-4697-8331-a9d5405a92dc__U7075_U52a8_U5c9b.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/fun-widgets%E4%B8%87%E8%B1%A1%E5%B0%8F%E7%BB%84%E4%BB%B6-%E9%94%81%E5%B1%8F%E5%8A%A8%E6%80%81%E5%A3%81%E7%BA%B8%E4%B8%BB%E9%A2%98%E6%A1%8C%E9%9D%A2%E7%BE%8E%E5%8C%96/id6475290700?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/de/86/80/de868045-3a49-c7bb-a2f7-b79297390856/Fun_Widgets_App_Icon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Curious Cat Co.Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 279,
    "slug": "id6760956908",
    "name": "随心计算器 - 公式编辑·单位汇率换算·小组件",
    "description": "随心计算器——iPhone 和 iPad 上的实时表达式计算器。  输入任意表达式，结果即时更新，无需按等号。光标可在表达式中任意移动、编辑，预览立即调整。每次计算自动保存到可搜索的历史记录中，支持备注和重复使用。  核心功能  ▸ 实时预览——输入时结果同步显示 ▸ 表达式编辑——退格、插入、自由移动光标 ▸ 计算历史——搜索、置顶、复制、恢复任何记录 ▸ 单位换算——长度、质量、面积、体积、温度、时间 ▸ 参考汇率——多个数据源，自动切换备用 ▸ 桌面小组件——汇率和公式显示在主屏幕和锁屏  Pro 功能  ▸ 键盘工作室——重排按键、保存多种布局（紧凑/标准/科学） ▸ 主题工作室——1",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 48,
    "platform": "iPhone / iPad",
    "tags": [
      "公式编辑",
      "小组件"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a7/56/e8/a756e8ab-6644-5cf4-1c9d-ebda252d69e4/01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/74/6a/ca/746acaeb-881d-91f9-6958-7d5c61409976/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5f/c6/1d/5fc61d5a-7fdb-9001-6a49-30487b16a877/03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/7e/11/897e11e7-9fc3-61d5-ebce-65c20f6e559e/04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d1/64/18/d16418cb-0da3-4468-7f2f-cf2a42b312b2/05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9A%8F%E5%BF%83%E8%AE%A1%E7%AE%97%E5%99%A8-%E5%85%AC%E5%BC%8F%E7%BC%96%E8%BE%91-%E5%8D%95%E4%BD%8D%E6%B1%87%E7%8E%87%E6%8D%A2%E7%AE%97-%E5%B0%8F%E7%BB%84%E4%BB%B6/id6760956908?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0b/27/e8/0b27e8af-cfca-b16a-75c5-50071c540b8b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "锋 邹",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 280,
    "slug": "id1519987195",
    "name": "动态壁纸最美壁纸-手机动态主题壁纸 - wallpaper",
    "description": "将你的 iPhone 打造成专属个性作品，尽享强大的壁纸、动态壁纸、iMessage 壁纸和 Apple Watch 壁纸合集。无论你想为锁屏换上美感十足的壁纸，为主屏幕挑选精美背景，为聊天设置时尚的 iMessage 壁纸，还是搭配 Apple Watch 壁纸打造统一风格，这款应用都能帮助你轻松自定义每一块屏幕。  适合各种心情与风格的壁纸 • 探索海量壁纸与背景，涵盖各种风格，从简约优雅到大胆鲜艳、时尚潮流和艺术设计。 • 发现美学壁纸、可爱壁纸、深色壁纸、霓虹壁纸、季节主题壁纸、自然壁纸、抽象壁纸等丰富内容。 • 查找高质量壁纸，完美适配你的 iPhone，立即焕新锁屏和主屏幕。  让",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 1273,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4b/30/42/4b304263-dcc7-e5d1-0bcc-8349624242ce/2026-03-05_20.00.34.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1a/4b/95/1a4b952b-ae3e-62cb-0baf-e567e2b1578b/2026-03-05_20.02.31.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c8/c8/22/c8c82251-6623-3947-7f76-4d6cab0e1706/2026-03-05_19.59.37.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/90/79/78/90797814-5cbc-2a85-924e-a177f196c624/2025-01-29_16.39.06.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a1/b1/8d/a1b18d84-5e86-0d2b-e991-2e2d3913bc96/6.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8A%A8%E6%80%81%E5%A3%81%E7%BA%B8%E6%9C%80%E7%BE%8E%E5%A3%81%E7%BA%B8-%E6%89%8B%E6%9C%BA%E5%8A%A8%E6%80%81%E4%B8%BB%E9%A2%98%E5%A3%81%E7%BA%B8-wallpaper/id1519987195?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/82/f1/19/82f11926-5e0d-9c04-6f14-05dfe01d551d/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "FOMICHEV DENIS",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 281,
    "slug": "id524644568",
    "name": "壁纸大全 : 超高清手机主题墙纸大全",
    "description": "壁纸大全，个性化您的手机  【功能&特色】       - 每天更新，每天更新热门壁纸       - 精选壁纸，人工精选高清壁纸       - 分类列表，清晰的壁纸分类。包含：风景壁纸，文字壁纸，情感壁纸，城市建筑壁纸，植物壁纸，视觉壁纸，动物壁纸等       - 智能搜索，快速查找壁纸       - 主屏锁屏套图，主屏锁屏成套设置       - 情侣壁纸，爱的人一起设置       - 一键保存，高清图片快捷一键保存 更多功能，等你来体验...   适配iOS13，iOS14，iOS15，iOS16等   【会员订阅】 应用绝大部分图片和功能免费使用，小部分功能需要您订阅后才能使用",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 12089,
    "platform": "iPhone / iPad",
    "tags": [
      "壁纸大全",
      ":"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e4/29/98/e4299866-1b4f-53a4-13fa-94252ba0f290/f5d4605e-2269-42a1-972e-cfe72d08a07f_11.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/14/aa/4b/14aa4b40-3b37-ddb3-f365-37746d44de0c/72c9c796-32ad-4bc3-a0f8-2039059821c3_6.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/9d/3a/37/9d3a37ea-7c76-8575-cac1-f4ba16cd0d36/4cec8b7d-0f63-4ff4-a5e6-f0665f00d2f8_4.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/95/3f/b7/953fb7f5-71e9-1ad6-d25b-3bd25c6b70d0/846453f4-6487-4512-9e44-ab2287cb58de_1.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/37/8f/00/378f00ed-039b-3423-d25e-268650c8597b/1a6ea1fb-d917-403d-ad54-7996ee07ef0a_12.jpeg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A3%81%E7%BA%B8%E5%A4%A7%E5%85%A8-%E8%B6%85%E9%AB%98%E6%B8%85%E6%89%8B%E6%9C%BA%E4%B8%BB%E9%A2%98%E5%A2%99%E7%BA%B8%E5%A4%A7%E5%85%A8/id524644568?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a5/33/6a/a5336a0e-e196-1b88-2da9-7cbf6f44dab5/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "茹 贾",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 282,
    "slug": "id1398617857",
    "name": "每日壁纸-动态高清手机壁纸",
    "description": "每日壁纸 是一款简洁的壁纸应用。  -搜索：智能搜索，轻松搜索你的最爱 个性标签贴心推荐 -预览：左右划屏快速切换预览，享受全屏无死角视觉盛宴  【为你的设备制作整套壁纸】  不少人喜欢在多个设备上用同一套壁纸，通过 每日壁纸「选择适用设备」功能，你可以便捷制作不同尺寸的壁纸，将喜欢的壁纸轻松保存为多个版本，以便在 iPhone、iPad、Apple Watch 乃至 Mac 设备上使用。  【每一张图片都精挑细选】  我们始终认为「好看的图片，不等于好看的壁纸」。每日壁纸 内的图片均由人工精挑细选，没有算法、没有自动抓取，只为把真正好看的、适合设为壁纸的图片挑选出来给你。  每日壁纸 更多功",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 2756,
    "platform": "iPhone / iPad",
    "tags": [
      "每日壁纸"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ea/56/cc/ea56cc24-3ff5-521d-f7bd-c64da5375934/8e4e9f0b-e6dc-42b4-9e56-b108dc53d1a4_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/87/11/77/8711779e-328a-158a-1e26-91d2e01526da/57629fc9-60b5-4065-a0ea-d54890a86085_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f7/2b/18/f72b18d0-a871-202b-b3ca-947d66df50f6/cfdfb926-8024-4587-bcb1-81dd47518a09_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/af/29/0f/af290f39-358a-e540-535e-9c783639a828/dd842f47-75dd-4f03-8fcb-0e897461fd06_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/21/c6/0421c613-dd8f-b992-fcaf-9831293e9608/0dbe6eec-290f-4df8-b2e2-904081ca6b16_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%AF%8F%E6%97%A5%E5%A3%81%E7%BA%B8-%E5%8A%A8%E6%80%81%E9%AB%98%E6%B8%85%E6%89%8B%E6%9C%BA%E5%A3%81%E7%BA%B8/id1398617857?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1a/9f/92/1a9f922d-bf67-d5b7-8664-c914cbce8380/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Hangzhou boniu technology co. LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 283,
    "slug": "id6636481920",
    "name": "灵动键盘-主题皮肤斗图语音手机字体表情包输入法",
    "description": "灵动键盘：让表达从此不单调！ 这不只是一款键盘。更是一场个性表达的革命！将键盘变成你展现风格的舞台。不管是日常聊天、工作沟通、情侣告白、发朋友圈，都能为你提供独一无二的输入体验，让你的表达更加生动有趣！  【你的键盘，由你定义】 - 百变主题：告别单调，拥抱多彩！炫彩缤纷、梦幻特效、机械酷感、软萌可爱、宠物陪伴、极简质感....提供丰富键盘主题，定期更新，随心换肤，让你的键盘从不重样！ - DIY定制：键盘皮肤、按键样式、字体美化、按键特效、按键声音、背景特效，6大部件随心搭配，从颜色到图案，完全由你掌控。你的键盘输入法，独一无二，只属于你！  【恋爱话术 × 超多人设】 - 超多人设：选择你",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 26791,
    "platform": "iPhone / iPad",
    "tags": [
      "灵动键盘"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/91/03/03/910303cf-90a5-eb79-380a-e53f26f02ae3/20260626-151616.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/72/4f/e1/724fe123-cd68-06a0-d405-6e20fbce2821/1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3a/d3/e9/3ad3e964-d24c-25d0-dd7b-ac9c2d9c903e/_U753b_U677f_3-1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a3/0e/6b/a30e6bf8-52aa-1bcc-832b-b59d01e6513a/_U753b_U677f_7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/34/0b/2a/340b2a09-e166-b9b0-002e-120d3ae904c6/3.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%81%B5%E5%8A%A8%E9%94%AE%E7%9B%98-%E4%B8%BB%E9%A2%98%E7%9A%AE%E8%82%A4%E6%96%97%E5%9B%BE%E8%AF%AD%E9%9F%B3%E6%89%8B%E6%9C%BA%E5%AD%97%E4%BD%93%E8%A1%A8%E6%83%85%E5%8C%85%E8%BE%93%E5%85%A5%E6%B3%95/id6636481920?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3c/ba/b5/3cbab5fa-20e0-6919-833f-6152ec80493e/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "VALOR LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 284,
    "slug": "nfc-cool-tools-read-write",
    "name": "NFC.cool Tools Read & Write",
    "description": "读取和写入NFC标签、扫描和创建二维码、将文档数字化以及捕捉3D模型——这一切都集成在一款深受900多万用户信赖的应用中。  NFC 读取与写入 读取任何NFC标签，即可查看网页链接、Wi-Fi、联系人、位置、支付链接等内容。 使用 25 种消息类型（文本、联系人、Wi-Fi、位置、日历事件、iOS 快捷指令、FaceTime、短信、电子邮件、社交媒体、支付以及 Google 评论链接）创建您自己的标签，这些标签可打开应用、触发快捷指令，或连接到 WhatsApp、Instagram 和 Spotify 等服务。  NFC 工具： • 格式化、锁定、密码保护、分析和复制标签 • NTAG 42",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 1421,
    "platform": "iPhone / iPad",
    "tags": [
      "Read",
      "&"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/43/4d/de/434dde50-55ce-f1b2-9e76-2d17da95b328/01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/61/48/fe/6148feb5-61e9-fd65-57eb-39cd6556bc49/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/59/0d/c6/590dc63d-3409-b98e-edff-f11e2d847880/03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/34/57/c6/3457c642-4aed-3c9e-f82e-6d080b59e664/04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d8/fe/8d/d8fe8d02-540f-d01a-2aba-b387658649ec/05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/nfc-cool-tools-read-write/id1249686798?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d8/c8/1b/d8c81bcd-73b2-712e-6ec2-7f3602f664d2/NFC.cool_iOS26_Glass_Icon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Nicolo Stanciu",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 285,
    "slug": "id1500757052",
    "name": "快捷指令-好用便捷的捷径、快捷指令社区",
    "description": "[快捷指令]专注于发现和分享捷径、您可以在这里直接体验其他人分享的捷径、没有方便，只有更方便~~~~  [快捷指令]包含了 多种直接可以使用的捷径，可以完成众多独特的功能。并且还直接进行了模块化处理，包括“生活”、“社交”、“工具”、“视频”、“图片”、“娱乐”、“图书”。  每个捷径都有详细的操作指南，同时还提供了入门必看，有木有很贴心~~~~~  并且[快捷指令]创建了精美的主页~~~   零门槛，轻松使用，快来加入吧~~~",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 61350,
    "platform": "iPhone / iPad",
    "tags": [
      "快捷指令"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/70/68/d0/7068d040-5852-c87c-87d6-38548374a19f/e963b7fc-36a8-4973-a4c0-70560b487967_plus_01.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/66/34/81/663481c3-6c52-70c2-a931-6cce4f43c25f/f405906d-981c-4d4d-8a76-4b9243968a13_plus_02.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/fb/5c/fa/fb5cfae9-b7a0-aa69-34db-957a9f25da93/6b1070f4-212a-42a5-be11-b5cb11ab849b_plus_03.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4-%E5%A5%BD%E7%94%A8%E4%BE%BF%E6%8D%B7%E7%9A%84%E6%8D%B7%E5%BE%84-%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4%E7%A4%BE%E5%8C%BA/id1500757052?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/30/8d/19/308d19a4-2a0b-3404-c12f-1e29fc274f0b/AppIcon-1x_U007emarketing-0-6-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Big Time Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 286,
    "slug": "moonlight-mahjong-lite",
    "name": "Moonlight Mahjong Lite",
    "description": "Moonlight Mahjong is Mahjong Solitaire in virtual reality 3D, designed specifically for the iPhone and iPad. Intuitive touch control allows you to tilt and turn, zoom in and out to match tiles in 3D. Play “arcade style” with progressively difficult levels and high scores, or relax with one of the no",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 85,
    "platform": "iPhone / iPad",
    "tags": [
      "Lite"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/72/bf/ca/72bfca0f-8510-e7bc-6295-18dda2298a03/9bdaa99a-d88b-4e4f-8265-632aaa25df07_Full_5.5_U0022_1.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b8/fc/0d/b8fc0d85-7ec2-d15b-045d-9ff3c0a76527/89248280-d5f6-4a4e-a9e3-507b9a4eeee8_Full_5.5_U0022_2.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4e/2b/70/4e2b70c0-aeb7-e5cc-4ff4-5acc0dbeed24/bd1a399d-3e02-4a3f-a927-6971fe87f8b3_Full_5.5_U0022_3.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fb/a2/db/fba2dbdc-4a60-4d63-d7f1-4073c00e3132/4ca997c4-ca83-45ee-b9e5-0e54cb6f6a1c_Full_5.5_U0022_4.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/84/27/2d8427c7-65dd-f22f-343f-f58741f9881e/2c991a10-182f-44d1-b91f-3d77626c3e86_Full_5.5_U0022_5.jpeg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/moonlight-mahjong-lite/id285490012?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a6/a3/71/a6a37180-0556-fa12-0a4a-30309ef40bd3/AppIcon-0-0-1x_U007emarketing-0-4-85-220.png/512x512bb.jpg",
    "developer": "Michael Howard",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 287,
    "slug": "id6463200510",
    "name": "千莺云控",
    "description": "千莺云控是一款5G远程控制APP，用户可以使用手机操控场地中的设备，视频画面实时传输，可语音对讲。在APP中可以和朋友一起远程遥控挖掘机、装载机、翻斗车等工程车辆进行协作施工，用户可以远程驾驶工程车参与土方工程、河道清理工程、趣味寻宝等活动。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 152,
    "platform": "iPhone / iPad",
    "tags": [
      "千莺云控"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0e/07/27/0e0727a5-63a3-86bd-0a2e-55d15d206bb8/bd3f9fc3-d7af-4121-85d5-fd248868e363_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/65/9b/c6/659bc6c6-4103-a077-991c-d77d37331682/fcbf6ed1-3e52-4990-a6cd-a81e52675416_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c5/42/a1/c542a12b-6944-4231-5cee-c4ea083d85ee/5a7ba4c4-4ddd-4b07-b98d-dd63b14e26b3_5_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9a/4e/52/9a4e5256-5b32-273d-44e0-9f4297a7d8fc/bbfca49c-7b7b-4646-8f11-bc0a61965f4c_5_02.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8D%83%E8%8E%BA%E4%BA%91%E6%8E%A7/id6463200510?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c1/77/44/c1774401-3fc1-06c8-58c1-c339e3297367/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Qianying Technology Company Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 288,
    "slug": "id1549612542",
    "name": "飞蛋",
    "description": "飞蛋程序是一款以控制设备为主兼顾AI对话语音控制的蓝牙遥控器，包含的功能主要以下几点： 1.连接蓝牙设备进行控制。 2.控制分模式控制，加热控制。 3.具备远程控制的能力。 4.通过视频播放器的声音控制蓝牙设备。 5.AI智能控制设备",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "飞蛋"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7d/2a/e2/7d2ae216-a8eb-51c2-bbfb-52d4497faffe/iOS_U622a_U56fe1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ba/2d/7d/ba2d7d05-ab2d-5f45-cc05-f07e9ad78756/iOS_U622a_U56fe2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cd/5b/b4/cd5bb481-28ac-3457-5b14-7be414469c75/iOS_U622a_U56fe3.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%A3%9E%E8%9B%8B/id1549612542?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/82/09/4e/82094e5d-971b-6023-51a6-2252db61ba64/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Chengdu Lanchuang Wisdom Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 289,
    "slug": "raylink",
    "name": "RayLink远程控制",
    "description": "RayLink是一款专为视觉行业打造的真高清、超流畅远程控制软件，支持跨平台控制，它的诞生依托于公司多年对图形图像行业的服务经验以及实时云渲染、传输协议等多种技术的沉淀。RayLink远程控制软件适用于各类远程制作、远程办公、远程游戏、远程协助场景，它将轻松满足业内人士远程创作\\娱乐\\办公等诉求，为用户提供超清、稳定、安全、便捷的远程控制体验。  联系我们： 公众号：RayLink远程控制软件 Bilibili：RayLink远程控制软件",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 1039,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e5/f8/d9/e5f8d925-9d64-8fea-d16a-0c6dc55204fe/84dd9c1f-e54e-4da2-b7d2-4819be20916b__U5218_U6d77_U5c4f-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/49/87/e5/4987e573-324e-8d72-e34b-40f0b528213a/837efe66-b7c7-43c1-a1ae-3886c4391fbc__U5218_U6d77_U5c4f-1-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6f/b8/60/6fb860f1-df87-c649-4cef-d9665408e758/cb538130-28a7-4b7c-9243-872d1769bcf4__U5218_U6d77_U5c4f-1-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/51/af/e7/51afe7c7-d6c4-0e9a-fac6-3c4d78758ffe/6f56e60c-4a6b-45b0-bdda-0a0970268f95__U5218_U6d77_U5c4f-1-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/96/c5/7c/96c57c1f-a533-f8ae-bef5-6c5332c22724/9f00821a-d450-4640-8d53-fea43332785a__U5218_U6d77_U5c4f-1-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/raylink%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6/id6445812833?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8b/59/5a/8b595aa0-b7f5-6de8-4d26-1e3958556ae8/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Rayvision Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 290,
    "slug": "id1662441895",
    "name": "纵维立方：3D打印与模型服务",
    "description": "让 3D 打印，从工作室走向千家万户 从指尖操控到创意落地，我们用稳定高效的智能体验，连接每一位创作者的现在与未来。  远程智控，专业级打印不被束缚 ●跨场景发起打印任务，实时可视化监控进度，远程暂停 / 恢复 / 取消作业，精准调整核心参数 ●打印完成自动推送提醒，生成专业分析报告，为创客提供数据化优化依据 ●适配 Kobra S1C/Kobra 3/M7/Kobra 2 Pro/Plus/Max/M5/M3 Premium/Photon P1/Kobra X/Kobra S1 Max机型，确保每一台设备都能充分发挥性能  云端协同，释放创作空间 免费提供专属云存储空间，安全备份与管理打印文",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.7,
    "reviewCount": 43,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bf/61/80/bf618077-28dc-87b2-920d-5093489f9ca1/ios1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/30/6c/0c/306c0cfd-a793-3917-0b2c-ab10b27462e8/ios2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a4/b2/0e/a4b20ecf-2327-36f8-5035-b161d5e033fc/ios3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a2/f3/45/a2f345bc-0e01-a43d-c012-da6db88beb74/ios4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/40/7f/8a/407f8a66-00c6-5fc7-e819-d069af65e142/ios5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BA%B5%E7%BB%B4%E7%AB%8B%E6%96%B9-3d%E6%89%93%E5%8D%B0%E4%B8%8E%E6%A8%A1%E5%9E%8B%E6%9C%8D%E5%8A%A1/id1662441895?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f8/10/05/f81005c8-afc5-0247-4c3e-68a4188e2226/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Anycubic Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 291,
    "slug": "dsearch-adhd",
    "name": "DSearch - ADHD、直达搜索、防沉迷、搜索效率工具",
    "description": "一键直达搜索，告别信息流干扰  DSearch搜索派是一款革命性的防沉迷跨应用搜索工具，专为现代人的注意力保护而设计。通过智能URL Scheme技术，让您直接跳转到目标应用的搜索结果页面，彻底避免被首页信息流分散注意力。  一键直达：输入关键词选择应用，直接跳转搜索结果 绕过首页：避免被推荐内容、广告、信息流干扰 支持46+热门应用：淘宝、京东、微博、小红书、抖音、B站、知乎、豆瓣、X、Instagram、X、Youtube等 支持58+热门网站：Google、Bing、Wikipedia、Unsplash、500px、Behance等  智能防沉迷提醒: 个性化提醒：5分钟/10分钟定时提",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 24,
    "platform": "iPhone / iPad",
    "tags": [
      "效率",
      "工具",
      "生产力"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/aa/04/1f/aa041f17-7f67-9b09-58fe-17ffe00189f6/iPhone_-__U7b80_U4f53_-__01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2e/68/06/2e680647-36c0-d749-4d09-80630d12fe0a/iPhone_-__U7b80_U4f53_-__02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fd/8b/09/fd8b0985-d02b-e6df-b6df-af092d0c2986/iPhone_-__U7b80_U4f53_-__04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1e/d4/97/1ed49709-eb69-d9d3-6a79-c337ad72dfde/iPhone_-__U7b80_U4f53_-__03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5d/39/c5/5d39c5dd-3041-6c34-ee53-1716862fa94a/iPhone_-__U7b80_U4f53_-__05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/dsearch-adhd-%E7%9B%B4%E8%BE%BE%E6%90%9C%E7%B4%A2-%E9%98%B2%E6%B2%89%E8%BF%B7-%E6%90%9C%E7%B4%A2%E6%95%88%E7%8E%87%E5%B7%A5%E5%85%B7/id6746525636?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d5/ca/2b/d5ca2b95-0c71-2ce7-20f6-1da68b805bc3/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Zebin Huang",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 292,
    "slug": "guga",
    "name": "GUGA-超级白板：全能手写笔记工具",
    "description": "GUGA是您在iPad上实现无纸化学习的绝佳工具，支持几乎所有格式的文件和附件的阅读和学习（例如，PDF，EPUB，PPT，WORD，Keynote，Pages，视频，音频，图片，网页等文件和资料）。「笔记本」、「无限白板」、「卡片与闪卡」，是GUGA最主要的三大功能。 除了三个主要功能，GUGA还为用户提供了一个分享学习资料的社区-SharePlace；以及，提供跨设备发送资料和记录信息的 “灵感速记”功能；以及，GUGA还为提供了超多快捷键，方便你连接键盘鼠标后使用。  • 在GUGA里，笔记本是最普遍的学习资料和最基础的学习场景，它支持市面上手写笔记软件&PDF阅读器软件的所有功能。 G",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 9363,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷",
      "GUGA"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/96/d8/2b/96d82bf1-6a97-b198-01eb-821a11192791/CHN.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/guga-%E8%B6%85%E7%BA%A7%E7%99%BD%E6%9D%BF-%E5%85%A8%E8%83%BD%E6%89%8B%E5%86%99%E7%AC%94%E8%AE%B0%E5%B7%A5%E5%85%B7/id1619055819?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/45/ac/ff/45acff6c-0d96-bc28-b4fe-f0f54f9572e6/AppIcon-0-0-1x_U007epad-0-11-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "GutenbergGalaxy Technology Co.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 293,
    "slug": "documents",
    "name": "Documents: 文件管理器、办公软件、转换器、解压器",
    "description": "■ 在 70 多个国家和地区被评为 App Store 编辑选荐应用 ■ “它是文件管理的「瑞士军刀」。”— 少数派  ■ ”浑然天成的界面设计让 App 得心应手。” — iApps   ■ “该应用会让您变得更加有条不紊。”— The Verge  iPhone、iPad 超级 App。Readdle 开发的 Documents 犹如您的文档管理中枢，文档、音乐、视频、书籍都能存储其中，您在 iPhone/iPad 上还能轻松阅读、聆听、下载、批注文件。    Documents 系适用于 iOS 设备的多功能文档管理应用，它集文档查看、PDF 阅读、“稍后阅读”、音视频播放、网盘整合等诸",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 89892,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/22/74/d9/2274d9dc-a1d7-2748-ece4-3568a7ddde62/13dd38f0-d0b4-4f85-9eed-6cf87799df04_RED_Artwork_01.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/24/8e/4f/248e4f77-abb0-aef9-9c47-9a61b2f4d32b/12562256-6ccf-4f9a-90be-df29644d3a20_RED_Artwork_02.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c8/52/c7/c852c75f-f4ec-6c9c-5850-b926d74ceb56/14aaa217-83fc-474d-b1dd-dde0baf82148_RED_Artwork_03.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2f/29/ff/2f29ffed-92b8-a810-81d9-08639a348fcb/6c8ff5a2-56b8-4973-a9d3-f191d650b279_RED_Artwork_04.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/af/59/ac/af59ac45-8101-746f-7c69-af42ab425004/6a2507fb-280b-40a8-b540-282b9beda855_RED_Artwork_05.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/documents-%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86%E5%99%A8-%E5%8A%9E%E5%85%AC%E8%BD%AF%E4%BB%B6-%E8%BD%AC%E6%8D%A2%E5%99%A8-%E8%A7%A3%E5%8E%8B%E5%99%A8/id364901807?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/54/00/7c/54007cda-d389-f121-acc9-31bb55782579/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-0-0-85-220.png/512x512bb.jpg",
    "developer": "Readdle Technologies Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 294,
    "slug": "id6636481603",
    "name": "咔Cam相机-单反大光圈&专业摄影摄像机",
    "description": "总觉得手机拍不出理想效果？画质平庸、参数受限、无法掌控细节？ 咔Cam – 专业摄像摄影机，让你的 iPhone 秒变专业拍摄设备。全面掌控画面参数，轻松实现电影级质感。  【专业摄像机】 • 支持 4K 视频拍摄（最高 60 FPS ） • 支持 1080p 视频拍摄（最高 240 FPS） • 手动控制曝光、快门、感光度、白平衡、对焦和变焦等多种参数  【相机专业模式】 • 多重滤镜模式 • 网格、参考线、水平仪、水平翻转、倒置、垂直翻转 • 曝光 • 镜像自拍模式 • 手动控制： 快门速度 / 感光度 对焦点 • 对焦音效 • 预设的白平衡 • 白平衡使用灰板校准 • 2级防抖功能 • ",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 35899,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f5/6f/5f/f56f5f7c-cc07-e572-396e-ba9cba2b9825/20250717-172908.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/79/8e/31/798e3153-bed6-6194-87f4-4567c8a9c53c/20250626-103054.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ac/a7/4a/aca74aa8-2fa6-e27b-a64f-4d612b60febf/_U753b_U677f_5.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/43/d1/0b/43d10b75-a844-d0f8-88a9-a308725ce9aa/_U753b_U677f_3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a8/45/68/a845686c-2979-1da2-d71c-72eb4044fd85/_U753b_U677f_4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%92%94cam%E7%9B%B8%E6%9C%BA-%E5%8D%95%E5%8F%8D%E5%A4%A7%E5%85%89%E5%9C%88-%E4%B8%93%E4%B8%9A%E6%91%84%E5%BD%B1%E6%91%84%E5%83%8F%E6%9C%BA/id6636481603?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b5/5e/98/b55e9883-53d1-0fa7-004e-54ad5baad2fc/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "VALOR LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 295,
    "slug": "instasize-ai",
    "name": "InstaSize AI图片编辑照片拼图修图软件图片处理",
    "description": "Instasize 是专为创意人士打造的图片和视频编辑应用。我们的高级照片滤镜、独特边框、拼图功能、美颜和调整工具将帮助你轻松 P 出靓图。  与 #Instasize 分享你的照片、视频，还有机会登上我们的动态哦！  免费图片编辑器 用我们的免费图片编辑器一键美化图片。利用对比度、曝光度、饱和度、清晰度等工具提升照片的视觉效果。使用裁剪工具调整图片尺寸，获得适合 Instagram、TikTok 和 Snapchat 等社交媒体平台的完美图片尺寸。  免费视频编辑器 有了我们的专业视频滤镜和效果，毫不费力就能做出吸睛视频并随时共享。轻松将视频裁剪为适合 Instagram Stories、T",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 81323,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9f/85/4d/9f854d73-d9e2-0d0b-c2fa-f17e72ee279b/b60fdc1e-b1d1-4ec7-a07f-ee8fee58e392_2_Filters_Default.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e7/3a/16/e73a1668-9659-90dc-b52a-3ac744853654/92e83dc9-a686-469d-bb15-55c43a3713ea_4_Resize_Default.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f6/fb/ab/f6fbabe2-0997-3b14-bea1-3c58e8cecffa/8c441873-9072-4bb0-9e75-e51a74a325ab_7_Editing_Tools_Default.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f0/f2/f4/f0f2f4f3-35c5-3f4f-648a-73bd4e5627c4/c3bd4dc5-ea9d-4bf8-89c8-f3172caa583d_5_Overlays_Default.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c6/db/00/c6db0051-f1e9-120d-4619-a518be3ba5b7/a919f851-ed41-4dbe-82ff-28db7abb14c7_1_Videos_Default.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/instasize-ai%E5%9B%BE%E7%89%87%E7%BC%96%E8%BE%91%E7%85%A7%E7%89%87%E6%8B%BC%E5%9B%BE%E4%BF%AE%E5%9B%BE%E8%BD%AF%E4%BB%B6%E5%9B%BE%E7%89%87%E5%A4%84%E7%90%86/id576649830?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1b/42/d1/1b42d120-a4c6-43aa-4ee1-498ab9778020/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Instasize Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 296,
    "slug": "id1601581036",
    "name": "消除笔-视频橡皮擦,图片编辑,照片视频p图修图,一键改图",
    "description": "消除笔可以帮你去除杂乱的背景，乱入的人和物等，还可以进行视频尺寸裁剪、时长裁剪。是你的必不可少修图神器。  【主要功能】 - AI消除：擦除路人、多余物品、遮挡、弹幕特效、马赛克等，画面瞬间清洁 - 爆款视频复刻： 刷到好视频？我们助你秒级复刻同款大片。一键复刻全网爆款商品视频，同样的流量密码，不一样的精彩，让你订单瞬间爆表。 - 文生视频： 仅需输入一句话，AI 还你一段高清大片。想象力即生产力，文字秒变视频，创作从未如此简单。 - 商品抠图：精准识别商品轮廓，一键去除复杂背景，不管是小饰品还是大件家具，都能轻松实现商品主体单独呈现，为电商商品展示图制作提供便利。 - 商品视频：上传图片，让",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 8666,
    "platform": "iPhone / iPad",
    "tags": [
      "消除笔"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5b/91/c6/5b91c65c-3425-8fb5-0b74-d2c529ef9290/dbe1b44c-d95f-4bc7-b1ea-c9916760943b_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/22/6b/39/226b39a1-db52-8a6a-3a85-845783518afc/4c5a7422-0dd1-4968-95e9-cb2372b86889_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/74/4b/f8/744bf83e-95d3-7b5b-c8da-3d5d06ed4db8/8033130a-38fd-4f7e-8485-023e36b0e270_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ab/91/0d/ab910d75-00bb-908c-094d-a335dd1c7fe3/61c8fda7-0a0d-4352-9573-26ab5fe780e5_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ab/ee/dc/abeedce0-6454-d06a-127b-e6321cca18fd/dac1bdf2-1868-4da5-bd4f-652170d8319a_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B6%88%E9%99%A4%E7%AC%94-%E8%A7%86%E9%A2%91%E6%A9%A1%E7%9A%AE%E6%93%A6-%E5%9B%BE%E7%89%87%E7%BC%96%E8%BE%91-%E7%85%A7%E7%89%87%E8%A7%86%E9%A2%91p%E5%9B%BE%E4%BF%AE%E5%9B%BE-%E4%B8%80%E9%94%AE%E6%94%B9%E5%9B%BE/id1601581036?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a9/4d/77/a94d77f4-4555-5dc4-a201-a95ae6c00d8c/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "LINKIS LABS PTE. LTD.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 297,
    "slug": "id440948110",
    "name": "快手",
    "description": "「有趣视频，一看就上瘾」 好看的、好玩的、好笑的短视频，都在这。  「一起同框，越玩越有戏」 随时随地多人同框，搭戏模仿，有趣更有戏。  「互动直播，有你更出众」 随时随地侃大山，好看的小哥哥小姐姐都爱玩的直播在这里。  「支持原创，潇洒做自己」 脑洞大，才艺多，有绝活，给你大舞台。  「美颜滤镜，拍出你的美」 30款美颜滤镜，上百种魔法表情；要萌要酷随你变，怎么变都好看。  自动续费订阅说明  1.--订阅服务： 快手超粉团连续包月  2.--订阅价格： 金粉团：连续包月29.9元/月 钻粉团：连续包月69.9元/月  3.--付款：\u000b确认购买后，您的iTunes账户将被收取费用，订阅将会自",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 16961347,
    "platform": "iPhone / iPad",
    "tags": [
      "快手"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/21/08/8c/21088cf4-7f9b-715b-fbad-7e9ebcd25933/04b75b10-e6dc-46b1-9d95-3ddb36680211__U4e3b_U7ad9-_U6d88_U8d391242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/17/36/0c/17360cd4-04e3-7093-9ac9-1e723f0f55c8/01fb5f8f-ed67-449f-9622-6a45e2fa0c6c__U4e3b_U7ad9-_U76f4_U64ad1242_2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2c/3e/02/2c3e02cb-0bf2-8d2a-d16a-425ef64bf33b/8f2d9b93-14a8-420d-8ffe-8f0628cba5ff__U4e3b_U7ad9-_U7279_U65481242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/32/fa/1232faa9-a8fa-454e-aaed-0f076aaf0ae3/2a287619-c188-4621-9c34-292920c36aba__U4e3b_U7ad9-_U540c_U57ce1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0e/d3/67/0ed367a2-6c5f-33e9-1f4d-de43494cc591/915c66a5-c43a-41a5-a8c3-c653c085bed7__U4e3b_U7ad9-_U70ed_U699c1242x2208.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%AB%E6%89%8B/id440948110?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f8/76/95/f876956b-ef04-8183-1b8c-c21bf6dbebf2/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Beijing Kwai Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 298,
    "slug": "ai-ai",
    "name": "AI手机版-AI绘画与设计",
    "description": "AI绘图是一款集AI绘画、AI品牌Logo、文生图于一体的APP，随时随地开启你的灵感创作  【AI绘画】 AI绘图设计，随时随地开启你的灵感创作  【AI品牌logo图形】 AI为你生成精美设计  【专业矢量图形输出】 可以下载SVG格式的文件  【AI营销文案生成】 生成品牌名、品牌营销文案   APP提供以下订阅方式:  连续包周(每周自动续费，可随时关闭) 。 订阅说明: 1.订阅费用将会在确认购买之后收取，并且费用将从iTunes中自动扣除。  2.如果想要取消订阅，请在VIP时间到期前取消，否则订阅将会以原套餐中价格自动续费。  3.续订费用将会在您选择的VIP期限到期前自动扣除，",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 9,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ee/df/0e/eedf0e54-0e4c-7938-d933-bef1c954529f/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d1/29/84/d1298433-dfa8-5eb3-0d88-55b4795caf04/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/68/34/23/6834239e-6c8b-77c0-09e5-b5105892a0ca/3.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/ai%E6%89%8B%E6%9C%BA%E7%89%88-ai%E7%BB%98%E7%94%BB%E4%B8%8E%E8%AE%BE%E8%AE%A1/id6776689241?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fd/65/50/fd6550e4-269b-c2f5-2b55-86e0e3b57d48/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "巧云 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 299,
    "slug": "id1545725960",
    "name": "熊猫绘画",
    "description": "熊猫绘画是一款面向数字艺术创作者开发的绘画和动画制作软件 拥有多种仿生画笔，可以模拟真实手绘效果，同时支持自定义笔刷。  高级图层功能，和多样可用滤镜，助你增强作品表现力。   【高仿生绘画体验】 -GPU加速的高性能绘图引擎 -多种高仿真画笔，模拟真实手绘效果 -导入导出自定义画笔，随心定制个人笔刷 -无限的撤销与重做 -绘画过程记录和回放，便于分享回顾创作思路  【高级图层功能】 -自动匹配最优图层数，超多图层满足不同尺寸创作需求 -创建剪切蒙版，对原图层进行无损修改 -色散、浮雕、油画、高斯模糊等多样可选滤镜，增强画面质感表现力 -自由、扭曲、标准变形工具快捷丰富画面表现 -画布图像随时",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 8096,
    "platform": "iPhone / iPad",
    "tags": [
      "熊猫绘画"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/34/c7/a0/34c7a039-4be4-322a-4182-a02aa2aead64/69a3a9b9-c7eb-46b1-b6b1-664b90e31521_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/75/5e/04/755e0406-51cd-141b-3aa8-ffaf3a04391c/9c788983-d23f-4925-b86b-34402eea0ca0_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/32/56/31/32563169-9f42-3d1d-f984-2201efba2fb4/c0bbfb64-0545-4fc6-85e2-fde14873aeda_3.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%86%8A%E7%8C%AB%E7%BB%98%E7%94%BB/id1545725960?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e2/22/74/e22274d5-6be9-29b4-339d-9ca2318d3421/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.jpeg/512x512bb.jpg",
    "developer": "Hangzhou Mojing Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 300,
    "slug": "id1625818656",
    "name": "小画板 - 画画软件",
    "description": "小画板是一款简笔画绘图板和画画软件，给你有趣的绘画体验。  小画板设计精炼，操作简单，就算是没有基础的初学者也可以充分发挥创造力！  应用内提供了不同分类的简笔画素材，帮助你快速入门画画。  作为一款为ipad打造的画图软件，小画板内置多种画笔、超多图层，配合App Pencil体验更佳！  确认购买时会从您的 Apple ID 帐户扣款。除非您在当前订阅期结束前至少 24 小时取消订阅，否则订阅会自动续订。系统会在当前订阅期结束前 24 小时内，从您的帐户扣除续订费用。试用期内如不取消订阅，未使用的试用时长在购买订阅之后将会自动作废。完成购买后，您可以前往 App Store 的帐户设置来管",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 6349,
    "platform": "iPhone / iPad",
    "tags": [
      "小画板",
      "画画软件"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/06/36/56/063656f1-bfae-17c5-ceb6-b7361627a34a/942a326d-7d55-4e52-ad5d-0c0e07881108_iphone5.5-1.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/b4/4f/c6/b44fc635-5eb0-a50f-0153-34924ed8bdc8/6db5d574-8ea3-477c-a310-b4e6c4814ed3_iphone5.5-2.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/54/a7/61/54a7618c-2bac-0bc0-bafd-d4b0f67e3a6f/ec23adc7-fba7-4d6a-98ba-5bd8d71af877_iphone5.5-3.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E7%94%BB%E6%9D%BF-%E7%94%BB%E7%94%BB%E8%BD%AF%E4%BB%B6/id1625818656?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/22/70/72/227072dd-d3d4-86d4-8278-6d2f7b354730/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "列峰 胡",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 301,
    "slug": "id540679302",
    "name": "每日瑜伽-专业的瑜伽普拉提健身塑形APP",
    "description": "【国际瑜伽日-App Store官方推荐的瑜伽App】  【NO.1新功能】自动生成定制化瑜伽训练计划，您只需输入以往健身习惯及关注的身材问题，即可获得为您量身打造的瑜伽健身计划！  「每日瑜伽」官方App，专注瑜伽教学9年！数千万用户的共同选择，在这里从零开始练瑜伽，也可以得到海外瑜伽教练指导进阶训练！从现在开始每日瑜伽，开启健康生活~  ------App Store 推荐记录------------- 【App Store 首页 国际瑜伽日App推荐《想练瑜伽，该从哪里开始？》】 【App Store 首页《告别失眠，“美梦”成真》专题推荐】 【App Store 首页《早起来锻炼》专题",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 523780,
    "platform": "iPhone / iPad",
    "tags": [
      "每日瑜伽"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/05/33/0a/05330a47-39ba-7ce5-e9f1-3a39f06702c8/ba28e3d5-6213-4384-b718-e1b2da745a12_1242-2208-2__U62f7_U8d1d.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cd/96/0e/cd960ef9-0006-8587-be90-f2f9964e42bb/f9b9fddf-2722-45e4-8759-c34b8d739f2a_1242-2208-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/40/82/16/4082161b-bcb4-0d17-512a-961b6d77ec37/faf2c810-1407-4910-ad13-70b5f98fa40a_1242-2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/24/9f/d1/249fd112-b990-be74-a55f-8fe67ba3f83a/80c44e5c-4154-44ec-8a68-0d6635bd1108_1242-2208-6-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3b/7c/ef/3b7cefd0-ab71-b52e-2479-51b23f190649/038d70c6-6b23-46d6-bae2-c5227f0246f7_1242-2208-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%AF%8F%E6%97%A5%E7%91%9C%E4%BC%BD-%E4%B8%93%E4%B8%9A%E7%9A%84%E7%91%9C%E4%BC%BD%E6%99%AE%E6%8B%89%E6%8F%90%E5%81%A5%E8%BA%AB%E5%A1%91%E5%BD%A2app/id540679302?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/77/20/5f/77205f27-5ebc-502d-ca67-b5d7a3cda2cc/AppIcon-0-0-1x_U007epad-0-11-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Daily Yoga Culture Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 302,
    "slug": "id1141604975",
    "name": "8分钟健身-胸肌、腹肌锻炼教程",
    "description": "【最全8分钟健身高清视频教程】  详细介绍健身中的各个基础动作及相关联的肌肉 8分钟胸肌、腹肌锻炼，三个阶段不断进阶！ 腹肌撕裂者，初级、中级、高级阶段训练 Focus T25三阶段训练  赶紧来体验吧！",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 94915,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/be/31/e1/be31e1d9-b05d-6e52-c80a-2bfe90d6ee65/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/95/16/94/951694ec-b432-75f9-05ae-0b802801ae7e/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/3c/bf/01/3cbf016f-e9d2-8777-5715-25ceb25df634/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/37/33/94/373394e7-086e-4074-f1ce-60c336e705e5/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/63/20/3f/63203f13-b512-38f2-1cd3-845735409633/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/8%E5%88%86%E9%92%9F%E5%81%A5%E8%BA%AB-%E8%83%B8%E8%82%8C-%E8%85%B9%E8%82%8C%E9%94%BB%E7%82%BC%E6%95%99%E7%A8%8B/id1141604975?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8b/c9/41/8bc941ee-47cc-d37a-5aec-5ca9833a054d/AppIcon-1x_U007emarketing-0-11-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "俊东 谭",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 303,
    "slug": "id1600481932",
    "name": "开练-健身记录与专业训练计划",
    "description": "“相信积累的力量，相信进步有迹可循，相信每一次训练，每一组动作，每一块铁，都是你蜕变的基石。——献给终身训练的你”  【专属计划】 不知道怎么开始练？没时间练？定制专属于你的训练计划，科学健身不走弯路。 【部位强化】 课程内容丰富多样！无论是初学者还是健身达人，在这里都可以找到适合自己的课程。 【300+动作库】 300+常见健身房、哑铃、徒手训练动作，覆盖各种健身器材，持续更新扩展，支持自定义动作。 【3D演示+语音讲解】 每个动作都有3D动作视频演示，再结合系统化讲解，帮助你科学有效的健身，一站式掌握健身动作。 【健身饮食】 海量食物数据库，量身定制食谱，帮助记录体重、围度等多维数据变化，",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 6425,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "开练"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d5/72/a4/d572a44a-85a4-173c-6857-1e3c9cf5ff51/e1da7695-3527-475a-8fd6-2297fd499b3a_04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8f/fa/b7/8ffab70a-c7f9-568f-8a7b-415c73312fb3/6dbfbaab-9901-43c2-9437-9fb262c9ec47_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2c/97/52/2c9752b4-4f56-099a-0a7b-c646d3f71486/834973a0-8cc2-4ed4-8ff1-a72c0a9a12c7_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/99/fd/55/99fd5508-260b-e775-f604-dd8da1aadc70/27f4d131-ecbc-43fb-8d32-55c778a695d5_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/92/e1/f1/92e1f1ae-d331-5f74-e5b1-3b6a1bad3948/977f86f1-d54b-4c09-985e-839d580e6dc1_05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BC%80%E7%BB%83-%E5%81%A5%E8%BA%AB%E8%AE%B0%E5%BD%95%E4%B8%8E%E4%B8%93%E4%B8%9A%E8%AE%AD%E7%BB%83%E8%AE%A1%E5%88%92/id1600481932?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/af/91/7e/af917e1e-4652-ce49-f7aa-0b9b02511f5e/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Chongqing Yuanlue Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 304,
    "slug": "id1273595032",
    "name": "小新日记 - 加密日记本·笔记本",
    "description": "简约是舍弃，更是收获；真正的简约不仅让我们返璞归真，更让我们感悟包容；你的心是造就了简约，还是包容了世界，它！又将去向何方？世界无界，心容则容。  ——功能特性—— 【图文记录】图文记录,日记内容更生动丰富。 【时间轴】时间轴形式展示您记录下的点点滴滴。 【密码锁】Touch ID和隐私密码保护您的私密记录，杜绝泄露。 【iCloud自动备份】数据自动备份,不丢失。 【iCloud自动同步】数据自动同步,在多设备数据同步,无差别体验。 【PDF导出】一键生成长图PDF文件,随时导出,打印成册,。 【背景图】修改日记首页背景图,带来不同的心情。 【日历】日历模式,精确定位查看旧日记,以及补写日记",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 239,
    "platform": "iPhone / iPad",
    "tags": [
      "小新日记",
      "笔记本"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/de/ea/73/deea7349-270d-40b8-3565-c3212a7adbde/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/98/55/ec/9855ec4a-1d49-0f94-9701-00e176ed3415/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/39/e6/78/39e6781c-5cc0-5a48-062e-299d930699f1/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/05/29/e8/0529e845-2ea6-2ae5-3e42-72e1737176b1/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/1a/d4/1e/1ad41e9c-6e85-9f7c-fdd4-ded5d9e79cde/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E6%96%B0%E6%97%A5%E8%AE%B0-%E5%8A%A0%E5%AF%86%E6%97%A5%E8%AE%B0%E6%9C%AC-%E7%AC%94%E8%AE%B0%E6%9C%AC/id1273595032?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/ab/03/ad/ab03ad41-b91c-2dfa-a5b5-cfbbf7e298ce/AppIcon-1x_U007emarketing-85-220-6.png/512x512bb.jpg",
    "developer": "素琼 曹",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 305,
    "slug": "id1568936702",
    "name": "极简日记 - 时间轴日记·记录生活",
    "description": "极简日记是一款专注记录生活点滴的时间轴日记本 App。  用最简单的方式记录生活、心情和灵感，让每一个瞬间都不会被遗忘。  无论是今天发生的小事、听到的一首歌、看过的一部电影，还是旅行、读书、健身和生活中的点点滴滴，都可以轻松记录在时间轴上。   核心功能  【时间轴日记】 所有记录按时间顺序排列，清晰展现一天发生的每个瞬间。  【极简设计】 没有复杂功能，没有干扰界面，打开就能写。  【标签整理】 旅行、读书、电影、健身、生活等内容可以通过标签分类查看。  【快速切换日期】 拖动即可切换日期，轻松回顾过去。  【私密记录】 属于你的个人空间，安心记录生活与心情。   记录你的生活  你不需要",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 942,
    "platform": "iPhone / iPad",
    "tags": [
      "生活",
      "日常",
      "实用",
      "极简日记",
      "记录生活"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/21/15/8e/21158e57-0a49-d002-1dc7-0633ea177597/screen_1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/46/e2/f8/46e2f8c3-8f6b-62fe-a210-88354a749b61/screen_2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/22/d2/32/22d2320e-4e51-23fc-23f0-271dc5f9f482/screen_3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/87/a2/7b/87a27b75-874f-f3b0-b793-25ca5e28b9e2/screen_4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e2/17/96/e2179635-c5f7-7cd9-6e3e-8098d06dd2c6/screen_5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9E%81%E7%AE%80%E6%97%A5%E8%AE%B0-%E6%97%B6%E9%97%B4%E8%BD%B4%E6%97%A5%E8%AE%B0-%E8%AE%B0%E5%BD%95%E7%94%9F%E6%B4%BB/id1568936702?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3c/27/76/3c277680-8264-6f83-0484-850bd87bd733/md-glass-icon-0-0-1x_U007epad-0-0-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Chaoyang Minimal Software Studio",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 306,
    "slug": "id1623726324",
    "name": "轻记-备忘记录笔记、日记便签和清单待办",
    "description": "记录本该是件轻松、便捷、美好的事情，不要让记录工具限制了记录的欲望与效率。  让碎片信息碰撞，激发出新的灵感、智慧与感悟！  ——轻记录，大用途。   荣获Apple App Store 「月度最佳」，华为应用商店「每日精选」&「10个记录向宝藏App」  ---  轻快记录  【 1 秒记录】摒除复杂的功能与页面设计，以卡片方式记录，无需考虑记录内容的结构、归类，即可将碎片化信息轻松、随手记下。闪现的灵感、每日轻日记、随笔摘抄、甚至备忘录……轻轻一点，随想随记，随心所欲。   【形式丰富】不止记录文本与图片，更可直接录入语音，OCR快速识别文本，多样化的记录方式，适用于多重记录场景，令记录更",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.5,
    "reviewCount": 146,
    "platform": "iPhone / iPad",
    "tags": [
      "轻记"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/a1/f1/7d/a1f17d23-793a-cd22-81ae-ac81a4bfc3a0/d1f28b3a-c702-4474-b185-0d8e2ee9b8d0_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/31/d2/39/31d239cc-8108-9cdc-6270-1bf7e2a2dbbb/28a00b72-ed44-453c-b88d-b6aab60245bd_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/15/1d/da/151dda16-5fd3-ea59-5345-adb14c178206/6b778323-8d2d-4b3d-8542-07d3fe878e99_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/e7/ba/51/e7ba514c-e83f-6dea-8afa-e8b2326f8bdf/26e6456c-042b-4451-8189-2ed291fa4efa_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/76/a4/b1/76a4b18a-be8a-e3b5-3ff6-09097b87930a/f122890c-388b-4535-87d1-eab3918e6b9f_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BD%BB%E8%AE%B0-%E5%A4%87%E5%BF%98%E8%AE%B0%E5%BD%95%E7%AC%94%E8%AE%B0-%E6%97%A5%E8%AE%B0%E4%BE%BF%E7%AD%BE%E5%92%8C%E6%B8%85%E5%8D%95%E5%BE%85%E5%8A%9E/id1623726324?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/0a/d0/0a/0ad00a60-0b3c-682c-b886-bbd46231bccd/AppIcon-0-0-1x_U007emarketing-0-7-0-P3-85-220.png/512x512bb.jpg",
    "developer": "Beijing Yinxiang Biji Technologies Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 307,
    "slug": "id483323919",
    "name": "红板报",
    "description": "现象级信息聚合类app。 LIFE ARTIST的资讯指南。 跟随前沿思想、分享美学创造、碰撞多元观点。 一本专为信息繁冗时代而准备的「极简读物」。  很高兴荣获这些奖项： 苹果App store 「新闻类编辑推荐」，Vivo 「极光奖」，OPPO 「至美奖」，HUAWEI 「最美应用」，小米「金米奖」，豌豆荚设计奖  -「深度」为您精选科技商业大公司资讯等深度好文 -「右脑特刊」离有聊更近，离无聊更远  --------来自用户的评价-------- @ henryshxh：在当前市面上新闻类客户端里此App确实不错，给人感觉有较高层次，内容广泛不失有涵文化底蕴，而不纯含娱乐性，阅读后有种吸",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 52266,
    "platform": "iPhone / iPad",
    "tags": [
      "红板报"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a4/b9/c7/a4b9c716-de69-8140-4db8-f562cea061f4/6963ac72-fabc-4d45-af99-0f221dc922ec_0x0ss__U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2e/d9/bb/2ed9bb8e-2667-9fc6-56d2-82bb65c2ed2b/1066c234-f24e-427e-9001-6cceb78166c8_5-03.5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/18/f9/31/18f9318e-731a-ffd8-eced-64d4454236ea/7cd3bd16-ab78-4181-b1c1-983e95ae92bf_5-02.5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BA%A2%E6%9D%BF%E6%8A%A5/id483323919?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b8/bb/d4/b8bbd41b-b685-fd06-fc9f-15603192c451/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Flipboard China Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 308,
    "slug": "id954673234",
    "name": "中国青年报-官方APP",
    "description": "从新闻纸到新闻客户端，中国青年报是中国主要新闻媒体之一，是众多重大新闻的原发平台，以独家报道、独到观点著称。1951年以来，它一直是观察中国的一扇窗户，许多作品入选了各类教科书，成为历史底稿。中国青年报客户端集资讯、学习、服务功能于一体，是信息过载时代的一个必备终端。 1、精品化：专业编辑为用户精选当日优质必读内容。重大事件第一时间推送快讯，并迅速形成专题，延展深度和广度，提供有态度的新闻。20个以上专业频道，每日上新各领域优质图文和视频，供用户订阅。 2、视频化：聚合“青蜂侠”短视频、“我看见”长视频、“中青抖音”小视频等头部视频品牌，新闻报道全面视频化，并向“中青号”用户提供视频制作工具，",
    "category": "News",
    "price": "免费",
    "originalPrice": null,
    "rating": 1.7,
    "reviewCount": 175,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/58/96/b5/5896b5ae-4e2b-4168-6408-c415eb3a9311/1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/70/6f/2c/706f2cfc-54ba-6d4a-b181-4489563a6e33/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bd/9d/11/bd9d11fb-3b8c-9333-7a51-0c276a7e3c81/3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b5/4e/27/b54e2703-6586-9898-17a3-e1641afa3c96/6.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/25/c1/f7/25c1f701-5f39-cdc1-8c39-6de8da4ca167/4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%B8%AD%E5%9B%BD%E9%9D%92%E5%B9%B4%E6%8A%A5-%E5%AE%98%E6%96%B9app/id954673234?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3b/9c/e2/3b9ce256-c09a-9791-2fea-308fdc08d256/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "China Youth On Line",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 309,
    "slug": "id961844033",
    "name": "雅思哥-雅思考试优选APP",
    "description": "雅思哥 · 易答 AI 评测能力全新升级 覆盖口语与写作两大练习场景，提供多维评分、逐句批改等提分建议，从具体表达入手，帮你看清问题、调整答案、拓展思路，让练习获得更细致的反馈。  主要功能介绍： 【16年题库沉淀，全科系统练习】 覆盖听、说、读、写四科练习内容，包含剑桥雅思真题、当季口语题库、高频考题及专项训练，支持按科目、套题、题型、话题等维度分类练习。  【全球考场回忆，了解真实考情】 汇总全球雅思考生一手考试回忆，持续更新近期考试内容、高频话题与题目变化；考圈社区也会同步呈现考生备考动态、学习经验、高分心得及雅思资讯，为备考提供更多真实参考。  【会员专属权益，覆盖不同备考阶段】 提供",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 13111,
    "platform": "iPhone / iPad",
    "tags": [
      "雅思哥"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/5d/17/125d171c-e57a-457f-4297-c384135c7ffc/1@1x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d3/a5/64/d3a5646c-8edc-84a5-729b-472891410822/2@1x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a8/46/10/a8461063-d549-7694-8893-cb38b77a9321/3@1x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1e/85/c8/1e85c8d8-2c17-dfcc-77ae-900d647868af/4@1x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/42/29/68/422968b0-d3ee-d2f9-f968-785f3bf5eda7/5@1x.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9B%85%E6%80%9D%E5%93%A5-%E9%9B%85%E6%80%9D%E8%80%83%E8%AF%95%E4%BC%98%E9%80%89app/id961844033?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7a/a8/4f/7aa84f25-1ec9-2d6c-f968-15a708aae911/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Chutzpah Internet Service (Shenzhen) Company Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 310,
    "slug": "id1135890904",
    "name": "网易新闻（专业版）",
    "description": "20年专业媒体沉淀，为您精选优质好内容！热点时事直击新闻事件，更有网易跟贴，不作秀，只为新闻！ 【纯净阅读】 专业新闻挑选，拒绝推广打扰，资讯获取更快一步，新闻阅读清流之选。 【今日关注】 每日热点，动态追踪。全球时事，一网打尽。 【热点视频】 拥有海量视频，涵盖多种品类，热门推荐让你视频刷不停。 【圈子】 兴趣小组、热点讨论、搞笑沙雕、情感树洞、娱乐八卦，还有各种垂直领域...快到圈子里和志趣相投的小伙伴一起畅聊！ 【犀利论点】 直奔跟贴区，犀利都汇聚。更多神级吐槽能手聚集，有梗点赞爆，有槽也能「杠」，从诗词歌赋到人生理想，跟贴讨论都能满足你。 【关注】 点击关注感兴趣的帐号，自动生成个人专",
    "category": "News",
    "price": "¥6.00",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 8633,
    "platform": "iPhone / iPad",
    "tags": [
      "资讯",
      "新闻",
      "阅读"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/26/bd/89/26bd89df-7129-fc2c-9935-3b2a4299e3ee/da03b813-2506-453b-be17-a305670e62d3_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/fe/88/7b/fe887b2a-c6d2-3d6b-ad83-d0e7a123e99b/70ba4511-2099-42ca-8d87-dd75573c47fb_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/78/e6/2f/78e62f7c-cf7a-ca0f-8f59-2e71e7e98ce6/d3bed93d-0a28-45e7-a540-7c5640d76688_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/8b/19/d7/8b19d7cf-99a0-cd27-3d18-49edd6cbfb57/e394f696-a9a6-47ca-a22e-99ced5423e85_04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/20/ef/6b/20ef6b9b-5c3d-b90e-dcaa-30cfef5696f8/79a77b58-09d5-47d1-b3d5-913efb7c7569_05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BD%91%E6%98%93%E6%96%B0%E9%97%BB-%E4%B8%93%E4%B8%9A%E7%89%88/id1135890904?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3e/75/a9/3e75a981-1736-d242-8054-219e927c22df/AppIconPro-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "NetEase Media Technology (Beijing) Co., Ltd.",
    "updatedAt": "2026-12-05"
  },
  {
    "id": 311,
    "slug": "id6444359371",
    "name": "记账鴨 - 心愿存钱记账",
    "description": "嗨~我不止是一只萌萌的心愿鸭，更是你的心愿好帮手！将繁琐账单交给我，还你优雅记录体验！ 心愿鸭，一款纯净无广、安全易用的极速记账本，一键记录多笔账，智能汇总收支、消费偏好图表，帮你清晰财务状况，理清消费习惯，轻松养成记录好习惯。 【专业记录，轻量便捷】 多情景账本管理、资产账户汇总、报销退款记录、预算消费规划、存钱储蓄计划...丰富功能个性化定制，打造专属你的好用心愿清单！ 【丰富图表，直观统计】 全周期、分类、标签消费趋势数据图表、支出日历热力图，直观呈现不同时段消费变化，高效率查账，掌控一切消费细节！ 【资产汇总，逾期提醒】 轻松记录资产、债务情况，全面了解资产状况，合理规划财务，避免欠款",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2570,
    "platform": "iPhone / iPad",
    "tags": [
      "记账鴨"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/80/3d/2f/803d2f83-7457-fa6c-44a9-58110d2d99ae/689c6444-a0aa-49c9-880c-ed9d6f556cd3_0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/d0/32/b4/d032b44a-4b9e-07ca-866b-19ce4e7d1270/ee319412-1f17-47bf-aef6-6bed182cfd02_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/47/fc/a9/47fca91e-b257-40ae-98ee-d4ec674eed38/d7baabe0-0fe0-4026-9f4b-485ab20ee001_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/3d/78/f7/3d78f7b1-50c3-a484-2cdc-05ec8b352321/5cf74338-3db0-4c69-8c6a-7bcfe54fcba8_5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/1f/c6/c2/1fc6c230-e1b0-2aa4-9f28-12c2f6a2e259/55b30405-6a54-4f59-9d7e-b45e7da04c73_6.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%B0%E8%B4%A6%E9%B4%A8-%E5%BF%83%E6%84%BF%E5%AD%98%E9%92%B1%E8%AE%B0%E8%B4%A6/id6444359371?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/32/bb/97/32bb97d5-5be1-ba80-45dd-e8b5c87ab99d/AppIcon-0-0-1x_U007epad-0-11-0-0-85-220.png/512x512bb.jpg",
    "developer": "嘉茵 陈",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 312,
    "slug": "money-pro-personal-finance-ar",
    "name": "Money Pro: Personal Finance AR",
    "description": "轻松做预算。 使用 Money Pro® 来削减开支！ Money Pro 提供一站式账单计划、预算管理和账户跟踪）。  Money Pro 是下一代理财应用程序（全球下载量超过 200 万）。用户手册中文版能为您提供很大的帮助）。  功能  日历 - 在大日历中标出账单到期的日子 - 设置可自定义周期的重复性账单 - 通过在日历中选择日期来筛选交易  今日视图 - 快速查看到期账单 - 发生交易时快速批准 - Money Pro 可以预测当天未手动安排的交易  账单到期通知 - 全面的提醒系统可以提醒您即将到期的账单 - 快速重新计划选项可以帮助您处理（明天、3 日内、下周）到期的账单  预",
    "category": "Finance",
    "price": "¥68.00",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 2697,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "Pro:",
      "AR"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/f4/6b/b1/f46bb161-715f-857c-3574-66eec0e6cdcb/13be07ce-f43f-4c5b-950c-45f924306c8b_iphone_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/59/46/72/5946722f-09f1-2152-2c64-41cd588ee8a0/e6f4aa70-d768-4ce3-86ec-32acd58bf406_iphone_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/bd/de/6d/bdde6d52-fe85-a325-b0ad-2f44aa034fad/928effe0-014c-4d45-ae8d-f7042c781a3c_iphone_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/d0/73/6d/d0736d0f-5ce2-bfd4-85cf-e71136eb0fd0/6e0362ad-d043-44cb-b7a7-252dff3e12cb_iphone_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/51/4f/03/514f030b-aa4a-0551-b9b3-e57992074d2c/09006317-1d0f-4ac9-b0f5-173ee1e123bf_iphone_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/money-pro-personal-finance-ar/id918609651?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/40/8d/29/408d29e9-0545-77bf-3a58-d56d7fb8cbb1/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "iBear LLC",
    "updatedAt": "2026-12-22"
  },
  {
    "id": 313,
    "slug": "id1308866691",
    "name": "海豚记账本Pro-无广告版手机「记账」软件",
    "description": "海豚记账本 - 懂记账，造就美好生活！ 海豚记账本Pro是海豚记账本的专业版，提供功能更全、最新、无广告的极致记账体验。 海豚记账本，最简洁的随手记账软件，百万财务用户的共同选择！您的财务管家！ 极简的记账操作流程，让您轻松上手！ 手势指纹密码保护，保护您的数据隐私。 无限制的一键账单导出功能，方便打印或备份。 年度趋势、月度分析、日历等可视化的数据展示，让您的账单一目了然！ 多账本支持单独设置记账分类、共享账本自定义分类支持多人同步，和朋友、家人一起玩转极致记账体验。  财务中经常遇到的问题： - 工作太忙经常忘记记账，也没有人提醒，数据不安全同步？ - 市场上的记账软件流程太复杂，界面不友",
    "category": "Utilities",
    "price": "¥24.00",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 1955,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b7/41/b1/b741b1b6-b111-5837-a861-3630017515c7/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0e/e4/1e/0ee41e69-4cb6-9775-decb-07c370b32d7b/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/7f/98/eb/7f98eb3b-d03f-ef7b-c82f-7e284cf992aa/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f2/10/05/f21005e2-07e5-3560-b623-b41d5ceb761d/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/26/57/a2/2657a20b-89a6-43bd-3e04-0a15cff88289/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B5%B7%E8%B1%9A%E8%AE%B0%E8%B4%A6%E6%9C%ACpro-%E6%97%A0%E5%B9%BF%E5%91%8A%E7%89%88%E6%89%8B%E6%9C%BA-%E8%AE%B0%E8%B4%A6-%E8%BD%AF%E4%BB%B6/id1308866691?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/aa/c2/02/aac202a1-efbb-d5cc-160a-b80e0b0958cc/AppIcon-1x_U007emarketing-0-7-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Beijing Changyu Technology Co., Ltd.",
    "updatedAt": "2026-12-22"
  },
  {
    "id": 314,
    "slug": "id1569820044",
    "name": "作业帮家长版-家长辅导学习和检查作业的好帮手",
    "description": "【答疑解析】  多种思路、过程详解，能教你各种学习解题方法，作业难题不再愁。   【单词查询】  阅读遇到陌生英文单词？写作文想不到单词怎么说？不用慌，中英互译，长句短句，单词查询通通帮你解决。   【同步练习】  各版教材同步练习，同时精选试卷配合大数据分析，帮你查漏补缺&更快巩固所学知识。   【作文搜索】  中文作文在凑字？英语作文不会写？用作业帮家长版，看中英范文，作文不再愁。   【题库覆盖】  数学、英语、语文、物理、化学、生物、历史、政治等，各科难题帮你解决。  【意见反馈】 如有任何疑问，请联系作业帮和你们一起解决： 联系客服 400-611-0100。  【联系我们】 官方网",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 115104,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a7/27/a3/a727a352-7cda-9fb5-6d41-72224c0c617b/a3ab8dd8-bfe6-4d74-911c-cf6c58ac3869_lQDPKGhDKHC2ky3NCKDNBNqwKq53XL8p9yQGY6e4ZADeAA_1242_2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7f/a0/72/7fa072e0-6001-6c4f-e942-226eb7b77ec1/51611d7f-569b-4593-a910-9f2b5afb5f8a_1242x2208-7.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3d/c3/47/3dc34798-65d4-b889-86a3-e79bd8bf4374/774e8410-e8ee-492e-84d3-028c963b0c0b_1242x2208-6.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/28/7b/e8/287be873-52f2-454c-2446-11a3e9b87ed7/8f8d7fb7-c58f-4130-b18d-403b67cfc527_1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0f/ed/6b/0fed6be9-f2b1-043f-8300-dfd57b18c53c/7215caf8-c87b-463a-9d5e-3196c2fc3785_1242x2208-4.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BD%9C%E4%B8%9A%E5%B8%AE%E5%AE%B6%E9%95%BF%E7%89%88-%E5%AE%B6%E9%95%BF%E8%BE%85%E5%AF%BC%E5%AD%A6%E4%B9%A0%E5%92%8C%E6%A3%80%E6%9F%A5%E4%BD%9C%E4%B8%9A%E7%9A%84%E5%A5%BD%E5%B8%AE%E6%89%8B/id1569820044?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/38/89/83/3889831f-2ebd-cb6d-876b-b3ecda62b448/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Polar Future Culture Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 315,
    "slug": "id1124830330",
    "name": "优路教育—建造师消防造价康养技能",
    "description": "优路教育深耕职教培训21年，拥有数百家分支机构，覆盖建工、消防安全、财经、医卫康养、招考学历、职业资格等百余项学习项目，为您提供一站式备考服务。  【特色项目】 开设一级建造师、二级建造师、一级造价工程师、监理工程师、一级消防工程师、消防设施操作员、中级安全工程师、无人机、执业药师、中级经济师、健康管理师、公共营养师、心理咨询师、社会工作师、助理社会工作师等多个热门项目。  【智学课堂】 推出私教一人一课Pro智能学习平台，依托AI大模型为学员定制个性化学习方案，通过智能算法推送针对薄弱项的练习题；支持文字及拍照搜题实现秒级响应，配备AI课程导学、课堂笔记和实时答疑功能，助力提升备考效率。  ",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.6,
    "reviewCount": 2402,
    "platform": "iPhone / iPad",
    "tags": [
      "学习",
      "教育",
      "知识",
      "优路教育"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f7/26/d9/f726d91a-5f9c-d0a5-712b-4160923865f2/b4c3ea09-1fe5-4a5d-9fee-cac94a8f6ee1_1242_U002a2208_U002a02.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6a/70/b5/6a70b57e-19f5-f76e-401a-ebeaba5f82e7/8d4e5ad5-009e-4dcc-97e7-d6672a0e13ea_1242_U002a2208_U002a03.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ac/8d/40/ac8d409e-5ad4-b434-7ccd-a77bbfe5d4be/3282299e-317b-43c2-abb6-cee95d7349cc_1242_U002a2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/45/f8/8a/45f88a2f-ef53-6a29-a9b2-6588d6b25180/9f548c0b-fc47-4579-80b6-a0018ad6658f_1242_U002a2208_U002a05.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/39/ab/ef/39abef37-8aae-4825-f062-f8783eeee782/bd3812b3-8643-4ec7-9123-089c7434ff06_1242_U002a2208_U002a06.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BC%98%E8%B7%AF%E6%95%99%E8%82%B2-%E5%BB%BA%E9%80%A0%E5%B8%88%E6%B6%88%E9%98%B2%E9%80%A0%E4%BB%B7%E5%BA%B7%E5%85%BB%E6%8A%80%E8%83%BD/id1124830330?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5b/08/08/5b08086c-4f6b-69d8-1630-720d4656acfa/AppIcon-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
    "developer": "Beijing Global excellent road education technology co. LTD.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 316,
    "slug": "id1078190145",
    "name": "益智早教汉语拼音字母-教育游戏",
    "description": "学好普通话，最重要的就是要熟悉拼音的规则。对拼音的熟练掌握，有助于标准地发音和准确地识字，有助于培养阅读的习惯，有助于孩子快速自主地掌握更多汉字。  游戏内容： 《拼音乐园》这款游戏为学习普通话的小朋友提供了简单易学的使用流程、实用高效的识记体验和丰富有趣的学习内容。  小朋友可以通过《拼音乐园》 • 形象地认识声母和韵母； • 聆听真人发声进行发音训练； • 一笔一划学习字母书写方法； • 顺其自然地进行拼音； • 出口成章地歌唱声母韵母歌； • 参与小游戏感受到学习的活泼有趣。  功能作用： 拼音是打开语文世界的一把金钥匙，当小朋友拥有它，就能够在蕴藏着无穷宝藏的中文世界尽情遨游，无畏探索",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 10439,
    "platform": "iPhone / iPad",
    "tags": [
      "学习",
      "教育",
      "知识",
      "教育游戏"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/9c/9f/44/9c9f44fa-89a5-fc67-4164-b0cd76b4b576/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/63/b3/8a/63b38ab4-5997-e6b6-cc20-b4abc0743738/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/0a/11/69/0a1169bd-58e8-d430-bd5a-f7e368644415/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/b8/30/00/b83000c5-6c71-06e5-d90e-22844a91500c/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/6d/8a/d2/6d8ad2d6-7344-9411-da3d-5ddc12d5c145/pr_source.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9B%8A%E6%99%BA%E6%97%A9%E6%95%99%E6%B1%89%E8%AF%AD%E6%8B%BC%E9%9F%B3%E5%AD%97%E6%AF%8D-%E6%95%99%E8%82%B2%E6%B8%B8%E6%88%8F/id1078190145?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/14/96/72/1496722f-365d-0c80-bef4-e6ddde973c29/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Wai Chin Ng",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 317,
    "slug": "id1465445449",
    "name": "视频播放器 - 支持所有格式的视频和音频",
    "description": "视频播放器，最专业的视频影音播放器，提供视频播放器, 音乐播放器 ,云端文件传输服务和文件管理的功能,致力于打造最好的播放器！  ► 功能丰富齐全,核心功能如下  - 全格式音视频播放支持 - 便捷的传输功能，跨端跨平台，支持百度网盘,阿里云盘,FTP,WEBDAV,SMB,iCloud,局域网 WiFi 传输等 - 私密文件夹功能，安全守护您的资料安全 - 支持丰富的手势操作，单手操作,让您惬意的观看欣赏各种音视频 - 支持加载独立字幕，支持字幕位置及颜色设置,随心所欲 -支持 IPTV 订阅播放,可以订阅您喜欢的流媒体在线播放 - 支持变速播放，切换自如，快速追剧 - 支持AirPlay播",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 5046,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/13/fa/1f/13fa1f5e-448c-2a53-ac3b-035f0ab918c9/b5b760ad-e8a8-4a50-b7de-5935753fc2f3_IMG_8275.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e1/3b/b4/e13bb4f5-70a8-a145-318b-a9974e013934/cba9f708-5a3b-4059-8dfb-26bf15c663d3_IMG_8272.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8b/0d/45/8b0d45b3-403b-ef58-e180-2cd69ff6ee07/4541e1a5-ba3c-45dc-a182-8b2aaaa90554_IMG_8270.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/59/d6/8f59d6b3-0cf5-28ea-0f90-ea52cff58ca3/f966a70c-786a-4355-a16d-742e36dbafa7_IMG_8269.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cf/0d/4d/cf0d4da4-b9ea-1916-78e1-50dc2932e10f/d24b8f0b-0f4d-4507-a030-25e1f66c6392_IMG_8271.JPG/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%86%E9%A2%91%E6%92%AD%E6%94%BE%E5%99%A8-%E6%94%AF%E6%8C%81%E6%89%80%E6%9C%89%E6%A0%BC%E5%BC%8F%E7%9A%84%E8%A7%86%E9%A2%91%E5%92%8C%E9%9F%B3%E9%A2%91/id1465445449?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ea/39/fc/ea39fcd2-cad9-a5cb-c059-58da46a1fd27/AppIcon-0-0-1x_U007emarketing-0-11-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Kunshan Apu Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 318,
    "slug": "id6657961649",
    "name": "音乐剪辑-音频提取剪辑音乐音效编辑",
    "description": "  本音频剪辑是一款简单易用，操作页面简洁方便的APP。实现音频剪辑，音频拼接，格式转换，人声分离，降噪等多种功能。支持你玩转各种功能，保存你所希望的音频。    功能特点：  【音频剪辑】 任意裁剪音频段，调整音频音速、音量，淡入淡出等。  【格式转换】 支持多种音频格式转换，mp3、aac、m4a、flac、caf、wav。 【人声分离】 支持从音频中分离出人声和伴奏，音质清晰。 【降噪】 智能去除音频中的杂音，还原最清晰的人声。 【文字转音频】 输出你的文字，选择你喜欢的音色，就能合成出对应的音频。  【铃声制作】 支持将你喜欢的音频制作为手机的铃声。  【多种导入导出方式】  多渠道导",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 181,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "音乐剪辑"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/77/f5/35/77f535ac-6b19-e0b9-5b60-5aa46696f629/d9d4a537-1d0e-49e5-b228-b7a77ddb0497_2208-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c9/07/5f/c9075f66-0bf7-d910-d926-777558631590/9bcfd51f-4c73-46a4-b685-38852d8ed1e4_2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/89/8d/f2/898df277-2323-318c-0db0-3da2aeebe1d0/c48b4ffa-c832-4ac8-b147-5a7d1cff78be_2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f9/01/8c/f9018c9c-07db-2f85-f9b5-5381f095b806/d7345fbd-1053-4329-b2f8-c5ed79fa8a08_2208-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/65/e7/56/65e7564d-a43c-b268-bdaa-99afd32e07c2/d2075817-d38a-4a7c-99bc-4ec454e99387_2208-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9F%B3%E4%B9%90%E5%89%AA%E8%BE%91-%E9%9F%B3%E9%A2%91%E6%8F%90%E5%8F%96%E5%89%AA%E8%BE%91%E9%9F%B3%E4%B9%90%E9%9F%B3%E6%95%88%E7%BC%96%E8%BE%91/id6657961649?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/92/36/b3/9236b37c-e90b-d193-8742-f4119d5d519e/AppIcon-0-0-1x_U007ephone-0-10-0-85-220.jpeg/512x512bb.jpg",
    "developer": "Galaxy Moor LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 319,
    "slug": "id1630868579",
    "name": "音频剪辑-音乐剪辑&音频降噪&人声分离&音频提取&视频转音频",
    "description": "音频剪辑一款可以实现音频降噪、音频裁剪、人声分离的音频处理工具，可让您在手机和iPad上轻松进行专业音频处理工作。  【音频降噪】 降低音频中的噪音干扰，一键还原清晰音频。 【人声分离】 支持分离音频中的人声和伴奏，无损导出。 【音频提取】 视频转音频，高精度提取视频声音。 【格式转换】 ●支持多种音频格式转换，mp3、wav、flac、wma、ogg、aiff ●支持手动调整比特率、采样率 【音频压缩】 多选项一键压缩音频文件，释放手机内存。 【音频裁剪】 手动调整裁剪音频范围，支持双指缩放时间轴，精确专业裁剪。  会员订阅服务： 一.付款: 周订阅，月订阅，年订阅，用户通过 iTunes ",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 5054,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "音频剪辑"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/d4/8f/84/d48f8440-18ac-0b83-b5a4-9059247b6d43/f1e8d56f-dc04-4553-aa45-9be00cfe5f11_551.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/c5/91/c7/c591c76b-03e9-fc80-c2f0-a8dd114f25f7/61775234-cd47-443f-afef-d39a3692cadb_5.5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/a2/94/c0/a294c0c5-1eb0-670f-ab0b-95d4205d3408/1135bfdf-c9d4-4112-965c-8f28108ef847_5.5-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/51/52/7b/51527bc5-030f-f47e-317d-2dbcbbc21f54/1be2d814-2a26-4e69-b294-c126661fab0e_552.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/aa/6c/82/aa6c82d1-bff9-b08c-d99c-49dde79f3cb0/331d389b-9cd8-42e0-98d4-2170f094ba42_5.5-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9F%B3%E9%A2%91%E5%89%AA%E8%BE%91-%E9%9F%B3%E4%B9%90%E5%89%AA%E8%BE%91-%E9%9F%B3%E9%A2%91%E9%99%8D%E5%99%AA-%E4%BA%BA%E5%A3%B0%E5%88%86%E7%A6%BB-%E9%9F%B3%E9%A2%91%E6%8F%90%E5%8F%96-%E8%A7%86%E9%A2%91%E8%BD%AC%E9%9F%B3%E9%A2%91/id1630868579?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/40/c2/82/40c28261-e848-3dec-3a1b-940d8ab16dbb/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "LINKIS LABS PTE. LTD.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 320,
    "slug": "id1450142833",
    "name": "易剪多轨版-音频编辑器：多轨混音制作大师",
    "description": "易剪(多轨版) 是移动平台的多轨音频编辑器，延续了PC平台的DAW特性。操作类似PC上的Audition，Cool Edit，Audacity。 易剪多轨版音频编辑器支持剪辑，拖动、排列的剪辑的特性，支持波形缩放，多轨伴奏录音，支持混响合唱延时音效处理。在iPhone及iPad完成音频节目制作、播客节目音频剪辑、音乐编辑。  易剪多轨版(EZAudioCut-MT)有以下主要功能  ● 适配iPad，适配键盘快捷键、鼠标（适配Smart Keyboard）  ● 多轨编辑模式/单轨编辑，64轨音频编辑/混音，50步撤销操作  ● 吸附对齐，吸附对齐到音频块的边缘，磁头光标位置  ● 音量调节方",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 2547,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f5/2f/81/f52f8116-a88a-7c87-9dae-b044f0bc64de/mzl.dtxesxdl.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f3/06/ac/f306acd9-feb4-fc91-0047-1ab53d09778d/mzl.auvlfmnn.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e9/f3/d3/e9f3d318-0909-3673-197e-c61d05790028/mzl.pixcsvtc.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4c/ef/a2/4cefa2bf-23bc-5553-6775-e8659a16c037/mzl.wtcrjiag.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cd/3c/47/cd3c47d0-8a22-cc86-5a82-45b33a241940/mzl.nardnynj.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%98%93%E5%89%AA%E5%A4%9A%E8%BD%A8%E7%89%88-%E9%9F%B3%E9%A2%91%E7%BC%96%E8%BE%91%E5%99%A8-%E5%A4%9A%E8%BD%A8%E6%B7%B7%E9%9F%B3%E5%88%B6%E4%BD%9C%E5%A4%A7%E5%B8%88/id1450142833?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/d3/cf/fad3cf54-9d28-bb01-1f16-2b75673b90d1/AppIcon_Lite-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "龙刚 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 321,
    "slug": "id6794169431",
    "name": "水印大师-视频编辑工具箱",
    "description": "「水印大师」是一款简单易用的视频编辑工具箱，涵盖日常创作中最常用的处理能力，几步完成视频的剪辑与美化。  【主要功能】 · 添加水印：支持图片、文字与手绘涂鸦三种水印，可自由拖动、缩放、旋转 · 调整画布：一键切换 1:1、4:5、16:9、9:16 等画布比例，背景支持模糊、纯色或自选图片 · 视频剪辑：时长裁剪、画面自由裁剪、多段视频拼接 · 效果处理：视频变速、倒放、旋转、镜像，一键生成想要的效果 · 视频压缩：自定义分辨率与画质，大幅减小文件体积，方便分享 · 更改封面：从视频画面或本地图片中选取心仪封面 · 背景音乐：替换或添加背 · 提取音频：把视频中的声音单独保存为音频文件 · ",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 2,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷",
      "水印大师"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b8/65/75/b86575b4-e522-c1d2-3327-3023b23c7633/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2b/f6/68/2bf6689d-47d2-19a7-b84a-d5bb082f0978/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f2/09/dd/f209dd1a-2751-ded0-510b-48c4cc557a52/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4c/4a/21/4c4a21b5-5811-e85c-9f07-110dd00b3b78/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a9/d4/0d/a9d40d9f-c883-d76b-0544-293b368d4352/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B0%B4%E5%8D%B0%E5%A4%A7%E5%B8%88-%E8%A7%86%E9%A2%91%E7%BC%96%E8%BE%91%E5%B7%A5%E5%85%B7%E7%AE%B1/id6794169431?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4e/81/ba/4e81bafb-8bdd-9b57-4dd9-8f1ac26b960c/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen ruiyue Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 322,
    "slug": "lightroom-ai",
    "name": "Lightroom AI 照片视频编辑器・修图神器・修图软件",
    "description": "您是否曾希望让照片能真正展现出某个时刻的独特之处？Adobe Lightroom 作为一款免费的 AI 照片与视频编辑器，致力于为您达成所愿。无论是爱宠憨萌的瞬间，还是令人屏息的绝美日落，Adobe Lightroom 都能化繁为简，助您定格转瞬即逝的美好，如您所见，如实还原。  无论是随手街拍还是打造高品质社交动态，Lightroom 将强大的 AI 照片编辑器工具悉数收入您的口袋，赋予即时修图更高效、有趣的体验。Adobe Lightroom 助力每一位创作者，呈现值得自豪的影像作品。  照片编辑器，轻松定格惊艳瞬间 Adobe Lightroom 具备“快速操作”与“自适应预设”等一键式",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 128401,
    "platform": "iPhone / iPad",
    "tags": [
      "AI"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5c/87/5e/5c875e4b-7730-7055-98ad-d74c82795b38/01_Lr_iOS_6.9_1320x2868_simp-CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5c/ca/d5/5ccad55b-5180-7286-4fd0-24ff64e0a527/Adobe_Lightroom_CN_iOS-6.9_Screenshot_260730_Gen-Expand.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/75/ea/dc/75eadcb8-bc1d-ab4f-46ee-c71653a21054/Adobe_Lightroom_zh-CN_iOS-6.9_Screenshot_260402_Presets-Film.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5c/b4/53/5cb4533a-507a-6be2-a6d8-c82f43ce6402/Adobe_Lightroom_CN_iOS-6.9_Screenshot_250718_Remove.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7b/86/74/7b86747d-2962-b19b-813a-60547d13cf85/Adobe_Lightroom_CN_iOS-6.9_Screenshot_260608_Blemish-Removal.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/lightroom-ai-%E7%85%A7%E7%89%87%E8%A7%86%E9%A2%91%E7%BC%96%E8%BE%91%E5%99%A8-%E4%BF%AE%E5%9B%BE%E7%A5%9E%E5%99%A8-%E4%BF%AE%E5%9B%BE%E8%BD%AF%E4%BB%B6/id878783582?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2d/93/8f/2d938f99-b755-b473-6402-7a4ccf7c4722/AppIcon-0-0-1x_U007ephone-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "ADOBE SYSTEMS SOFTWARE IRELAND LIMITED",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 323,
    "slug": "id1048377936",
    "name": "视频剪辑大师 - 编辑制作秒拍音乐播放器",
    "description": "这个应用是一个非常有用的工具软件。它可以帮助你编辑，剪辑，分割你使用系统相机捕捉到的视频。它可以用来去除视频的头尾的无用内容，仅保留下中间的有用部分。另外它还提供一个视频裁剪的功能，使用这个功能，可以将视频裁剪成正方形或者其他所需比例   特点: 1. 可以用来对相机录制的视频进行剪辑 2. 可以将视频尺寸裁剪成正方型或者其他所需的比例",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 1205,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/b8/30/f8/b830f897-0c7a-dd8f-5795-2ceb2cbc93fa/mzl.zexqwxji.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/5d/9a/f5/5d9af5ed-6a3f-da6a-a338-2f448bb66655/mzl.wvyrsszh.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91%E5%A4%A7%E5%B8%88-%E7%BC%96%E8%BE%91%E5%88%B6%E4%BD%9C%E7%A7%92%E6%8B%8D%E9%9F%B3%E4%B9%90%E6%92%AD%E6%94%BE%E5%99%A8/id1048377936?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/d8/1b/79/d81b79ad-ddf2-8feb-6517-b8d6255ff7ae/AppIcon-1x_U007emarketing-0-85-220-0-3.png/512x512bb.jpg",
    "developer": "云涌 段",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 324,
    "slug": "id6738374225",
    "name": "指北旅行-AI旅游攻略智能出行助手，一键定制旅行活动行程计划",
    "description": "指北旅行是一款智能旅行App，我们希望通过帮助用户个性化定制旅行目的地并串联线路，简化信息获取过程，提供目的地信息辅助种草决策，提升用户出行体验，让旅行规划更加便捷。把更多的时间放在感受旅途中的美好。  亮点功能：  1. 个性化推荐目的地：旅行需求多种多样，指北旅行根据用户需求，个性化推荐目的地。每个人的旅行偏好都是独一无二的。“指北旅行”APP通过智能算法，根据您的旅行目的地、兴趣点、出行天数和季节性趋势，为您推荐最适合的旅行目的地。无论是寻求冒险的户外爱好者，还是偏爱文化探索的历史迷，或是钟情于美食与购物的达人，“指北旅行”都能提供个性化的旅行建议，让您的每一次旅行都充满惊喜。 2. 行",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 752,
    "platform": "iPhone / iPad",
    "tags": [
      "旅游",
      "出行",
      "导航",
      "指北旅行"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/da/fe/62/dafe6253-b65a-4801-511d-6704fc8f2472/4.0_U4e0a_U67b6_U56fe-01.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1f/08/26/1f082624-7092-5012-e261-51890450d100/4.0_U4e0a_U67b6_U56fe-02.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f1/81/17/f1811750-430e-00a9-645a-f991909a287b/4.0_U4e0a_U67b6_U56fe-03.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3c/94/b9/3c94b907-7a61-37d6-0770-b76c4caee9d0/4.0_U4e0a_U67b6_U56fe-04.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/19/0c/f8/190cf8a2-9c7c-d9e6-69ff-bc10d91c650b/4.0_U4e0a_U67b6_U56fe-05.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8C%87%E5%8C%97%E6%97%85%E8%A1%8C-ai%E6%97%85%E6%B8%B8%E6%94%BB%E7%95%A5%E6%99%BA%E8%83%BD%E5%87%BA%E8%A1%8C%E5%8A%A9%E6%89%8B-%E4%B8%80%E9%94%AE%E5%AE%9A%E5%88%B6%E6%97%85%E8%A1%8C%E6%B4%BB%E5%8A%A8%E8%A1%8C%E7%A8%8B%E8%AE%A1%E5%88%92/id6738374225?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2d/48/9a/2d489afa-c9b0-ce6b-0ea4-9f8bdd1cacc5/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Fun Escape Technology Co., LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 325,
    "slug": "id475966832",
    "name": "同程旅行-订酒店机票火车票,低价打车",
    "description": "同程旅行，新一代旅行平台。 作为中国的优质在线旅行服务提供商之一，为2亿用户随时随地提供专业的机票、酒店、火车票、汽车票、门票、国内外度假线路等全方面旅游产品的在线预订服务，让用户享受更便捷、更舒适的旅行。  【产品功能】 1、新客礼包：同程旅行APP新用户可在同程APP内参与领取新客大礼包，内含国内机票、火车票、国内酒店、景点门票、汽车票、打车等新客专享红包，先领券再下单更划算，详情以活动内规则为准。 2、火车票：购票便捷，支持在线抢票、在线选座；票种多样，支持成人票、儿童票、学生票；智慧出行，智能推荐火车中转、多买几站、同车换乘等出行方式。 3、酒店：百万家酒店覆盖国内海外，钟点房/品牌连",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 250086,
    "platform": "iPhone / iPad",
    "tags": [
      "同程旅行"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/62/c9/c2/62c9c279-ab09-8145-062c-890a54dbae3f/1-iOS-_U9996_U9875_1320_2868.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f8/34/fc/f834fc9e-f799-3c0a-a0cc-2c8c1e7321d0/2-iOS-_U76f4_U64ad_1320_2868.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/72/b3/db/72b3dbce-c387-be50-2ce1-f25162f4d25b/3-iOS-_U706b_U8f66_1320_2868.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/73/fb/ec/73fbec10-99f0-d17e-63a0-9ceb8c686ba3/4-iOS-_U673a_U7968_1320_2868.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/66/3b/a4/663ba447-501b-49d6-e7d5-dc200642ce5f/5-iOS-_U9152_U5e97_1320_2868.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%90%8C%E7%A8%8B%E6%97%85%E8%A1%8C-%E8%AE%A2%E9%85%92%E5%BA%97%E6%9C%BA%E7%A5%A8%E7%81%AB%E8%BD%A6%E7%A5%A8-%E4%BD%8E%E4%BB%B7%E6%89%93%E8%BD%A6/id475966832?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e1/09/58/e109581b-27e5-f4cc-e4bd-07dc2606ad81/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Tongcheng Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 326,
    "slug": "gooh",
    "name": "Gooh旅记-旅游攻略制作，行程路线旅行计划助手",
    "description": "看过乌鲁木齐9点的夕阳，吹过青岛4月的海风，听过敦煌回响千年的驼铃，感受过8D魔幻重庆的赛博朋克。读万卷书，行万里路！旅游，总是一件让人开心和兴奋的事情！每一次旅游，从设定目的地开始，到选择交通方式、挑选酒店、整理行李，预约门票，打卡景点，过程痛并快乐着。即使是资深旅游达人，在规划旅游行程时，想必也较劲脑汁。一趟规划科学合理的旅游行程安排，会极大提升旅游的轻松感和幸福感。  【APP起源】  Gooh旅记APP的发起人老杨是一个资深旅游爱好者，作为一个朋友圈知名旅游特种兵，在过去一年，他的旅游里程加起来可以绕地球赤道整整一圈！在旅游过程中，他发现了一些痛点和问题，决定做一个APP来解决这些问题",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 5169,
    "platform": "iPhone / iPad",
    "tags": [
      "旅游",
      "出行",
      "导航"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6b/6c/39/6b6c393b-92f4-d644-d974-b535a9cb2362/29c6bc80-86a7-4675-88e4-c6ca9433f0c5_IP_U9875-2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/31/c4/34/31c43447-08c3-1ab0-4fd6-c9b563db5dfe/66c76ff1-6984-407a-ba3b-00dfbbc10847__U884c_U7a0b_U9875-2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/69/c0/b1/69c0b145-1656-b861-062b-01e466ad174e/28e8cb47-8ae1-4c69-8e96-e4618dd7527e__U65c5_U884c_U82b1_U8d39_U9875-2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b2/59/ff/b259ffe1-b1ed-c237-a531-3f89fcd61cf5/1c61c831-43a7-4b27-9a83-5c781f9d53bd__U884c_U674e_U6e05_U5355_U9875-2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/f2/cd/29f2cd87-dc41-8ca0-a062-72b96bf7eed1/f82469fe-ef2d-416b-8637-71f175adacbf__U5c0f_U7ea2_U4e66_U5bfc_U5165_U9875-2208.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/gooh%E6%97%85%E8%AE%B0-%E6%97%85%E6%B8%B8%E6%94%BB%E7%95%A5%E5%88%B6%E4%BD%9C-%E8%A1%8C%E7%A8%8B%E8%B7%AF%E7%BA%BF%E6%97%85%E8%A1%8C%E8%AE%A1%E5%88%92%E5%8A%A9%E6%89%8B/id6479474700?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3a/62/a9/3a62a988-a89e-4c9b-9ff4-657d7d25df16/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Chongqing AiYouAiYou Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 327,
    "slug": "google-2",
    "name": "Google 地图",
    "description": "使用 Google 地图，自信探索、从容导航。通过实时路况数据和 GPS 导航，找到最佳的驾车、步行、骑行和公共交通路线。利用照片、评论和实用信息，发现超过 2.5 亿个商家和地点，从餐厅和商店到日常必需品，并附有照片、评论和实用信息。  按照您想要的方式进行导航： • 利用相关选项选择最省油路线到达目的地 • 通过实时语音提示和屏幕导航找到最佳路线 • 根据实时路况、事故和封路情况自动重新规划路线，为您节省时间 • 获取实时动态，轻松搭乘公交、火车和使用拼车服务 • 找到自行车或滑板车租赁服务，出行更便捷  轻松规划行程和体验： • 在出发前通过街景预览目的地（如停车场、入口） • 使用沉浸",
    "category": "Navigation",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 986388,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "地图"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ee/b8/68/eeb86845-b8fb-33f2-7fc2-703ddf8d16f7/APP_IPHONE_65-0.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/35/4b/e8/354be831-16ce-74d2-46a3-4a0b6b38aa72/APP_IPHONE_65-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f6/c0/96/f6c09639-b0ca-2b31-24ab-604d7a49b436/APP_IPHONE_65-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3e/6f/4b/3e6f4be4-6800-81ab-55d9-81f42368e525/APP_IPHONE_65-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/65/7c/95/657c9504-0e2a-aa79-f118-b64629d1048c/APP_IPHONE_65-4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/google-%E5%9C%B0%E5%9B%BE/id585027354?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f8/76/ce/f876ce27-b7c2-e674-5c9d-8d0fcb041673/maps_2025-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-0-85-220.png/512x512bb.jpg",
    "developer": "Google LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 328,
    "slug": "aclock",
    "name": "AClock - 翻页时钟与番茄钟",
    "description": "AClock，满足你对一款时钟app的所有设想 AClock简黑翻页时钟是一款功能齐全、极简设计、极致省电、轻量高效的时钟app  特色功能： 1.翻页时钟、经典数字时钟随心切换 2.内置便捷的秒表、倒计时、番茄钟 3.倒数日、纪念日显示，打造专属于你的个性时钟 4.自定义字体颜色和大小，自定义背景颜色 5.自定义励志标语，给专注的自己鼓鼓劲儿～ 6.日期、秒、励志标语，自定义显示 7.支持夜间模式，更护眼 8.支持12时制、24时制，呵护每位宝宝的习惯 9.高考、考研倒计时，给专心学习的同学算着好日子",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 1960,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/74/4e/18/744e18d4-c8f6-51d6-0a40-03edd7bf5016/c3d1a90d-59c5-4325-947f-b2adc46f3d10_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-08-02_at_01.42.23.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/d9/67/d0/d967d01c-52b5-e688-57b3-09589cfdd36d/f3f629f0-089d-466c-b73c-e296ce9f47cf_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-08-02_at_01.46.59.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/71/2b/72/712b721d-c859-4d47-f763-ffe8b706af02/adf6c2bc-0b48-4a11-8513-87447077c437_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-08-02_at_01.50.56.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/7e/d4/5e/7ed45e5e-3f1d-300e-b712-e52253e715d5/45b4405f-254d-4175-9e5e-6d2c1f25ee03_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-08-02_at_01.52.52.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource115/v4/cf/58/9b/cf589bb3-6d0a-ed6b-e16a-a8fceec56bb6/814d8c74-1545-4b15-b1be-f67c92aba614_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-08-02_at_01.54.53.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/aclock-%E7%BF%BB%E9%A1%B5%E6%97%B6%E9%92%9F%E4%B8%8E%E7%95%AA%E8%8C%84%E9%92%9F/id1502827492?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b0/d4/65/b0d46505-5760-6f54-ae02-d3572ef6ce93/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Zhengzhou Sibo Intelligent Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 329,
    "slug": "id1181028777",
    "name": "翻页时钟 - 全屏桌面时钟&待机锁屏小组件闹钟显示悬浮时间",
    "description": "将你的 iPhone 和 iPad 打造为极具质感与实用性的复古全屏翻页时钟。 无论你需要一台提升工作区颜值的桌面时钟、陪你入眠的床头夜灯钟，还是一款助你高效学习的专注番茄钟，Flip Clock 都能将经典极简美学与个性化功能完美融入你的日常。深度适配 StandBy 待机模式、锁屏小组件与全屏专注场景。 ◆ 极美时钟与 StandBy 待机模式  - 全屏翻页时钟：经典复古翻页动画，内置多款高颜值主题。  - OLED 像素防烧屏：内置像素微偏移技术，长时间常亮展示无后顾之忧。  - 随时随地看秒数：支持主屏幕、锁屏小组件、灵动岛及 StandBy 待机模式的实时秒数显示。  - 智能充电",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 496379,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "翻页时钟"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/f5/3e/d2/f53ed212-9eb6-3eb7-1bb8-592929df6f47/daf18a12-b870-4611-8fa8-c3f157c13c8e_iPhone8Plus1.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/74/01/3e/74013e8f-1a05-b171-a11d-d7a2af590ef8/17b211cc-5028-4680-9404-bab375bdd7fc_iPhone8Plus2.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/e4/02/50/e40250ae-0d2a-4a35-1eb3-8745c2f2a336/5f3d755a-5196-4809-a90d-a6ce99589bc9_iPhone8Plus6.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/b6/3f/26/b63f267e-cc42-f62e-fb89-44fff242db0b/684de44a-3362-46a6-86b6-857059c70ac8_iPhone8Plus3.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/8d/1d/f8/8d1df894-ba23-8845-9ea1-6571fe403043/4edf4992-3c27-474e-a620-90b7e444c09d_iPhone8Plus4.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BF%BB%E9%A1%B5%E6%97%B6%E9%92%9F-%E5%85%A8%E5%B1%8F%E6%A1%8C%E9%9D%A2%E6%97%B6%E9%92%9F-%E5%BE%85%E6%9C%BA%E9%94%81%E5%B1%8F%E5%B0%8F%E7%BB%84%E4%BB%B6%E9%97%B9%E9%92%9F%E6%98%BE%E7%A4%BA%E6%82%AC%E6%B5%AE%E6%97%B6%E9%97%B4/id1181028777?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/1a/5c/9b1a5c7d-3cf3-b06a-0448-f903cbb1de47/LiteAppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "翠玲 施",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 330,
    "slug": "id1551277937",
    "name": "谜底小组件 - 动态壁纸主题桌面",
    "description": "使用谜底小组件创建动态壁纸和自定义小组件！打造独特的主屏幕和锁屏体验，并与你的壁纸无缝融合。  **主要功能：**  - 动态壁纸 - Control 小组件 - 透明小组件 - 文字小组件 - 照片小组件 - 日期和时间小组件 - 倒计时小组件 - 天气小组件 - 极简小组件 - 每日问候小组件 - 音乐小组件 - iBoard 小组件：集成系统信息、天气和日历的多功能仪表板，让你随时掌握一切  这只是个开始！我们致力于不断为你带来更多功能和改进。敬请期待，让你的桌面与众不同。  **为什么选择谜底小组件？** 你的桌面不仅仅是 APP 的放置地——它更是你创意的画布。通过谜底小组件，你可以",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 2493,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/00/2e/38/002e38e6-d809-aff7-6557-b90d1bffe708/01.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/99/dd/17/99dd17f2-173f-5ba3-21fe-0f1890107bd9/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/94/88/b9/9488b900-3e60-73ba-67e7-b654b3c597f1/03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/84/cb/85/84cb8531-ebda-2dcd-0a65-54dbf824a8c3/04.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/38/9f/9c/389f9ce4-b09b-d7b0-aa3a-be0ed2f5ac2c/05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B0%9C%E5%BA%95%E5%B0%8F%E7%BB%84%E4%BB%B6-%E5%8A%A8%E6%80%81%E5%A3%81%E7%BA%B8%E4%B8%BB%E9%A2%98%E6%A1%8C%E9%9D%A2/id1551277937?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ee/03/c5/ee03c5c2-31a5-7057-062d-239ae537a935/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "MD Studio",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 331,
    "slug": "id686478938",
    "name": "高清天气",
    "description": "将天气呈现在您的iPhone或iPad屏幕上！  的高清天气让您了解中国和全球当前天气状况、温度和预报，并在屏幕上显示与天气状况一致的美丽动态场景。  美丽的海景、宁静的雨景、逼真的雷暴和众多其他景色将当地天气呈现在您的屏幕上。您还可以根据自己的心情选择不同的天气状况，或显示随机情景。查看天气时能看到美丽的景象，让您忘却压力！ 适合摆放在办公桌、床头柜或起居室架子上。天气状况尽在眼前！  的高清天气是热门Mac天气应用的iPhone/iPad版。  功能：  '+中国和全球当前天气状况、温度和预报  '+与当前天气状况、今日天气预报相配的实时动画天气背景，或显示随机的天气景象  '+点击一下即",
    "category": "Weather",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 190,
    "platform": "iPhone / iPad",
    "tags": [
      "天气",
      "时钟",
      "日历",
      "高清天气"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/16/72/af/1672afba-a0fb-52ae-bad1-0f40c071c17b/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/fc/de/02/fcde026a-b58c-f68d-1225-faa69ecfb743/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/d2/7e/df/d27edf43-baa0-d292-ec0a-81b7b009b133/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/73/6a/50/736a5090-06b3-aeff-d422-defa0b71206c/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/1d/04/c2/1d04c2b0-c32e-109d-bc35-fcb267575d34/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%AB%98%E6%B8%85%E5%A4%A9%E6%B0%94/id686478938?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2e/c0/2d/2ec02d18-48df-b943-56a2-d46fecd16ee5/LWHD_AppIcon_New_3-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "Voros Innovation & Business Services Pty Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 332,
    "slug": "id1444248916",
    "name": "蜀山四川麻将-血流红中",
    "description": "蜀山四川麻将集合了全国各种麻将玩法，是全国各地麻友棋牌游戏的聚集地！好友约玩，免费建房，各地麻将玩法随心建。  《蜀山四川麻将》是一款超刺激好玩的四川麻将，血流血战换三张，红中麻将，地道广东麻将，推倒胡、100张，休闲娱乐大众麻将，卡五星，二人麻将，多种玩法应有尽有！是丰富的全国各地麻将玩法棋牌游戏平台，足不出户就能享受棋牌游戏麻将的乐趣。更有好友房模式，让你随时随地与好友开局畅快对战！  ****资深麻将用户聚集地**** 游戏特色： 【好友对局】随时随地，想玩就玩，在线组局，亲友过招其乐无穷 【玩法地道】血战到底，血流成河，带你体验原汁原汁四川麻将 【真人竞技】万人在线，真实对战，免费场免",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 19631,
    "platform": "iPhone / iPad",
    "tags": [
      "血流红中"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8c/0a/79/8c0a79cd-7a84-a39d-32af-5cb51e56241c/1.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/65/64/41/65644184-f77d-9495-9576-3380cacf05d9/2.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/81/b9/d2/81b9d2b2-863c-4b51-eab2-89af4e89cdad/3.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dc/08/75/dc087502-e53a-0d81-eb93-ca531242a260/4.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4f/a5/04/4fa50439-d44c-7a19-f9ec-b598a876a28b/5.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%9C%80%E5%B1%B1%E5%9B%9B%E5%B7%9D%E9%BA%BB%E5%B0%86-%E8%A1%80%E6%B5%81%E7%BA%A2%E4%B8%AD/id1444248916?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/73/d4/41/73d4413c-3826-8481-5cad-b34ab97487be/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Hang zhou Bian Zui Technology Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 333,
    "slug": "id1409535084",
    "name": "妈妈把我的游戏藏起来了 3 - 密室脫逃類遊戲",
    "description": "不在这！不在这！也不在这！我的游戏机不见了！ 我的游戏机被妈妈藏起来了！我要把它找出来！ 是藏在橱子里了吗？还是书架上面呢？一定是在沙发下面！ 啊啊！我的游戏机到哪去了！！  在各色关卡中使用各种不同的道具来寻找被妈妈藏起来的游戏机！ 有趣的超现实主义密室脱逃类游戏。  ·游戏方法 通过拖动的方式来使用道具。   标题的修改 隐藏我的游戏母亲 - 逃脫遊戲",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 2623,
    "platform": "iPhone / iPad",
    "tags": [
      "3"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/d6/a5/f9/d6a5f92f-fc05-7b15-6459-ac2f3645a86c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/e0/47/d5/e047d5d1-a53b-3168-50b2-891281c9ec5c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/e1/6b/03/e16b0389-05a4-7ff8-30cd-a49f1088c2d2/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A6%88%E5%A6%88%E6%8A%8A%E6%88%91%E7%9A%84%E6%B8%B8%E6%88%8F%E8%97%8F%E8%B5%B7%E6%9D%A5%E4%BA%86-3-%E5%AF%86%E5%AE%A4%E8%84%AB%E9%80%83%E9%A1%9E%E9%81%8A%E6%88%B2/id1409535084?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/4d/b9/8b/4db98bc6-5b60-7df4-fdd2-4138eff12b11/AppIcon-1x_U007emarketing-0-0-GLES2_U002c0-512MB-sRGB-0-0-0-85-220-0-0-0-8.png/512x512bb.jpg",
    "developer": "hap Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 334,
    "slug": "id1582427876",
    "name": "桃源深处有人家",
    "description": "《桃源深处有人家》是一款悠然治愈的国风山水田园经营手游。游戏以传统文化为基础，以温暖治愈为主题，为简单质朴的田园生活赋予青绿山水的国风美学，打造了一个朴实祥和的世外桃源。并获得「2023年最佳创新中国文化奖」、「第十届金茶奖·2023年度最值得期待游戏」、「金翎奖·2023年度最值得期待游戏」等诸多奖项。     【世界观介绍】  每个人心中都有一个桃源，  那里悠闲、温暖、安宁，  心念里有了桃源，它就会出现。  但，桃源并非逃避的港湾，  它是我们歇歇脚、缓一缓，  选择再次启程的地方。     【游戏特色】  耕作经营——建设专属于你的世外桃源  归园田居——享受安静恬淡的山居生活  古",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 548338,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ce/5b/6b/ce5b6b27-04c2-2b07-e366-7a6c7293efe9/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/43/c8/3c/43c83cba-957f-3382-e93c-f84906189890/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cc/cf/57/cccf5796-6eba-787d-a0df-de9332eee20b/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ac/d4/e6/acd4e6b3-b25f-b93e-6df0-8f8a7500811f/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5f/d7/d6/5fd7d65a-a0fd-edb1-3d30-27b957390f65/6.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%A1%83%E6%BA%90%E6%B7%B1%E5%A4%84%E6%9C%89%E4%BA%BA%E5%AE%B6/id1582427876?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/57/4a/75/574a757e-6560-23fb-62e7-27a124c6ed4a/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.jpeg/512x512bb.jpg",
    "developer": "Tencent Technology (Chengdu) Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 335,
    "slug": "id6443809818",
    "name": "节奏音符 - 钢琴练习大师老版",
    "description": "节奏音符，潮流回归！ 汇聚全网热门单曲，精心打磨的弹奏手感 在音符掉落至键位的时候点击或者长按键位  -经典的四键音乐玩法 -舒适、梦幻的动态主题效果 -速度可调，共15档速度 -每日挑战每日刷新，领取奖励 -S周挑战，赚取S高分即可赢取丰厚奖励 -海量歌曲库任你畅游音乐世界   让音符在指尖跃动，尽情享受音乐与演奏的快乐！",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 46904,
    "platform": "iPhone / iPad",
    "tags": [
      "节奏音符"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/cb/cc/1e/cbcc1e3f-11d1-437b-2477-8913c53e15ff/e0b16b29-d9ce-462e-85b5-dca6f5877dba_5.5_2.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/f3/d9/3a/f3d93aa3-aeda-c9b3-75bb-09f7f1eb5dfb/a2a616e8-7e2d-45ae-a826-10098b79cbc8_5.5_3.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/4f/7a/3a/4f7a3af0-2447-46c5-24ab-92fe34f9f8f3/f23dce62-561d-4c0a-9fc3-7d258b070391_5.5_1.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%8A%82%E5%A5%8F%E9%9F%B3%E7%AC%A6-%E9%92%A2%E7%90%B4%E7%BB%83%E4%B9%A0%E5%A4%A7%E5%B8%88%E8%80%81%E7%89%88/id6443809818?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a4/a2/43/a4a2434b-06f9-5505-83fa-4319f8fe082f/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "LIAO WENYAO",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 336,
    "slug": "id6479685041",
    "name": "星遇漂流瓶 - 专为女生设计的聊天软件",
    "description": "《星遇漂流瓶》是一款以星空为背景的陌生人社交聊天软件。 我们采用独创的风格，全新的设计，给人全新的社交体验。 我们针对女性用户的使用，做了诸多针对性的设计。 核心功能分为星海和星遇。 【星海】 在这里是大海的社交世界，大家可以在大海中扔漂流瓶，也可以捞漂流瓶。 功能上设计的是简单易用，让成年人的社交更简单更直接。 【星遇】 如果你是一个对功能拥有更高追求的人，那么星遇就是你的领域。 我们通过多个独创的功能，为你提供不同的社交体验。 有的功能，你可以和志同道合的朋友一起谈论感兴趣的话题 有的功能，你可以通过照片寻找喜欢的另一半。 在这里能够记录自己每天的生活日常、心情，能够将自己的想法、心情、观",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 13184,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c1/89/30/c18930f0-bb7c-6ed3-074b-77aa3643f05a/Frame_7816.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ac/e5/90/ace5901c-fd14-e407-f34c-e52f6d09ef3b/Frame_7820.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ca/68/2b/ca682bdd-5503-2f64-e047-3844c72b0f8c/Frame_7819.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%98%9F%E9%81%87%E6%BC%82%E6%B5%81%E7%93%B6-%E4%B8%93%E4%B8%BA%E5%A5%B3%E7%94%9F%E8%AE%BE%E8%AE%A1%E7%9A%84%E8%81%8A%E5%A4%A9%E8%BD%AF%E4%BB%B6/id6479685041?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8d/93/93/8d939349-de45-1cb9-f74a-09a5562bee6e/AppIcon-1x_U007emarketing-0-6-0-85-220-0.png/512x512bb.jpg",
    "developer": "利芳 吴",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 337,
    "slug": "id1267208127",
    "name": "同城在线-成人私密社区",
    "description": "同城在线-是一款基于同城地理位置的年轻人聊天交友平台。 在这里有高颜值、高情商真实的同城用户等待与你相遇，来寻找你的另一半灵魂吧~  为什么选择我们？ -海量真实用户，你想要Ta的样子都能找到 -超棒算法助力寻找最合适你的另一半 -在这里你可以畅所欲言，与同城极速搭讪聊天，简单高效  主要功能： 【初识推荐】优先推荐附近高品质、高颜值用户，喜欢TA就直接开聊! 【真人认证】拒绝照骗和不真诚行为,资料人工审核! 【心动速配】找到兴趣相同需求的Ta 【专属陪伴】寻找有趣的灵魂、和有趣的人实时畅聊  意见反馈： 如遇问题或者有好的建议，欢迎与我们联系！ 1、请在APP内【我的-设置-联系客服】反馈 ",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 45416,
    "platform": "iPhone / iPad",
    "tags": [
      "同城在线"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3f/59/e2/3f59e236-2edf-f392-708b-735a6df91dfb/2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bf/99/41/bf9941ac-960d-a042-faa7-6d0d267f5e57/1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e9/0d/7b/e90d7b59-91bc-b5ed-1d87-0959b8e92aac/4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/05/cb/ee/05cbeea1-8247-ae99-ff4c-4f5095c7f010/3.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%90%8C%E5%9F%8E%E5%9C%A8%E7%BA%BF-%E6%88%90%E4%BA%BA%E7%A7%81%E5%AF%86%E7%A4%BE%E5%8C%BA/id1267208127?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b3/90/85/b390853c-4960-7478-c975-496a8ce4a50c/AppIcon-0-1x_U007ephone-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Sichuan Tianxin Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 338,
    "slug": "id6447087374",
    "name": "蓝色漂流瓶信-同城社交聊天交友约会",
    "description": "你好，在吗？ - 无广告，更纯净。 - 文字聊天、简单纯粹。 - 从完全的陌生人到熟悉的陌生人。 - 有事没事聊几句。",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 24403,
    "platform": "iPhone / iPad",
    "tags": [
      "社交",
      "聊天",
      "社区"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4a/76/9d/4a769d5d-c4cd-ddb5-eff3-75cbcccaf47c/1284-2778-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e4/f5/6f/e4f56f83-7afa-d20f-48b8-0bb8981405ff/1284-2778-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6a/73/2c/6a732c19-f47f-b247-60fe-71de2b6ca2a1/1284-2778-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6d/1e/1a/6d1e1a8e-372a-e5f8-c722-fe091a913fdd/1284-2778-4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%93%9D%E8%89%B2%E6%BC%82%E6%B5%81%E7%93%B6%E4%BF%A1-%E5%90%8C%E5%9F%8E%E7%A4%BE%E4%BA%A4%E8%81%8A%E5%A4%A9%E4%BA%A4%E5%8F%8B%E7%BA%A6%E4%BC%9A/id6447087374?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/73/02/56/7302568d-c95c-eb21-e02f-47df6c15a945/AppIcon-0-0-1x_U007ephone-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "亚楠 高",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 339,
    "slug": "id988396858",
    "name": "花椒直播-直播视频聊天语音交友软件",
    "description": "花椒直播，发现精彩互动内容。 在花椒直播，你可以观看丰富的直播内容，与主播和社区用户实时互动。这里有才艺表演、音乐演唱、户外分享、游戏互动、生活记录、语音房和短视频等多种内容形式，让每一次打开都有新的发现。 才艺、音乐、户外、游戏、生活、聊天等多类型直播内容持续更新，发现更多有趣主播和精彩瞬间。 通过评论、点赞、连麦、语音房等方式参与互动，和主播一起分享现场氛围。 加入不同主题的语音房，听声音、聊兴趣，轻松参与多人互动。 浏览短视频和动态内容，记录生活，分享有趣时刻，发现更多社区精彩。 体验 3D 虚拟形象、服装和配饰，打造个性化展示方式，参与更多互动玩法。 花椒直播重视社区安全与内容治理，提",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.9,
    "reviewCount": 34581,
    "platform": "iPhone / iPad",
    "tags": [
      "花椒直播"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1b/74/0d/1b740dec-a21e-b2b5-4724-cf256521350b/002@2x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c1/eb/2f/c1eb2f8a-b307-3a3f-60fc-ca37cf24a1c0/003@2x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6b/34/38/6b3438bc-b5bf-a60c-0d4b-b05e27901645/006@2x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b2/9a/64/b29a644d-4de0-1a5a-28e7-b9cf9078e7b4/004@2x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6e/fa/5e/6efa5e9c-a2a1-b9fd-dfde-6cb51a402cfe/005@2x.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%8A%B1%E6%A4%92%E7%9B%B4%E6%92%AD-%E7%9B%B4%E6%92%AD%E8%A7%86%E9%A2%91%E8%81%8A%E5%A4%A9%E8%AF%AD%E9%9F%B3%E4%BA%A4%E5%8F%8B%E8%BD%AF%E4%BB%B6/id988396858?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/48/e1/63/48e163f2-4a4e-bb7d-e31a-acb49d8456ae/AppIcon-0-0-1x_U007emarketing-0-6-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Beijing Mijinghefeng Technology Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 340,
    "slug": "id1129695874",
    "name": "盖得排行-公正的排行榜",
    "description": "盖得排行：查排名，再消费！  你是否在购物时：  - 进入陌生领域，比如汽车和装修，却不知道什么牌子好？  - 被信息轰炸，一不小心就买到山寨货？  -自称吃货，却每天为吃什么犯愁？想看牙医，却找不到靠谱机构？  [盖得排行]能为你提供什么？  - 我们购买测评报告，在大量信息中筛选出有用信息，对每种商品进行多维度分析评价。  - 用户可以通过APP、官网、官微即时了解商品品牌信息、趣味性科普文章，助你成为避坑购物达人。  - 除了商品榜，我们还有吃喝玩乐、 教育、服务设施等排行榜，多家城市陆续上线。   如需帮助，请关注或联系：  微博@盖得排行App  微信公众号：盖得排行（微信号：gui",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 344300,
    "platform": "iPhone / iPad",
    "tags": [
      "盖得排行"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6c/3e/bc/6c3ebc8e-0686-0700-a4c1-a3ff76d4eb1a/1242x2688_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/18/9a/db/189adb3c-4194-c11e-63a3-6b3013186140/1242x2688_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b6/de/fe/b6defe4a-d6f4-df36-154a-c1bfec5d7b23/1242x2688_3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f9/45/08/f945083a-dd6d-1948-0627-1614ab89ec49/1242x2688_4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1d/71/5b/1d715b24-5095-0b28-6f81-f54480d48c68/1242x2688_5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9B%96%E5%BE%97%E6%8E%92%E8%A1%8C-%E5%85%AC%E6%AD%A3%E7%9A%84%E6%8E%92%E8%A1%8C%E6%A6%9C/id1129695874?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/39/a9/c9/39a9c9f6-5cf0-75b9-f011-d79b408cd95a/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Guiderank Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 341,
    "slug": "id6474171626",
    "name": "直返-购物返利省钱APP",
    "description": "直返，粉丝称赞“返利大王” *****网友为何都用直返App***** 买前先领隐藏券，买完还可得返利， 吃、喝、玩、乐、购一站式，便利&返利全享受，省钱省时间； 品牌特卖、清仓福利抢不停，每日准点上新！  【全网大额优惠券】 淘宝天猫京东饿了么携程美团拼多多大额优惠券，先领券再下单，低至1折！  【品牌特卖折扣】 好货折扣价，精选品质大牌，每日准点上新，正品保障，更买到放心！  【生活优惠】 外卖、电影、健身、学习、加油、用车。覆盖逾百万家线下门店，优惠服务，应有尽有！  【美好省钱理念】 自面世以来，提倡“为美好生活而省”，帮助大家省出美好生活。",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 164,
    "platform": "iPhone / iPad",
    "tags": [
      "购物",
      "比价",
      "电商",
      "直返"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/03/de/5e03de97-d405-8d25-e1b2-a289f782fcde/bd1e7b8e-2732-45ed-a7bd-63430ee86778_5.5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9e/b2/cf/9eb2cf23-7592-fa73-ff2c-7280a2242496/28e12f18-4746-4a34-a430-ce126f79f5f1_5.5_Uff082_Uff09.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d4/4f/0a/d44f0a0b-9716-2e7b-15b5-eb24f5305908/6cde518c-95bf-423e-a51c-890e4bb7c24c_5.5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9B%B4%E8%BF%94-%E8%B4%AD%E7%89%A9%E8%BF%94%E5%88%A9%E7%9C%81%E9%92%B1app/id6474171626?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b0/8b/9d/b08b9d18-a081-4498-d233-2e7fbb013fa0/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Hangzhou united shopping guide technology Co., LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 342,
    "slug": "id1383296825",
    "name": "粉象生活‑网购省钱返现AI比价",
    "description": "粉象生活 ——网购省钱专家，由淘宝客创始团队打造，准独角兽企业，累计服务 5000 万用户，为用户累计省钱超 120 亿元。 品牌 slogan：网购返现选粉象，AI 比价省更多 【AI 省钱管家｜买前比价，识别虚假促销】 收录 1 亿 + 商品比价数据，支持横向全网比价 + 纵向历史价查询。AI 智能分析价格走势，识别商家 “先涨后降” 套路，帮你判断当下是否适合入手，拒绝买贵踩坑。 【网购返现｜买后再省一笔】 支持淘宝、京东、拼多多、唯品会、抖音等主流电商平台，订单确认收货即可享受返现，返现比例高于市场平均 20%，叠加隐藏优惠券、平台补贴，多重优惠同享。 【一键价保服务】 24 小时监控",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 20794,
    "platform": "iPhone / iPad",
    "tags": [
      "生活",
      "日常",
      "实用"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b6/cd/c3/b6cdc373-5846-4a7c-a817-1fff9bcb40a2/1242_2688_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9f/0e/93/9f0e9318-522c-b4d1-a1f5-c166da0e0630/1242_2688_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3f/5e/ff/3f5eff04-20b7-3f83-f83c-74e6be740599/1242_2688_4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0f/bf/fc/0fbffc15-5e98-26dc-a762-7affc8959530/1242_2688_3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7a/0b/ad/7a0bad38-6d31-1ef0-de0f-1fa2cc513143/1242_2688_5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%B2%89%E8%B1%A1%E7%94%9F%E6%B4%BB-%E7%BD%91%E8%B4%AD%E7%9C%81%E9%92%B1%E8%BF%94%E7%8E%B0ai%E6%AF%94%E4%BB%B7/id1383296825?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f4/f3/ec/f4f3ecfc-7f01-bbd9-d405-eb55e1c43008/AppIcon-1x_U007emarketing-0-3-0-85-220-0.png/512x512bb.jpg",
    "developer": "Hangzhou Powder Elephant Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 343,
    "slug": "id1264485652",
    "name": "扫描翻译大师 - 图片转文字识别和翻译文件",
    "description": "扫描翻译大师是一款专业OCR图片文字识别软件，扫描速度快，文字识别准确率高,全能扫描王。 扫描翻译大师，完全免费！最方便快捷的ocr图片转文本应用，赶快下载吧！  - 最快扫描：只要对准纸质文件，立即完成扫描并识别 - 最快上手：就连老爸老妈三姑二舅，一打开就会扫描 -选择或者拍一张带有文字的照片，选取需要扫描识别区域，文本就会立刻识别呈现 -任何印刷文本或者图片文本都能扫描识别，并支持翻译、编辑、分享 -快速识别文字并转换  【联系我们】  我们每一次的进步，都离不开您的关注和支持，非常期待您反馈使用中的任何不爽和建议 ! 邮箱: 3ytv@163.com",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 12559,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/3f/03/82/3f03820c-8fc0-33bd-fa50-71c4781cb32c/85addaac-de89-429b-ab71-10b7369de684_hotpot.ai_design_iphone-8-plus-screenshot_id_U003dRBR8DtRbGSdc_1242_2208__U00283_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/15/a7/5d/15a75d99-4d24-f69d-16d2-8e7348a76b75/31ba0e0a-0d8e-41e5-aa7a-b73e1618c73e_hotpot.ai_design_iphone-8-plus-screenshot_id_U003dRBR8DtRbGSdc_1242_2208__U00282_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/87/a5/43/87a543ad-994f-7da6-7304-f36819967b6f/8082efdd-1d27-4ea2-a905-8ff6004e1993_hotpot.ai_design_iphone-8-plus-screenshot_id_U003dRBR8DtRbGSdc_1242_2208__U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/1c/02/5b/1c025b9d-74fe-88f1-309e-f702a0872a45/1970f370-2d04-4cf7-8056-346546edd21d_hotpot.ai_design_iphone-8-plus-screenshot_id_U003dRBR8DtRbGSdc_1242_2208.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%AB%E6%8F%8F%E7%BF%BB%E8%AF%91%E5%A4%A7%E5%B8%88-%E5%9B%BE%E7%89%87%E8%BD%AC%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB%E5%92%8C%E7%BF%BB%E8%AF%91%E6%96%87%E4%BB%B6/id1264485652?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/47/97/2a/47972ae1-052e-b528-16dc-037e1dc9940e/AppIcon-1x_U007emarketing-0-10-0-0-85-220.png/512x512bb.jpg",
    "developer": "地云 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 344,
    "slug": "id1249901692",
    "name": "白描-OCR文字识别与文件扫描全能处理",
    "description": "“当我需要快速识别图片中的文字，首先想到的就是白描。”  获得 App Store 首页推荐、华为应用市场耀星应用、OPPO 应用时刻、小米应用市场金米奖、金米奖 2018 年度应用、豌豆荚设计奖、豌豆荚 2018 年年度应用、少数派 2017 年年度应用、AppSo 官方推荐、最美应用 2017 年年度应用、360 市场年度应用等众多奖项的扫描应用。  初衷是为女朋友做一个方便读书做笔记的轻量化 OCR 文字识别工具。 现已升级批量识别与翻译功能，以及文件扫描功能。专注，专业，准确高效，轻松提取图片中文字信息，生成清晰扫描件。  -----使用场景----- 上课拍老师的 PPT 识别文字存",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 42538,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "白描"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/15/43/78/15437831-5239-9f62-05d8-c18164e1ede9/b8fd5238-79bc-4fa5-8edc-0f75efc7bc16_iphone01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/b4/8a/99/b48a9998-2efc-e0e3-8e29-d7fab127ea2c/ad71c898-8088-479a-8106-94176a429929_iphone02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/fc/0f/50/fc0f5071-11c6-6cda-eb1a-fc039bb6d92d/e0746bb6-4d4b-4312-9855-475bc2720f79_iphone04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/40/1d/56/401d5665-9420-f745-02be-f8223a9473be/15944b99-1ad8-46d7-847f-9d4fb9f39cdb_iphone03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/65/4c/91/654c9178-2f85-4301-2b95-25f8af85516e/9bc1e934-4f1a-4223-b2c5-66e7779809aa_iphone077.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%99%BD%E6%8F%8F-ocr%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB%E4%B8%8E%E6%96%87%E4%BB%B6%E6%89%AB%E6%8F%8F%E5%85%A8%E8%83%BD%E5%A4%84%E7%90%86/id1249901692?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1e/e3/e1/1ee3e110-fa9b-d24d-2f0a-071f028a46bf/AppIcon-0-0-1x_U007epad-0-1-0-85-220.jpeg/512x512bb.jpg",
    "developer": "新乐 陶",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 345,
    "slug": "id964405124",
    "name": "慧视银行卡识别-OCR快速扫描、识别银行卡信息",
    "description": "产品简介：  慧视银行卡识别是文通结合市场对自动扫描识别银行卡号的迫切需求，推出的一项OCR识别技术的应用。只需对着银行卡一扫就可获得银行卡号。慧视银行卡识别可提供SDK/API，进行二次开发，可以集成在任意APP中使其获得扫描识别银行卡号的功能。  产品特点：  • 用户只需通过手机摄像头扫描银行卡，即可自动识别出银行卡卡号； • 银行卡识别准确率高，识别速度快； • 可识别普通横版银行卡、竖版银行卡和异形卡；  • 采用视频识别，像扫二维码一样，扫描识别银行卡；",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 5,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/a4/3a/1a/a43a1aa2-01c4-fe45-0bed-7e0279a1ddea/mzl.sqqajhln.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/10/e9/1e/10e91eeb-3019-e101-ba10-f59882a4738f/mzl.vdkbijup.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/8d/cc/87/8dcc874e-beaf-4b8d-5c98-09ad0831cf82/mzl.kioolypr.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/a9/4b/25/a94b2517-1cc2-d400-9713-c2107613f025/mzl.sgzaamcq.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%85%A7%E8%A7%86%E9%93%B6%E8%A1%8C%E5%8D%A1%E8%AF%86%E5%88%AB-ocr%E5%BF%AB%E9%80%9F%E6%89%AB%E6%8F%8F-%E8%AF%86%E5%88%AB%E9%93%B6%E8%A1%8C%E5%8D%A1%E4%BF%A1%E6%81%AF/id964405124?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/44/a5/49/44a549f6-b5ea-6675-7cf5-aba11160a005/AppIcon-1x_U007emarketing-0-4-85-220.png/512x512bb.jpg",
    "developer": "Beijing Wintone Science & Technology Corporation Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 346,
    "slug": "starnote-pdf",
    "name": "StarNote笔记：手写笔记、PDF批注与刷题",
    "description": "功能全，随心用，沉浸式享受无纸化笔记之旅。   “当你开始记录，人生便有刻度。” StarNote 立志成为你一辈子的笔记伙伴，陪你向下扎根，向上绽放。 - 功能全： 无界笔记、多样笔刷、标签管理、自由摘录、页面留白……每一项核心功能都为学生学习、教师备课等场景量身定制，沉浸式体验触手可及。 - 随心用： 基础功能全面开放，无论是学习、工作还是生活，都能让你尽情享受记录的乐趣。  快来开启你的专属笔记之旅！  【多彩笔划 · 顺滑如风】 - 多样笔触： 钢笔、铅笔、荧光笔等多种笔触，搭配自定义设置，让每一次书写和绘画都精准流畅。 - 完备文具： 橡皮、贴纸、胶带、套索等辅助工具一应俱全，无限激",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 1440,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/49/5d/b3/495db30c-7833-a61b-0d98-d7fa27cf54a2/6.9_01.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3b/33/8e/3b338e9c-8595-726c-e7e7-4a8e503b36e4/6.9_02.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6c/50/b9/6c50b901-ea73-5c73-feb2-b52cfecca750/6.9_03.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/19/9d/73199d1d-4606-f9f6-0c03-9889fe2e1ba1/6.9_04.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/90/e7/e9/90e7e94c-9803-4be6-6f19-178830c1cb3b/6.9_05.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/starnote%E7%AC%94%E8%AE%B0-%E6%89%8B%E5%86%99%E7%AC%94%E8%AE%B0-pdf%E6%89%B9%E6%B3%A8%E4%B8%8E%E5%88%B7%E9%A2%98/id6740199654?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/de/df/a6/dedfa650-8314-1049-8fa8-0d2e57bf6683/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Onyx International Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 347,
    "slug": "ilovepdf-pdf",
    "name": "iLovePDF - PDF编辑和扫描工具",
    "description": "利用这个文件扫描和编辑工具，只需几分钟，你就可以阅读文件、转换文件格式、给文件添加注释，或者在PDF文件上签名。有了这个工具，你可以实现随时随地高效率工作。   手机扫描器   • iPhone和iPad扫描器：能够捕捉任何图片，然后保存为PDF格式；可以存为多个PDF。 • OCR文本识别： 能够将扫描的文本或图片转换为PDF格式，同时保持高准确度。     PDF转换器   • JPG转PDF：给文件拍照，然后将其保存为PDF格式。 • Office 文件转换器：将Office文件转换为PDF格式；将你的PDF文件转换成可编辑的Office文件，例如：Word、Excel、PowerPoi",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 18129,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "工具",
      "实用",
      "便捷"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/20/2f/3f/202f3f2e-6919-583c-b4f4-5b4f31feb02c/02d7544b-cd37-4da9-903d-ced852528708_5.5_inch_screen_1-24.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ea/55/41/ea5541a0-f182-2173-b340-e46f4f666e82/52d70395-30c1-4392-bc2b-8293140f648f_5.5_inch_screen_2-24.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5b/f2/9d/5bf29d41-a3ea-e201-b6e3-7ad6da3477cb/f7404d9c-aa22-4fd0-9cfc-9c0f2dff8125_5.5_inch_screen_3-24.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/79/3e/5d793e96-7f80-cc15-1247-4fb409d6bde6/1833f1b5-d9c6-4a1d-80c1-57ee72e752ed_5.5_inch_screen_4-24.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/49/94/f3/4994f304-7cda-a70d-8d46-a3ad36255370/e9397971-9052-4453-a255-c7dd6065ddae_5.5_inch_screen_5-24.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/ilovepdf-pdf%E7%BC%96%E8%BE%91%E5%92%8C%E6%89%AB%E6%8F%8F%E5%B7%A5%E5%85%B7/id1207332399?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/bd/d8/af/bdd8af79-1f72-3a87-87dc-dac7310f0bb4/logo-ilovepdf-glass-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "ILOVEPDF S.L.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 348,
    "slug": "id1366265585",
    "name": "全能扫描仪-拍文件相片照片扫描仪",
    "description": "全能扫描仪，效果媲美千元扫描仪的商务软件，同时拥有高精度图片文字提取功能，专业扫描软件。快速扫描文档、卡证(身份证等)、名片、相片、图片等，智能生成标准扫描件、精准文字识别、拍照翻译、PDF编辑修改导出一气呵成！  ——【应用特色】—— 【自动切边】360度拍摄，照样精准自动切边，去杂乱背景！ 【高清扫描】极速生成高清文档扫描件，无纸化文件保存！ 【多种文件】生成彩色/黑白/灰度/怀旧等扫描件。 【二次编辑】扫描件二次修订（涂抹擦除,手写批注,水印添加） 【便捷导出】扫描件/照片便捷导出JPG/PDF。 【拼图功能】证件、发票、习题、漫画拼到一张纸上。 【文件安全】文件加密扫描和处理，无需担心",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 90329,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/3c/38/92/3c389229-da52-4e53-e757-340aa942b980/mzl.txyqeczj.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/b8/66/e8/b866e8e2-1701-6cab-1fa6-18e7fc5e6a01/mzl.zjynqyeh.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/9a/c4/e4/9ac4e4fa-80a3-2b60-77b3-d7e0f536b74f/mzl.yplekujx.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/fd/72/6d/fd726da9-c5e3-e237-82d6-e689c36db9ff/mzl.mcyrhxlu.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/e5/5b/6a/e55b6a57-54a8-fc4b-07a5-621a19faea6e/mzl.itbuwfub.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%A8%E8%83%BD%E6%89%AB%E6%8F%8F%E4%BB%AA-%E6%8B%8D%E6%96%87%E4%BB%B6%E7%9B%B8%E7%89%87%E7%85%A7%E7%89%87%E6%89%AB%E6%8F%8F%E4%BB%AA/id1366265585?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b1/28/af/b128af32-1037-16a1-6781-8865f6e8d8fc/AppIcon-0-1x_U007emarketing-0-8-0-0-sRGB-85-220-0.png/512x512bb.jpg",
    "developer": "Shanghai Quentin network technology co. LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 349,
    "slug": "id1629864383",
    "name": "迅捷PDF转换器-全能pdf处理编辑",
    "description": "迅捷PDF转换器是一个专业高效的PDF处理工具，它能帮你在手机上将PDF文件快速转换成其他文档格式，同时还支持PDF合并、拆分、加密、解密和压缩等基础的PDF文档操作，操作简单，快捷；  软件功能： 1.PDF转其他：PDF转Word、图片、PPT、Excel格式，帮助更方便的处理PDF文件；  2.其它转PDF：Word转PDF、Excel转PDF、PPT转PDF、图片转PDF；  3.图片转PDF： 用户可以选择图片或拍照生成PDF文件；同时支持图片/拍照批量转PDF  4.PDF处理：支持合并、拆分、加密、解密和压缩等  5.PDF编辑：支持加水印、旋转、调尺寸&方向、加页码和提取图片等",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 1358,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bc/5e/bc/bc5ebc1a-7f00-384a-a6fa-746863e158c8/eddb2235-a03b-44f8-a5b5-c316cf896aa3__U4e0a_U67b6_U56fe1242x2208-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/35/47/69/354769b7-eff1-d747-cb88-210fe167ed3b/9215c7d8-69a4-45e6-9b16-2c3164a006be__U4e0a_U67b6_U56fe1242x2208-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ae/0f/45/ae0f459c-7bca-837f-f775-7a7399e1d7ca/2204da2a-34a4-4f0b-884d-5975062d9c41__U4e0a_U67b6_U56fe1242x2208-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e5/03/71/e503712d-7671-f8f3-5779-8dda719f64ee/b8648233-2fd3-407b-b9f7-2e882fc9c765__U4e0a_U67b6_U56fe1242x2208-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/83/4d/cb/834dcb4f-3f93-121d-ccac-074e27110b1b/c93b95d3-6f71-4a30-be7c-09b1dcf13ebd__U4e0a_U67b6_U56fe1242x2208-6.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BF%85%E6%8D%B7pdf%E8%BD%AC%E6%8D%A2%E5%99%A8-%E5%85%A8%E8%83%BDpdf%E5%A4%84%E7%90%86%E7%BC%96%E8%BE%91/id1629864383?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1a/83/59/1a8359e2-48de-6fd6-f37d-247fd5f06304/AppIcon-0-0-1x_U007emarketing-0-7-0-0-85-220.jpeg/512x512bb.jpg",
    "developer": "福新 杨",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 350,
    "slug": "ikey",
    "name": "ikey - 密码管理",
    "description": "ikey 是一款专注于账户与密码本地管理的工具应用。通过清晰的分类、标签、搜索和生物识别保护，帮助你更安全、更高效地管理日常账号信息。  【为什么选择 ikey】  • 本地优先：账户信息默认保存在你的设备上，不上传至开发者自有服务器 • 安全解锁：支持 Face ID / Touch ID，App 启动或从后台返回时需验证身份 • 界面清晰：首页总览、分类浏览、全局搜索，找密码更快 • 多设备适配：iPhone 与 iPad 均提供舒适布局  【核心功能】  ▸ 账户管理 创建、编辑、查看账户详情，支持用户名、密码、备注、网址等字段，一键复制常用信息。  ▸ 多账号支持 同一平台下可保存多个",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 4,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "ikey",
      "密码管理"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/da/ca/41/daca4177-9f37-f1e2-bc59-27ab168409dc/_U5206_U53d1_U5185_U5bb9_U9875.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fe/70/fe/fe70fe15-5d18-7a70-7161-9c1cd6abd923/_U5206_U53d1_U5185_U5bb9_U9875-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8c/dd/c3/8cddc306-d13e-c500-6825-970b8ef2ad42/_U5206_U53d1_U5185_U5bb9_U9875-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/00/ad/43/00ad434b-1a4b-954c-737e-485bc6cff493/_U5206_U53d1_U5185_U5bb9_U9875-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d3/1d/e4/d31de48b-8989-ed78-f820-3ed60cb1b2da/_U5206_U53d1_U5185_U5bb9_U9875-4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/ikey-%E5%AF%86%E7%A0%81%E7%AE%A1%E7%90%86/id6779347213?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c2/ee/01/c2ee01d3-2ee3-f35b-f036-8d55b7f1f313/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "育权 刘",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 351,
    "slug": "id1312167071",
    "name": "我的账号 - 应用游戏网站密码信息管理",
    "description": "你是否总在为这些事头疼？​​  × 忘记密码时，对着找回页面反复试错？ × 所有账号用同一个密码，怕一个泄露全完蛋？ × 换手机/重装系统后，根本记不清哪些设备还登录着账号？  ​这些安全隐患，其实有1个工具就能解决——「我的账号」​​  它不只是密码管理器，更是帮你省心、安全、高效管理所有账号的「全能管家」。  ​核心功能：3秒解决日常麻烦​  * 一键记录+自动填充​：     存账号密码时，2FA动态码也一起记；     登录网页/APP时，直接点击填充，告别手动输入的麻烦。  * 高安全性密码生成​：     为每个账号生成复杂密码（字母+数字+符号混合），再也不怕“123456”式弱",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 143,
    "platform": "iPhone / iPad",
    "tags": [
      "我的账号"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e2/3c/d6/e23cd68c-e95d-eb3a-6de7-4e976e4f8ac8/mzl.ruocrvml.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cb/e2/55/cbe25510-b79c-c96f-70c0-9662f9a32bc1/mzl.eylmwstk.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9b/eb/67/9beb6751-03dd-3142-9d51-3ffee534e7a2/mzl.mhjklvyy.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/bc/37/ed/bc37ed4f-57ad-1870-a9b8-8c2e01493b9f/mzl.nxiikrvc.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/90/b7/a4/90b7a42c-f7e2-849a-f55f-33da1ba5873f/mzl.qpoidkan.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%91%E7%9A%84%E8%B4%A6%E5%8F%B7-%E5%BA%94%E7%94%A8%E6%B8%B8%E6%88%8F%E7%BD%91%E7%AB%99%E5%AF%86%E7%A0%81%E4%BF%A1%E6%81%AF%E7%AE%A1%E7%90%86/id1312167071?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c7/d0/27/c7d027a8-2264-e7d1-cc67-8f15b5e59569/AppIcon-0-0-1x_U007emarketing-0-6-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "俊锋 仝",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 352,
    "slug": "id912133264",
    "name": "密码小管家－账号密码管理小助手",
    "description": "现在生活中经常需要用到各种账号和密码，每个人都拥有着几个或者几十个账号与密码，你还在为记不住用户名与密码而烦恼么，试试密码小管家吧，它可以帮你记住你的每一个用户名与密码，让你再也不用为记不住用户名与密码而发愁啦。  功能： 1、进入应用需要输入密码，在支持Touch ID的设备上支持使用Touch ID验证解锁进入应用。 2、可以选择密码类型（如：网站登入、聊天账号、银行卡等）添加账号密码信息。 3、支持二次加密，可以对单独的账号密码类型进行加密，更好的保护账号密码的安全性。 4、支持隐藏加密的账号密码类型。 5、支持给账号密码添加文字描述以及图片描述，对账号密码信息一目了然。 6、支持随时添",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 156,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/ab/26/0e/ab260eed-2b26-05b0-0ff0-08da1a7af0c7/mzl.vhekvfjk.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/43/3f/34/433f34c1-9e48-479e-d1d4-9cb14d603d8e/mzl.wctadbbx.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/67/1b/31/671b31e4-e897-8492-8d70-51b64450668f/mzl.knzwdtzd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/98/f0/be/98f0bea9-467d-2ba7-5e6f-2540dab2b9d2/mzl.sarqdhed.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/11/53/44/1153443e-5ed2-a4b3-b54e-bc66ae27b953/mzl.dbknerps.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AF%86%E7%A0%81%E5%B0%8F%E7%AE%A1%E5%AE%B6-%E8%B4%A6%E5%8F%B7%E5%AF%86%E7%A0%81%E7%AE%A1%E7%90%86%E5%B0%8F%E5%8A%A9%E6%89%8B/id912133264?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/77/b2/a3/77b2a34f-a67d-dbd3-231f-283dd80bfe97/AppIcon-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "周成 唐",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 353,
    "slug": "wifi",
    "name": "WiFi密码-热点管理专家",
    "description": "【产品简介】 这是一款智能WiFi密码管理工具，为您安全免费上网保驾护航，是朋友，同学，家人之间共享密码的一款好用的工具。  【产品特色】 1、为WiFi上网太多，密码不安全提供解决方案。 2、为您安全免费上网保驾护航。   【联系方式】  cnmaps@qq.com   【官方网站】  http://www.cnmaps.net  【官方微博】 http://weibo.com/cnmaps",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.6,
    "reviewCount": 4910,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/9f/6c/08/9f6c08dc-5de8-7bea-8841-463d61ec0c5e/mzl.rlxzspqm.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/b3/bf/67/b3bf672b-0153-32a6-656e-0e04385ec229/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/c8/1e/19/c81e1997-a63b-6d29-1607-ba7b1ae6cafa/mzl.pemigunp.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/wifi%E5%AF%86%E7%A0%81-%E7%83%AD%E7%82%B9%E7%AE%A1%E7%90%86%E4%B8%93%E5%AE%B6/id1308961915?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/54/91/7c/54917cad-6180-9701-0223-e198d60dc862/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "祥琦 孔",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 354,
    "slug": "id548984223",
    "name": "文件全能王-隐私文件管理器",
    "description": "＃最强大的文件管理工具，最高在30个国家排名总榜第1，装机必备，不下后悔！＃ ＃PC、苹果设备之间自由传输图片、文件＃ ＃内置网址导航浏览器，更安全＃ ＃超强视频播放器，文件阅读器 # ＃异地文件分享：长按要发送的文件，从弹出的菜单中选择“打开方式” 点击微信（或类似应用）即可分享文件给异地的好友。  您还使用连接线在手机和电脑之间拷贝文件吗？ 您还在发愁电脑上的视频无法在手机上播放吗？ 您还在担心手机上的照片或者视频等隐私泄露吗？  您还在郁闷无法打开邮件附件里的压缩文件吗？ 您还在烦恼手机上的文件管理工具如此难用吗？  文件全能王的用途： ＃ 把你的手机变成无线U盘，随时随地阅读、处理文件",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 18113,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/31/05/96/31059629-6708-22f1-bf8f-fc637818d3ea/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/50/ff/1f/50ff1fe3-0d65-3880-7514-c9d4b0c91d12/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/a0/e8/b3/a0e8b3f6-e94c-fd0c-361a-2424b9566568/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/7d/f2/4d/7df24d43-a1b1-fef2-7f28-5fb9610bf3df/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/09/29/c8/0929c870-23c6-3ac7-8762-9cec75bb78df/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E5%85%A8%E8%83%BD%E7%8E%8B-%E9%9A%90%E7%A7%81%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86%E5%99%A8/id548984223?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/c2/65/a4/c265a476-f73e-7b40-b7e0-01853415b2af/AppIcon-0-0-1x_U007emarketing-0-0-0-6-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Shenzhen Youmi Information Technology Co. Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 355,
    "slug": "id1566528614",
    "name": "文件管理 - 文件管理器",
    "description": "核心功能：  - 文件管理 支持新建目录、文件重命名、移动、删除，搜索，排序等操作 支持按类型、名字、日期、大小文件排序 支持从系统相册、icloud批量导入照片、视频等文件 支持应用锁，支持指纹，面容识别解锁 支持网络视频嗅探及下载，编辑  - 支持格式 文本文件：TXT、DOC、DOCX、PDF、XLS、XLSX、PPT、PPTX、PAGES、NUMBERS等 图像文件：JPG、JPEG、HEIC、WEBP、PNG、GIF、PDF等 视频文件：FLV、RMVB、MP4、MVB、AVI、MPG、MPEG 、VOB、RM、RMVB、3GP、ASF、MPG、MPEG、MPEG4、TS、MOV、M",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 14246,
    "platform": "iPhone / iPad",
    "tags": [
      "文件管理"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f4/c2/f9/f4c2f93b-8c95-0384-9199-2625f96d5a85/2249a515-5182-49bd-8dd2-90719eb88975_IMG_8165.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3f/95/18/3f95187a-c0ce-e1e9-bc06-5039f1cc6ef8/40bc936e-84f6-44c7-b196-0095ae2510be_IMG_8126.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d7/43/b2/d743b27b-0524-5c86-ba5d-641dfefbbbb3/IMG_8371.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d0/d9/5c/d0d95ca0-6acd-b7e6-b596-44cc37d6f77d/IMG_8372.JPG/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/42/01/e0/4201e0f1-a712-42e9-e13c-5b5e865049a2/f5b58422-d53e-4c6f-b76a-aedf27563bcc_IMG_8129.JPG/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86-%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86%E5%99%A8/id1566528614?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a9/85/16/a9851693-e45e-e356-a295-e5a7c049371b/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "东琴 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 356,
    "slug": "id6780591952",
    "name": "文件管理助手",
    "description": "FileXip 是一款专为 iPhone 和 iPad 设计的简洁而强大的文件管理器。您可以本地浏览、整理、预览和编辑文件，并利用专业的归档工具及内置的网络传输功能进行操作。  文件管理 • 支持列表和网格视图，可按名称、日期、大小或类型排序 • 即时搜索文件；支持通配符与内容匹配的高级搜索功能 • 在“文件”应用中创建文件夹和文本文件，以及重命名、删除、共享和导入文件 • 支持多选操作，可批量复制、移动、压缩或删除文件 • 主仪表盘显示存储概览、文件分类及最近使用的文件  专业级压缩包管理 • 支持打开 ZIP、JAR、TAR、TAR.GZ、GZ、7z 和 RAR 格式的压缩包 • 树状视图",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": "¥38.00",
    "rating": 4.4,
    "reviewCount": 59,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1b/08/5c/1b085c85-5773-a4da-5ca7-47bf8ef9a2b9/_U672a_U547d_U540d_U9879_U76ee-frame-4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e4/91/78/e491785b-153a-6672-1522-e262e5814bda/_U672a_U547d_U540d_U9879_U76ee-frame-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d2/24/ea/d224ea93-6ba8-4a83-0477-9c1d3c55f0e1/_U672a_U547d_U540d_U9879_U76ee-frame-6.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8b/4c/d5/8b4cd5a7-0e00-fcc4-1e37-f2b9fb4b50d6/_U672a_U547d_U540d_U9879_U76ee-frame-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ea/58/09/ea5809ad-abee-4e2e-1c1b-379340a469b4/_U672a_U547d_U540d_U9879_U76ee-frame-2.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86%E5%8A%A9%E6%89%8B/id6780591952?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/11/96/d8/1196d8b7-24b8-f6be-c72e-3e1942896293/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "强 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 357,
    "slug": "id1566779571",
    "name": "大隐隐私",
    "description": "一个简单的隐私相关App，提供： 隐私报告，隐私相册，独立拍摄，照片清理等工具",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 7,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "大隐隐私"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ad/62/52/ad625292-4961-2978-5979-9faf807565ce/01_HomeScreen_Category_0_23CCF671-86D2-4C4E-8311-7DDE4AB0C4D0.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6b/01/6d/6b016d94-e3bd-0c53-455a-ee6abdd11532/04_PrivacyReport_0_D045A20A-332F-4992-9FE1-E4FF307EC4DF.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/62/01/13/620113e4-0402-089f-3452-f2d14bbfb1be/05_PrivacyAlbum_0_F39A4BFD-0DAF-4F43-BCA1-3F6514EB8ACB.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f5/cc/44/f5cc440c-3818-14ae-3278-49ef6c2679f3/06_MoodRecorder_0_0895673F-0860-470B-8AC4-386412258064.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/b2/40/20b240db-ea42-9e38-1fb1-c8f00ca6cb16/07_Record_0_44FAFBF7-CCE4-4733-8FAA-AEDC9953956D.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A4%A7%E9%9A%90%E9%9A%90%E7%A7%81/id1566779571?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/51/12/76/511276b4-1795-91a3-b7cc-bc0e8aaf12ad/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "悦诚 景",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 358,
    "slug": "id1661048017",
    "name": "蝙蝠-安全加密聊天软件",
    "description": "蝙蝠是一款专业的加密聊天软件，依托多年技术积累，致力于为全球用户提供高效、安全的沟通体验； 我们采用高强度加密技术与完善的通讯功能，为用户的信息安全提供专业保护。  【安全防护】 全程加密通信 - 信息与文件加密传输，保障信息与文件在传输过程中的安全。 私密对话模式 - 自定义对话留存规则，支持截屏提醒。 加密空间 - 重要文件与备忘录本地加密存储，保障数据安全。  【核心功能】 多媒体传输 - 文字、图片、语音、视频、文件高速加密传输。 高清通话 - 提供流畅的加密语音 / 视频通话，支持多人通话。 多端同步 - 手机、电脑、平板多设备同时登录，消息同步便捷。  【创新互动】 虚拟化身 - ",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 2759,
    "platform": "iPhone / iPad",
    "tags": [
      "蝙蝠"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5c/56/b1/5c56b189-189e-ffd8-844d-54352522a66a/plus_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7e/4d/2f/7e4d2f1b-762c-25a6-e722-1043451417d7/plus_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/be/f6/6c/bef66c4b-ac61-2d8b-e04a-0c9527933957/plus_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/3f/41/523f4184-3119-88f7-ee2c-1d7ebe9f6352/plus_06@2x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/72/9f/f4/729ff470-328f-d318-ddc9-65080874581c/plus_05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%9D%99%E8%9D%A0-%E5%AE%89%E5%85%A8%E5%8A%A0%E5%AF%86%E8%81%8A%E5%A4%A9%E8%BD%AF%E4%BB%B6/id1661048017?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/63/d1/fe/63d1fef6-f315-d3a3-faf1-dfa7040fa96f/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "ChengDu Ciyuan zhishi Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 359,
    "slug": "id6762948525",
    "name": "隐私播放器-私密视频照片加密秘库",
    "description": "隐私播放器是一款本地媒体管理工具，支持你在设备上查看、整理和播放个人视频与图片内容。  你可以使用本应用： - 导入本地视频、图片文件 - 在应用内管理个人媒体内容 - 播放本地视频内容 - 将部分内容保存到系统相册 - 使用隐私库加密功能提升内容访问安全性  功能说明： - 应用主要处理你主动选择导入的本地媒体内容 - 媒体内容默认保存在设备本地 - 应用支持通过系统权限访问照片，用于导入或保存你主动选择的内容 - 隐私库加密功能为会员服务内容，订阅与续费规则以应用内页面及 App Store 订阅信息为准 - 恢复购买功能支持你恢复当前 Apple ID 下已生效的会员权益 - 为持续优化",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/29/95/2d299547-dd6f-88e8-caa1-4cb720fe26f9/ios_4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/70/d0/44/70d04446-bb06-4f4c-33dc-c98b65fccd60/ios_5.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/45/f0/77/45f077d1-c0b4-8d5a-49c1-52ddbd22c999/ios_6.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/81/09/3d/81093d35-5c0b-1e6d-c2b5-b6f7e1776ec2/ios_3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fa/4a/71/fa4a7158-46ae-31a0-d6d6-fb03734fd712/ios_2.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9A%90%E7%A7%81%E6%92%AD%E6%94%BE%E5%99%A8-%E7%A7%81%E5%AF%86%E8%A7%86%E9%A2%91%E7%85%A7%E7%89%87%E5%8A%A0%E5%AF%86%E7%A7%98%E5%BA%93/id6762948525?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/96/10/a1/9610a1ce-fd23-301c-cfe9-8d95d32b2c93/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Leixing Network Technology Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 360,
    "slug": "id1535727202",
    "name": "朝暮计划-自律打卡学习计划清单提醒管家与日程安排工作app",
    "description": "朝暮计划包含日程提醒、习惯打卡、番茄专注、生日提醒、记事本等功能。  你是否也有这样的时刻：明明列好了学习计划，却总被手机消息打断；想坚持早起、背单词、喝水，打卡三天就不了了之；重要的纪念日、还款日一忙就忘；待办事项记在脑子里，越想越焦虑……时间悄悄溜走，计划停在了纸上。 朝暮计划是一款集日程计划、待办清单、习惯打卡、番茄专注、倒数纪念日与手机备忘录于一体的时间管理 App，帮你把学习目标、工作安排和生活琐事装进一份清晰的计划里，用一次次计划打卡，把自律变成习惯养成的日常。 忙碌的一天却收获甚微，经常忘记亲人的生日，平时时间利用效率非常低，坚持即将到达的目标却很快放弃！朝暮计划帮助你解决以上问",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 28401,
    "platform": "iPhone / iPad",
    "tags": [
      "朝暮计划"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3b/d0/1a/3bd01a0f-1085-c68d-db89-9a975dc5433b/5.5-_U9996_U56fe.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9a/98/88/9a9888a7-97e0-4099-56a5-4e327fcce5cd/d5fc86ce-50da-4120-aac7-4fc5b0da68db_5.5_U4e13_U6ce8_U7edf_U8ba1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3c/3b/65/3c3b6514-db03-46da-3ffe-2da9314eb2e4/e00ffe67-da1a-465b-9761-07ba446ea769_5.5_U5c0f_U7ec4_U4ef6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3d/4f/69/3d4f69cf-f671-4781-6a03-99ce9fc431be/c04b17f7-3d10-4d80-848b-72264fc9134f_5.5_U4e13_U6ce8_U65f6_U949f.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c2/6f/79/c26f7938-592e-70fe-2420-b869c0fd4feb/1d13740e-a6e1-4876-8cfe-629871a7d7a9_5.5_U5012_U6570_U7eaa_U5ff5_U65e5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9C%9D%E6%9A%AE%E8%AE%A1%E5%88%92-%E8%87%AA%E5%BE%8B%E6%89%93%E5%8D%A1%E5%AD%A6%E4%B9%A0%E8%AE%A1%E5%88%92%E6%B8%85%E5%8D%95%E6%8F%90%E9%86%92%E7%AE%A1%E5%AE%B6%E4%B8%8E%E6%97%A5%E7%A8%8B%E5%AE%89%E6%8E%92%E5%B7%A5%E4%BD%9Capp/id1535727202?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b6/82/ae/b682ae33-7bbc-67bb-dcc7-2e26431ce564/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Bstmle Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 361,
    "slug": "id1187285712",
    "name": "每周视图，每周，日记，电子记事本，日历",
    "description": "您好! 如果您正在阅读本文，那么您正在寻找完美的日记软件！恭喜您 - 您已经找到了需要的日记软件！   您不需要在您的皮包里随身携带纸质日记，不要担心您在家里忘了它，并且在最不合时宜的时刻找一支笔来做笔记！   目前最普通的日记软件与“周类” 功能应用于您的智能手机！如果您特别喜欢计划每周和每周的每一天，请您使用我们的软件！  与其他日记软件之间的主要区别：简单的使用方法，另外，我们的日记软件接近纸质日记用。所有的您的笔记、日历、重要任务和计划总是在您的手机中。  我们的计划管理软件容易使用，您不会找到复杂输入系统 (我们在通常的模式输入文本) ，以及与不同日历同步。  主要类型是“周”，最便",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 196,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/88/8c/7b/888c7b29-71b8-50b8-99f8-7a756508ed4d/48427d40-51cb-40a2-917a-ad8a61ce4617_Iphone-5.5_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/01/a6/a1/01a6a159-840f-b1fb-0ddc-03c9be79132d/3b6fc9b1-5875-4df5-8773-b48a936f7e88_Iphone-5.5_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7c/5d/96/7c5d962a-9663-0d2a-4f67-bc560d361604/619d8272-a37e-4561-9456-1b80edc82d3b_Iphone-5.5_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/88/98/42/88984207-e41c-0a2b-b79c-2a85f5da52f1/12b80e18-3e48-43e9-b9e5-7e0e60c80545_Iphone-5.5_04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/71/ba/de/71bade49-af54-6dc6-b9af-70099b447dcf/7c9b2efd-7200-4fac-aedb-0dc8ea9eace0_Iphone-5.5_05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%AF%8F%E5%91%A8%E8%A7%86%E5%9B%BE-%E6%AF%8F%E5%91%A8-%E6%97%A5%E8%AE%B0-%E7%94%B5%E5%AD%90%E8%AE%B0%E4%BA%8B%E6%9C%AC-%E6%97%A5%E5%8E%86/id1187285712?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cd/6e/b0/cd6eb030-cf3c-1a4c-82e7-ff13c663e6f8/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Digital Legal Tech, Societatea cu Raspundere Limitata",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 362,
    "slug": "id1108187841",
    "name": "提醒事项",
    "description": "“提醒事项”可让你更轻松地记住待办事项。你可以用它跟踪日常生活中的所有待办事项，包括日常采购清单、工作项目或要跟踪的任何其他事项。同时可通过 iCloud 轻松地让所有设备保持同步，使提醒事项始终随时可用。  功能   快速且易用 • 通过语音使用 Siri 创建提醒事项，或将“提醒事项”添加至控制中心或 iPhone 操作按钮，以便随时随地快速创建提醒事项。 • 在“日历” App 内创建、编辑和完成定时提醒事项。 • 将小组件添加到 iOS 和 iPadOS 上的主屏幕或 macOS 上的通知中心，以查看和完成提醒事项。  • 使用杂货列表自动将相关商品划分到乳制品和农产品等分区，让购物变",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 158807,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "提醒事项"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7d/32/05/7d3205f7-0852-ae6e-8623-d259d66b13ae/iPhone_1_Today.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e6/dc/89/e6dc89bb-4cda-eb0b-e931-7691c0e773c7/iPhone_2_Magic_Compose.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/80/dd/b4/80ddb46d-d88f-72ad-e869-7baf6a502c9a/iPhone_3_Groceries.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a5/5d/f0/a55df048-61b7-3fef-e7ff-c572a498d120/iPhone_4_Urgent_Reminder_Alarm.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a1/5d/ff/a15dff0c-75f6-9b37-ca05-0adfd46f0db6/iPhone_5_Urgent_Reminder_Lockscreen.PNG/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8F%90%E9%86%92%E4%BA%8B%E9%A1%B9/id1108187841?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4b/b4/39/4bb43986-4714-adc7-459a-1b7c7aafff1d/remindersCalistoga-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Apple Distribution International",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 363,
    "slug": "todo-2",
    "name": "Todo - 待办事项和提醒清单",
    "description": "简洁易用的任务和待办事项清单工具，以列表的方式来组织管理你的日常事务，让你一目了然，通过几个简单的手势操作就可以添加，删除和改变事项，并可设置时间提醒。我们还提供了多种主题颜色和铃声给你选择，快来下载体验啦！  使用提示：  (1) 下拉列表新建事项； (2) 右滑列表完成该事项；  (3) 左滑列表删除该事项； (4) 长按列表移动选项；  (5) 上拉列表显示菜单选项； (6) 点击闹钟图标设置提醒时间。",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 83,
    "platform": "iPhone / iPad",
    "tags": [
      "Todo"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/9a/e8/2e/9ae82e9f-fbf7-07a9-a8a3-6d828abcc433/mzl.afusrzik.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/a2/69/63/a26963f3-c226-8865-1695-3fffe45533ed/mzl.pqnwises.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/87/a3/ad/87a3add5-d953-c0ad-263b-5317b24a1fe5/mzl.juymlwhc.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/e2/c6/3a/e2c63a1f-b0dd-df13-7d24-0aadc79c3c44/mzl.rekdlaet.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/d3/92/39/d392391e-a198-5762-22bb-632feac83779/mzl.nmnxiscf.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/todo-%E5%BE%85%E5%8A%9E%E4%BA%8B%E9%A1%B9%E5%92%8C%E6%8F%90%E9%86%92%E6%B8%85%E5%8D%95/id675662038?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/c1/27/59/c127596d-8d4b-6118-08c6-e4a750972552/AppIcon-0-1x_U007emarketing-0-85-220-0-2.png/512x512bb.jpg",
    "developer": "Shenzhen Brown Bear Technology Co., LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 364,
    "slug": "id626144601",
    "name": "滴答清单: 任务打卡日历番茄钟和时间管理提醒事项",
    "description": "滴答清单，一款轻便的待办事项(Todo)、日程管理(GTD)应用，全球逾千万用户的共同选择。它可以帮你制定项目计划、设置会议提醒、 安排行程规划、保持工作专注，还能用于记录备忘、整理购物清单。滴答清单集计划表、备忘录、日程清单、打卡习惯、倒数纪念日、笔记、便签、闹钟、日历、番茄钟、在线协作多种实用功能于一体，是你高效办公、目标管理、习惯养成及便捷生活的得力助手。  滴答清单多次得到 App Store 首页及专题推荐，获得过小米「金米奖」，Vivo「极光奖」，豌豆荚「设计奖」，被好奇心日报、少数派等多家媒体推荐报道。  【高效规划】 - 多平台同步：云端同步。可从手机、平板、网页等设备随时随地",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 149368,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/42/b4/9a/42b49a52-06a1-7a6a-90bb-f9053e167a84/1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/81/97/85/81978500-1998-3189-99b5-7c9a826a5d58/2@1x-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f3/14/6f/f3146f2b-5790-bc5f-e949-ecbaf59e16bf/3@1x-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9b/50/d2/9b50d28a-95f4-9cc0-5e84-b071a8afa86b/4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e8/63/1d/e8631d37-11ea-4171-8438-4500cb4476a1/5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%BB%B4%E7%AD%94%E6%B8%85%E5%8D%95-%E4%BB%BB%E5%8A%A1%E6%89%93%E5%8D%A1%E6%97%A5%E5%8E%86%E7%95%AA%E8%8C%84%E9%92%9F%E5%92%8C%E6%97%B6%E9%97%B4%E7%AE%A1%E7%90%86%E6%8F%90%E9%86%92%E4%BA%8B%E9%A1%B9/id626144601?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f7/26/7b/f7267b86-fcd2-3ce3-1c3f-d5aab1816e37/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Appest Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 365,
    "slug": "itd",
    "name": "iTD-极简待办任务管理助手",
    "description": "iTD 是一款轻量级的待办清单(Todo List)、待办事项、日程管理（GTD）和事项提醒工具。它可以帮助你高效的制定项目计划、行程规划安排、各种纪念日提醒等各种任务事项。 【功能介绍】 -快速创建：方便快捷，随时记录。 -任务列表：今日专注，分类查看。 -日历视图：日程计划，尽然有序。 -数据统计：专注数据，复盘有数。  使用我，解决你生活中的难点，提升你的效率！ =======================  【关于广告】 本应用免费使用，通过 Google AdMob 展示广告维持运营，广告形式包含开屏广告、横幅广告与插页广告。 您可在「我的」页面选择观看激励视频广告，获得当天免广告",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "iTD"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d9/43/27/d94327a0-f8d4-6640-02cf-a3da838bbb30/e190817d-1684-4a3a-a828-1b54215e4076_5.5.1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7e/cd/7b/7ecd7bc1-6df9-adce-d869-21e8a48b3deb/b63f9574-2617-431f-bf83-323a81e72ba3_5.5.2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a8/13/fa/a813faf7-45bf-6095-54c9-003e86eae6d8/eb913378-068d-401c-b45d-0afc448b3647_5.5.3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9e/26/84/9e268419-263a-0b13-bd1e-14375d84eb86/5da037b2-de2e-4593-8bae-f72b74e3c286_5.5.4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/itd-%E6%9E%81%E7%AE%80%E5%BE%85%E5%8A%9E%E4%BB%BB%E5%8A%A1%E7%AE%A1%E7%90%86%E5%8A%A9%E6%89%8B/id1660384687?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/76/0f/70/760f70c0-71b0-ff2e-0cb0-94a240a88583/AppIcon-1x_U007ephone-0-11-0-85-220-0.png/512x512bb.jpg",
    "developer": "Beijing Eagle Soft Navigation Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 366,
    "slug": "osleep",
    "name": "Osleep: 疗愈冥想睡眠",
    "description": "在忙碌和压力之中，给自己一段安静的时间。 Osleep 帮助你放松身心，缓解焦虑，拥有更好的睡眠。  通过白噪音、冥想引导和舒缓助眠音乐，你可以随时找到属于自己的宁静时刻，让情绪慢慢平静下来。  主要功能  白噪音放松 海浪、雨声、森林等自然声音，帮助屏蔽外界干扰，营造放松环境。  冥想引导 简单易跟随的冥想练习，帮助缓解焦虑、释放压力，让思绪慢慢沉静。  助眠音乐 柔和舒缓的音乐与氛围声，陪伴你放松入睡，改善睡眠质量。  24小时声音空间 随时进入声音直播间，聆听冥想与白噪音，也可以与他人互动交流，在安静的氛围中找到陪伴感。  当压力来临时， 给自己几分钟，深呼吸，慢慢放松。  Osleep",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 8,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e4/77/e8/e477e874-1e59-0b1f-e986-ae8900392f0e/1__U62f7_U8d1d.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cd/51/51/cd5151fe-f1b2-590a-226b-d46c625fba05/2__U62f7_U8d1d.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/b7/1b/89b71bf1-6bf5-87b4-a579-6dd76474e0af/3__U62f7_U8d1d.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/56/62/4a/56624a2f-79b6-8382-50fa-30cb1be6cae5/4__U62f7_U8d1d.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/aa/ec/37/aaec375c-c8ee-eace-a557-b4f7427904e4/5__U62f7_U8d1d.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/osleep-%E7%96%97%E6%84%88%E5%86%A5%E6%83%B3%E7%9D%A1%E7%9C%A0/id6449084090?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/09/cf/df/09cfdf3c-fc8b-1604-10b3-16ad1f7e4d37/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "SATIFIRE LIMITED",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 367,
    "slug": "aura",
    "name": "Aura: 缓解焦虑·冥想·睡眠",
    "description": "凌晨两点，惊恐突然袭来，只有你独自面对。这一刻，打开 Aura：轻点 SOS，一个平静的声音会陪你一呼一吸，直到这波浪潮过去。它总会过去，而 Aura 会一直陪着你，直到它过去。  然后，Aura 会帮你越来越不需要它。  【用数据说话，而不是靠猜】 第一天，你会花 2 分钟完成 GAD-7，这是心理治疗师常用的 7 题焦虑自评量表。这就是你第 1 天的分数。第 7 天和第 30 天再测一次，把结果放在一起对比。不是模糊地觉得“好像好些了”，而是一个真正变化了的数字。  【当惊恐来袭】 在任何页面，轻点一下就能打开 SOS。节奏呼吸、着陆技巧（grounding），以及在焦虑达到顶峰时把你拉回",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 33,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "缓解焦虑",
      "冥想",
      "睡眠"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fa/99/a8/fa99a849-2058-ecd9-14c6-9ef5380a2fbe/01_hero.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/43/65/f9/4365f927-68d6-b59c-4125-0b2950c14834/02_sos.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9d/e3/f0/9de3f0fd-3f72-8600-b448-e690898d6c15/03_explore.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/33/e6/d8/33e6d8bf-68db-2498-06a8-6a2ce255630a/04_course.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/06/cb/d8/06cbd81e-9e55-f7c7-d0bb-9d19787c90ef/05_today.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/aura-%E7%BC%93%E8%A7%A3%E7%84%A6%E8%99%91-%E5%86%A5%E6%83%B3-%E7%9D%A1%E7%9C%A0/id6776121093?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/dc/4f/07/dc4f07f5-1232-38f9-e426-5e6da7b10b6e/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Jon Johnson",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 368,
    "slug": "id6447752327",
    "name": "熊猫睡眠-睡眠监测,打鼾梦话,白噪音,助眠,深度睡眠,闹钟",
    "description": "熊猫睡眠，提供个性化睡眠管理方案，专属你的健康睡眠管家。精准记录睡眠全程、分析睡眠行为，生成可视化睡眠报告，清晰呈现睡眠状态。助力改善睡眠质量，高效赋能学习与工作，平稳调节情绪，让每日状态更愉悦饱满。  =====适合以下人群=====  - 有睡眠症状困扰的人（难以入睡，频繁醒来，多梦，失眠）的人 - 想了解自己睡眠质量并改善睡眠质量的人 - 受压力和焦虑困扰的上班族 - 想要专注于工作或学习的人 - 喜欢冥想或想尝试冥想的人 - 睡眠时容易受环境噪声影响的人群 - 考试和课业压力大的学生 - 想要提高睡眠质量的人 - 想要记录自己的梦话和打鼾的人  =====特色功能=====  【助你夜",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 22929,
    "platform": "iPhone / iPad",
    "tags": [
      "熊猫睡眠"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1f/78/d5/1f78d516-1cb7-8433-6bb4-6c87d19f15b7/1290_2796-1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3a/6e/59/3a6e59bb-afb7-1842-4878-3598e8089c71/1290_2796-2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/19/10/b0/1910b07d-e9d5-04c2-c35f-b9af3502a339/1290_2796-3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3c/76/62/3c766285-f747-0e28-e260-7fac4d019c58/1290_2796-4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/08/15/d4/0815d44d-29de-c32c-6daa-1a709c8cca43/1290_2796-10.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%86%8A%E7%8C%AB%E7%9D%A1%E7%9C%A0-%E7%9D%A1%E7%9C%A0%E7%9B%91%E6%B5%8B-%E6%89%93%E9%BC%BE%E6%A2%A6%E8%AF%9D-%E7%99%BD%E5%99%AA%E9%9F%B3-%E5%8A%A9%E7%9C%A0-%E6%B7%B1%E5%BA%A6%E7%9D%A1%E7%9C%A0-%E9%97%B9%E9%92%9F/id6447752327?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d6/31/51/d63151f5-e4ce-d562-13be-ecb25a025b96/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Xian Guosheng Likang Information Technology Co., LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 369,
    "slug": "id6752887942",
    "name": "别急-治愈音乐,助眠,缓解焦虑,正念冥想,白噪音,放松解压",
    "description": "别急是一款以声音为核心的自我关怀 App。它陪你留意自己的心情，用适合当下的声音找回专注、平静和休息的节奏。  生活已经有太多需要选择的事。别急希望让照顾自己变得简单一点。不必费心搜索歌单，也不必急着改变心情。从此刻的状态或需要出发，给自己一段时间。 从心情开始一段旅程  今天感觉怎么样？选择你的心情，说说此刻的需要，开启一段属于自己的旅程。  想专注工作？想缓解一天的疲惫？还是想慢慢准备入睡？都可以从这里开始。  把心情留在瓶子里  每一次开启旅程，都是一次留意自己的机会。在心情瓶子里回看记录和当时写下的话。看看自己走过的日子，也记住那些为自己留出的片刻。  让视觉回应你的状态  走进全新的",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 24,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "别急"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ea/3d/0b/ea3d0b15-ebc7-b87a-0938-292f86130f97/_U4e2d_U65871.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0e/a3/26/0ea3262f-b118-af63-e413-07ea1e08668d/_U4e2d_U65872.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/63/53/73635356-380a-451a-44ac-4a8b00a3612f/_U4e2d_U65873.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b4/f0/83/b4f083aa-77dd-36ec-cebf-b7968ce9d321/_U4e2d_U65874.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6d/89/3d/6d893dda-0a29-8fb2-c9fc-c79a0d8c3cbd/_U4e2d_U65875.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%88%AB%E6%80%A5-%E6%B2%BB%E6%84%88%E9%9F%B3%E4%B9%90-%E5%8A%A9%E7%9C%A0-%E7%BC%93%E8%A7%A3%E7%84%A6%E8%99%91-%E6%AD%A3%E5%BF%B5%E5%86%A5%E6%83%B3-%E7%99%BD%E5%99%AA%E9%9F%B3-%E6%94%BE%E6%9D%BE%E8%A7%A3%E5%8E%8B/id6752887942?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/42/88/29/4288293a-ade5-4908-3f28-999c0a12b088/AppIcon-0-0-1x_U007emarketing-0-11-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Beijing Qiyin Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 370,
    "slug": "id1040059805",
    "name": "贝贝公主雪糕冰淇淋店-女生模拟制作冰淇淋游戏",
    "description": "清晨，贝儿在一股浓郁的芬芳中醒来。推开窗户，朦胧的双眼便被对面院墙的蔷薇叫醒了。那耀眼的粉红色放佛在提醒贝儿，妈妈的生日就要到了！是啊，妈妈最喜欢蔷薇花，因为外祖母说过，妈妈出生的时节正赶上蔷薇花盛开呢！  要送妈妈什么生日礼物呢？妈妈曾说过，最喜欢贝儿亲手制作的礼物。画一幅画吗？妈妈经常见到贝儿的作品，所以不太可能会有惊喜。编织一幅手套？可是时间来不及了啦！正在眉头紧皱的时候，贝儿忽然看到了房间的冰激凌制作机。对了！妈妈非常喜欢吃冰激凌，却又总是嫌外面商店卖的不够好吃，所以特意买了这个机器。可自从买了以后，妈妈又总是忙于工作，还没怎么用过呢。“干脆给妈妈做个最漂亮，最好吃的冰激凌吧！”想到这",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 3590,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple3/v4/f8/24/58/f8245811-f583-3daa-47bf-caddbae8ea9a/mzl.gqibzaxu.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple30/v4/55/88/45/558845fb-24e9-362d-828e-2252b86663eb/mzm.akhehcyv.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple3/v4/72/f0/4d/72f04d8c-2cae-640f-c974-7168f5f49c47/mzl.gvgtlmyd.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple3/v4/dc/bc/6e/dcbc6efd-8d32-cda6-d89c-ea982452929c/mzl.ibcgwrxz.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B4%9D%E8%B4%9D%E5%85%AC%E4%B8%BB%E9%9B%AA%E7%B3%95%E5%86%B0%E6%B7%87%E6%B7%8B%E5%BA%97-%E5%A5%B3%E7%94%9F%E6%A8%A1%E6%8B%9F%E5%88%B6%E4%BD%9C%E5%86%B0%E6%B7%87%E6%B7%8B%E6%B8%B8%E6%88%8F/id1040059805?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/87/22/c8/8722c896-209d-e5ed-ff1d-ad50ab3000c8/AppIcon-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "Wai Chin Ng",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 371,
    "slug": "id1269425611",
    "name": "趣厨房-菜谱大全·家常美食做菜烹饪食谱",
    "description": "【一句话介绍】 做饭这件事，从打开趣厨房开始变简单  【为什么选趣厨房】  → 30万+图文菜谱，从家常小炒到硬核大菜，一搜就有 → 每道菜都有详细步骤图，跟着做，翻车概率≈0 → 不知道吃什么？首页随机推荐，治好你的选择困难症 → 收藏夹 + 浏览历史，上次看到那道菜？还在这儿等你  【适合谁用】  · 刚搬出来住、外卖吃腻了的你 · 想给家人做顿好的、但不知从哪下手的你 · 已经会做菜、但想换换花样的你 · 减脂/带娃/养生，有特殊饮食需求的你  【菜系全覆盖】  川菜 · 湘菜 · 粤菜 · 鲁菜 · 西餐 · 烘焙 · 甜品 · 面食 · 海鲜 · 煲汤 早餐 · 午餐 · 晚餐 · ",
    "category": "Food & Drink",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 24,
    "platform": "iPhone / iPad",
    "tags": [
      "趣厨房",
      "菜谱大全"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/29/09/b8/2909b8c0-ca31-dd68-a360-410cb243c230/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/14/e1/30/14e1303f-15b6-e3fc-2a73-4de93bbbac03/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/98/c7/b0/98c7b0cf-d4af-e4e9-e001-0f3b23e31bf9/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/da/23/c8/da23c87a-0da2-edf2-405e-5ec9616078bf/mzl.ltpqrwyz.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/31/4a/da/314adad5-253b-c7da-ab7a-626b7a6ccd02/mzl.dicsabmh.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B6%A3%E5%8E%A8%E6%88%BF-%E8%8F%9C%E8%B0%B1%E5%A4%A7%E5%85%A8-%E5%AE%B6%E5%B8%B8%E7%BE%8E%E9%A3%9F%E5%81%9A%E8%8F%9C%E7%83%B9%E9%A5%AA%E9%A3%9F%E8%B0%B1/id1269425611?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/af/3c/15/af3c150d-52de-04b1-0a86-42eb66666c43/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Miduo Future Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 372,
    "slug": "id1474188568",
    "name": "梦幻餐厅2：餐厅经营游戏和美食烹饪小当家做饭游戏",
    "description": "简单好玩，在游戏中扮演大厨，烹饪世界各地的美味佳肴，迎接来自全世界的美食家！挣更多的钱，然后将分店开满全世界！ 从甜品店到牛排店，从牛排店到海鲜店，再加上最新更新的寿司店，4个餐厅主题，多达240个关卡，丰富的食物料理玩法，全新的有趣的美食烹饪游戏。  ▼超多美食，应有尽有 使用100多种食材烹饪超过300多种美食，来为饥肠辘辘的顾客们准备可口的美食。从可爱俏皮的冰淇淋车到经典优雅的中餐馆，回味无穷的小龙虾到美味可口的甜品冰淇淋。在不断解锁新的关卡，开启新店铺的过程中，提升厨艺。  ▼操作简单，画面精美流畅 点！点！点！一个手指就能享受的快节奏烹饪。简单在屏幕上点击，你就可以体会到制作天下美食",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 4026,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/c9/b4/19/c9b419de-5a27-c0df-a2bc-c2e19748f0c5/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/2e/a6/4d/2ea64d69-096b-707d-ab75-c2d404b942d5/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/73/94/8a/73948ad3-a2ca-8686-73af-6f00f44261f0/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/18/e2/8a/18e28aa9-872a-72d6-4e1c-e41e489191a5/pr_source.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/00/27/29/0027295c-0c80-9407-1bc8-c5fba0da6e59/pr_source.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%A2%A6%E5%B9%BB%E9%A4%90%E5%8E%852-%E9%A4%90%E5%8E%85%E7%BB%8F%E8%90%A5%E6%B8%B8%E6%88%8F%E5%92%8C%E7%BE%8E%E9%A3%9F%E7%83%B9%E9%A5%AA%E5%B0%8F%E5%BD%93%E5%AE%B6%E5%81%9A%E9%A5%AD%E6%B8%B8%E6%88%8F/id1474188568?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/ea/89/c9/ea89c935-2cc6-cc9e-b46c-f0bd14f14b81/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Hangzhou Qiunuo Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 373,
    "slug": "id6444074722",
    "name": "一番辞书-日语词典｜AI在线查词｜背单词学日语｜N2考级翻译",
    "description": "1、专业日语词典，支持中文直接查询日文，如：积极->積極、补完->補完、风->風等，并支持OCR图文识别、手写输入等高级功能。 2、本地近13万+权威来源词汇+在线网站查词，让查词不再拥有边界 3、好用的文件收藏夹功能、文件夹、速记、网站、单词、例句收藏唾手可得 4、内置多种外部查词链接，外部发音、近义词、反义词、和全日文释义，满足你不同的查词需求 5、动词活用/罗马音查词一应俱全 5、丰富的单词拓展词汇、惯用句表达，丰富知识全都有 6、实时查词密度，让查词有迹可循，随时回顾，随时查阅 7、丰富自定义色彩，让查词换一种心情 8、iCloud云同步收藏+笔记，高效实用 9、更多人性化的交互细节在",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 1162,
    "platform": "iPhone / iPad",
    "tags": [
      "一番辞书"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9a/1f/d1/9a1fd1f4-e2a6-4cf8-0e1c-c6be348f48ef/34ee7cda-a097-42a7-980d-e5caaa97ead5_iPhone_11_Pro_Max_U5907_U4efd_66@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/d7/58/8fd75896-c02e-ae9d-e3d0-bf83bbaac37d/3881abd8-959e-4ea1-a516-991db86ff712_iPhone_11_Pro_Max_U5907_U4efd_74@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ea/40/d1/ea40d103-3268-d5df-a029-d52072052860/0d30c33c-8843-4071-8947-9c53f9d2db2f_iPhone_11_Pro_Max_U5907_U4efd_75@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/05/bd/4f/05bd4fa6-3cdf-e049-0c7b-e8c8a1250fd5/745fc481-4157-46e1-934d-0a3f2fbdd58f_iPhone_11_Pro_Max_U5907_U4efd_85@1x.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fb/1e/eb/fb1eeb64-8c88-6f4e-155e-1a5bcfccf888/2b771522-f8a3-4a66-ace0-2b4cb5543409_iPhone_11_Pro_Max_U5907_U4efd_65@1x.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%B8%80%E7%95%AA%E8%BE%9E%E4%B9%A6-%E6%97%A5%E8%AF%AD%E8%AF%8D%E5%85%B8-ai%E5%9C%A8%E7%BA%BF%E6%9F%A5%E8%AF%8D-%E8%83%8C%E5%8D%95%E8%AF%8D%E5%AD%A6%E6%97%A5%E8%AF%AD-n2%E8%80%83%E7%BA%A7%E7%BF%BB%E8%AF%91/id6444074722?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/41/41/2d/41412dfe-aca9-8dce-8a0b-95df041059be/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "汉军 赵",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 374,
    "slug": "id1387094171",
    "name": "粤语翻译神器-学习广东话翻译助手",
    "description": "【粤语翻译神器】一款学广东话必备的粤语翻译软件，专业中粤互译，还有粤语发音词典，同时精选粤语学习资料，从零开始学字母>>短语>>对话>>歌曲等。  ——【核心功能】—— 中粤互译：全能中粤互译，地道粤语翻译，支持粤语拼音注解！ 语音翻译：语音识别中文/粤语，高效率输入，随身粤语翻译器。 拍照翻译：拍照识别中文/粤语，图片文字识别准确率高达99%！ 发音词典：在线粤语字词发音查询，学习粤语必备查询助手！ 翻译收藏：时间就是金钱，及时收藏生字词，随时回头翻看！ 粤语学习：零基础粤拼字母发音、日常短语、经典歌曲速学！  ——【VIP订阅】—— 订阅周期：1个月（连续包月），12个月/年VIP会员（连",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 43085,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c3/ab/2f/c3ab2f8f-6cd1-a1ac-5e9f-c6fde8721d67/a6408803-633a-4e27-a284-e3b4035c8c02_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9b/73/c5/9b73c583-948c-d89f-c737-59eb6c1446db/e13539b2-c10c-4021-92f1-25486d3de1f3_5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6a/be/92/6abe9264-12ea-2648-7002-f6e49737461f/4005997f-1199-40fd-92a0-ed34655f15c8_7.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/46/3d/d8/463dd840-e0a1-522e-a1e2-a678960721cb/57d6a41e-998c-482e-8c9e-2e24e7369ed8_6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/52/b7/64/52b7642e-4c12-fa7b-8fd9-697e846a530a/0742e817-8bc7-4ef8-9b38-7b8178946b4c_1.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%B2%A4%E8%AF%AD%E7%BF%BB%E8%AF%91%E7%A5%9E%E5%99%A8-%E5%AD%A6%E4%B9%A0%E5%B9%BF%E4%B8%9C%E8%AF%9D%E7%BF%BB%E8%AF%91%E5%8A%A9%E6%89%8B/id1387094171?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/45/37/6a/45376a91-1f1f-e4c5-975f-ad7a4d2c3f2a/AppIcon-1x_U007emarketing-0-8-0-0-85-220-0.png/512x512bb.jpg",
    "developer": "Shanghai Quentin network technology co. LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 375,
    "slug": "naver-papago-ai",
    "name": "Naver Papago - AI 翻译",
    "description": "旅行、出差、语言学习……在每一个需要翻译的瞬间, 带上能进行多语种翻译的聪明鹦鹉——Papago。  ▶ \"Papago\"的含义 Papago在世界语(Esperanto)中意为\"鹦鹉\",一种语言能力出众的动物。 Papago目前支持韩语、英语、日语、中文(简体/繁体)、西班牙语、法语、越南语、泰语、印尼语、俄语、德语、意大利语、阿拉伯语共14种语言的翻译。  ▶ 主要功能 1) 文本翻译 输入需要翻译的文字,即可实时翻译。  2) 图片翻译 用相机拍照后轻按按钮,自动识别图片中的文字并进行翻译。  3) 语音翻译 说出需要翻译的内容,即可实时翻译。  4) 离线翻译 无需联网也能使用文本翻译",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 5157,
    "platform": "iPhone / iPad",
    "tags": [
      "AI",
      "翻译"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/e4/86/a0e486d5-f78f-5c2f-290b-e92295aedab2/_U110c_U116e_U11bc_02.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/88/43/1d/88431d5e-dcee-408f-48b2-de4c4e61675f/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/75/9f/6d/759f6d92-6305-ddd1-4214-0bc23659526a/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/11/91/b3/1191b3b0-42ba-e502-e115-a42882aa69f5/d33853e0-03b2-4953-809c-531edaf417f6__Uc911_06.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/naver-papago-ai-%E7%BF%BB%E8%AF%91/id1147874819?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/40/b7/49/40b74947-2cdd-7380-f2fd-aaba19b27e09/Icon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "NAVER Corp.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 376,
    "slug": "php",
    "name": "php - 编程语言",
    "description": "这是一个 ios php 应用，您可以学习、运行、分享php脚本。 特色： 自动联想、自动缩进、代码颜色、横屏开发。 在(内置浏览器或文本编辑器)中选择文本即可运行。 代码模板(新建文件的内容为代码模板的内容)。  *随心键盘输入php脚本、并可解析与执行脚本程序，支持input,raw_input输入内容。 *随心调整代码颜色及字体大小，支持上下左右移动光标，方便阅读与书写。 *随心通过内置浏览器查找学习资料。 *随心保存php脚本与学习资料，并可修改保存文件的内容及删除保存文件。 *随心通过文件系统支持打开txt,pdf,chm,mp3,m4v,zip,gif,png,html,py,do",
    "category": "Developer Tools",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 209,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "php",
      "编程语言"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c8/75/6c/c8756c4f-84da-9317-30a5-25cc1eebdc27/Simulator_Screenshot_-_hxw_-_2025-07-16_at_16.22.00.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7b/02/ab/7b02aba7-80e4-775a-2f42-69144f20d864/Simulator_Screenshot_-_hxw_-_2025-07-16_at_16.22.24.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/10/7b/12107b16-40f4-c868-3266-8d3d7bbfb2ca/Simulator_Screenshot_-_hxw_-_2025-07-16_at_16.22.37.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ba/af/4b/baaf4b2f-6aca-57f5-33a6-ffc9600fbfd1/Simulator_Screenshot_-_hxw_-_2025-07-16_at_16.22.46.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c2/db/8c/c2db8cee-9b70-3456-8e07-d3247fa97e0f/Simulator_Screenshot_-_hxw_-_2025-07-16_at_16.24.31.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/php-%E7%BC%96%E7%A8%8B%E8%AF%AD%E8%A8%80/id841823903?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/62/a1/26/62a12671-40f3-beab-326b-2f65c8278029/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "小文 黄",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 377,
    "slug": "id1063100471",
    "name": "互动教程 for iOS开发",
    "description": "【用户在app store上的真实评价】 『iOS开发，这一套app值得所有ios开发者拥有！非常nice！开发者一步步教我安装pods配置文件，解决了不少问题，app课程也讲的很好！好的没话说』by 吴冠澄 『非常棒的一款app，开发者耐心细致解决了我的问题，非常nice!』by swift小白 『简单粗暴，从未见过如此简单粗暴的教程，对我们这种业余爱好者来说太方便了』by hbgjbufds 『很完美的一个软件，讲解很易懂』by Huangdajing 『新人推荐，连xcode都不会用就可以用这个app学啦』by tearfulDalvik 『入门首选我是付费用户。比买实体书什么的强多了，",
    "category": "Developer Tools",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 643,
    "platform": "iPhone / iPad",
    "tags": [
      "互动教程",
      "for"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/71/51/c4/7151c492-dc20-692d-53f2-79440c3f7f21/7575e27b-72cf-4902-8a4f-6c85c8ef900e_oldiphone1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/c2/c8/2dc2c802-d311-3e60-ca9e-d3f77bc3b7ff/d67e1bb2-16ad-45e2-9bd2-670b5bbc3072_oldiphone4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4b/9a/08/4b9a08b7-40ff-1b97-11cc-d0ebd486f371/e2384428-de19-41c7-b7bb-1a3b5c66b03b_oldiphone3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d9/46/48/d9464882-0970-2eab-fcc0-26b0ddcfe5b4/98a51a27-2968-4061-952a-8c6fd8d1ba2c_old-iphone-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/88/98/fa8898b3-92ad-1031-47c7-18bb8f70e76a/709319c7-1984-4208-9a97-8539512d343b_oldiphone1.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BA%92%E5%8A%A8%E6%95%99%E7%A8%8B-for-ios%E5%BC%80%E5%8F%91/id1063100471?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/00/71/6b/00716bee-4cd7-7b8c-b921-eb677cd74bb0/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/512x512bb.jpg",
    "developer": "发展 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 378,
    "slug": "id686408407",
    "name": "华炎魔方低代码开发平台",
    "description": "=== 点击鼠标，就能编程 ===  使用传统的命令式编程语言开发企业应用程序极其复杂，需要使用精确的指令控制计算机执行的每一步操作。使用描述式编程工具，您只需告诉计算机想要的结果，计算机会按照您的需求自动完成编程，生成你想要的应用程序。  华炎魔方就是这样一套可视化建模，描述式编程的企业应用程序开发平台。华炎魔方把开发难度降低到Excel公式级别，只需简单的点击鼠标，几乎任何人都可以创建功能强大的企业应用程序，实现业务流程自动化。您为企业创建的应用程序可以部署在移动，平板电脑和Web上，您创建的应用程序可以很简单，也可以非常复杂，并且可以连接到几乎任何数据源。  === 基于元数据 === ",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.8,
    "reviewCount": 5,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/38/10/85/381085d7-9c36-b945-12e5-9c57edb5eeb0/599ef6db-3025-4407-bad2-9bf26b18c430_5.5_U82f1_U5bf81.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/bb/1e/9b/bb1e9bdc-8b78-a779-9d11-3bb23edc3a8a/e304b305-4a04-4835-95f9-0488689a384e_5.5_U82f1_U5bf82.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/2a/54/bb/2a54bb69-1b76-8a8a-59f8-dbcf8b6ab40b/4882f37d-ffe1-4619-b5ab-f52537138660_5.5_U82f1_U5bf83.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8D%8E%E7%82%8E%E9%AD%94%E6%96%B9%E4%BD%8E%E4%BB%A3%E7%A0%81%E5%BC%80%E5%8F%91%E5%B9%B3%E5%8F%B0/id686408407?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/07/65/8b/07658bcc-6f35-f05d-d3ba-b8c56bc01e49/AppIcon-1x_U007emarketing-0-10-85-220.png/512x512bb.jpg",
    "developer": "Shanghai HotLong Software Co. Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 379,
    "slug": "id1450517411",
    "name": "GM计算器-纠错计算器,自动纠错,科学计算器,超级计算器",
    "description": "完美解决了自带计算器输入一半没法中途修改式子的问题，解决了自带计算器长式子没法完整显示的问题。 支持中间随意修改式子。支持左右移动光标随意修改。 支持完整显示长式子。 强大的算法支持，允许用户输入任意式子，即使是错误的式子也能指出错误位置。  无广告，自动纠错，自研算法及计算逻辑，随意修改式子。计算过程，历史记录。 独一无二的纠错功能，无比丝滑的计算处理，让您计算任何式子游刃有余。 新一代超好用的纠错计算器，GM计算器。  功能如下： 有计算过程，长式子完整显示。 自动纠错：GM计算器首发支持能找出式子的错误位置，无论是符号重叠还是小数点异常乃至括号异常，它都能闪动高亮提示式子错误位置，自动定",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 105,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/98/e6/08/98e60814-2fd2-8eb0-4fa6-839fd5f85058/11b962b2-57f6-48d8-bcf4-f1e177e86766_m4.PNG/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d2/f6/7e/d2f67efc-48d5-f17b-1ee1-187e4d0fafbf/a4f1ca93-dd20-4a53-b7f7-025dc2a124b0_m3.PNG/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d6/91/fd/d691fdb7-4562-d172-fae6-85b7e75db191/f699b2d2-586e-4eee-8e00-76d4a51e1042_m2.PNG/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/e3/87/32e38708-6c46-b427-0d73-bbdf33936aa5/feb0c0aa-4f2e-47a9-b293-4ca9e6def9fe_m1.PNG/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/18/96/9b/18969b0d-2372-3a36-b824-03fd28b3dc80/4b1a90c7-2062-48a1-bdef-d19bfbe392e9_m5.PNG/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/gm%E8%AE%A1%E7%AE%97%E5%99%A8-%E7%BA%A0%E9%94%99%E8%AE%A1%E7%AE%97%E5%99%A8-%E8%87%AA%E5%8A%A8%E7%BA%A0%E9%94%99-%E7%A7%91%E5%AD%A6%E8%AE%A1%E7%AE%97%E5%99%A8-%E8%B6%85%E7%BA%A7%E8%AE%A1%E7%AE%97%E5%99%A8/id1450517411?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/62/f2/5f/62f25ffc-7ace-6547-e24d-98ea65de7d26/AppIcon-0-0-1x_U007emarketing-0-8-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "淦民 方",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 380,
    "slug": "id1449106995",
    "name": "科学计算器 NCalc 991 350",
    "description": "NCalc — 强大的科学计算器、绘图与换算器  NCalc 集合自然显示科学计算器、先进数学工具、完整绘图模块（如 83/84 计算器）、大型公式库，以及全面的单位与货币换算器——为学生、工程师和所有热爱数学的人打造。  ◉ 主要计算功能 - 自然显示：按教材书写方式输入表达式——分数、根式、幂等——结果如同纸面呈现。 - 键盘布局：贴合主流机型，操作熟悉高效：115 ES Plus、991 ES Plus、300 ES Plus、991 EX。 - 符号与数值模式：可进行分数精确计算，亦可按需数值化。 - 任意精度整数：处理超大整数而不损失精度。 - 输出类型：分数、带分数、小数、循环小数",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 16310,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "991",
      "350"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e6/29/37/e6293772-f70b-0f38-e5f5-5d0021c108c2/0_APP_IPHONE_67_0.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/13/95/94/13959445-6f2e-bf2c-24d3-e5d89e2e0c95/1_APP_IPHONE_67_1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2e/3d/47/2e3d47ec-fbc0-e8ae-9297-4091188b9a59/2_APP_IPHONE_67_2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/79/02/bd/7902bdba-aefe-cd96-b652-50f02932fa0e/3_APP_IPHONE_67_3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/64/47/7d/64477dba-b619-4a6d-3007-a3eee851b0d7/4_APP_IPHONE_67_4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%A7%91%E5%AD%A6%E8%AE%A1%E7%AE%97%E5%99%A8-ncalc-991-350/id1449106995?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d1/b4/6a/d1b46a2c-a50e-3f5b-175e-ff2e80cfa527/app_icon_calces_light-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Tran Duy",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 381,
    "slug": "id1596875771",
    "name": "小明计算器 - 新版国民计算机",
    "description": "小明计算器，让计算器更简单。 小明计算器是工作生活必不可少的计算器。 特点： 1.比自带计算器体积更小，计算更快。 2.记录完整的计算过程方便查找。 3.用户可自定义提示音，让计算体验更愉悦。 4.系统内置了多种主题，精美炫酷。 5.是ipad计算器的理想选择。 快下载体验一下吧^_^",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 233693,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/8c/5f/30/8c5f3045-7257-34a1-258a-34fa80ef3b92/tns.dhycoxvt.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/4e/0f/b7/4e0fb710-0813-d4ac-18d3-be178ce219da/0ce4553b-3ea5-4b8a-9ac8-ad09d4eb63b2_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-12-03_at_13.39.58.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/31/7d/0c/317d0ca7-67ee-42a2-c30d-500872797a0d/19bf935f-1113-4a7e-a221-3c26438d813b_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-12-03_at_13.39.45.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/44/25/88/442588ff-2ca9-4b4e-4b8c-307867793f5f/67ee31ff-8129-4183-8284-5e0aa9c32476_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-12-03_at_13.40.45.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/4e/ac/d3/4eacd315-72d4-a1bc-4939-dea65619959a/983b1164-8c53-4481-8315-1b6c6899469a_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2021-12-03_at_13.41.25.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E6%98%8E%E8%AE%A1%E7%AE%97%E5%99%A8-%E6%96%B0%E7%89%88%E5%9B%BD%E6%B0%91%E8%AE%A1%E7%AE%97%E6%9C%BA/id1596875771?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/04/16/5e/04165ee1-2ebf-0aae-c5e4-198a55ce6a9c/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Hangzhou Zhihui Xiaoming Technology Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 382,
    "slug": "id6477347804",
    "name": "AI写作-写作助手&文案生成器&日报",
    "description": "AI写作是一款AI智能写作工具，如果你是职场小白，方案报告、日报周报、年终总结、工作汇报等都能快速解决；使用它，您可以轻松地创建各种风格和语言的精美作品。只需输入几个关键词或主题，便会自动为您完成其余工作。  无论您是需要完成繁忙工作，还是仅仅在空暇时间想聊天，AI写作都能为您提供帮助。  -----AI一键创作----- 只需提供一个写作主题，AI就能帮您写出文章，如：公众号推文、周报，再也不用咬笔头了。  -----AI聊天----- AI 智能机器人可以与人对话互动，回答问题，当遇到问题或产生感悟时，你可以使用它来探索答案。  【自动订阅服务说明】 1.订阅服务： A）月卡会员连续包月(",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 165,
    "platform": "iPhone / iPad",
    "tags": [
      "AI写作"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/83/f7/89/83f789e6-5b0d-ae1d-dd3d-42a1540f951e/a676d5e1-694c-465f-9835-9867b9b4c3a3_Simulator_Screenshot_-_iPhone_15_Plus_-_2024-07-25_at_09.21.53__U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f0/da/96/f0da96dd-2df7-8ed1-4a30-b0bf78166e1a/d451dfdb-4d8f-43b7-92df-cfb2e6592417_Simulator_Screen_Shot_-_iPhone_14_Plus_-_2024-07-16_at_14.54.18.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b6/48/d9/b648d99f-c4ac-e5e5-0656-c85afb0bf66e/ef3634b8-bb74-4d33-a16a-cd505bc1f10f_Simulator_Screenshot_-_iPhone_15_Plus_-_2024-06-03_at_10.39.34.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/38/74/55/38745513-cb45-cc73-d8a8-abfbd4d22a49/f673bce3-d502-4d3c-9362-c47293a39b38_Simulator_Screenshot_-_iPhone_15_Plus_-_2024-05-10_at_16.10.28.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/ai%E5%86%99%E4%BD%9C-%E5%86%99%E4%BD%9C%E5%8A%A9%E6%89%8B-%E6%96%87%E6%A1%88%E7%94%9F%E6%88%90%E5%99%A8-%E6%97%A5%E6%8A%A5/id6477347804?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/72/b4/84/72b484ac-c9a1-925a-6603-43d202a5870d/AppIcon-0-0-1x_U007epad-0-11-0-0-85-220.png/512x512bb.jpg",
    "developer": "丛丛 常",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 383,
    "slug": "id6639612073",
    "name": "抖度AI-数字人带货·AI探店视频·AI创作",
    "description": "抖度AI拥有【强大的AI视频功能】能够让你轻松制作口播视频的应用程序，AI对口型生成视频 ，让AI说出你想让他说的话，只需要说“1234567”就可以制作自己动态的口播视频。  【超级有趣的AI特效】有趣的AI玩法，丰富了照片玩法，与朋友轻松制作搞怪小视频，老照片动起来、穿越时空的拥抱，捏扁自己，拥抱财神爷等玩法应有尽有，快来体验吧  【AI绘画的能力】 能够根据你给出的文字描述，生成符合要求的图片。无论是LOGO设计、插画设计、小说人物、动漫人物描写等，都可以通过该应用程序实现。而且，生成的图片效果非常好，精细程度甚至可以超出你的期望。  【无限绘画风格】 AI创艺的绘画模型主要基于Stab",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 4269,
    "platform": "iPhone / iPad",
    "tags": [
      "抖度AI",
      "AI创作"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/15/e4/12/15e4121a-c2af-13e7-5ed2-cdb59b719be6/_U5e02_U573a_U56fe2_U5907_U4efd_7.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/02/5b/21/025b21b8-227b-bec8-b8ce-fb37aa853806/2656103b702262474d1866212c66a821.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a5/c8/1c/a5c81c9c-25e8-47ab-3317-3be95b9fc695/_U5e02_U573a_U56fe2_U5907_U4efd_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4c/30/1f/4c301f95-c359-a625-b97e-a2f9548bafbd/_U5e02_U573a_U56fe2_U5907_U4efd_4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b2/80/83/b280831a-9f6b-4429-332a-e3a341b77e8e/_U5e02_U573a_U56fe5_U5907_U4efd_9.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8A%96%E5%BA%A6ai-%E6%95%B0%E5%AD%97%E4%BA%BA%E5%B8%A6%E8%B4%A7-ai%E6%8E%A2%E5%BA%97%E8%A7%86%E9%A2%91-ai%E5%88%9B%E4%BD%9C/id6639612073?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d9/c8/ea/d9c8ea61-2aa0-cd76-1496-e129e56e3a1d/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Ledian Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 384,
    "slug": "id6449637608",
    "name": "爱提词 - 口播短视频直播拍摄助手",
    "description": "「爱提词」是一款备受各大平台up主青睐的vlog提词拍摄神器！在创作过程中，你是否曾遇到台词难背、布景难搭、表演乏味、剪辑困难等问题？别担心，「灵创提词器」提供了一系列强大功能，助你轻松解决这些困扰。AI提词拍摄、AI悬浮提词、虚拟背景和精准字幕等功能，让创作更加便捷。 此外，「爱提词」还拥有美颜美妆、文案提取和一键分享等基础功能，为你的创作质量和效率提供全方位支持。无论你是想分享个人生活、推荐好物、评论时事，还是从事带货直播或教学直播，「灵创提词器」都能广泛适用于各种口播创作和直播场景。    ------------爱提词功能简介------------ 【AI提词拍】提词紧跟语速走，加词",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 623,
    "platform": "iPhone / iPad",
    "tags": [
      "爱提词"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/2c/31/2d/2c312d2a-467f-d482-3b4f-c7ade05e5dee/a8717a0f-89af-4223-b368-73ebab9912b1_iphone1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/1d/e0/87/1de087ef-3ca3-1d05-cdec-71ea598cc05d/bb57de74-402c-49e5-ad9a-8d5bce7d6666_iphone4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/75/f6/47/75f64747-801e-be59-cc36-8058503e0473/b7377687-c045-40e5-9659-07803a652345_iphone7.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/b3/64/d1/b364d1db-ae31-6720-16bd-f0ebe1518a00/0dad8145-d40b-4bad-9081-6e12736cd6c4_iphone6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/6c/09/ac/6c09acd2-bf8b-db0a-d18e-53ba8b775e05/64e3eaf5-5660-446a-b71e-e86c7b338907_iphone2.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%88%B1%E6%8F%90%E8%AF%8D-%E5%8F%A3%E6%92%AD%E7%9F%AD%E8%A7%86%E9%A2%91%E7%9B%B4%E6%92%AD%E6%8B%8D%E6%91%84%E5%8A%A9%E6%89%8B/id6449637608?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/26/ac/63/26ac637d-f768-4298-16a5-f028b48cf9ca/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "帅 杨",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 385,
    "slug": "id6463383788",
    "name": "短视频文案",
    "description": "短视频文案，是一款集视频转文字、链接转文字，文案伪原创，AI智能写作以及视频处理于一体的短视频创作神器，让短视频创作者摆脱手抄文案，写文案没有灵感的困扰，每个短视频创作者都值得拥有。 【AI智能写作】 1.智能写作：短视频创作者创作时没灵感？没关系，当前热点事件，小红书爆文创作，营销文案，工作日报/周报/项目总结，民间故事，抖音推广文案，公众号文章，您只需输入要求，智能写作分分钟写出文案，轻松解决短视频创作者没有灵感的困扰。AI写作就是这么神奇。 2.段落续写：文章没思路写不下去了？没关系，段落续写帮您完成剩下的工作，还您一篇完整的文案。 3.伪原创：文案非原创？没关系，伪原创可以分分钟把它变",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 122,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/67/53/49/67534964-29e4-4b67-a778-30378915153b/400e95cd-01af-4a6c-9988-da9579d6c5ec_5-6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/80/56/94/80569404-210a-7143-4e27-b57aa50b9884/ced3468c-74cb-4b03-8ffe-64fccf36d5f8_5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/bb/9f/cc/bb9fccd0-7d7b-3260-a274-226a8a7327c6/91c9f5ec-6070-445c-9ac8-20fd82ad5cf4_5-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/58/33/14/583314d3-3805-86ee-fed3-bccde5672f03/46407a5e-d99e-4fae-a7f9-3e4ee0e35555_5-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9F%AD%E8%A7%86%E9%A2%91%E6%96%87%E6%A1%88/id6463383788?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/0f/04/9f/0f049f15-bbc1-8604-2199-7f88f5c732a1/AppIcon-1x_U007emarketing-0-5-0-85-220.png/512x512bb.jpg",
    "developer": "志强 乐",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 386,
    "slug": "watch-faces-facer",
    "name": "Watch Faces Facer - 表盘自定义与壁纸",
    "description": "使用 Facer，释放 Apple Watch 的全部潜能。Facer 是全球领先的表盘平台。  探索超过 500,000 款 Apple Watch 表盘，包括数千款免费设计、知名品牌官方授权系列，以及来自世界各地顶尖设计师的原创作品。  从经典指针式表盘、健身数据面板，到热门角色、流行文化和艺术设计，Facer 让您以前所未有的方式打造专属于自己的 Apple Watch。  无论您的风格、心情或场合如何，都能找到理想表盘，甚至亲手设计并与全球用户分享。  【知名品牌官方授权表盘】  探索以下热门品牌与作品的官方授权表盘：  Fallout • PAC-MAN • Tetris™ • St",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 832,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/03/31/07/033107b0-03a4-943c-9ea7-857e37817cd9/App_Store_-_C1s.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/09/74/51/097451a2-8438-525e-9c7b-7005032f1179/App_Store_-_C2s.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e8/8c/30/e88c3088-b30d-39e6-8498-26f701f85537/App_Store_-_B3s.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/24/a3/a7/24a3a73a-3159-6fbb-3c37-3d87f2b02f0a/App_Store_-_B4s.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/42/e9/1d/42e91d63-69ca-0faf-28df-bb30bec651d0/App_Store_-_B5s.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/watch-faces-facer-%E8%A1%A8%E7%9B%98%E8%87%AA%E5%AE%9A%E4%B9%89%E4%B8%8E%E5%A3%81%E7%BA%B8/id1057071179?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/eb/af/53/ebaf53ac-6a10-bf84-3cb4-2d95b4679078/AppIcon_Alt_D-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Little Labs, Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 387,
    "slug": "id1280848178",
    "name": "桌面小管家 - 主题壁纸美化",
    "description": "桌面小管家是一款功能丰富的桌面主题App，提供多款不同风格的系统化桌面美化方案。简单操作，实时预览所见既所得，轻松助您美化桌面。  桌面主题： 坚持“实用+美化”双核心的设计原则，集壁纸、实用小组件、APP图标替换等实用桌面管理工具为一体，提供丰富的桌面主题。  高清壁纸： 海量精美高清壁纸，美化桌面更轻松。   主题内实用小组件： 1、倒计时：提醒我记住重要的日子。 2、纪念日：正计时，记录我们在一起的天数。 3、照片组件：将精美图片添加到桌面上，美化桌面得心应手。 4、桌面时钟：将时钟放到桌面，查看时间更方便。 5、每日计划(toDoList)：轻松在桌面上管理每日的待办清单。 6、节假日",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 139611,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/5c/19/50/5c1950b4-168d-f68a-23f7-61b80c8cd196/1aa6f8b2-ce37-4360-8a2c-7c03687ffbb1__U7eff_U8272.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/3f/f0/81/3ff081d3-98f4-b4a8-e7af-c2f22eca09ea/0fec7f69-a20d-4095-acfe-b338337a5288__U84dd_U8272.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/99/37/13/99371380-204c-fc12-fa05-a5b1ecc98a4a/e94356d0-355f-465e-b40d-b803288900b1_1242x2208bb__U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/5c/8e/d3/5c8ed3e0-26d8-d5c8-a4d9-e41053c8ef1b/342c2a6c-5427-44d8-a478-687f04921c44_1242_2088.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/da/07/6d/da076db7-3e07-bd57-c0f6-379e07c02f64/e30d2728-111c-479c-a0e3-fc8189f76a87_1242x2208bb.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%A1%8C%E9%9D%A2%E5%B0%8F%E7%AE%A1%E5%AE%B6-%E4%B8%BB%E9%A2%98%E5%A3%81%E7%BA%B8%E7%BE%8E%E5%8C%96/id1280848178?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/7f/b3/1b/7fb31b76-9102-9899-d7d3-2fb52e119f7a/AppIcon-0-0-1x_U007emarketing-0-0-0-5-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "庆新 陶",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 388,
    "slug": "widgetsmith",
    "name": "Widgetsmith",
    "description": "Widgetsmith lets you personalize your device like never before with a wide range of highly customizable widgets. It allows you to design your home screen to remind you of the people, places, and words that mean the most to you.   Widgetsmith showcases your photos, counts down to upcoming events, pro",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 257008,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/59/f6/22/59f622a9-3c30-b0c2-94ee-b27ab47a932b/01-HomeScreen.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f4/26/74/f426744c-703b-0b4b-5ed2-145a2608d515/02-Aesthetic.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e0/8a/b7/e08ab79a-8b60-3d4f-fdff-1c730d6b09f4/03-Photos.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6b/e9/d8/6be9d88a-72a5-385b-f77c-3cc4c9e5a4a0/04-Themes.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e7/b0/85/e7b0855a-049e-86cb-8e4e-7f145bb0e09d/05-150000000.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/widgetsmith/id1523682319?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/98/ea/74/98ea7435-28cd-ab82-3f00-0128c179a3ce/Primary-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Cross Forward Consulting, LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 389,
    "slug": "id6448270084",
    "name": "灵动小组件 - Ld Widgets万能手机桌面主题壁纸",
    "description": "灵动小组件 - Ld Widgets万能手机桌面主题壁纸APP！  全新适配 iOS 26 支持液态玻璃小组件，新增超多热门3D、景深壁纸，为你的手机桌面带来更有趣的玩法和更独特的质感。  各种灵动岛小组件、灵动岛宠物、灵动岛动画、灵动岛滚动照片、灵动岛壁纸一键设置，让iPhone刘海或者灵动岛更加有趣！  适配iOS17，iOS18，控制中心，DIY动态壁纸，充电动画，支持StandBy待机组件，交互小组件等新功能，让你的手机更实用更好玩。  各种专业设计师精心设计搭配的桌面小组件、桌面主题，桌面模版，美观实用，自由搭配，轻松打造属于你的个性化手机桌面。  各种小组件自由组合，已有：桌面小组",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 128113,
    "platform": "iPhone / iPad",
    "tags": [
      "Ld"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3a/d1/72/3ad172f2-cc87-f520-6ce2-d500d602e1e3/4c6f4ad8-4aa8-4dc5-a36f-d9353340a678_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/06/80/31/068031b5-b600-46cb-c90e-b66226e6826e/195f538f-b610-4c29-9e32-c28d8aff7b09_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8b/cf/dc/8bcfdcd1-a27c-7f48-303d-a7dbe119b41e/48bacc3b-f6d0-42fd-9146-a39116a969ad_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/60/37/a6/6037a6a9-c0eb-86f9-3131-d2ccc8bf0290/c53412cd-19df-4da7-b14d-c1e524d5836a__U4e94_U56fe_U547c_U5438_U5c0f_U5c3a_U5bf8.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d3/a3/5a/d3a35aee-5be1-47b1-5ccc-8fb95444e7b6/4120af5e-110c-4040-96ea-c10627fefe2e_4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%81%B5%E5%8A%A8%E5%B0%8F%E7%BB%84%E4%BB%B6-ld-widgets%E4%B8%87%E8%83%BD%E6%89%8B%E6%9C%BA%E6%A1%8C%E9%9D%A2%E4%B8%BB%E9%A2%98%E5%A3%81%E7%BA%B8/id6448270084?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fe/1d/42/fe1d42d7-8167-e7f4-5c2b-11d42321ebe2/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-P3-85-220.png/512x512bb.jpg",
    "developer": "Wuhan Juyun Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 390,
    "slug": "id6454851804",
    "name": "元气小组件 - idesktop动态壁纸小组件灵动岛桌面主题",
    "description": "iDesktop是一款功能丰富的桌面小组件APP，多种好玩、美观、实用的小组件持续更新中！在iDesktop你可以任意DIY小组件，支持更改小组件字体、颜色、背景，更支持设置透明背景，小中大三种尺寸随意排列组合，自由搭配只属于你的个性桌面！  AI壁纸 随心所欲创作你专属的精美壁纸，不管是写实风还是二次元风格轻松驾驭，快来探索你心仪的壁纸吧！  AI绘画 输入一段描述词，选择你想要的风格，便可生成不可思议的绘画作品，打造你独一无二的绘画作品！  一起来打造你的个性化桌面吧！  隐私声明 【位置信息】- 在使用天气小组件，我们需要获取位置权限来展示当前小组件所需信息。 【照片权限】- 在使用小组",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 6318,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/67/b3/26/67b32614-be01-9a6e-25b6-8ebefcd1d040/aa3ddc5d-4086-47ba-824d-d7a1925f49a7_2747_U70ab_U9177_U684c_U9762_U7ec4_U4ef6_1242_x_2702.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/12/8f/24/128f2495-39d7-35eb-9a0e-c7f1437083b2/fee6f1a2-000c-4004-a773-f25aebfc86a3__U70ab_U9177_U684c_U9762_U7ec4_U4ef6_1242_x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/47/15/be/4715befb-2ff2-d8e4-093d-3a4c71a0cf1e/55b47b17-da39-4dc6-8ab9-1f7189510f09__U70ab_U9177_U684c_U9762_U7ec4_U4ef6_1242_x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bf/44/e8/bf44e8b7-5bb6-99ba-4b68-3c9ef58c8e3c/af0eb6ab-387d-4ba9-8bf1-6b6571b27799__U70ab_U9177_U684c_U9762_U7ec4_U4ef6_1242_x_2756.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d6/75/93/d6759392-d859-7495-c66f-3a403432b792/e3245fe0-4600-49d3-bfcb-d04cd25aee79_2747_U70ab_U9177_U684c_U9762_U7ec4_U4ef6_1242_x_2703.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%85%83%E6%B0%94%E5%B0%8F%E7%BB%84%E4%BB%B6-idesktop%E5%8A%A8%E6%80%81%E5%A3%81%E7%BA%B8%E5%B0%8F%E7%BB%84%E4%BB%B6%E7%81%B5%E5%8A%A8%E5%B2%9B%E6%A1%8C%E9%9D%A2%E4%B8%BB%E9%A2%98/id6454851804?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/59/ae/af/59aeaf24-a174-c57f-2d04-05f12302b786/AppIcon-0-0-1x_U007ephone-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Changsha Yuanjing Network Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 391,
    "slug": "thememe",
    "name": "ThemeMe: 主题, 锁屏屏幕小组件, 壁纸,图标更换",
    "description": "发现自定义主屏幕的新灵感！  - 充电动画：舒缓的动态背景，赏心悦目的动画选择，让您的充电过程充满乐趣和刺激！  你可以通过移动的等离子特效，感受电流在你的 iPhone 中流动；你可以沉浸于奇妙的世界，前往其他维度；你也可以沉迷于开足马力、显示电量增长百分比的速度计。  - 自定义应用程序图标，主题和小部件！  厌倦了平时的风格？轻松自定义您的主屏幕。自定义美学图标，小部件和主题！发现无尽的选项并自定义您的主屏幕！用各种独特的主题替换旧的无聊的图标和小部件。发现新的灵感并个性化您的设备！  - 高清质量  没有平庸普通的可能，也决不会有质量差劲的设计。我们只会创造针对高分辨率屏幕做出优化的超",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 6398,
    "platform": "iPhone / iPad",
    "tags": [
      "主题,"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b7/0c/12/b70c120f-aa26-7358-d394-f4b1d028d884/CH_1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/15/d5/d0/15d5d0ab-b80a-4893-6891-53768d44dc61/CH_2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/65/b3/21/65b321d7-abd1-c569-5f76-4df7ad616543/CH_3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/49/0a/12/490a12fd-08e5-171e-275f-311e2c63d671/CH_4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/74/62/0e/74620e21-5a27-e58f-46d7-4e2ef9944f23/CH_5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/thememe-%E4%B8%BB%E9%A2%98-%E9%94%81%E5%B1%8F%E5%B1%8F%E5%B9%95%E5%B0%8F%E7%BB%84%E4%BB%B6-%E5%A3%81%E7%BA%B8-%E5%9B%BE%E6%A0%87%E6%9B%B4%E6%8D%A2/id1595070966?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c7/43/f6/c743f67c-671b-d754-be46-593ce765a525/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Estu LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 392,
    "slug": "id1138236198",
    "name": "酷狗铃声-手机铃声壁纸&小组件",
    "description": "【NEW】DIY壁纸功能上线！各色自定义模板，支持替换爱豆写真或本地图片，智能抠图超干净。贴纸文案随意搭，打造你的专属墙纸！  【NEW】热门歌曲支持设为微信铃声！  【HOT】百万明星早安&哄睡铃上线啦！快来体验爱豆的专属哄睡服务~   1.快速设铃声 无需连接电脑，手机3秒快速换铃声，100%设置成功，再也不用担心分不清谁的手机响啦！酷狗音乐资产同步，将收藏的歌曲一键设为铃声！  2.音乐闹钟 温柔唤醒、劲爆强音、鬼畜魔性任君选择，让每个清晨起床时刻，都成为一天中最有活力的开始。  3.DIY裁剪铃声 铃声根据音频波形/歌词段落自由裁剪，花样拼接串烧，视频背景音一键提取，DIY属于你的个性",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 1432271,
    "platform": "iPhone / iPad",
    "tags": [
      "酷狗铃声"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b9/57/47/b9574774-a1a5-d6af-d0e2-58ba74dc1c1a/88327249-448c-4b9f-8429-1939dd19cb67_1242x2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0b/ec/f4/0becf447-9586-3062-2531-ead4762e964f/6fa6b3cf-d9e5-4123-8518-61c118a09933_1242x2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8b/6a/6a/8b6a6ac2-8e73-b7c5-1c7e-8c2a54cd890c/8ffc789d-0244-41f6-8042-d27560c97355_1242x2208-5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2e/49/b2/2e49b231-6557-2768-bb8f-f68246251722/55b0a854-d495-4e6b-af0d-b73575f260cb_1242x2208-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/db/19/76/db1976fe-0f90-3316-a4c2-235697569774/5bb78c85-337e-47dd-b7e2-19ea6d9470ab_1242x2208-6.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%85%B7%E7%8B%97%E9%93%83%E5%A3%B0-%E6%89%8B%E6%9C%BA%E9%93%83%E5%A3%B0%E5%A3%81%E7%BA%B8-%E5%B0%8F%E7%BB%84%E4%BB%B6/id1138236198?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/cb/53/0b/cb530bba-e0fa-1370-32d1-f9f8acbb092d/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou KuGou Technology  CO. , LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 393,
    "slug": "id6747420043",
    "name": "扣子 - 开启全新 Agent 体验",
    "description": "扣子全新升级，从只靠说话交流的对话框，升级为人与 Agent 共同在场的可视化工作台。扣子为你推开了对话之外的那道门 —— 从这一次起，Agent 走出对话框！ 在这里，Agent 交回来的不再只是一段文字，而是一块能直接上手的画布、看板或者工作台。你的拖动、圈选、改数值，Agent 都读得懂 —— 说不清的，直接动手就好。 - 工作交给扣子，创造不必等待：配齐全套装备，开启全新Agent体验 - 调用行业插件，完成专业任务：官方插件覆盖创意设计、内容生产、开发、研究、金融与经营等领域 - 工作台界面，可视化交互：难说清的指令，点一点、划一划就好 - 招募专业AI同事，懂行也懂你：长期记忆加持",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 4576,
    "platform": "iPhone / iPad",
    "tags": [
      "扣子",
      "开启全新",
      "体验"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/65/01/fe/6501feeb-064a-28e9-c81d-32a5208e4f06/ooR4ViKZiACEQKTzCYfOOAhBkAzM1BBzgAD0BJ.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/03/43/60/0343602f-45b3-d374-032f-b42b8fcd3e00/oEtjaYwPAWYfffAZaEjgqUtAeIENAAufUwQuW4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4d/25/f1/4d25f183-75b9-e875-6a85-a6a54a16e707/owhFg1D8IFCdAmCmwAECAjzAA5EefJDwqDvEgp.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2d/3a/57/2d3a572b-1078-711b-e491-e7127b5a406c/os8MGeeRmIhGA4RmLAVALE3YE8TIFAPrCBjAf7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b8/52/38/b85238cf-9d46-0039-cd24-c73868ad2e28/ooGDfAAAECZAA5FAVNDFPRIfVeoTETmMYEBBho.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%A3%E5%AD%90-%E5%BC%80%E5%90%AF%E5%85%A8%E6%96%B0-agent-%E4%BD%93%E9%AA%8C/id6747420043?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5f/7f/ef/5f7fef0c-c7cd-386a-338f-63c08318af06/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Beijing Chuntian Zhiyun Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 394,
    "slug": "iterate-remote",
    "name": "iterate Remote",
    "description": "离开 Mac，也能继续推进你的 AI 工作流。  iterate Remote 是 macOS 版 iterate 的 iPhone 和 iPad 配套 App。与自己的 Mac 配对后，你可以随时接收等待处理的 AI 请求、查看任务进度并发送回复。  你可以： • 查看等待你输入的 AI 请求 • 用文字、图片或预设选项回复 • 实时跟踪活跃任务和对话进度 • 使用语音输入快速回复 • 经你允许后，通过配对连接将录音发送到 Mac；有兼容的桌面服务时，可在 Mac 上转写 • 在任务需要关注时接收通知 • 访问已连接的 MCP 工具和提示词库 • 按需设置通知、语音和工作流  与 Mac 协",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d3/ae/1c/d3ae1c42-f1c3-dcfb-b6aa-068030b5b4f6/01-home-large.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d7/16/73/d7167328-9bab-295a-580e-348b278f3e8a/01-task.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/iterate-remote/id6796915922?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ae/89/e5/ae89e5c8-b32e-72e2-d960-a8b75bba5e05/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "梦鑫 杨",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 395,
    "slug": "ifttt",
    "name": "IFTTT - 工作流程和智能家居自动化",
    "description": "工作流程和智能家居自动化  用IFTTT（即IF This Then That）在工作和智能家居中节省时间。加入我们拥有近3000万人的消费者、创作者和智能家居爱好者的社区用IFTTT节省工作时间。IFTTT的简单无代码界面结合了最热门的1000多个应用程序，让您可以快速地自动化复杂的任务。在外出时，通过IFTTT的定位、通知和小部件的功能来激发自动化的威力。立即下载应用程序。我们有提供免费套餐，以及全功能试用期。  (Here’s a few ideas to get you started): 以下是一些自动化的用法： • 写一次文稿，将作品分发到多个社交平台，实现同时多平台发布 • 连接",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2234,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/36/c6/b1/36c6b1b3-9737-3200-6a99-83c67326a1a5/English_AppStorePreview012026.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4b/cb/1e/4bcb1ec4-fe8f-4cc8-ea93-430cbf678ad4/English_AppStorePreview022026.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a4/09/43/a4094373-df03-15e4-eccc-867aab28e497/English_AppStorePreview032026.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6c/26/47/6c2647ac-d9bd-30f8-a12e-0d8a525fec8f/English_AppStorePreview042026.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2e/4e/f6/2e4ef6a4-1304-b4d2-60f7-1363a5fe7edb/English_AppStorePreview052026.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/ifttt-%E5%B7%A5%E4%BD%9C%E6%B5%81%E7%A8%8B%E5%92%8C%E6%99%BA%E8%83%BD%E5%AE%B6%E5%B1%85%E8%87%AA%E5%8A%A8%E5%8C%96/id660944635?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cf/29/87/cf298701-129e-5a74-8dc1-19af2ed91831/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "IFTTT Inc",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 396,
    "slug": "id1619686694",
    "name": "快捷指令库 - 实用指令大全",
    "description": "快捷指令库收录了大量实用、好玩的快捷指令，按分类整理，看清用途和所需权限，一键添加到你的 iPhone。  【精选好用的快捷指令】 · 首页精选、热门与最近更新，及时发现新的快捷指令 · 图片处理、视频处理、效率办公、系统设置、网络工具等分类浏览 · 搜索快捷指令与使用技巧 · 每个快捷指令都有详细介绍、使用教程与版本记录  【获取前心里有数】 · 清楚列出运行时会请求的权限，以及每项权限的用途 · 收藏喜欢的快捷指令，有新版本时提醒你更新  【App 自带的快捷指令操作】 在「快捷指令」App 编辑快捷指令时，搜索「快捷指令库」即可使用，全部在本机完成： · 合并实况照片：把图片和视频合成为",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 6007,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f4/ac/07/f4ac0745-12fa-f957-0052-9d12831d0717/01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2a/32/07/2a320729-9572-7149-aa76-53f043a423ce/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bf/31/f4/bf31f462-fb0a-287c-0488-3840ded7b8bb/03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/42/96/8f4296d2-4cac-d6f2-3e49-fa503422576a/04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/8f/b6/328fb6b3-a99d-e41b-2018-4e26905f4679/05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4%E5%BA%93-%E5%AE%9E%E7%94%A8%E6%8C%87%E4%BB%A4%E5%A4%A7%E5%85%A8/id1619686694?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5b/63/cd/5b63cdbf-a4ce-d1e7-0001-3c9049af06a2/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Yantai Fanba Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 397,
    "slug": "anyviewer",
    "name": "AnyViewer 远程控制",
    "description": "【免费】当下的远程办公、远程技术支持、远程娱乐需求日益增多，AnyViewer 希望让更多人能够免费享受远程桌面对于工作和生活带来的便利。  【安全】AnyViewer 使用端到端的 ECC 非对称加密，让你在连接过程中无需担心隐私泄露，确保您的设备安全。  【高速】AnyViewer 致力于不断优化连接速度与提高画质，让使用远程设备如同使用本地设备一样便利。  【好用】AnyViewer 改进了交互方式，单独设计了更好用的虚拟鼠标和键盘，简化了您的学习和操作流程，提高了远程办公效率。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.8,
    "reviewCount": 418,
    "platform": "iPhone / iPad",
    "tags": [
      "远程控制"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/11/17/2b/11172bf7-f583-cf6c-d4f1-695d8f738f71/83d27522-409d-4fde-88f3-debef8c878f0_img_store_chinese_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/c5/e8/5a/c5e85a54-8038-f567-d8c1-30fd64542f08/0a705672-5c77-4d62-8387-4467adc12f11_img_store_chinese_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/f3/f1/89/f3f1897c-b893-8097-458e-7ec477d40a1e/4da8734d-3e81-4514-a9e1-223679264dd3_img_store_chinese_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/6f/d2/f0/6fd2f077-7085-9232-7135-0bdc4409209a/b943a805-2f18-49c4-8029-8279d48918ad_img_store_chinese_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/a0/87/96/a0879664-9003-c0cd-1952-39454d3b308c/cb63c976-7383-4129-981e-46f2cab17a63_img_store_chinese_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/anyviewer-%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6/id1587645457?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/95/23/02/95230261-8a51-a04b-3daa-2eb1456ed737/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "AOMEI International Network Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 398,
    "slug": "hoptodesk",
    "name": "HopToDesk",
    "description": "HopToDesk 是一款免费且安全的远程控制应用，让您从世界任何地方访问自己的电脑。通过可靠的端到端加密，在 iPhone 或 iPad 上随时连接您的文件和应用程序，或为他人提供远程协助。  远程办公、IT 支持和远程系统管理的理想工具。  HopToDesk 对个人和企业用户均免费。  快速开始 1. 在需要连接的两台设备上安装并打开 HopToDesk。 2. 输入要连接的远程桌面的 ID。 3. 允许连接或输入密码，开始远程会话。  主要功能： + 屏幕共享 + 远程控制 + 网络唤醒 + 双重验证 + 低延迟",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.9,
    "reviewCount": 7,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/87/22/0c/87220cb5-3c96-e3b2-4f25-7416fb25496a/iphone65-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/86/81/de/8681deaa-6de7-f22b-16f6-68ec53772176/iphone65-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3c/3b/d7/3c3bd752-2be7-2b5f-7c4a-96448b04f6f6/iphone65-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/96/ba/b3/96bab332-1f18-246d-d316-ef175284a705/iphone65-4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/hoptodesk/id1635345587?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f5/ce/9c/f5ce9c11-12ee-e042-8213-a46ad23e5f17/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Begonia Holdings, LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 399,
    "slug": "id551941458",
    "name": "向日葵远程控制",
    "description": "向日葵远程控制是一款支持跨系统、跨设备之间相互远程控制的软件，支持多种系统桌面设备及移动设备，可用于远程管理、远程协助、远程设备维护、远程培训、远程办公、移动办公等场景，是IT运维、售后/技术支持、游戏玩家、设计师、自由职业与商务人士的不二选择。  新版向日葵远程控制在安全方面更进一步，基于大家的实际安全需求，以被控安全为核心，打造远程控制“全流程安全闭环”，涵盖：事前安全防范、事中安全保护、事后安全追溯，让被控设备处于主导地位，全面保障远控安全。  通过向日葵远程控制，可随时随地控制与监控异地电脑PC、手机、平板、自助终端、工控机床等工业设备，在无人值守的情况下实现远程作业，也可实现远程开机",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 435412,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/05/4e/de/054ede5a-e41f-5265-6100-965d6424d05a/1-1242x2668.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6a/60/e1/6a60e1a5-41c4-02a8-4bb7-ba7f0b099731/5-1242x2668.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8a/c3/e4/8ac3e418-b61a-df04-60d2-24ab05f1b118/3-1242x2668.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9d/e2/2c/9de22cc8-4571-a2d8-3cf4-4b882afb9cfd/6-1242x2668.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1f/1b/87/1f1b8704-bc1e-eacd-acaa-3bc68be8819e/2-1242x2668.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%90%91%E6%97%A5%E8%91%B5%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6/id551941458?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a5/81/7e/a5817e09-0894-1322-19a0-080ebaee2d13/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai best oray information s&t co.,ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 400,
    "slug": "id1344153452",
    "name": "尽简衣橱 - 超实用的衣橱管理工具",
    "description": "尽简衣橱，是一个超级实用的衣橱管理工具，旨在最大化每件衣物的价值，助你打造一个精简且高效的衣橱。  你是否有过这样的经历：  - 明明衣柜里有一堆衣服，却总觉得无衣可穿，每天被“今天该穿什么”难住。 - 发现自己穿来穿去都是那几件衣服，很多衣服被闲置，不知如何更好地穿搭。 - 每天上班前翻箱倒柜找衣服，试衣服，让原本美好的早晨变得很焦虑。 - 总是一高兴就买入新衣服，之后才发现已经有好几件类似的款式。 - 想要好好整理一下衣橱，却不知从何着手，纠结于哪些该留下哪些该淘汰。 - ……  如果你正面临这些烦恼，那么就让「尽简衣橱」来做你贴心的穿衣搭配助手，帮助你打造适合自己的电子衣橱。  --- ",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 23840,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷",
      "尽简衣橱"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/7e/02/ba/7e02ba10-70e1-8e55-3fd6-6f3537ef4359/c2053aff-a174-4510-8b47-2b12aaaff9c5_iPhone_5.5_-_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/bf/51/47/bf5147a4-1220-5d20-a6e9-e3e2285e5174/41f98799-ed69-4b31-898f-8194cda554e4_iPhone_5.5_-_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/bb/71/e5/bb71e5d8-f3bb-6f5d-43ff-7ae6cddee284/41afd5d8-8368-41b6-a6bf-3527f0b28382_iPhone_5.5_-_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/4c/44/b1/4c44b1e4-d05f-0ecf-6dff-f7e670024ac2/42969543-9081-4b83-b4b7-3a88cecbf6f7_iPhone_5.5_-_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/64/55/31/645531a1-65ae-2c97-d3fe-0c2e3e75c3f5/1a56c630-072f-4868-a42b-859b68c2122d_iPhone_5.5_-_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%BD%E7%AE%80%E8%A1%A3%E6%A9%B1-%E8%B6%85%E5%AE%9E%E7%94%A8%E7%9A%84%E8%A1%A3%E6%A9%B1%E7%AE%A1%E7%90%86%E5%B7%A5%E5%85%B7/id1344153452?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/78/11/a0/7811a0db-e65e-22b7-37d2-2b32b0ac4fa8/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "WU BINGRU",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 401,
    "slug": "id1400133654",
    "name": "解压专家 - DZIP ZIP RAR 7Z 快速解压和压缩",
    "description": "一个 App，打开所有文件 解压专家是一款功能全面的文件处理工具。 它能快速解压 DZIP、ZIP、RAR、7Z 等压缩包，并直接打开压缩包里的视频、图片、文档和音频，无需电脑，无需多个 App，拿到文件就能用。  无论是课程资料、办公文件、影视资源、游戏补丁，还是云盘下载内容，解压专家都能在 iPhone 和 iPad 上轻松处理。  快速解压与压缩 - 支持 DZIP、ZIP、RAR、7Z、LZH、TAR、GZ、ISO 等常见格式 - 支持多种分卷压缩包（例如 .001/.002/.003） - 支持密码压缩包解压 - 支持创建 DZIP、ZIP、7Z 压缩文件 - 支持将多个文件和文件夹",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 772834,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "解压专家",
      "DZIP",
      "ZIP",
      "RAR",
      "7Z"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d4/5b/ce/d45bce49-6368-90c4-49c1-2397ae1955bb/_U4e00_U952e_U89e3_U538b-iPhone.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7f/e9/61/7fe961ff-1fda-8f2b-559d-9bb6ab8d7136/_U6587_U4ef6_U7ba1_U7406-iPhone.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/91/d0/52/91d052ec-a703-f67d-acf8-007c3da91c88/_U4e30_U5bcc_U7684_U6587_U4ef6_U64cd_U4f5c-iPhone.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0e/fc/f6/0efcf6e7-e572-c5dd-46dc-017f19dad353/_U672c_U5730_U5bc6_U7801_U672c-iPhone.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d3/18/6b/d3186bec-ef87-87d1-22c6-b4547d27f480/_U5168_U80fd_U64ad_U653e_U5668-iPhone.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%A3%E5%8E%8B%E4%B8%93%E5%AE%B6-dzip-zip-rar-7z-%E5%BF%AB%E9%80%9F%E8%A7%A3%E5%8E%8B%E5%92%8C%E5%8E%8B%E7%BC%A9/id1400133654?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/85/4b/20/854b20d0-772e-0f7c-c360-c8d4db9820b7/ZMAppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Little Sweet Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 402,
    "slug": "mindlogic-ai",
    "name": "MindLogic - AI工作流与逻辑导图",
    "description": "MindLogic - 专为 Apple 生态打造的因果逻辑与决策分析工具。  不同于传统的思维导图，MindLogic 通过严谨的因果推理来组织复杂的碎片化信息。每一次连线都代表着明确的逻辑关系，让您的分析更具深度与洞察力。  • 智能识别导入 [NEW] 支持直接识别图片内容快速生成节点；支持一键导入大纲和 Markdown 格式的文字，瞬间将纯文本构建为结构化知识网络。  • 原生图表引擎与表格视图 [IMPROVED] 在画布节点内直接渲染专业的柱状图、折线图和饼图。现已支持图表类型动态切换，引入全新的“表格视图”，并支持直接从剪贴板导入表格数据，数据处理极其便捷！  • 统一的搜索与",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 2,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/81/bc/ab/81bcab73-1db0-dbe9-cf4c-dc3b9872f0db/simulator_screenshot_2671F9B5-8406-4D2D-97CC-AAE3EC02A022.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/48/70/a2/4870a2f4-46be-ba0b-935d-bca868df0247/simulator_screenshot_4FC0B19D-AC91-4018-B671-803BD44111AA.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8e/53/c2/8e53c2c7-48ed-4a30-e5fd-6bdfb8c5f891/simulator_screenshot_6C532D45-FDE1-477D-A743-0345E3B808BA.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e1/4f/9c/e14f9c78-6386-7320-851f-718783dad943/simulator_screenshot_BF4F92E6-98A3-45BE-A303-A79C7B6E4DC3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ec/f7/43/ecf7434e-4fe6-a98f-5056-1471b5a7218b/simulator_screenshot_BD808F11-5AB9-49C6-99D6-D13747B34275.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/mindlogic-ai%E5%B7%A5%E4%BD%9C%E6%B5%81%E4%B8%8E%E9%80%BB%E8%BE%91%E5%AF%BC%E5%9B%BE/id6775161249?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d5/8e/8a/d58e8a47-b78a-c377-3ef5-d38a01fa9b55/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "晓宇 刘",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 403,
    "slug": "id587176822",
    "name": "黄油相机 - 拍照修图全能相机",
    "description": "“你是我面包上的黄油，生命中的呼吸。” “黄油相机”的名字灵感源于电影《Julie&Julia》中的台词。跟面包上的黄油不仅仅为了果腹一样，黄油App致力于为美的创造者以同样美的创作感受，让美不仅仅只在于结果里：美，在空气里，在每一秒钟生命中的呼吸里。   1、新的「相机」，更好拍！ 超多模拟相机，搭载以柯达、富士、CCD等相机和胶片为灵感的拟真效果，让你在体验拍摄乐趣的同时也能看到照片出色的色彩、质感。  2、海量模板可套用，一键P图真好用 黄油内置海量的模板，海报写真、美食、风景、节日、萌宠、宝宝……一键套用，免去设计排版的烦恼。  3、绝无仅有的独家字库和招牌花字功能 原创字体“黄油溏心",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 279070,
    "platform": "iPhone / iPad",
    "tags": [
      "黄油相机"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e3/a6/a0/e3a6a0fe-65d0-1ab9-b6a8-afdff402a4d2/48f2203a-4e66-4992-a619-e4fd5ece9932_5.5inch-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dc/58/09/dc580968-eada-33ba-b2e3-c1509282c002/7f87f71b-2fc8-4190-919f-7ee23a44d26b_5.5inch-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/57/d6/54/57d65462-5f84-4cf8-0f39-27642a2ca329/1a7d6c7f-abcb-489e-ba2e-511ea27acad7__U4e2d_U65875.5inch-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f9/23/9f/f9239f82-7318-f61d-cc90-00f5f8ddf9fe/7d48e5c2-9df8-405e-a083-b02b3076583d_5.5inch-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/eb/24/27/eb24272f-ab67-708b-5e9d-9fc851bf8bd5/4510cbf8-e47c-4a49-827b-be507a958809_5.5inch-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%BB%84%E6%B2%B9%E7%9B%B8%E6%9C%BA-%E6%8B%8D%E7%85%A7%E4%BF%AE%E5%9B%BE%E5%85%A8%E8%83%BD%E7%9B%B8%E6%9C%BA/id587176822?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7f/5b/39/7f5b39a8-4f0e-639b-23a9-9427121e12b1/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Muke Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 404,
    "slug": "snapseed",
    "name": "Snapseed：修图软件和相机·复古调色·人像美化",
    "description": "Snapseed 是由 Google 开发的完整且专业的照片编辑器。专业级工具、真实胶片模拟、智能蒙版等——零门槛，无任何限制。  == 主要功能 == • 零门槛，无任何限制：获取 30 多种专业工具和滤镜 - 无需订阅、购买，无广告或水印 • 复古风格：逼真的胶片滤镜，加上胶片光晕、泛光和颗粒工具 • 智能蒙版：只需轻点一下，即可即时智能地分离主体或背景，进行快速、有针对性的编辑 • 批量编辑：将您喜爱的风格和编辑快速应用于多张照片 • 发现风格：浏览摄影师创作的风格，所有调整均完整保留，可在您自己的照片上试用；为您的作品添加 #SnapseedLook 标签，就有机会获得精选推荐 • 导",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 6560,
    "platform": "iPhone / iPad",
    "tags": [
      "复古调色",
      "人像美化"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7b/65/a1/7b65a185-02fc-ee1f-ff90-25bd3a58fb68/APP_IPHONE_67-0.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c8/9f/51/c89f5129-f748-ee0e-3118-9925ab33da7a/APP_IPHONE_67-1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/00/c1/6b/00c16bc5-d180-73b5-e0bc-c9a04da7eb46/APP_IPHONE_67-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b3/44/33/b3443399-07aa-88db-e5e7-ee8c798e5d4c/APP_IPHONE_67-3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d3/02/6e/d3026ecc-6eb6-b5e4-f486-661af8003b11/APP_IPHONE_67-4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/snapseed-%E4%BF%AE%E5%9B%BE%E8%BD%AF%E4%BB%B6%E5%92%8C%E7%9B%B8%E6%9C%BA-%E5%A4%8D%E5%8F%A4%E8%B0%83%E8%89%B2-%E4%BA%BA%E5%83%8F%E7%BE%8E%E5%8C%96/id439438619?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/38/97/c9/3897c973-5090-b681-30d6-d6bb88a03e9b/ProdAppIcon-0-0-1x_U007epad-0-0-0-1-0-0-0-85-220.png/512x512bb.jpg",
    "developer": "Google LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 405,
    "slug": "id1621425556",
    "name": "方弗相机 -   胶片模拟相机及专业修图工具，仿佛胶卷",
    "description": "胶片感直出相机 & 专业的修图工具  复古胶片模拟相机：  直出拍摄富士、哈苏、理光等色彩的胶片感照片，并可选择带有舒适的颗粒感，无需再次处理。  专业的照片处理工具：  HSL：调整独立的颜色：红色、橙色、黄色、绿色、青色、蓝色、紫色、洋红 曲线：专业的曲线工具，包括 RGB、红、绿、蓝 4 条曲线 通透度：去除朦胧感，让画面更通透 多种基本调整工具：颗粒、饱和度、对比度、色温、色调、高光、阴影等 相框：多种好看的相框可供选择 柔光：营造舒服梦幻的柔光效果 移轴模糊：照片上下模糊，营造缩小的感觉  配方功能：  照片调色的参数可以保存为配方，并可以方便地应用到其他照片中，大大提升修图的效率。",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 2082,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷",
      "方弗相机"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/fb/14/fd/fb14fd69-9a86-fe1a-8b51-d873c2140132/fe04afcb-9f07-4417-ba63-7e384e4a2e0f_5.5-01-cn.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/8a/b8/27/8ab82770-0d1a-bb17-877c-167b67bf6a94/cc7cf101-144b-42ca-addc-eb0142246d68_5.5-08-cn.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/7f/fe/19/7ffe1984-dd85-ee45-98c9-04d8349cbf6b/ee834913-3010-48a6-b797-c9d4d4207607_5.5-02-cn.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/27/dc/fa/27dcfa66-25bf-a4dc-d11d-e1206a760e0f/18d98e95-d629-4826-b33c-fa51e5c8cf97_5.5-03-cn.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/c1/e4/7c/c1e47c1a-b896-4c43-922b-6a4c7ed2f66b/1d499485-7e9a-4cb3-ab45-e42cd6228ccb_5.5-04-cn.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%B9%E5%BC%97%E7%9B%B8%E6%9C%BA-%E8%83%B6%E7%89%87%E6%A8%A1%E6%8B%9F%E7%9B%B8%E6%9C%BA%E5%8F%8A%E4%B8%93%E4%B8%9A%E4%BF%AE%E5%9B%BE%E5%B7%A5%E5%85%B7-%E4%BB%BF%E4%BD%9B%E8%83%B6%E5%8D%B7/id1621425556?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/80/b7/a4/80b7a49a-0a9d-2c4e-0e7f-032f10b779f2/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "新乐 陶",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 406,
    "slug": "artgo-ai",
    "name": "ArtGo-AI绘画大师",
    "description": "使用妙笔生花（ ArtGo ）强大的 AI 图像生成器创建令人惊叹的 AI 艺术。  使用 妙笔生花（ ArtGo ），您可以轻松创建抽象的、梦幻般的 AI 绘画——无需画笔。使用强大的艺术风格、搅拌器和您自己丰富的想象力，下一位伟大的艺术家就是您。 妙笔生花（ ArtGo ）的全新艺术创作工具将 AI 的强大功能带入 iOS，借助令人惊叹的 AI 艺术工具，让您的想象力在您眼前栩栩如生。易于使用的 AI 艺术生成器可让您描述图片的任何想法，然后几乎立即为您生成它。  有特定或高度复杂的风格吗？没关系，唯一的限制是你的想象力！担心您的想法可能有点过于抽象、梦幻或超现实？如果您认为 妙笔生花（ ",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 917,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c2/ab/76/c2ab76a3-3da6-1183-4673-abbaabe0f07c/5.5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/44/a3/02/44a3029a-5e8b-5c55-be17-65dd260fb438/5.5-6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3d/a2/a3/3da2a3b9-8801-8655-ac78-00bbbb555742/5.5-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/70/a0/65/70a06570-d0c3-f225-dbce-ed4dc685fa90/5.5-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/19/70/86/19708639-92a3-c41e-a643-ebbeec87257f/5.5-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/artgo-ai%E7%BB%98%E7%94%BB%E5%A4%A7%E5%B8%88/id6443880338?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ca/58/a7/ca58a7a0-8049-7bc3-aaaa-3c5856cfabc1/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "松林 杨",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 407,
    "slug": "umake-3d-cad",
    "name": "uMake：3D建模、CAD制图与效果图",
    "description": "在 3D 中画出想法，用精确的 CAD 工具塑造它，旁边的照片级写实渲染会随每次修改同步更新。uMake 是为建筑、室内与产品设计打造的 3D 设计 App，支持 iPad、iPhone 和 Mac。  uMake 10 新功能 • AI 设计伙伴：描述一个花瓶、一只马克杯或一个带家具的房间，或者给它一张参考图，它就会在画布上搭建可编辑的 3D 模型。之后用简单的话继续调整。 • 从图片生成户型：把平面图交给设计伙伴，它会建成 3D 模型，支持一到三层并带楼梯。 • 实时预览：模型旁边的 AI 照片级写实渲染，每次修改后自动更新。可以切换风格、把模型置入照片，或一次渲染四个视图。 • 场景工作",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 6786,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f3/f3/8d/f3f38db6-60cd-4b10-6ac4-637f275d0132/iphone-01-floor-plan.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0b/12/e6/0b12e6cf-794f-219e-018b-935f8699a1fd/iphone-02-scene-studio.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3c/8c/0b/3c8c0bd4-d0c1-af96-42a5-43d82b6e358c/iphone-03-compose.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/03/2c/7b/032c7be4-5a7f-cce3-cf6c-45591fcf297b/iphone-04-ideas.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/18/33/36/18333606-adce-1ed7-fe84-630473c52a18/iphone-05-live-preview.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/umake-3d%E5%BB%BA%E6%A8%A1-cad%E5%88%B6%E5%9B%BE%E4%B8%8E%E6%95%88%E6%9E%9C%E5%9B%BE/id1042246861?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ba/3e/a2/ba3ea239-0e55-d6d6-991d-bb5ac13ab34d/AppIconUMake-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "UMake, Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 408,
    "slug": "mj-ai",
    "name": "MJ中文极速版-全能AI绘画创作工具",
    "description": "MJ中文极速版采用官方V6为您提供服务,您只需要尽情发散您的创意和想法,通过文字描述和图片提示即可由AI为您完成绘画创作！您的作品将由V6引擎模型进行绘制，一切体验皆如您所熟悉的那样，原汁原味，完美呈现！  10秒作画过程： 第一步，几组文字描述你想要的绘画内容，如果没有想法也没有关系，为您准备了灵感大爆炸，轻点尝试！ 第二步，可选择添加您的提示图片，如主体的物体、绘画风格等的具体提示，开始创作！ 第三步，只需要稍等片刻，属于您的创意大作将即刻呈现在您面前！  快来下载试试吧，我们在AI世界坐等您的驾临~  ——————————————————————————  【连续订阅协议】 https:",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 69414,
    "platform": "iPhone / iPad",
    "tags": [
      "工具",
      "实用",
      "便捷"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/51/14/27/51142712-9fc6-ce99-ec72-888ec0ecbdbe/iPhone_16_Pro_Max-2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/15/30/3e/15303e4d-104b-d033-a190-5984fe26dcd3/iPhone_16_Pro_Max-3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/88/4a/99/884a99f6-7f6d-fdd6-9963-d4ec72758f5b/iPhone_16_Pro_Max-4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3a/5a/16/3a5a16bc-a3d7-5097-4d43-26ee3a945617/iPhone_16_Pro_Max-5.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0a/36/9d/0a369d6d-0463-8b18-db45-c7144b552344/iPhone_16_Pro_Max-6.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/mj%E4%B8%AD%E6%96%87%E6%9E%81%E9%80%9F%E7%89%88-%E5%85%A8%E8%83%BDai%E7%BB%98%E7%94%BB%E5%88%9B%E4%BD%9C%E5%B7%A5%E5%85%B7/id6447294089?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5b/d9/7a/5bd97a98-e4b8-a420-376a-3b508b658f71/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "QuantumCore Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 409,
    "slug": "iartbook",
    "name": "‎iArtbook",
    "description": "iArtbook：绘画与动画创作工具  将你的 iPhone 或 iPad 变成得心应手的创作空间。iArtbook 将响应迅速的图形引擎与直观易用的界面融为一体——无论是用手指随手涂鸦，还是搭配 Apple Pencil 刻画精细插画，都能让你自由表达灵感。  无拘无束的畅快创作体验： * 符合直觉的轻量化界面。 专为专注画面而设计的工作区，所有常用工具触手可及。哪怕是第一次接触数字绘画，也能在几分钟内轻松上手。 * 丝滑流畅的线条防抖。 内置三种实时线条平滑模式（线条延迟、绳索稳定与智能修正），即便直接用手指在手机屏幕上绘画，也能画出干净利落的精准线稿。 * 拟真颜料与笔刷物理质感。 色彩",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 7958,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/76/ba/19/76ba198a-b650-9577-3c8d-2f03ad497904/IMG_8901.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8e/fd/b3/8efdb341-ae14-fe90-b501-fe75b8a21225/IMG_8897.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/28/8a/82/288a826b-3f92-f907-36e8-565f9e25c83b/IMG_8903.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f2/d6/70/f2d6705c-7262-1948-69c4-1bb95026c795/IMG_8898.PNG/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/72/e8/36/72e8361b-3d83-a55f-bde2-9087bbf8b2aa/IMG_8908.PNG/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/iartbook/id1451457615?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c8/1e/37/c81e37cc-fc9b-e61a-b2fd-cd6c1f6dc218/AppIcon-Learning-Lite-0-0-1x_U007emarketing-0-8-0-P3-85-220.png/512x512bb.jpg",
    "developer": "Alexander Kondrashov",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 410,
    "slug": "pacer",
    "name": "Pacer - 运动计步器和跑步健身减肥教练",
    "description": "动动Pacer 记录你的每日活动，量化你的个人健康，帮你达成健康目标！ 作为全球首款集手机计步、体重管理和运动社交等功能于一体的健康软件，动动为你提供一站式的健康管理。  -下载即用- 一机在手，无需注册或额外配件，独家精准算法，24*7自动后台计步  -最佳兼容- 支持全系列，各版本iPhone  -GPS记录- GPS户外模式提供准确的地图定位和数据分析，随时记录你每一次走路、跑步、骑行等户外运动  -数据管理- -专业可视化的健康数据报表，分析你的健康状况，助你走得更远  -赛事群组- 动动好友们的分享和鼓励，让运动变得更精彩有趣  -口袋教练- 视频指导训练让你随时随地想练就练，不需要",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 12130,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/18/26/45/1826456e-2acd-ec63-0c33-b9e07debe1d4/2bf0773a-076f-450a-999e-20fae0e46fe8_6P-00001.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/d2/3a/2e/d23a2e75-ce67-128b-309c-21a631ffe8b2/7d6c954e-00da-4385-8354-b5df8d4eba18_6P-00002.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/38/30/6c/38306c41-f7e0-14af-fecb-89124930a7bb/7d2fa079-dd3b-4e96-b713-70531fb01f60_6P-00003.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/50/66/cb/5066cb32-5f53-f1e4-c07d-0da6c10a4712/d2cd4160-bd5d-4240-b475-397c873aa1ea_6P-00004.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/df/23/e2/df23e28b-c44d-dd07-39dc-fb252c00b2e6/1f285984-7e67-4308-92a2-6753a6157c4d_6P-00005.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/pacer-%E8%BF%90%E5%8A%A8%E8%AE%A1%E6%AD%A5%E5%99%A8%E5%92%8C%E8%B7%91%E6%AD%A5%E5%81%A5%E8%BA%AB%E5%87%8F%E8%82%A5%E6%95%99%E7%BB%83/id600446812?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/90/c8/d5/90c8d5da-f6df-4d76-edf3-12488d864aba/AppIcon-0-0-1x_U007emarketing-0-6-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Pacer Health, Inc",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 411,
    "slug": "id388882339",
    "name": "每日腹部锻炼 - 运动健身程序",
    "description": "随时随地陪伴您的私人健身教练！  每日腹部锻炼免费版是每日锻炼系列应用程序的一部分,本应用程序包含快速有效的每日例行锻炼方式,通过详细步骤指导您在自己家中舒适地进行最适合您的锻炼,男女均适用。这些经过验证的有效锻炼方式由我们的认证私人教练详细演示,能帮助您锻炼所有的主要肌肉。每日只需几分钟时间,即可到达调理身体,强健体魄的效果。  锻炼程序的界面简单明了,包含视频和计时器,让您轻松照做并理解每一种锻炼方式。这些选择您的锻炼程序并照做即可!  完整版本特性:  • 更多的锻炼方式  • 随机与自定义功能,可设定每日不同的锻炼方式  • 无广告 • Health app  或  >>> 每日锻炼（",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1117,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/09/8c/80/098c8030-9968-bdd4-4bfb-5c58fa495675/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/b3/23/9e/b3239ef9-242b-3854-8eca-bcf448e1e943/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/58/00/12/580012c7-6b80-e449-f5be-7fbc77de6cf8/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/ce/62/2a/ce622a0c-1b35-9073-affb-99d5c1968807/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%AF%8F%E6%97%A5%E8%85%B9%E9%83%A8%E9%94%BB%E7%82%BC-%E8%BF%90%E5%8A%A8%E5%81%A5%E8%BA%AB%E7%A8%8B%E5%BA%8F/id388882339?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d5/36/2e/d5362ebf-5a48-97e3-2378-1b5533fc9814/zziconComposerAb-0-0-1x_U007epad-0-1-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Daily Workout Apps, LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 412,
    "slug": "id1531983371",
    "name": "体能训练健身记录 FitnessView",
    "description": "FitnessView 应用集成了 Apple Watch 活动和 Apple 健康应用——因而您可以从不同的角度查看自己的健康和健身数据，并以简单而信息丰富的方式下钻至更多 细节！ 健康和健身应用仪表板 您将可以直接在应用主屏幕上看到自己的活动、今日目标和最近锻炼。 活动区域可速览活动圆环进度（运动、锻炼、站立）——您甚至可以把它视为一周速览。 今日目标区域可用于追踪每日健康目标，例如活动卡路里、步数、摄水、食物卡路里、洗手次数等等！您甚至可以记录自己的摄水情况或卡路里！ 最近锻炼展示的是活动健康应用中上次记录的锻炼。 健康统计数据 通过健康应用的数据速览，您可以直接在列表中看到以天、周、月",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1120,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f3/3a/ee/f33aee57-2435-be67-545c-51e91ca37ac4/fcfb4570-89b5-4c1e-97a7-c7ddea33a6ef_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f0/78/de/f078de08-a460-d60d-9f80-98e566c25a1f/66f42411-bd76-47bb-abd4-79f31eadaa14_02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ac/9d/47/ac9d479f-81e5-b5e8-a6ba-0dcea98bf0fb/d529ec29-6702-4645-adab-0fe1c8898cb1_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/aa/1b/2b/aa1b2bdd-6a97-ddad-ca47-6812419eeada/6055d856-f4e7-4981-8fc1-aeb6b76dcd5d_04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0d/ad/6d/0dad6d21-0a2d-3ab2-4d9e-4134e47e9193/a2f452c2-8be3-44c7-bc58-57821cbfb011_05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BD%93%E8%83%BD%E8%AE%AD%E7%BB%83%E5%81%A5%E8%BA%AB%E8%AE%B0%E5%BD%95-fitnessview/id1531983371?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f5/c4/97/f5c49729-cbf9-f428-d326-13451897bb19/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Funn Media, LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 413,
    "slug": "id714004498",
    "name": "黑鸟单车-骑行户外健身运动社区",
    "description": "黑鸟单车——一站式移动骑行服务平台 黑鸟单车会使用Health Kit将你的运动数据与Health App集成。 记录骑行记录，专业的骑行数据分析。 找到骑行线路、骑行活动、骑行赛事。 发现附近、全国的骑行爱好者，交流骑行体验。 以骑行俱乐部为核心，汇聚了全国数万个骑行俱乐部和数百万的骑行爱好者。 支持骑行俱乐部、自行车行和自行车赛事的一站式移动骑行服务平台。 解决怎么骑行、跟谁骑行以及去哪骑行，提供不断完善的骑行服务体验。 注：黑鸟单车是基于手机GPS定位进行记录的，所以比较耗电！  Continued use of GPS running in the background can dra",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 51486,
    "platform": "iPhone / iPad",
    "tags": [
      "黑鸟单车"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/0c/83/fb/0c83fb1f-d339-08fa-1d11-a2adcf20e185/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/fa/9b/5e/fa9b5e7b-3e10-5022-39a4-49db2c6e2d88/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/29/2a/9d/292a9ddc-2970-5f66-007a-b98e8e9bb33d/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/fc/4f/0e/fc4f0edb-93e2-9988-d87f-cf301c190590/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/a1/cd/7d/a1cd7d98-a323-7496-3b08-0a6ce390bb10/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%BB%91%E9%B8%9F%E5%8D%95%E8%BD%A6-%E9%AA%91%E8%A1%8C%E6%88%B7%E5%A4%96%E5%81%A5%E8%BA%AB%E8%BF%90%E5%8A%A8%E7%A4%BE%E5%8C%BA/id714004498?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/97/86/dd/9786dd50-4f1e-98a9-8178-9f177cc31bac/AppIcon-1x_U007emarketing-0-5-0-85-220-0.png/512x512bb.jpg",
    "developer": "Bamboo Networks. Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 414,
    "slug": "id1497246321",
    "name": "可萌日记 - Bujo 子弹笔记&日周月年计划",
    "description": "Bujo,bullet journal 子弹笔记，一种通过简洁的符号系统解决任务/笔记收集、排序的高效率笔记法，并且可以根据自己的需求改造使用如手账、日记、打卡、每日计划、每日安排、日计划等不同的场景。  All in one! ADHD 救星!  每日记录 Daily Log 每日记录的形式就像流水账，每日记录包含： * 任务 Task * 事件 Event * 笔记 Note * 预约/约会 Appointment  * 照片 Image * 睡眠记录 Sleep * 情绪记录 Mood * 反思，通过反思，我们养成了自省的习惯，审视自己的进步、责任、环境以及心境。反思帮助我们看清自己是否",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1460,
    "platform": "iPhone / iPad",
    "tags": [
      "可萌日记",
      "Bujo"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b8/d9/f6/b8d9f6d9-53cf-c633-19ce-4c43f0838de6/AppStore_1_CN_U5907_U4efd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/70/bd/82/70bd824a-1a73-76d1-0c78-60c04845bdc6/fa070a9b-90c0-46eb-a240-39ab0b7475a8_AppStore_2_CN_U5907_U4efd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fc/37/e3/fc37e399-2173-5b86-009d-d2a629ee832e/5ff5af22-56ea-4349-be6f-d8dc214ddf34_AppStore_3_CN_U5907_U4efd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2b/e3/a8/2be3a8e7-9a04-b383-6c39-8417b6f74c0f/30ebf599-5f0d-4b92-895b-0f3d51601c62_AppStore_4_CN_U5907_U4efd.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f0/d9/01/f0d9013b-abeb-8c36-be74-25ab57f017fd/0f9840d5-c0f5-4ae5-9462-3eb0f2c93d66_AppStore_8_CN_U5907_U4efd.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8F%AF%E8%90%8C%E6%97%A5%E8%AE%B0-bujo-%E5%AD%90%E5%BC%B9%E7%AC%94%E8%AE%B0-%E6%97%A5%E5%91%A8%E6%9C%88%E5%B9%B4%E8%AE%A1%E5%88%92/id1497246321?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/38/13/cc/3813ccc8-ede5-028e-27f1-42d823876dd6/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Nanning Chaojia Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 415,
    "slug": "id1016366447",
    "name": "熊掌记 - Markdown 笔记软件",
    "description": "熊掌记是一款优雅且易上手的 Markdown 写作软件，帮助您捕捉灵感、便捷写作和规划待办，使生活井井有条。  从记笔记到计划一天，从整理思绪到创建表格，列下清单和任务，随心速写，连接笔记，或者写下一整本书，还有无限可能等您探索。 无论是作家、律师、厨师、CEO、教师、医生、工程师、学生、家长都在使用！上手极其简单——甚至无需注册或创建账号。 您只需要打开熊掌记，新建一篇笔记，自在记录。 ​ “熊掌记是我的日志应用首选”——Kit Eaton，《纽约时报》 ​ * 2017 Apple 设计奖  * 2016 App Store 年度应用 * 连续 7 年入选编辑选荐 * 我们大多数人的父母都",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 5173,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "熊掌记",
      "笔记软件"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/46/bd/d5/46bdd53f-9a7d-9ebc-ae9c-25bc7c5f7fea/Cover.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/af/62/79/af627908-1f58-a60c-2135-c6fe3551574f/Markdown.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c2/7e/50/c27e500c-1b33-e791-17e5-3ca744e7218d/Keyboard.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/94/78/3d/94783dc7-ffcd-7c85-b02d-aaea1070944b/Marmaid__U0026_Mathjax.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/46/60/4d/46604d71-f30b-035e-ffe5-3d8e89a06446/Sketcher.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%86%8A%E6%8E%8C%E8%AE%B0-markdown-%E7%AC%94%E8%AE%B0%E8%BD%AF%E4%BB%B6/id1016366447?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/17/8d/54/178d5470-51d1-7bee-5e1d-fe41f8abdea5/AppIcon-26-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Shiny Frog Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 416,
    "slug": "inote-ideas-note",
    "name": "iNote · 灵感笔记  - ideas Note",
    "description": "「iNote·灵感笔记」是一个功能强大、体验优异的笔记应用，让你随时记录下灵感妙想，并无限扩展补充。「多平台云同步」让你在不同设备间随时记录灵感，既有专为整理控设计的「笔记本系统」，又有充满细节的「图片版式」，「加密」与「备份」让你牢牢掌握自己的笔记档案。  强大特性一览 1. 无限扩展：每一条笔记都可以不断扩展，随时补充完善 2. 强大清单：便捷创建各种待办事项、计划规划 3. 超富文本：高亮、加粗、划重点，笔记更有条理 4. 笔记本系统：超强管理与归纳，让强迫症的你无比舒爽 5. 多平台云同步：在你的不同设备间随时记录灵感 6. 图片版式：最美的图片模板，分享至微博、微信和好友 7. 护眼",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 33538,
    "platform": "iPhone / iPad",
    "tags": [
      "灵感笔记",
      "Note"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/3a/b8/2d/3ab82d4e-6c02-a9b3-34ec-48d2fb01b8b2/3a833db1-e01c-41b0-b6d8-30abff2667ef_20220511inote_appstore_sync__736_opaque.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/25/1b/68/251b68df-cd9d-ea5d-2b9d-50ea0782a59b/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/3c/c4/f6/3cc4f64f-851b-9a23-df55-83068714a625/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/89/80/6c/89806c89-8f17-9bd4-f398-b9a62d90fb51/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/c2/14/c3/c214c307-1387-0eca-1679-454df7e07dec/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/inote-%E7%81%B5%E6%84%9F%E7%AC%94%E8%AE%B0-ideas-note/id1479356575?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/bb/f7/2d/bbf72dac-5c86-41a5-ff40-5fef8e42b894/AppIconDefault-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "iDaily Corp.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 417,
    "slug": "id1668533045",
    "name": "所思所梦 - 笔记、便签、备忘录和梦境日记",
    "description": "所思所梦 — 笔记·备忘录·梦境记录，遇见更好的自己  日有所思，夜有所梦。 用一款 App 同时记录你的想法、日记与梦境， 从「思与梦」的联结里，挖掘属于你的成长密码。  【核心功能】  - 笔记记录 支持文字、图片、语音输入，粗体、下划线、序号等多种格式， 随手记录每一个灵感与想法。  - 梦境日记 记录各类梦境，写下梦后感悟， 潜意识与显意识双向联结，深度洞察自我。  - 双向链接 笔记与笔记、笔记与梦境之间可以相互关联， 轻松整理思绪，构建属于你的个人知识库。  - 多维度分类 支持子分类与分组，可手动排序， 适合作为移动端知识库使用。  - 每日回顾 基于艾宾浩斯遗忘曲线的笔记回顾，",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 38,
    "platform": "iPhone / iPad",
    "tags": [
      "所思所梦"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/67/0c/fe/670cfe02-18a4-b682-5b80-0cb2f7acfc43/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/93/ff/1d/93ff1d4d-1272-0f70-e34e-bc82dbb7b9b4/6.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3b/75/5c/3b755c94-6f58-3637-a54f-3bb7c134fa32/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cd/80/43/cd8043b2-cfb8-43e5-a40b-15426eef9340/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/10/50/31/105031b5-c886-aa6f-83f7-99357107d912/8.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%80%E6%80%9D%E6%89%80%E6%A2%A6-%E7%AC%94%E8%AE%B0-%E4%BE%BF%E7%AD%BE-%E5%A4%87%E5%BF%98%E5%BD%95%E5%92%8C%E6%A2%A6%E5%A2%83%E6%97%A5%E8%AE%B0/id1668533045?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5f/13/32/5f1332a1-ff93-30c6-61a2-e0bf92ead111/AppIcon-0-0-1x_U007epad-0-1-sRGB-85-220.png/512x512bb.jpg",
    "developer": "彬 景",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 418,
    "slug": "id1039742137",
    "name": "戳我阅读 新闻资讯 杂志",
    "description": "打开 戳我阅读，您可以随时随时获取最新 新闻和精彩的杂志内容。 科技前沿、奇葩设计、极客资讯、艺术欣赏、出游攻略等精彩内容应有尽有。  第一次使用戳我阅读时，可以随意订购几个自己喜欢的频道。  摄影之友、极客公园、知乎网精选、驴妈妈旅游等等各式刊物内容都在这里等着你。新鲜的频道，官方会陆续推出。  现在下载戳我阅读， 完全免费。  联系方式  网站：http://chuowo.lebobo.cn 邮箱：danielcheng2008@qq.com",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "资讯",
      "新闻",
      "阅读",
      "戳我阅读",
      "新闻资讯",
      "杂志"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple3/v4/60/1d/87/601d873b-81da-19a2-866d-077c75d5da5a/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple6/v4/08/51/5e/08515ee8-25aa-42a8-1704-b2476b78a61c/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple6/v4/9b/cf/29/9bcf2971-32ea-be49-40c9-b801b5cdfa72/mzl.jyryyrnq.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple6/v4/b2/49/90/b24990a1-b195-011c-845b-55e2b1bc9913/mzl.bvholpje.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%B3%E6%88%91%E9%98%85%E8%AF%BB-%E6%96%B0%E9%97%BB%E8%B5%84%E8%AE%AF-%E6%9D%82%E5%BF%97/id1039742137?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple6/v4/5f/87/fc/5f87fca6-f942-4ed0-336d-78e343684049/mzl.pgzdwcqy.png/512x512bb.jpg",
    "developer": "xiaochu zheng",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 419,
    "slug": "id667377300",
    "name": "顶端新闻",
    "description": "顶端新闻是河南省委直属权威主流媒体，立足河南、放眼全国。平台以先进的AI技术为驱动，提供满足受众在问政、新闻、生活服务等各领域的信息服务，以海量优质垂直内容，精准聚合分发动作，逐步打造河南优质资讯集散地，形成新的舆论引导方式。",
    "category": "News",
    "price": "免费",
    "originalPrice": null,
    "rating": 2.8,
    "reviewCount": 579,
    "platform": "iPhone / iPad",
    "tags": [
      "资讯",
      "新闻",
      "阅读",
      "顶端新闻"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d3/11/76/d3117632-79da-7d1e-79c0-8f32a0f7aaff/_U622a_U56fe1-_U9996_U9875.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/84/00/5e8400d6-5227-4005-3779-337fb4b7083f/_U622a_U56fe2-_U70ed_U699c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ee/52/76/ee527696-d920-dbdb-1e82-0d2503c9183b/_U622a_U56fe3-_U539f_U521b.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2c/b2/a1/2cb2a108-b30d-1316-cf7d-dc778f4214c1/_U622a_U56fe4-AI_U52a9_U624b.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/79/3d/69/793d6903-71fc-8f60-30c0-e6ce8764c236/_U622a_U56fe5-_U53d1_U73b0.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%A1%B6%E7%AB%AF%E6%96%B0%E9%97%BB/id667377300?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f7/a2/99/f7a2995c-7b01-b79d-9fcc-66942f1eb2df/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "DingduanMediaTechnology",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 420,
    "slug": "id1113268900",
    "name": "趣头条 - 热点资讯阅读平台",
    "description": "~数千万网友正在使用的资讯应用，老百姓值得信赖的阅读软件。  【海量资讯】热点内容搞笑娱乐应有尽有 【精品视频】草根达人原创短片其乐无穷 【网友互动】评论点赞一针见血拍案叫绝  趣头条官网：www.qutoutiao.net 趣头条自媒体平台：mp.qutoutiao.net  感谢广大趣友的支持，如果您有任何疑问，可联系官方客服咨询，QQ：189281899 ，我们将竭诚为您服务。",
    "category": "News",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 1354040,
    "platform": "iPhone / iPad",
    "tags": [
      "趣头条"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/4e/82/91/4e829144-6a6d-fda1-3b8e-f9ba884ecf7b/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/62/85/b9/6285b949-68d2-312b-8389-2cf35badd6cd/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/51/be/4a/51be4a6d-ed7c-9873-4a26-d811149b0105/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B6%A3%E5%A4%B4%E6%9D%A1-%E7%83%AD%E7%82%B9%E8%B5%84%E8%AE%AF%E9%98%85%E8%AF%BB%E5%B9%B3%E5%8F%B0/id1113268900?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2a/6e/fe/2a6efef3-1f00-fbef-f5f8-3a76ba6ee89f/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
    "developer": "Shanghai Jifen culture communication co., LTD.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 421,
    "slug": "360-2",
    "name": "360新闻官方版-阅读头条资讯、聚合热点视频直播",
    "description": "360新闻，精彩资讯抢先看！  360新闻客户端是360新闻团队倾力打造的一款基于热门及兴趣推荐的资讯阅读客户端，海量热门头条、新鲜事、视频直播，精彩资讯抢先看！   *个性化精准推荐 确保推荐给您的每一条资讯，都符合您的品味。当然，您也可以随时订阅自己喜爱的内容。   *视频化新闻内容 直播第一时间触达现场。二十四小时直播专区，保证你随时打开都是新鲜资讯。海量优质电视节目精编与短视频，碎片时间随心观看。   *深度原创新闻报道 每天超过30000篇原创内容，只为你好看。原创团队深入调查，总有不一样的视角看世界。   【注意】升级了iOS 10的童鞋们如果无法连接网络，请前往手机设置-360新",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 7,
    "platform": "iPhone / iPad",
    "tags": [
      "资讯",
      "新闻",
      "阅读"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple22/v4/8d/f2/df/8df2df45-7824-d866-86ec-34ca58bf9bd4/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple71/v4/e2/ce/e5/e2cee56c-3201-67c7-d2e0-0abc5249da78/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple71/v4/a6/ea/aa/a6eaaa50-487e-f4f0-7c54-9bc88bc89fa7/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple71/v4/92/e0/9f/92e09f88-2bb2-6ef0-43f6-dfaf1bd5c906/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/360%E6%96%B0%E9%97%BB%E5%AE%98%E6%96%B9%E7%89%88-%E9%98%85%E8%AF%BB%E5%A4%B4%E6%9D%A1%E8%B5%84%E8%AE%AF-%E8%81%9A%E5%90%88%E7%83%AD%E7%82%B9%E8%A7%86%E9%A2%91%E7%9B%B4%E6%92%AD/id1178880325?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple127/v4/45/39/1b/45391be9-2ab4-f3dc-b6d9-6552d3fc0f55/mzl.utpygnrz.png/512x512bb.jpg",
    "developer": "Beijing New Media Group Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 422,
    "slug": "id1136184955",
    "name": "生意进销存-极简的生意记账、销售管理软件",
    "description": "【应用介绍】   年轻人喜欢的生意记帐、进销存管理软件，适用于实体零售批发行业，也适用于线上微店、微商生意管理。  【核心功能】   进销存：商品货物管理，销售管理，仓库、库存管理，财务记账，客户供应商管理，员工与门店，经营业绩，分析报表等  财务记帐：收银记帐、客户应收、供应商应收款管理，财务记帐、资金帐户、借入借出、资金转帐、财务报表等   【功能亮点】   1. 简洁、易用、好上手，好用、用得起来才是好软件。丢掉那些复杂的金蝶、用友、管家婆等传统软件。年轻人用年轻人的软件。 2. 百草软件有温度、有情怀。强调视觉美感，体验愉悦感。 2. 多员工、多角色、多门店同步使用，所有人按业务流程紧",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1173,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/53/10/98/531098ea-eb93-4f61-7d4f-ab1ab6ff8321/63c5b590-c367-43d7-aedf-f26e4cf20212_35261692668583_.jpeg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/87/da/d0/87dad0c9-39f0-def3-fd27-d6a8e882e167/e7316105-ae9b-41d0-9898-5ce1ed457917_213.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/5c/8f/93/5c8f936c-c66a-9c56-d2c6-a5fd2e17510a/0a316d44-77ba-46dc-8965-76fa23b9435e_211.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/03/bd/22/03bd2279-31c1-7fd4-4e19-a0e3f2b4ca10/c0edc84f-f030-43a9-b783-ad6d5973497c_214.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/37/0d/5a/370d5ab1-5bc3-c306-7a0b-22730f463518/110ff861-a79b-4a9f-9ba9-239269d05fd3_212.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%9F%E6%84%8F%E8%BF%9B%E9%94%80%E5%AD%98-%E6%9E%81%E7%AE%80%E7%9A%84%E7%94%9F%E6%84%8F%E8%AE%B0%E8%B4%A6-%E9%94%80%E5%94%AE%E7%AE%A1%E7%90%86%E8%BD%AF%E4%BB%B6/id1136184955?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/47/59/64/4759648e-acb0-8b66-093e-0796c30ae63c/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-0-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Baicao Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 423,
    "slug": "id1160660933",
    "name": "汇联易(Helios)-费用管理更容易, 报销更方便",
    "description": "1. 差旅多场景深度对接 集酒店、机票、高铁、出行用车、商务宴请、会务预订等一系列场景服务于汇联易平台，商旅安排轻松搞定，报销免垫资、免贴票。  2. 预算多维度合规审批 可以通过明细事项、费用标准等办法，完美植入预算编制，实时超标预警，在事前、事中及事后，精准控制每项费用支出的合理性及合规性。  3. 流程多角度管控分析 各级领导可以随时以部门、项目、员工等角度了解费用发生情况及构成，进行业务管控和经营分析。打造业财一体化自动工作台，完成批量审批、付款、导出支付凭证的操作。  4. 发票多形式智能管理 除手动填报发票信息，还可以进行一键扫描二维码，实现发票自动识别、查重、验真，更可以与微信、",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 2123,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/55/8d/cd/558dcdf7-dee1-0dcb-c03c-d6e7f30df80d/95e1e6d3-f64d-470d-bb65-cc235d4465c1_0x0ss.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/29/58/b9/2958b996-73f7-b70b-733e-25eb8c9c9c87/5c594139-7a7c-469e-9ee1-9f80821a3364_0x0ss-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/02/18/b2/0218b257-9386-03e7-ab52-24d650ac8c41/a2063635-2edd-48d2-9a42-ca1ce44cb57b_0x0ss-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/36/9f/a9/369fa969-7f94-37be-9701-628e9e39c308/78ec552e-8aa5-40ef-b70c-79c7b810dd5f_0x0ss-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d4/e9/e4/d4e9e474-5f7d-e4ba-ec94-dc30f93d8716/0395ce36-f315-4a10-9a54-37305b44ff45_0x0ss-5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B1%87%E8%81%94%E6%98%93-helios-%E8%B4%B9%E7%94%A8%E7%AE%A1%E7%90%86%E6%9B%B4%E5%AE%B9%E6%98%93-%E6%8A%A5%E9%94%80%E6%9B%B4%E6%96%B9%E4%BE%BF/id1160660933?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d9/76/83/d97683b4-ac65-ecd3-92e4-7e0ccc298f30/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai ZhenHui Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 424,
    "slug": "id1554408550",
    "name": "账款管家-应收应付会计财务管理软件",
    "description": "账款管家-企业应收应付账款管理软件 账款管家是一款高效、易用、安全的企业应收应付账款管理SaaS软件；能够全面提升企业账款管理中多部门的协同、沟通和效率问题;全面提升企业应收应付管理效率，减少企业呆坏账，提升资金周转效率；目前已经服务超过20+行业，客户数量超过10W+，用户数量100W+； #产品介绍# 应收应付：以实际业务场景为依据，将客户/供应商、合同、收付款、发票等环节紧密串联起来，做到精细化管理 一应俱全：合同应收、开票应收、发货应收，适应不同行业应收管理 逾期提醒：提醒业务人员即将到期的应收/付账款以及逾期的应收/付账款 随时查询：帮助业务部门随时查询到账信息，以满足财务部门和业务",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.5,
    "reviewCount": 13,
    "platform": "iPhone / iPad",
    "tags": [
      "理财",
      "记账",
      "金融",
      "账款管家"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/01/24/33/01243338-ce8f-2442-977b-6fb43b1e11f7/1f8a6f43-38ae-4cab-a7ce-739bb54c31b9_Frame_2245.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/c6/c5/d5/c6c5d5f2-b847-d13f-0b28-16e1a51250fe/c4934904-2206-4065-ad85-34cfc5e8474e_5.5.1_U2013_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/5c/42/e9/5c42e951-983a-f01f-580d-e062b36ea190/685deb59-5766-4d9e-85be-2cb406ee5ffa_5.5.2__U2013_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/d6/8e/61/d68e6126-9b8f-92c7-116f-cb312896e2f6/5d34e593-6ecb-442e-a72e-ccf4b54a0621_5.5.3_U2013_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/89/c7/b9/89c7b998-b04c-07f9-4ee0-ee21ea4bd547/3e516ea5-2b19-42df-9a15-fdc0a150ebd7_5.5.4__U2013_2.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B4%A6%E6%AC%BE%E7%AE%A1%E5%AE%B6-%E5%BA%94%E6%94%B6%E5%BA%94%E4%BB%98%E4%BC%9A%E8%AE%A1%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86%E8%BD%AF%E4%BB%B6/id1554408550?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/50/57/ea/5057ea61-b596-1f4c-74d7-25ef2a2db53f/AppIcon-1x_U007emarketing-0-7-0-85-220-0.png/512x512bb.jpg",
    "developer": "Xi'an Pengke Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 425,
    "slug": "id1078506545",
    "name": "五十音图-学日语零基础入门助手",
    "description": "—— APP简介—— 日语五十音图APP，一款小而美的日语学习助手，对日语初学者很友好。 由早道教育打造，拥有独特的AI发音打分，为不同基础的日语学习者，提供便利测试日语发音的条件。 在这里，你可以学习假名发音、日语单词、异国文化、学习方法等，还可以进行测试练习，趣味复习，多维度学习日语。  - 什么人适合学日语？ 热爱日漫日剧、喜欢追番看生肉，想学日语发音、日语翻译； 想跟喜爱的明星声优说同一种语言、演唱会见面会能听懂日语； 想去旅游看樱花、玩日语游戏； 想要多学一门语言，多一个技能等等；   ——主要功能—— 【日语学习】 - 学习卡片：听说读写练测，多维度学日语。 - 真人发音：学原汁原",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 98768,
    "platform": "iPhone / iPad",
    "tags": [
      "五十音图"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a0/3e/3a/a03e3afa-80d3-cc8e-3530-051f656da5cf/310dd170-d1d4-436d-9b7e-79f7e47cc4bb_1242x2208_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2f/e0/0e/2fe00ebf-f2f2-1409-7755-65c9a451a879/11b0dd32-7076-49ae-863e-5278f37f768f_1242x2208_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/53/f3/1d/53f31d43-a417-ab3d-aa10-d3117a48df72/80856d89-21aa-423b-9e99-716b733038b3_1242x2208_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d4/00/c2/d400c231-cea6-e939-e138-703ad2c2a197/bf0797db-c8d6-4637-9648-96989208ac88_1242x2208_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/95/3d/7f/953d7ffb-7d32-0bbe-71e1-71a2cb267a69/ea276f30-caa4-4dd7-8875-8c1973cd42fb_1242x2208_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BA%94%E5%8D%81%E9%9F%B3%E5%9B%BE-%E5%AD%A6%E6%97%A5%E8%AF%AD%E9%9B%B6%E5%9F%BA%E7%A1%80%E5%85%A5%E9%97%A8%E5%8A%A9%E6%89%8B/id1078506545?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a9/80/48/a98048be-ad81-6839-bc88-f0cbb8683562/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Zaodao (Dalian) Education Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 426,
    "slug": "id1102662685",
    "name": "益智早教汽车乐园-育儿教育小汽车游戏",
    "description": "汽车城市游戏内含三部分内容。  汽车上色 游戏说明：小朋友发挥想象力，根据自己心目中的汽车样式，挑选颜色，分别为汽车不同的部位绘制不同的色块，从而设计完成个性化的汽车图案。 益智说明：发挥小朋友的想象力；调动孩子的视觉神经；培养审美感受；锻炼色彩搭配的能力。每一次的上色过程，都将成就孩子个性化的视觉作品。  洗车 游戏说明：小朋友为不干净的车辆分步骤进行洗刷与清理。 益智说明：培养孩子卫生习惯；锻炼孩子打扫卫生的能力；提高孩子干净整洁的意识；培养孩子处理事情条不紊的习惯；促进孩子自觉维护周围环境。  模拟开车 游戏说明：有种类繁多的车辆可供选择，包括但不限于救护车、消防车、警车、校车、私家车、",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 10330,
    "platform": "iPhone / iPad",
    "tags": [
      "学习",
      "教育",
      "知识"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/50/9f/52/509f5220-5dea-0f02-7e17-405305566fb2/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/60/6a/71/606a71ec-82c2-e565-7081-7f7439121470/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/6b/7d/db/6b7ddb69-dd47-eaba-4dd3-1371f268b219/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/3c/79/91/3c799102-2724-af3a-0ece-35d111445477/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/65/44/c9/6544c917-82ba-c4dd-05ad-7ae477987bcd/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%9B%8A%E6%99%BA%E6%97%A9%E6%95%99%E6%B1%BD%E8%BD%A6%E4%B9%90%E5%9B%AD-%E8%82%B2%E5%84%BF%E6%95%99%E8%82%B2%E5%B0%8F%E6%B1%BD%E8%BD%A6%E6%B8%B8%E6%88%8F/id1102662685?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/91/a7/24/91a72446-6e0b-a4d3-d13f-b939cf86394f/AppIcon-1x_U007emarketing-0-10-0-85-220.png/512x512bb.jpg",
    "developer": "Wai Chin Ng",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 427,
    "slug": "abc-3-6",
    "name": "ABC单词儿童教育: 幼少儿英语3岁-6岁小宝宝游戏学习字母",
    "description": "Funny Food: Alphabet Learning Games for Toddlers!  What are good games to teach my child the ABCs? Introducing a delightful and engaging app designed as the ultimate universe where kids get to learn letters and sounds. Children will quickly and joyfully become familiar with the alphabet, learn how t",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 3662,
    "platform": "iPhone / iPad",
    "tags": [
      "学习",
      "教育",
      "知识"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/cd/c6/f5/cdc6f509-4736-5c12-14c4-1e7f53146d9b/f33e1a2e-a9a5-4a7c-8101-e0923e96f08f_iPhone_ZH_01.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/4f/78/b0/4f78b027-0922-99b1-6725-6ce468b7bce4/9636a0ae-ce43-41fa-b616-9f1eb8fa2fcc_iPhone_ZH_02.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/9f/bd/31/9fbd3144-de17-6425-9f78-55dc277f9b36/f6f60fd5-3966-4cea-a735-78b32172e7de_iPhone_ZH_03.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/32/9d/06/329d0686-16c7-42f4-a4c8-2615a7d34fde/e9cf6038-632f-47ed-85e8-cb0b6e3780a6_iPhone_ZH_04.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/ef/a2/7e/efa27e1d-7b41-2f6d-82a1-965895293f0e/4a33f5a5-226f-4ded-b689-f2ed6adfcb86_iPhone_ZH_05.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/abc%E5%8D%95%E8%AF%8D%E5%84%BF%E7%AB%A5%E6%95%99%E8%82%B2-%E5%B9%BC%E5%B0%91%E5%84%BF%E8%8B%B1%E8%AF%AD3%E5%B2%81-6%E5%B2%81%E5%B0%8F%E5%AE%9D%E5%AE%9D%E6%B8%B8%E6%88%8F%E5%AD%A6%E4%B9%A0%E5%AD%97%E6%AF%8D/id1260891448?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/19/a3/82/19a382da-dcf1-8c42-3186-54ec645bb533/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "ERUDITO PLUS SP Z O O",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 428,
    "slug": "id1330927814",
    "name": "快对AI-作业助手",
    "description": "【快对简介】 快对致力于为上亿用户提供整本教辅教材解答、答疑解惑、AI解题、AI写作、AI搜索、AI翻译、文件扫描等服务，接入deepseek大模型，AI答疑更智能。  【家长】AI答疑解惑，视频深入讲解，错题举一反三，智能批改，秒判对错。家长的得力辅导帮手。 【学生】搜不到的题AI直接解，超详细分步讲解，轻松解决奥赛题、疑难综合题。作文一键生成，段落自由修改，字数自由定制。 【大学生】AI帮助解难题，步骤细，答案准；拍照翻译助力备考四六级；AI写作，论文学术改写、各种报告一键生成，风格字数自由定制。文件扫描，智能增强去水印，一键导出PDF。 【职场】AI写作，全文一键生成，教学教案、活动策划",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 834285,
    "platform": "iPhone / iPad",
    "tags": [
      "快对AI",
      "作业助手"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3a/1e/4a/3a1e4a20-a138-20dd-cc2e-fe1b825225f2/1320_2868-1@1x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d9/21/05/d92105d5-27ae-61cb-9e86-6154f63b96d7/1320_2868-2@1x-2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/26/f7/1b/26f71bc2-077c-175f-c1e7-039854308b88/1320_2868-3@1x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/10/ae/30/10ae307f-d38a-bfa6-84ad-b2cd11793cd5/1320_2868-4@1x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/11/5c/d3/115cd39f-1287-6b37-5f79-a54f9f1b27e8/1320_2868-5@1x.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%BF%AB%E5%AF%B9ai-%E4%BD%9C%E4%B8%9A%E5%8A%A9%E6%89%8B/id1330927814?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/fc/8f/6b/fc8f6b72-6cb8-d769-aad0-57ddddc076b6/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Polar Future Culture Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 429,
    "slug": "id1048838844",
    "name": "海贝音乐",
    "description": "免费 HiFi 级高音质全格式无损音乐播放器  海贝无损音乐播放器(HiBy Music)是一款专为 HiFi 设计的免费高音质音乐播放器。  特性： 1. 支持全格式无损音乐界面，包括DSD(DSF,DFF), ISO(DSF,DFF,DST), WAV, FLAC, APE, ALAC, AIFF, M4A 以及 AAC, WMA, MP3, OGG等； 2. 支持 CUE 文件； 3. 解码精度高，32位输出，64位浮点，128位运算，追求完美音质不妥协； 4. 可外接 USB 声卡，支持通过 DoP 输出原生 DSD 信号，支持 DXD 以及最高 384kHz/32bits 音乐； 5",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 2846,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "海贝音乐"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/73/38/b4/7338b4d6-7801-b075-c44d-c228dd4d35cc/8f0da9a5-b4e2-4561-a309-7b3ce277903c_App-store_U9884_U89c8_U56fe1242X2208-03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/c5/db/e9/c5dbe906-0ab9-8130-7e3b-bcbdff5208d9/dfb0a270-08ff-4a28-90dc-a5b3a3247b43_App-store_U9884_U89c8_U56fe1242X2208-01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/74/6a/f0/746af01c-8304-3326-fce7-be97086d861a/d65a5003-dccc-49fb-9173-b44134bd2da9_App-store_U9884_U89c8_U56fe1242X2208-04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/0a/f4/d3/0af4d392-23b5-a3d3-7b6d-5a1f30e7c876/75166b03-b8f9-4609-965d-cc982b42d59a_App-store_U9884_U89c8_U56fe1242X2208-02.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/b8/90/d0/b890d063-1106-72bc-8c61-bbc6b5cb31b5/9702316c-410b-48ae-a787-7918daa123f1_App-store_U9884_U89c8_U56fe1242X2208-05.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B5%B7%E8%B4%9D%E9%9F%B3%E4%B9%90/id1048838844?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/dc/cd/75/dccd75e6-d9a8-d54f-1b58-537e3e5df25e/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "Dongguan Hiby Music Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 430,
    "slug": "id6502927127",
    "name": "海绵音乐 - AI 为你写好歌",
    "description": "海绵音乐 — 字节跳动旗下 AI 音乐创作产品。一句灵感、一段歌词、一段音频，都能化作专属于你的旋律。为热爱创作的你，打造耳目一新的 AI 音乐创作体验。 【灵感成曲】  捕捉脑海中一闪而过的灵感，输入一句话，生成心中那首歌。 【写词成曲】  灵感与歌词各自落笔，把想法交给 AI，瞬间谱写成动人旋律。 【个性改编】  风格、唱法、人声随心切换，同一首作品演绎多重可能，尽兴创作不设限。 【分享音乐】 创作完成即可发布到抖音，让你的作品被更多人听见。 快来海绵音乐，一键开启你的 AI 音乐创作之旅吧！",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 6467,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "海绵音乐",
      "AI"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c7/90/72/c790729e-25db-671e-dac5-7243f2bb20cf/o8DeAEmAQA5PpF2ziDkfArACCLAnCJgu8qEOCA.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d0/d2/2f/d0d22f7e-4c66-9419-89c7-87bd7e33b5bc/oYCA8FGpQPiCD5kAJfaCOnzigCEuAAAAuqDgEf.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ac/91/95/ac919585-8022-0803-bd85-3161bc3ac53f/ooG5IigAEpDCPDKFOeCYBqyQ2AZAJzAAIcF8f0.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1e/5a/59/1e5a5939-f690-19f1-6da4-436210464d56/oIzSJpEgDYCFeEO5AlJ13PfRAQDBACAAnACqn8.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/69/cb/11/69cb113d-ee79-b936-7a05-05b0db1e13bb/ocJgg35yCfQzOqDqJSQCAEThDEAHEAF8AAAPfD.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B5%B7%E7%BB%B5%E9%9F%B3%E4%B9%90-ai-%E4%B8%BA%E4%BD%A0%E5%86%99%E5%A5%BD%E6%AD%8C/id6502927127?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/bb/e0/f8/bbe0f8b0-e6ec-d775-cf8e-1d645c5ac011/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "BeijingYanxuan Technology Co. Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 431,
    "slug": "id1450417400",
    "name": "合声 - 音乐制作, 音频编辑",
    "description": "SoundLab 将桌面级音频编辑与录音，以及在设备本地运行的 AI 带到移动端。它是一款强大的编辑与制作工具，可剪辑音频、净化语音、分离人声，并混合多达 16 条音轨。  SoundLab 不只是一款音频编辑器。它为音乐和播客制作过程中随时出现的灵感、快速修改和临时创作需求而设计，让你随时随地在 iPhone 或 iPad 上开始创作。  我们不会声称 SoundLab 能取代桌面 DAW。但当灵感到来，你不想打开电脑，也不想花 30 秒等待桌面 DAW 启动，SoundLab 就是一款专业可靠的移动制作工具。  精准的多轨音频剪辑 • 混合多达 16 条音轨，支持逐轨调节增益、声像和静音，",
    "category": "Music",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 3988,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "合声",
      "音频编辑"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b7/67/93/b7679310-6c3b-7fa3-992b-02a4e6f4c695/01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4b/0c/a9/4b0ca911-5c30-feda-19e8-83479601b75c/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/76/8b/61/768b61af-9d1b-4226-5e44-07412a71deca/03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8c/e1/82/8ce182db-d622-8327-4801-4690f0b9c50b/04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6e/db/be/6edbbe98-2f95-23ce-4baa-3f02f943d024/05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%90%88%E5%A3%B0-%E9%9F%B3%E4%B9%90%E5%88%B6%E4%BD%9C-%E9%9F%B3%E9%A2%91%E7%BC%96%E8%BE%91/id1450417400?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c9/72/5c/c9725cf5-56aa-948f-d9be-7fa0a0830911/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Wuhan BigTool365 Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 432,
    "slug": "id1294207675",
    "name": "格式转换 - 视频转音频MP3,音乐提取裁剪制作铃声",
    "description": "格式转换器 – 视频转换器，转换您的所有视频、音频、图片、GIF 和 PDF 文件。 转换视频、音频和图片编码，压缩视频，提取音频，并创建带有音乐的自定义铃声。 集文件格式转换器、音频提取器、媒体编辑器、铃声制作器和视频播放器于一体的一体化解决方案。 ◆ 视频转换器和视频转码器 - 在所有流行格式之间转换视频：MP4、MOV、3GP、3G2、ASF、MKV、VOB、MPEG、WMV、FLV、AVI、OGV、WEBM、MPG…… - 视频编码器：H.264(AVC)、H.265(HEVC)、MPEG-2、MPEG-4、H.263+、AV1、WMV2、VP8、VP9、THEORA、XVID、DIV",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 11797,
    "platform": "iPhone / iPad",
    "tags": [
      "音乐",
      "音频",
      "播放器",
      "格式转换"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/86/81/bf/8681bfac-493c-add4-df88-e116a558342c/23a100ce-9112-44e0-b3a3-d6c17b251f8b_5.5_Device_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/34/eb/3b/34eb3bdd-d59b-2785-9ce7-5273f1d28477/47210898-b41c-4a06-a734-85baacfdd06c_5.5_Device_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fa/51/ff/fa51ff7b-b1a6-8889-3a79-c3c78db689a4/c4660ebe-5918-4d53-b1f6-e00a9a7d7a95_5.5_Device_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3e/65/82/3e6582d4-5414-2a0c-f96b-e36070348343/c524b298-a75d-45de-804d-ba0ef3bd7462_5.5_Device_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c9/0a/3c/c90a3c5b-c858-780f-3808-be8abfb5d272/83e8a9d5-2313-4c71-b163-486090215044_5.5_Device_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2-%E8%A7%86%E9%A2%91%E8%BD%AC%E9%9F%B3%E9%A2%91mp3-%E9%9F%B3%E4%B9%90%E6%8F%90%E5%8F%96%E8%A3%81%E5%89%AA%E5%88%B6%E4%BD%9C%E9%93%83%E5%A3%B0/id1294207675?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4b/a0/66/4ba066e7-469a-aa76-874c-061de9e1fd29/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "荣 马",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 433,
    "slug": "id1457476705",
    "name": "爱字幕-视频编辑自动加字幕软件",
    "description": "【爱字幕】热门视频,一键制作 - 「一键字幕」AI智能语音识别，花式字幕特效 - 「特效模版」一键制作热门视频,一张照片玩转飞天/卡点/音乐 - 「聊天记录」模拟聊天场景，段子/带货/售后必备 - 「音乐视频」一段音乐即可做视频.进度条/3D环绕打造酷炫音乐 - 「卡拉OK字幕」卡拉OK双排字幕一键完成 - 「音符跳动」支持75种效果任性制作 - 「双语字幕」支持英文、日语、韩语等22种语言 - 「字幕动画」支持几十种动画，任意切换 - 「文字动画」翻转文字视频轻松制作 - 「分屏功能」让视频多种呈现方式   【连续订阅会员说明】 1.订阅服务：连续（包周/包月/包半年/包年）会员 2.订阅周",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 181183,
    "platform": "iPhone / iPad",
    "tags": [
      "爱字幕"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/79/d7/28/79d72856-51af-2e0d-9036-5e0027244d41/ce1f51cd-0559-4371-bd4c-ef5c00651002_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/c7/dc/f5/c7dcf568-cdf5-fa92-bc89-6651274f17cd/515d7520-3c62-4976-a9ed-ec72cfb7966b_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/f5/e3/05/f5e30551-7263-da02-82ae-2e21ce21a09a/5284a599-c156-4f4c-b8b0-4d28f565574b_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/2b/48/95/2b4895e3-291a-79dd-a720-0be7dc9f2231/c43c987b-6c07-4202-a123-8a391f5d8728_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/96/28/a0/9628a06e-925c-da09-abda-f8761f32981a/b8e67ddf-237f-4e98-b6bb-46b7824907bc_5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%88%B1%E5%AD%97%E5%B9%95-%E8%A7%86%E9%A2%91%E7%BC%96%E8%BE%91%E8%87%AA%E5%8A%A8%E5%8A%A0%E5%AD%97%E5%B9%95%E8%BD%AF%E4%BB%B6/id1457476705?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/a9/2f/aa/a92faade-5e9e-eca1-3f55-89ffe051b2ac/AppIcon-0-0-1x_U007emarketing-0-0-0-5-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Chongqing Yeyuegua Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 434,
    "slug": "id1563845562",
    "name": "音频剪辑大师-视频转mp3伴奏提取",
    "description": "【核心功能】 视频一键转音频 提取视频、录音中的声音，高清无损保存为MP3、AAC等格式，轻松获取全网热门BGM与伴奏。  极简音频裁剪与合并 精准到毫秒的波形图裁剪，支持自定义淡入淡出。多段音频一键连续拼接，轻松制作专属串烧音乐。  专属铃声制作 自选片段，一键生成个性来电、闹钟、短信铃声，让你的手机与众不同。  全能格式转换 支持MP3、AAC、M4A、WAV、FLAC等多种主流音频格式互相转换，解决各种播放器不兼容问题。  专业音频编辑 内置音量调节、变速变调、立体声环绕、音频混合、提取伴奏等丰富工具，满足你的创作需求。  【为什么选择我们？】 界面极简，小白也能快速上手。 本地处理，保",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 6492,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7f/9b/93/7f9b9383-b27d-99c9-5fee-02ff17999834/2208-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/55/b8/9a/55b89a21-cec6-a339-b26c-a3ae615944bc/0f7006d3-b76f-444f-94cc-276c1f77297d_5_U526f_U672c.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a3/06/01/a30601f1-d350-6934-a881-ff5a554a4d1d/229f60cb-8f55-43dc-96cc-f36ea29b775c_4541631182793_.pic_hd.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/88/da/57/88da57b4-0e16-c504-2ba9-92c71efc1b19/81684245-ca51-486d-a173-d7f9d39012ea_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/13/4c/0a/134c0a54-90cf-9c5e-4f16-3ac41e1e853d/7b3ae1e7-cf6d-48d1-9bf7-6d5022bd6616_4.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9F%B3%E9%A2%91%E5%89%AA%E8%BE%91%E5%A4%A7%E5%B8%88-%E8%A7%86%E9%A2%91%E8%BD%ACmp3%E4%BC%B4%E5%A5%8F%E6%8F%90%E5%8F%96/id1563845562?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4c/37/a6/4c37a614-e428-a103-354f-8a16e90cfeaf/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "强 孙",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 435,
    "slug": "id1455720185",
    "name": "剪影 - 视频剪辑 & 一键成片",
    "description": "剪影 - 强大有趣的视频编辑工具，支持剪辑超30分钟高清视频，是众多UP主推荐的视频剪辑神器。  功能特点：  视频剪辑： - 剪辑视频，剪辑两边/中间/抖音等固定时长 - 合并，复制，分割多个视频并为他们增加炫耀的过渡动画 - 0.1秒精准修剪，爱剪哪就剪哪，谁都能当视频剪辑大师  照片电影： - 制作抖音里卡点so easy，剪影自动帮你卡点。 - 丰富的照片电影特效模板可以选择，一键帮你制作大片。  视频配音： - 可以从相册视频中提取配音应用到您创作的视频中 - 提供丰富的音乐来打造动感视频  视频拼图： - 多个视频可以像贴图一样贴在一起，轻轻松松杰作就诞生了。  卡点： - 创意卡",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 34213,
    "platform": "iPhone / iPad",
    "tags": [
      "剪影",
      "视频剪辑",
      "&",
      "一键成片"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/e3/bd/30/e3bd30b0-9eeb-5b5c-3566-106806c231ec/9a29d16c-9916-4338-9ab1-d4137d411f6f_page6__5.5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/b7/00/26/b700261d-7699-f144-677c-60ba6d732226/0c63959e-4277-4d79-9908-97d30ef07c97_page5__5.5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/51/58/29/515829c5-9fa0-9855-e47c-d382d37ec466/fe339f8e-76ae-4757-aa0e-e0e45c274951_page2__5.5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/3d/c9/04/3dc9041f-1daf-55aa-c249-94e82c28fe7d/c712ebac-52fb-44b6-9c76-86b0e240c17e_page0__5.5.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/95/5d/07/955d0754-8db6-44a0-3d91-3c8dfcb07fac/d74452d3-1561-4a25-a4e1-a68577e91a6f_page4_5.5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%89%AA%E5%BD%B1-%E8%A7%86%E9%A2%91%E5%89%AA%E8%BE%91-%E4%B8%80%E9%94%AE%E6%88%90%E7%89%87/id1455720185?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8d/f6/16/8df616de-919d-0ee9-8a4e-8a6c61778ad1/AppIcon-0-0-1x_U007emarketing-0-11-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Jian Ji Software Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 436,
    "slug": "id1020541183",
    "name": "电影精灵 - 专业视频编辑和电影制作",
    "description": "只需一次付费，即可终身免费使用！  【客服微信】加微信(MovieSpiritApp)，让我们一对一解答您的疑问! 您想制作属于自己的微电影吗？ 您想当导演、制片、主演......吗？  在电影精灵中，这些角色可以全部由您一个人搞定！  通过电影精灵，您可以把各种媒体素材如视频、照片、音乐、文字、录音以及手指涂鸦等，按照您的创意，把它们编辑组合在一起，并给它们添加各种特效（场景切换特效、文字动画、滤镜特效、片头、蒙版、移动马赛克等），创作出属于您自己的微电影。  主要功能：  - 可剪裁、分割、合并、剪切、 缩放、翻转、变形各种媒体素材 - 叠加多层视频图片素材 （画中画效果），视频图片数量没",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": "¥68.00",
    "rating": 4.4,
    "reviewCount": 505,
    "platform": "iPhone / iPad",
    "tags": [
      "电影精灵"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/b6/84/c1/b684c14b-0ab9-0731-a440-85f7785d5818/mzl.nhqldhwc.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/e6/5f/e1/e65fe112-3cf1-2a06-4bad-f170e6b927f4/mzl.egmrhbuk.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/38/e1/af/38e1af9c-4945-e6e1-ec8b-83fd5e3d3265/mzl.pwazltxe.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/89/4c/85/894c8549-ef29-42b1-9008-4131b3a08e28/mzl.bosppwem.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/15/51/54/15515482-407f-42f7-3f92-11f4a3812745/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%B5%E5%BD%B1%E7%B2%BE%E7%81%B5-%E4%B8%93%E4%B8%9A%E8%A7%86%E9%A2%91%E7%BC%96%E8%BE%91%E5%92%8C%E7%94%B5%E5%BD%B1%E5%88%B6%E4%BD%9C/id1020541183?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/58/aa/8f/58aa8fc3-3ede-5036-6576-4f920c5138f3/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "多智 吴",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 437,
    "slug": "dokoka",
    "name": "Dokoka - 只靠箭头的散步导航",
    "description": "完全免费，没有广告。 只靠一个箭头，前往你还不知道的某个地方。  Dokoka 是一款只显示“方向”与“距离”的 App。目的地是随机选出的，所以你不会知道自己正往哪里去。抵达之后，才终于揭晓答案。  • 散步、骑摩托车、坐公交……前往各种距离的未知之地  可以选择各种距离。除了散步，也适合骑摩托车旅行、开车兜风、坐公交闲逛，或是在移动途中打开来看看，玩法很多。支持智能手表。  • 记录你的旅程  用照片和笔记留下旅程的样子。就算没有抵达目的地也没关系——途中发现没走过的小路、顺道去别的地方逛逛，只要留下回忆就够了。还有备份功能，记录不会丢失。  • 和朋友一起  把目的地分享给朋友，一起前往",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.7,
    "reviewCount": 3,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2c/4c/4a/2c4c4aeb-0922-9c1e-bd76-8e7c1b2cd18d/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/95/f1/37/95f13747-c1f0-0ca8-8c09-05cf6d4d9e48/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/69/83/83/6983832e-bedd-6b1a-de7c-57b448591474/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/77/5c/50/775c5017-9946-f48c-0959-234464d79ffa/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bc/ee/1e/bcee1e88-2ab3-c111-7584-20848b2fd5a1/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/dokoka-%E5%8F%AA%E9%9D%A0%E7%AE%AD%E5%A4%B4%E7%9A%84%E6%95%A3%E6%AD%A5%E5%AF%BC%E8%88%AA/id6761375037?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b7/22/c8/b722c830-a5b4-f7ab-e62d-283da169a257/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Yu Okada",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 438,
    "slug": "id1039285626",
    "name": "实时高度表 - 无网络测量海拔，小红书打卡神器",
    "description": "这是一款外出旅游、户外达人的必备的软件，让你以最快的速度获取到所在地的海拔、GPS位置、方向、速度和气压等信息。 【高度表】实时测量海拔，无需网络就可以准确测量所在地的海拔和经纬度，支持单位在米和英尺间切换。 【小红书打卡】小红书打卡神器，所有户外人都在用的打卡软件。 【指南针】本软件内置指南针，让你更快的获取所在地的方向。 【速度计】走路、骑行、在车上时候想随时知道自己的速度？无需网络，打开软件马上就能看到。 【水印相机】不错过在高山之巅的最美一刻？来一张水印自拍吧，照片上会以水印记录拍照时所处的海拔。 【地址解析】根据当GPS信息，解析出当前的地址(需要网络)。",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 98356,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/58/64/0f/58640ff6-1356-a8f9-694e-cd0b5538d3f3/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/9b/9c/42/9b9c42dc-a6dc-236d-2093-ebecaabb279b/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/27/0f/d3/270fd340-fd01-78ab-74aa-aeb8999f40f4/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AE%9E%E6%97%B6%E9%AB%98%E5%BA%A6%E8%A1%A8-%E6%97%A0%E7%BD%91%E7%BB%9C%E6%B5%8B%E9%87%8F%E6%B5%B7%E6%8B%94-%E5%B0%8F%E7%BA%A2%E4%B9%A6%E6%89%93%E5%8D%A1%E7%A5%9E%E5%99%A8/id1039285626?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d5/69/75/d5697590-d4a4-9b2f-e569-8241cb1809da/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Zhenlai Xia",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 439,
    "slug": "id1539411511",
    "name": "灵敢足迹-记录出行轨迹 点亮旅行城市地图",
    "description": "灵敢足迹是一款全自动记录自己旅行轨迹和生活足迹的App，可为你点亮去过的每一座城市，绘制每一段旅行线路。 【低耗电,全智能】日均耗电低于同类App，完全自动记录，去过哪都会准确记录。 【记录运动】跑步、骑行、自驾等轨迹智能分析。  【足迹总览】点亮你去过的每个城市，点亮全中国，点亮全世界。 【旅行轨迹】在地图上查看你的轨迹，去过哪里，停留时间，出行方式等信息一目了然。 【足迹相册】导入手机照片，足迹将自动整理你的照片，在地图上展示。 【地点收藏】在地图上收藏美食街、网红景区等地点，打造专属生活地图。 【足迹故事】在足迹故事墙分享自己的精彩故事，探索不一样的足迹世界。 【壁纸生成】足迹一键生成个",
    "category": "Travel",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 54691,
    "platform": "iPhone / iPad",
    "tags": [
      "灵敢足迹"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9c/c4/e5/9cc4e53c-c6f9-6d5d-5a57-c51639367258/1242-2208_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ef/f1/06/eff106b7-715f-800c-abcc-3fb8299799a0/1242-2208_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bf/ae/45/bfae4591-0784-ad1a-7cba-b5ed6ab6e7c4/1242-2208_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/39/84/7b/39847b46-faee-b9bb-e6fd-439f1442ee99/1242-2208_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/69/a2/84/69a284fa-1f2a-d768-9a5d-afeaac4a51bb/1242-2208__5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%81%B5%E6%95%A2%E8%B6%B3%E8%BF%B9-%E8%AE%B0%E5%BD%95%E5%87%BA%E8%A1%8C%E8%BD%A8%E8%BF%B9-%E7%82%B9%E4%BA%AE%E6%97%85%E8%A1%8C%E5%9F%8E%E5%B8%82%E5%9C%B0%E5%9B%BE/id1539411511?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/68/77/03/6877030d-c873-7ce1-ba06-863aa2573120/AppIcon26-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Xihang Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 440,
    "slug": "id567374573",
    "name": "红时钟 - 天气 & 闹钟",
    "description": "介绍最佳的极简桌面时钟应用程序——红时钟。  红时钟是一款简洁设计的时钟应用，可让您同时轻松简单地使用时钟、天气和闹钟。  小组件 - 显示您组合的各种迷你时钟 - 可在主屏幕、待机和智能叠放中使用  时钟 - 提供几十种颜色组合的主题 - 即使从远处看也能一目了然的出色可读性 - 使用照片或颜色创建自定义主题 - 根据用户需求提供高度定制选项 - 模拟 / 数字模式  天气 - 使用干净设计的几十个图标组成的基于位置的天气服务 - 用户可选择天气位置 - 可组合显示温度、湿度、风速、风向、体感温度和气压等信息 - 天气信息每30分钟自动更新  闹钟 - 简便的闹钟设置 - 非常流畅和优雅的闹",
    "category": "Weather",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 57,
    "platform": "iPhone / iPad",
    "tags": [
      "天气",
      "时钟",
      "日历",
      "红时钟",
      "&",
      "闹钟"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/2e/80/1c/2e801c64-ea11-3b2d-f1c4-86e9081b4993/mzl.svbmctzo.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/57/1f/4f/571f4fe1-5770-90c9-5fba-7439ba8e2968/mzl.synglino.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/88/b2/a2/88b2a26b-929a-7beb-d787-7f45ee98ff3c/mzl.mrldtubb.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/75/e4/cf/75e4cf0a-d604-0261-bcaf-6428fa11f64c/mzl.mtuzuuku.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/41/a9/6a/41a96a23-a73f-41f5-1236-63efe14c7050/mzl.rcmtnpmj.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BA%A2%E6%97%B6%E9%92%9F-%E5%A4%A9%E6%B0%94-%E9%97%B9%E9%92%9F/id567374573?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9d/40/b9/9d40b9f2-5a70-47aa-75cd-840954b00df0/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "MORETHAN APPS",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 441,
    "slug": "id1253066126",
    "name": "桌面时钟 - 全屏表盘显示数字时间充电待机模式小组件",
    "description": "Desktop Clock 是一款功能丰富的全屏数字与指针时钟应用，内置海量经典表盘，并支持自定义 Apple Watch 表盘同步。专为主屏幕、锁定屏幕、待机显示（StandBy）模式及灵动岛打造，让您的 iPhone、iPad 和 Apple Watch 瞬间化身为时尚且高度个性化的桌面时钟。 主要功能： ◆分屏同显（表盘与日历）：在同一分屏上同时查看实时时间与日历，非常适合桌面支架、充电壁纸/屏保以及床头柜摆件。 ◆经典表盘系列：探索丰富的多样化指针与数字表盘设计，完美契合全屏桌面展示及充电屏保需求。 ◆Apple Watch 表盘同步：自由定制并一键同步时尚表盘至 Apple Watc",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 36123,
    "platform": "iPhone / iPad / Mac / Apple Watch",
    "tags": [
      "桌面时钟"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5b/de/37/5bde3716-5660-86f2-f4e4-a09718211fd2/iPhoneXnum7.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4f/83/64/4f836451-f053-163f-35d7-c0e49e603d0c/iPhoneXnum6.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/4d/90/894d908e-51f3-1aed-2a0c-5529a03a13dd/5b840290-1189-436f-b407-1fa02f36c037_iPhoneXWidget4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f8/d2/78/f8d278ef-4135-a10a-fb0e-7365ed874a96/24e1b301-1123-4f5a-9af7-c1dfe7fe1e9b_iPhoneXnumDigital.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2e/f2/e9/2ef2e9e1-6fc3-2033-3220-0e8a791a8bd6/iPhoneXnum3.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%A1%8C%E9%9D%A2%E6%97%B6%E9%92%9F-%E5%85%A8%E5%B1%8F%E8%A1%A8%E7%9B%98%E6%98%BE%E7%A4%BA%E6%95%B0%E5%AD%97%E6%97%B6%E9%97%B4%E5%85%85%E7%94%B5%E5%BE%85%E6%9C%BA%E6%A8%A1%E5%BC%8F%E5%B0%8F%E7%BB%84%E4%BB%B6/id1253066126?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/37/d2/4e/37d24e9a-b3e2-503a-2129-26770b09eb86/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "翠玲 施",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 442,
    "slug": "id749083919",
    "name": "实时天气 - 当地预报",
    "description": "使用 实时天气，规划您的日常活动比过去更加简单：只需选好要追踪的天气参数和喜欢的布局，就能查看您的个性化天气预报！ 生动逼真的天气背景图可给您身临其境般的体验。  天气情况一目了然  —以当地时间精准预测全球多个地点今日及未来 7 天的天气； —天气动画场景反映天气状况； —可调式天气布局能让您选择最先想看到什么天气参数； —每日天气报告提供重要信息。  有深度的细节内容  —今天的最低、最高和“体感”温度； —气压单位包括英寸、毫米、千帕斯卡和毫巴； —降雨和湿度信息； —风速和风向； —日出/日落和月出/月落时间； —魔术光和蓝色时刻； —UV 和能见度详情； —露点信息； —风寒； —华",
    "category": "Weather",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 123185,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "天气",
      "时钟",
      "日历",
      "实时天气",
      "当地预报"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/6c/78/52/6c785290-036c-307b-420c-992db8ab02cb/de573fbc-ab8d-4987-be45-5a0c3a7fd9b9_iphone5.5_s1_cmn-Hans.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/1f/3c/a8/1f3ca8e7-6ddc-5924-0eb9-b75c1abe5799/e2983113-cb23-400c-a4cb-585459c67714_iOS-5.5___screen2___cmn-Hans.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/58/bb/33/58bb33b5-b888-458b-5637-a552f6add93e/23fc8193-d886-4c32-ac30-bd18c068070f_iOS-5.5___screen3___cmn-Hans.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/1f/4e/cd/1f4ecd2b-e8a3-e740-c096-b289faf37696/98ce36e6-0c55-4440-8c83-83463c356aa0_iOS-5.5___screen4___cmn-Hans.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/f5/79/6f/f5796f10-6f4b-c827-93ce-34acc07432d6/e56599d0-d331-4152-89a3-6b61c5f540df_iOS-5.5___screen5___cmn-Hans.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%AE%9E%E6%97%B6%E5%A4%A9%E6%B0%94-%E5%BD%93%E5%9C%B0%E9%A2%84%E6%8A%A5/id749083919?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1f/0a/3a/1f0a3ae6-aba7-ca1d-c62b-a44cc66c5b61/AppIcon-free-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Mosaic S.r.l.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 443,
    "slug": "id6444930101",
    "name": "天姬变-角色扮演挂机异次元手游",
    "description": "二次元日系世界等你历险，各色天姬少女等你互动养成~登录即可获得百连抽机会，熊猫萌宠免费送；升级气泡称号坐骑良心放送，让你玩转异世界！ 游戏特色：  【冲级圣骑免费送】轻松挂机升级，超强圣骑等你领 【美女养成 甜蜜互动】萌宠养成超美助战天姬，可盐可甜，还能与主人甜蜜互动哦 【良心爆率 平民大师】刷boss良心掉落，免费翅膀神兵纳入囊中，成为超强平民王者 【酷炫外观 时尚搭配】时装搭配随你diy，酷炫外观靓翻全场，搜集道具合成超炫时装 【跨服征战 攻城掠地】呼朋唤友跨服征战，称霸异世界！",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 5692,
    "platform": "iPhone / iPad",
    "tags": [
      "天姬变"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bd/9a/0e/bd9a0e9f-bc66-4fc7-971f-15a3ca53b59b/fc403625-9b4c-408a-921a-309424b3f57d_2688__U00282_U0029.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/13/4d/4f/134d4feb-405b-3dd6-518b-330d0939b01f/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b2/65/27/b265272b-22a2-f4d6-223e-83b7a1aae418/4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A4%A9%E5%A7%AC%E5%8F%98-%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94%E6%8C%82%E6%9C%BA%E5%BC%82%E6%AC%A1%E5%85%83%E6%89%8B%E6%B8%B8/id6444930101?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/db/1e/0f/db1e0f88-5b22-f83a-8b85-8cb7bf09b72d/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
    "developer": "Guangzhou 4399 Information Technology Co., Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 444,
    "slug": "id1195870574",
    "name": "治愈的鹦鹉育成游戏",
    "description": "全世界系列累计下载突破100万！ 人气免费育成游戏系列鹦鹉推出了！ 完全免费，非常易上手的简单育成游戏。  ■在智能手机中轻松培育可爱的鹦鹉。 ■关注鹦鹉的可爱姿态。一定会被治愈的。  【详细说明】 这是在智能手机中培育鹦鹉的游戏。 照看非常简单。只需4天喂食一次，每周打扫一次。 也推荐给不擅长RPG和益智游戏的女性、小女孩。 适合每天的治愈、休闲，欢迎尝试这个游戏。  【主要功能】。 ·给鹦鹉喂食料、打扫，照顾起来很轻松。 ·像真正的鹦鹉一样，姿态可爱。 ·点击的话鹦鹉就会靠近。欣赏可爱的姿态。 ·可以给鹦鹉起喜欢的名字。名字随时可以更改。 ·为了能实时了解鹦鹉的成长，可以以0.5秒为单位更",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 666,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource125/v4/92/59/88/925988d2-e0c3-809f-0255-8726c47e8343/a5f1ec73-28e4-462e-85dd-9ccc2769a72b_5.5inch_en.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B2%BB%E6%84%88%E7%9A%84%E9%B9%A6%E9%B9%89%E8%82%B2%E6%88%90%E6%B8%B8%E6%88%8F/id1195870574?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/3b/64/3c/3b643c1e-fe35-3c9c-a314-5dde142f6028/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "Hiroki Yamada",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 445,
    "slug": "id1041859825",
    "name": "杉果 - 正版低价 品质保证",
    "description": "杉果是国内老牌的玩家生态聚合平台，在杉果平台中，玩家可尽情查询浏览各类游戏的评测点评、促销信息及相关资料，亦可随时随地与其他玩家进行交流讨论，查看新鲜业内资讯和特色精品文章，是硬核玩家健康游戏生活中的得力助手！  【5000+精品游戏 商店阵容丰富强大】 海量游戏包罗万象，经典名作、新鲜力作、独立佳作、3A大作一应俱全。 购物体验便捷迅速，一键下单、多款加购、历史比价、关联推荐一步到位。  【不定期促销福利 热门折扣迅速掌握】 丰富优惠促销活动，假期节日、开学返校、日常特惠、主题力促全年力促。 折扣福利期期够劲，新人福利、满减优惠、积分兑换、惊喜抽奖豪享特惠。  【超硬核玩家社区 特色内容干货",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 4908,
    "platform": "iPhone / iPad",
    "tags": [
      "杉果",
      "正版低价",
      "品质保证"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/18/9e/3a/189e3ad7-dfb7-1f67-8391-f1aa4f37d25f/5.5_U82f1_U5bf81242-2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/91/59/6f/91596f9b-222f-4eb8-9d0e-8afc6cd935c7/5.5_U82f1_U5bf81242-2208-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3f/a0/5c/3fa05c6c-474e-cae6-d95a-2aaf4d716d82/_U6d77_U91cf_U7206_U6b3e-5.5_U82f1_U5bf81242_2208-6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b3/4b/ff/b34bffa0-035d-a83c-c691-c726563c5a8a/_U4e00_U624b_U8baf_U606f-5.5_U82f1_U5bf81242_2208-5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a2/7c/e2/a27ce261-0bdc-842e-d3b3-a6746ff78ffa/_U786c_U6838_U96c6_U7ed3-5.5_U82f1_U5bf81242_2208-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%9D%89%E6%9E%9C-%E6%AD%A3%E7%89%88%E4%BD%8E%E4%BB%B7-%E5%93%81%E8%B4%A8%E4%BF%9D%E8%AF%81/id1041859825?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/63/95/f9/6395f9bb-9166-20fb-fcba-ee37aa907ca5/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing CE-Asia Co.,Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 446,
    "slug": "id1493053100",
    "name": "觅伊-真人聊天交友平台",
    "description": "觅伊是一款基于真人实名的开放性移动社交视频交友app。海量有趣真实的用户，为你带来更优质的真人交友体验。  我们致力于打造一个安全、真实、友好的交友环境，通过完善的内容管理与用户规范机制，保障良好的线上交友聊天使用体验。 如果你因为工作忙圈子小，找不到一起聊天互动的TA，就来下载觅伊真人交友吧！   【真人交友】系统+人工+复核三重严格审核机制保障真实用户，安全放心交友！ 【动态广场】丰富社交内容，参与多样聊天互动，在交流与分享中认识更多新朋友； 【同城交友】告别一个人，无论什么时候，总有一个真实的她能和你聊天，在觅伊找到真心的TA； 【轻松聊天】觅伊网友热情主动选择，再也不愁打招呼没人回，让",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 3,
    "reviewCount": 4399,
    "platform": "iPhone / iPad",
    "tags": [
      "觅伊"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/be/92/a0/be92a05e-55fd-0e56-ff25-99330e6591e5/iOS1242_U2716_Ufe0f2688_U00281_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b8/cb/9b/b8cb9bfb-bbef-9af3-44c3-87fb57009675/iOS1242_U2716_Ufe0f2688_U00282_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/40/b8/91/40b8911c-4503-2eee-71cb-3ceefcc84036/iOS1242_U2716_Ufe0f2688_U00283_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/79/f4/55/79f45526-df5e-3a5f-2eeb-7fc8c5f154e7/iOS1242_U2716_Ufe0f2688_U00285_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e4/40/85/e440856f-87a2-e2b9-ec79-74abb60dd676/iOS1242_U2716_Ufe0f2688_U00286_U0029.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%A7%85%E4%BC%8A-%E7%9C%9F%E4%BA%BA%E8%81%8A%E5%A4%A9%E4%BA%A4%E5%8F%8B%E5%B9%B3%E5%8F%B0/id1493053100?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9b/3c/89/9b3c897a-d79e-ae82-aaa2-5e48673ff49c/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Renkai Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 447,
    "slug": "id1627455591",
    "name": "KK星球-语音聊天陪伴找搭子",
    "description": "【KK星球】-常在KK，玩在一起~KK星球是一款暖心的年轻人聊天交友的APP,在这里能找到与自己灵魂共振的同频好友,总有人能一秒get你独特的想法,懂你的奇奇怪怪;你也可以在这里分享日常生活中点点滴滴,让精彩有趣瞬间传递给每个孤独在外的旅人,让每一次相遇都充满惊喜,让社交回归最原始的纯粹与美好;即便你不善言辞,也可以向树洞分享你的想法,无需伪装、不必设防,让心事自由流淌,毫无压力释放自我。 【全新附近星图】:探索你周围的世界,让社交不再受限于空间与距离,体验全新轻社交方式,主打精准陪伴; 【娱乐】:快速帮助你找到与你合拍的伙伴,一起快乐吃瓜; 【星球】:发现同龄人精彩生活,有梗有趣,温暖且真实",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 608,
    "platform": "iPhone / iPad",
    "tags": [
      "KK星球"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fb/75/d7/fb75d705-2cbf-94bb-e8dd-e00a6329b634/1628153b-9410-47b7-89f9-17dd23471187_1_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/df/d5/aa/dfd5aadb-9794-db91-842b-bb7ae8c1cc78/e94783b1-3114-435d-8c91-371504252758_2_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/01/8d/3f/018d3f6c-3f43-3b53-c58e-89a0769213cd/48cd19a4-4731-4436-95ef-dc570f95c75a_3_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/db/63/ec/db63eca3-4a39-4abb-a009-77e745a15589/3e79de5d-8aba-4733-abc7-9bb733775a27_4_1242x2208.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/54/c2/63/54c263ca-ed9e-a2c1-ed1d-043d2610bc1a/313557b0-362e-440e-8916-d8fe62ba4517_5_1242x2208.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/kk%E6%98%9F%E7%90%83-%E8%AF%AD%E9%9F%B3%E8%81%8A%E5%A4%A9%E9%99%AA%E4%BC%B4%E6%89%BE%E6%90%AD%E5%AD%90/id1627455591?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f4/c3/eb/f4c3ebbd-f406-d1e3-23b1-46f58d539a7f/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Haoshun Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 448,
    "slug": "id6737972262",
    "name": "缘陌-附近成人密约树洞同城探陌蜜遇语音视频聊天社交友直播软件",
    "description": "想要和TA来上一段精彩的结伴之旅吗？在这里你可以轻松找到同样爱好的伙伴，一起探索精彩，发现不一样的美。让生活更欢乐...",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 10821,
    "platform": "iPhone / iPad",
    "tags": [
      "社交",
      "聊天",
      "社区",
      "缘陌"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/dd/06/07/dd06073f-c606-da6e-e4a7-2c48bc40a5ad/0e370cfe1e9ac627f5e44acba76455f6.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/72/31/45/7231453d-fc02-e3a1-956e-32a252bb67ac/8d54e120e28d1469b9ea0cbeea6fa10c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f2/b5/ce/f2b5ceca-c9c8-6b64-eb02-c11ff5f9bf5a/fc78fbdddb6a7138d8154f93495f87da.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/23/82/7f/23827f22-194c-9c8f-21f8-20c28e51e942/d43325ba6e7b7a06b75e714748cfe30a.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BC%98%E9%99%8C-%E9%99%84%E8%BF%91%E6%88%90%E4%BA%BA%E5%AF%86%E7%BA%A6%E6%A0%91%E6%B4%9E%E5%90%8C%E5%9F%8E%E6%8E%A2%E9%99%8C%E8%9C%9C%E9%81%87%E8%AF%AD%E9%9F%B3%E8%A7%86%E9%A2%91%E8%81%8A%E5%A4%A9%E7%A4%BE%E4%BA%A4%E5%8F%8B%E7%9B%B4%E6%92%AD%E8%BD%AF%E4%BB%B6/id6737972262?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/81/7b/26/817b26e2-d6e5-d2a7-8bd9-0bbebe0df6a3/AppIcon-1x_U007ephone-0-1-0-85-220-0.png/512x512bb.jpg",
    "developer": "Tanguai Cultural Development",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 449,
    "slug": "farfetch",
    "name": "FARFETCH发发奇",
    "description": "「FARFETCH 发发奇」是全球领先的时尚购物平台，旨在将品牌、买手店与时尚爱好者紧密连结。  【全球海量单品】 热搜尖货实时网罗，经典大牌、新锐设计师品牌、小众品牌，3500+品牌一键解锁。  【正品保证跨境直邮】 签约50多个国家、1400个品牌直供知名买手店和高端百货的正品货源，完善身份信息，立享极速清关，心仪商品一触即发，足不出户即可云逛全球。  【支持跨境退货】 30天内可预约上门取货、退货，货款、进口关税一并退还，让您畅购无忧。  【Access会员权益】 独特的会员体验，注册即享受会员福利，升级尊享贵宾，更享1对1时尚顾问服务。  【时尚权威】 发现海量单品、发掘无限风格、奇遇",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 51635,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b9/3d/d8/b93dd84d-7876-deca-cb21-2de42c16ab0f/01.jpeg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/b9/2a/52b92af9-7b7a-0a2c-ef3c-14e802d3b6c7/02.jpeg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6b/fd/2a/6bfd2a47-eee8-188c-91ad-f3ff7a547c62/03.jpeg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/63/73/8c/63738c0b-7f62-3f79-d2d0-4ff32e674534/04.jpeg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f5/a9/d9/f5a9d9cd-4106-ee6b-0521-b2f4716aab69/05.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/farfetch%E5%8F%91%E5%8F%91%E5%A5%87/id1291298891?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/66/68/5c/66685c1e-bbb0-4a8c-56ac-6eda9b3b0b7e/app_icon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Farfetch (Shanghai) E-Commerce Co. Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 450,
    "slug": "id1584044872",
    "name": "高省-购物省钱高返利助手",
    "description": "·高省Gaosheng-专注购物省钱13年，累计为用户省钱超过100亿元的购物返利APP。  高省是深耕多年的正规导购省钱APP，专业网购返利平台，覆盖主流电商平台隐藏大额优惠券，网购下单自动领券、返利秒到账，日常购物、大促囤货越买越省，真正做到购物省钱、领券返利，惠生活一站式搞定。  外卖红包、霸王餐、低价快递、打车返佣（滴滴、曹操出行、高德打车、花小猪等）、酒店预订、电影票、话费充值、视频音乐会员优惠全覆盖；肯德基、麦当劳、汉堡王、星巴克、瑞幸等连锁餐饮一键领券，本地生活全场景消费省钱省心，是全网热门的购物省钱返利神器。  【新人0元购 天天秒杀薅羊毛】 新人注册享专属福利，首单0元免费包",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1283,
    "platform": "iPhone / iPad",
    "tags": [
      "购物",
      "比价",
      "电商",
      "高省"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fa/42/2e/fa422ed3-396a-465e-b64e-b7d52c13e2fa/001.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1d/c6/45/1dc64530-2f41-7f72-da3e-7233cc8b6770/002.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e4/0f/2f/e40f2f02-766a-5874-899f-6c6cae4b1ef9/003.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/21/e0/93/21e09331-ee91-9094-159d-81789bfac977/004.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a1/7f/d1/a17fd1e3-7414-c453-c6de-ec1b735aee3d/005.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%AB%98%E7%9C%81-%E8%B4%AD%E7%89%A9%E7%9C%81%E9%92%B1%E9%AB%98%E8%BF%94%E5%88%A9%E5%8A%A9%E6%89%8B/id1584044872?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/99/0e/c6/990ec689-4271-9617-4b13-c59a32b3c6c3/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "Hangzhou Changfu Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 451,
    "slug": "compareme",
    "name": "CompareMe – 适合杀价行家的比价购物",
    "description": "CompareMe 通过比价帮你快速省钱。 比较不同尺寸和不同包装的产品，CompareMe 会立刻显示折扣或加价的百分比，并告诉你实际省下或多花了多少钱。想反过来算？「钱包模式」会告诉你在固定预算下能买到多少——无论是 50 元加油，还是一张代金券，都一目了然。 所以下次无论在线上、门店，还是任何需要判断价格是否划算的场合，都交给 CompareMe 来算。 本次更新  钱包模式——输入你的预算（或加油/礼品代金券），看看这些钱能买到多少。 保存比较——常买的商品一键即达。所有用户可保存三组，升级 CompareMe Pro 可保存更多。 价格历史（Pro）——购物时记录价格，立刻看清今天的",
    "category": "Shopping",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "购物",
      "比价",
      "电商",
      "–"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/be/bc/9f/bebc9f51-dbfc-19db-af2d-c3d9d9abc8dd/iphone-6.9_screen01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/54/12/b5/5412b5ad-f82f-fa3b-38cf-2413ba8235b8/iphone-6.9_screen02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/40/6a/a0406aab-2c0e-6886-8bc9-78f11509b123/iphone-6.9_screen03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/30/d1/b3/30d1b3b6-b6b7-8864-bb2e-9f6464b560b8/iphone-6.9_screen04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/94/43/0a/94430a40-d59d-e7ff-19be-860b18414710/iphone-6.9_screen05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/compareme-%E9%80%82%E5%90%88%E6%9D%80%E4%BB%B7%E8%A1%8C%E5%AE%B6%E7%9A%84%E6%AF%94%E4%BB%B7%E8%B4%AD%E7%89%A9/id300814524?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/63/4a/b3/634ab3ab-d88d-97eb-a233-9f8b822ac458/CompareMeIcon-0-0-1x_U007epad-0-1-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Christian Lupp",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 452,
    "slug": "id333206289",
    "name": "支付宝-你的AI生活伙伴",
    "description": "蚂蚁集团旗下支付宝，是全球领先的数字支付开放平台与服务业数字化开放平台，已经服务10亿用户。我们面向消费者、商家提供便捷、安全的数字支付服务，面向合作伙伴持续开放技术、产品，助力实现数字化升级。  目前，商家、机构合作伙伴通过支付宝APP为消费者提供政务办事、扫码点单、生活缴费等超过1000种生活服务。",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.1,
    "reviewCount": 1148640,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "生活",
      "日常",
      "实用",
      "支付宝"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/06/c3/66/06c3668d-c697-9693-bd20-21c1bac97441/iPhone6_Plus-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/24/18/90/2418904f-7074-aabc-8b43-bbf665ffdaae/iPhone6_Plus-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d1/0d/25/d10d2564-8280-5379-5b44-f63c20775589/5.5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a5/06/be/a506be9a-0ac4-e13d-71f9-7f42a0c38d0f/0x0ss__U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/95/84/35/958435d9-89ea-65e4-1d32-e99eee10bb48/iPhone6_Plus.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%94%AF%E4%BB%98%E5%AE%9D-%E4%BD%A0%E7%9A%84ai%E7%94%9F%E6%B4%BB%E4%BC%99%E4%BC%B4/id333206289?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f4/06/88/f4068821-cf5e-31bb-ac2b-1f49f8056ba7/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Alipay (Hangzhou) Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 453,
    "slug": "id845139175",
    "name": "翻译拍照 + OCR文字识别。相机翻译器. 文本扫描和图片翻",
    "description": "立即下载世界上最好的 Scan and Translate 应用程序，并立即翻译业务文档，合同，家庭作业，菜单，路牌和其他图像。获取超过90种不同的语言，可供翻译！   扫描与翻译应用程序提取任何印刷型源文本：文件、书籍、签名、指南或通知单，然后将该文本翻译成90种语言的任一语言。  为文本拍照，在文本被识别后，您可即时编辑、聆听、翻译、在Facebook、Twitter共享，或通过邮件发送   相比于任何其它类似产品更优质及更快！  相比于任何其它竞争者提供的类似应用程序便宜70%！   ------------------------  • 识别超过70种语言  • 翻译至超过90种语言 ",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 270,
    "platform": "iPhone / iPad",
    "tags": [
      "翻译拍照",
      "+"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/5e/d9/51/5ed95195-fcfb-2f48-2b72-69e1672c87dc/73c779e9-dbc0-4f75-ae8b-d61524813696_ST_iph_8_0.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/2a/5b/e8/2a5be809-8a89-8a12-00e8-26cf154212f7/07c9176b-b1d1-44da-836d-e46422ac07ba_ST_iph_8_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/bd/21/55/bd21553b-4589-62c6-2b29-ed9bba57a034/c47aa32e-32c1-4b22-96f9-3c51439e107e_ST_iph_8_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/96/5b/d5/965bd563-bb48-c90a-6a97-49a836be58df/3086df6c-0daa-40c2-a0cf-81a00f700af2_ST_iph_8_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/00/c4/16/00c4162e-359f-920a-7569-58f8c34b6179/bafb7cc6-9284-4598-87d9-b87f7d328b8b_ST_iph_8_4.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BF%BB%E8%AF%91%E6%8B%8D%E7%85%A7-ocr%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB-%E7%9B%B8%E6%9C%BA%E7%BF%BB%E8%AF%91%E5%99%A8-%E6%96%87%E6%9C%AC%E6%89%AB%E6%8F%8F%E5%92%8C%E5%9B%BE%E7%89%87%E7%BF%BB/id845139175?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/62/42/5f/62425fd1-2bcb-30a3-17c8-42df3f17a372/farhadsdesign-1-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Aisberg Inc LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 454,
    "slug": "scanner-air-ocr",
    "name": "Scanner Air - 文档扫描,  OCR文字识别",
    "description": "将您的手机变成一个多功能的扫描仪和移动办公室。只需简单几步，无论在哪里，都可以轻松扫描、编辑、签名、共享和管理文件。用这个高效的解决方案来替代传统的大型扫描仪。立即下载！  主要特征：  - 使用您的手机轻松扫描任何类型的文件（包括文档、收据、合同、草图）并转换为高质量的PDF。 - 编辑、裁剪和数字签名文件，并可从任何地方共享，确保其看起来专业。 - 利用先进技术从文件中提取文本，简化编辑、保存和分享关键信息的过程。 - 组织和管理您的文件，确保它们易于访问。 - 通过电子邮件、社交媒体或其他平台立即分享您的文件，无论您身处何地，都可以让每个人都保持了解。  通过 Air Apps One（",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 10138,
    "platform": "iPhone / iPad",
    "tags": [
      "Air"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/63/ff/be/63ffbea6-084d-7f4b-e4ca-3f830613c1df/60fc9082-a61d-4298-a476-9f82528cbba2_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ca/8f/52/ca8f52a5-c62e-d82b-fb59-809074a74c6f/129e76a9-04c8-4b74-a7aa-b02818a32d3f_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b5/b8/bb/b5b8bb40-cb2e-af46-c44b-3964b95d07f5/9533c9f5-844a-4a2c-8e96-43520d97c4eb_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1b/4b/ad/1b4bad3d-884a-9527-eaab-77948504ca78/2c7c46ab-f1a1-4ab9-93d7-181252a70d26_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5f/f5/ec/5ff5ec89-7746-1019-472a-31526aa3be21/c1dc245b-fb76-4568-8929-4974b773c8d4_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/scanner-air-%E6%96%87%E6%A1%A3%E6%89%AB%E6%8F%8F-ocr%E6%96%87%E5%AD%97%E8%AF%86%E5%88%AB/id1490084790?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2f/5d/a1/2f5da11a-15ca-3119-af70-b31513ed097b/AppIcon-0-0-1x_U007epad-0-1-0-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "AIR APPS SYSTEMS, UNIPESSOAL, LDA",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 455,
    "slug": "id1296557545",
    "name": "传图识字 - 图片转文字",
    "description": "传图识字是一款自动扫描图片并转换其中文字的App  它能够读取相机或图库中的图片，由您指定识别区域，自动转换为文字  它能够极大提高您的输入效率，快来使用吧",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 126257,
    "platform": "iPhone / iPad",
    "tags": [
      "传图识字"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/43/1a/43/431a4362-9840-78ff-ec04-5d37ff30bae4/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/33/28/b0/3328b00c-8bbb-b6f7-c300-8048d740762e/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/b8/5d/0f/b85d0ff4-a104-4a5d-fdcc-31f421dfae8a/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BC%A0%E5%9B%BE%E8%AF%86%E5%AD%97-%E5%9B%BE%E7%89%87%E8%BD%AC%E6%96%87%E5%AD%97/id1296557545?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple128/v4/c2/eb/cf/c2ebcfdb-c671-3d46-82a8-54e713b62683/AppIcon-1x_U007emarketing-0-0-GLES2_U002c0-512MB-sRGB-0-0-0-85-220-0-0-0-6.png/512x512bb.jpg",
    "developer": "烈素 向",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 456,
    "slug": "id6797518219",
    "name": "扫描王-PDF图片转文字表格拍照计数二维码生成识别手机扫描仪",
    "description": "扫描王是一款简洁实用的智能扫描工具，支持文档扫描、OCR 文字识别、PDF 导出、二维码识别与生成、表格识别、拍照计数、AR 测量和图片增强。 你可以用它快速扫描合同、笔记、发票、课堂资料和纸质文件，自动优化图片效果，提取图片中的文字内容，并生成清晰、易保存、可分享的 PDF 文件。无论是学习资料整理、办公文档归档，还是日常纸质信息保存，都能更高效完成。 扫描王还支持识别图片中的表格结构并导出 CSV 文件，方便整理纸质表格和截图数据；支持二维码扫码识别，也可以输入文字或链接生成二维码；支持拍照计数，对图片中的相似物体进行编号统计；还可以通过 AR 相机进行简单距离测量。 应用核心扫描、识别、",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 108,
    "platform": "iPhone / iPad",
    "tags": [
      "扫描王"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/24/d4/56/24d45617-57eb-cd26-13b0-65b52aa83695/zh-CN-01-iphone-1206x2622.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1a/37/31/1a3731cd-cb8a-0f25-9ff0-6b80176759f9/zh-CN-02-iphone-1206x2622.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d0/0e/87/d00e872c-1214-f60e-5a9a-b9c16f5b975a/zh-CN-04-iphone-1206x2622.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/52/a9/3b/52a93b0c-3ef5-9716-c056-983f7a634ba6/zh-CN-03-iphone-1206x2622.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b0/c9/81/b0c9810d-f631-52c2-1080-663bcb03c170/zh-CN-07-iphone-1206x2622.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%AB%E6%8F%8F%E7%8E%8B-pdf%E5%9B%BE%E7%89%87%E8%BD%AC%E6%96%87%E5%AD%97%E8%A1%A8%E6%A0%BC%E6%8B%8D%E7%85%A7%E8%AE%A1%E6%95%B0%E4%BA%8C%E7%BB%B4%E7%A0%81%E7%94%9F%E6%88%90%E8%AF%86%E5%88%AB%E6%89%8B%E6%9C%BA%E6%89%AB%E6%8F%8F%E4%BB%AA/id6797518219?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/42/67/50/426750fe-502c-85d6-f291-9d5266f1d5f0/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "国青 闫",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 457,
    "slug": "pdf-pdf-pdf",
    "name": "PDF文档管家-PDF编辑&图片转PDF&高清扫描仪",
    "description": "----功能亮点----- 【PDF编辑器】 手机也能轻松编辑 PDF。 支持修改文字、编辑图片、添加文字、签名、批注、页面管理等操作。无论是合同、资料还是学习文件，都可以直接在手机完成查看和编辑。  【图片转PDF】 图片一键生成 PDF。 支持多张图片合并、高清优化、自动识别图片方向，让照片、扫描件、截图快速转换为清晰 PDF。  【智能扫描仪】 手机拍照即可生成高清电子文档。 支持自动裁边、透视矫正、OCR文字识别，合同、票据、学习资料快速数字化。  【PDF格式转换】 支持 PDF 与多种文件格式互转。 PDF 转图片、文字等格式，帮助您快速提取内容、整理资料，保持文件结构稳定。  【",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 952,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2a/b6/6f/2ab66f86-2713-9154-3699-0e19ffb889af/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/52/a4/ab/52a4abcf-08f4-0675-3885-3f2b8e2e2e04/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/50/6d/27/506d27ae-a35e-bc41-be73-cb1f7dc70da0/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c8/d4/a8/c8d4a8e0-e9c5-16fc-4340-32d02e784556/4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0c/cb/be/0ccbbe41-8fe1-614b-2145-adde2fc3f260/6.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/pdf%E6%96%87%E6%A1%A3%E7%AE%A1%E5%AE%B6-pdf%E7%BC%96%E8%BE%91-%E5%9B%BE%E7%89%87%E8%BD%ACpdf-%E9%AB%98%E6%B8%85%E6%89%AB%E6%8F%8F%E4%BB%AA/id6737677958?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d7/14/4d/d7144d6b-f58b-be67-605b-8223549fe08e/AppIcon-0-0-1x_U007epad-0-11-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Miguo Qudong Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 458,
    "slug": "pdf",
    "name": "PDF编辑器",
    "description": "随时使用 PDF Editor 应用在 iPhone 或 iPad 上编辑或签署文件。将 PDF 导入应用后，即可阅读、添加批注、编辑并分享。只需轻点几下即可扫描纸质文件并转换为 PDF。  完成所有基础 PDF 操作： - 快速打开并查看 PDF 文件 - 搜索、浏览并缩放  将纸质文档扫描成 PDF： - 将相机变成专业文档扫描器 - 透视文档转换 - 调整颜色 - 自动裁剪工具  为 PDF 添加批注： - 使用便签和绘图工具在 PDF 上发表评论 - 借助批注工具高亮并标记文字 - 在“评论”列表中查看并回复批注 - 搭配 iPad Pro 的 Apple Pencil 提升书写与标注",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 798,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/74/f9/90/74f99044-802b-6740-a50b-b1338d7a8ed9/6d376570-6c73-4fb7-b995-c950809b17ea_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/14/26/2b/14262bb8-4eb9-a817-5957-151f9d80c458/6ea30264-7671-4e4f-8b4e-837a8b2946e1_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/01/69/9c/01699c2e-ee33-3bb6-fc85-82823c080d32/347801ac-a776-4780-ab7d-60848b64aabf_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ec/87/40/ec8740c7-f1c0-5149-d1eb-4f8aec9f1f75/18cdb45f-f02a-4a95-9b77-29d5572b5bdb_4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/pdf%E7%BC%96%E8%BE%91%E5%99%A8/id1532638515?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/af/f5/07/aff50760-9dff-5798-d3d3-3b59cf5c8068/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "SMM service, s.r.o.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 459,
    "slug": "adobe-acrobat-reader-pdf",
    "name": "Adobe Acrobat Reader：PDF 编辑器",
    "description": "Adobe Acrobat Reader 是世界上最受信赖的 PDF 阅读器和 PDF 编辑器，安装人数已突破 6.35 亿。查看、共享，以及为文档添加注释、评论和电子签名等功能——一应俱全。您可以随时随地联机保存和查阅文档。  **内容更新** Adobe Fill & Sign 应用程序的各种功能现已加入 Adobe Acrobat Reader。填表、签名、发送各类表单等操作快捷可靠。您甚至可以拍下纸质表单并通过手机或平板设备进行填写，并在添加电子签名后再发送。操作流程十分简单：无需实物表单、无需打印、无需传真。  获取 7 天免费试用资格，全面体验 Acrobat Reader 的所有",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 51087,
    "platform": "iPhone / iPad",
    "tags": [
      "编辑器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4d/36/75/4d3675ba-7ad6-d4bf-4a93-17ff005d35c7/01_Reader_iOS_6.7_1284x2778_zh-CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/2e/98/202e9867-c6c1-23a4-7516-1ed1c7b7e7be/02_Reader_iOS_6.7_1284x2778_zh-CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/84/2f/02/842f0201-4b9b-1689-1360-29961606d314/03_Reader_iOS_6.7_1284x2778_zh-CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0c/fb/f7/0cfbf786-77ee-0eed-a2be-2e7e7a35e207/04_Reader_iOS_6.7_1284x2778_zh-CN.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5e/f1/42/5ef142f6-6920-41b3-d497-64d442b94088/05_Reader_iOS_6.7_1284x2778_zh-CN.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/adobe-acrobat-reader-pdf-%E7%BC%96%E8%BE%91%E5%99%A8/id469337564?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9d/76/a4/9d76a404-7354-c465-9de7-b18b87af36d9/ReleaseAppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "ADOBE SYSTEMS SOFTWARE IRELAND LIMITED",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 460,
    "slug": "wps-office-ai",
    "name": "WPS Office - 智能AI办公助手",
    "description": "金山软件荣誉出品，超过35年办公软件精华沉淀 ·全新AI办公软件，一句话创作PPT等全品类文档，AI帮你快速阅读文章、内容续写、格式优化、数据分析 ·全兼容--Word ，Excel，PPT，PDF主流文档格式，及OFD等20余种格式全支持，就不信还有文档打不开 ·特色功能--文件扫描，在线文档协作，演讲实录，手机遥控、手机电脑WPS文档跨端...千余专利保护技术，打造WPS专属移动办公新体验 ·精品模板-- 专业模板设计师倾力打造，海量新品，独家上新，酷炫好玩的模板尽在 WPS ·专属服务--您的建议，产品经理逐条看，遇到问题，真人客服给解答 移动办公，不凑合！  【产品主要功能】 WPS ",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1921579,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "WPS"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dd/23/57/dd235779-ed36-de88-e50b-595cf25c2e47/_U534f_U4f5c_U529e_U516c_1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/21/38/41/213841bc-4b80-5509-8749-1db555990f88/AI_U667a_U80fd_U5199_U4f5c_1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3c/10/c7/3c10c788-b06e-60de-7e1d-89d8d3196eb8/PDF__U5de5_U5177_U7bb1_1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7d/11/20/7d11206f-6860-b934-9ca2-3862f72b8ae3/_U591a_U7ec4_U4ef6_U805a_U5408_1242x2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c8/4d/b5/c84db526-3eed-93df-3d6f-21148015a899/eefa4189-ef90-4aa5-9f6e-90a3173dcf53__U62cd_U7167_U626b_U63cf_1242x2208.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/wps-office-%E6%99%BA%E8%83%BDai%E5%8A%9E%E5%85%AC%E5%8A%A9%E6%89%8B/id599852710?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/27/02/53/270253ee-3ad5-4c97-0eda-375f7aedd5ef/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-0-0-85-220.png/512x512bb.jpg",
    "developer": "Zhuhai Kingsoft Office Software Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 461,
    "slug": "id6749893299",
    "name": "MT管理器",
    "description": "MT管理器是一款专注于文件管理，文件解压和解压缩的工具。这是一款非常好用的解压缩和文件管理工具 MT管理器主要功能包括： -支持解压ZIP，TAR。TAR.ZP TAR.BZ2等格式压缩包极速解压 -支持照片保存到图库中 -支持系统文件导入 -支持多种格式文件预览 -支持文件压缩 -支持文件压缩:单文件或多文件进行压缩 -支持文件解压:支持单个文件解压操作 -支持删除文件，分享文件复制文件等功能。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 28151,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/33/f8/fc/33f8fc53-db02-0bac-7ebc-f5c54c48bb11/_U5e02_U573a_U56fe1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fa/f5/86/faf58624-2228-0ba5-e982-7e6198c16bfb/_U5e02_U573a_U56fe1-1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/96/48/d8/9648d85e-8389-93ee-f724-f9284f94befa/_U5e02_U573a_U56fe1-2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fd/34/37/fd343708-c1c5-58a9-4f8f-c4f18481955d/_U5e02_U573a_U56fe1-3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/44/b2/91/44b2912a-cae2-da40-9c1e-2873b4dee0e1/_U5e02_U573a_U56fe1-4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/mt%E7%AE%A1%E7%90%86%E5%99%A8/id6749893299?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/be/a8/6e/bea86eb4-6ad7-0aa7-cc2b-1e12f83dfb5a/AppIcon-1x_U007epad-0-11-0-85-220-0.png/512x512bb.jpg",
    "developer": "瑞 胡",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 462,
    "slug": "id1638657012",
    "name": "猫头鹰文件 - 文件管理器，访问电脑、NAS和网盘，播放视频",
    "description": "猫头鹰文件是一款功能强大的文件管理app。她可以直接访问您存储在电脑上和网盘上的文件。可以直接在iOS设备上浏览和管理这些文件，而无需下载，不占用iOS设备上宝贵的存储空间。猫头鹰文件还支持以流媒体的方式播放电脑、NAS上的电影和音乐到您的iOS设备上。  另外, 猫头鹰文件还具有U盘功能。您可以通过内置的FTP服务器在电脑和本软件之间进行文件传输。支持各种类型的文件, 为您提供了文件存储、传输和浏览一站式服务。  功能： * 通过SMB协议直接访问macOS, Windows, NAS上的共享文件夹 * 也支持访问NFS、WebDAV、FTP和SFTP等服务。 * 支持云存储服务：百度网盘、",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1069,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/45/1d/aa/451daab9-52cf-d6f6-47a9-661d95094464/iphone6.5_U0027_U0027_1__U4e2d_U6587.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9e/93/ad/9e93adfe-1027-09e0-6fe8-643514e81b20/iphone6.5_U0027_U0027_2__U4e2d_U6587.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/21/2b/74/212b7481-fed5-4927-1ac7-a124f4d3d1be/iphone6.5_U0027_U0027_3__U4e2d_U6587.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d6/fb/d5/d6fbd546-70f7-9fd6-7d40-8709341bb453/0a2b95a4-24d2-4335-bf4f-5190a5087a28_iphone6.5_4__U4e2d_U6587.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6d/5b/ac/6d5bac6e-c530-2e53-1d4e-626b094856b3/437f26aa-2886-48d3-acf2-4c7a69b4f620_iphone6.5_5__U4e2d_U6587.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%8C%AB%E5%A4%B4%E9%B9%B0%E6%96%87%E4%BB%B6-%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86%E5%99%A8-%E8%AE%BF%E9%97%AE%E7%94%B5%E8%84%91-nas%E5%92%8C%E7%BD%91%E7%9B%98-%E6%92%AD%E6%94%BE%E8%A7%86%E9%A2%91/id1638657012?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/98/f4/e3/98f4e34c-26e3-f339-3b8d-379882f8d755/OwlfilesApp-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Skyjos Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 463,
    "slug": "id983467956",
    "name": "文件夹",
    "description": "文件夹 – 文件管理器 · 本地文件管理 · 文件浏览器  文件夹是一款 专业的文件管理器和本地文件管理工具，帮助您在 iPhone 上轻松管理、浏览、搜索和保护手机文件。  通过一个简单高效的 文件浏览器和文件管理系统，您可以统一管理 文档、图片、视频、压缩包、文本文件等各种本地文件。  支持 文件管理、文件浏览、文件搜索、文件传输、压缩解压、隐私文件保护，让手机文件管理更轻松。  --------  【核心功能】  文件浏览器  快速浏览手机中的各种文件： \t•\t浏览文档、图片、视频 \t•\t支持 Office 文件和 PDF 文件 \t•\t内置播放器播放音频和视频  --------  文件",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 22119,
    "platform": "iPhone / iPad",
    "tags": [
      "文件夹"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/cd/2d/9c/cd2d9c2f-890e-12cb-8687-d4a35fac82e1/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/db/95/4e/db954ecb-2278-e12e-05ef-f2d69024338d/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/d9/ae/f1/d9aef142-6eaa-b2ac-bfbb-25eae3a561d2/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/f7/88/82/f78882a4-0e28-5b06-ee57-79f8c382c1ca/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/8b/2f/e1/8b2fe187-245e-8081-4f94-df298e0a90fd/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E5%A4%B9/id983467956?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/04/ac/25/04ac25d5-075d-ba13-a701-16e8edd634d3/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "JUNBO JIA",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 464,
    "slug": "id6757432394",
    "name": "网络短信录音机-保护隐私安全的虚拟网络短信息录音机软件",
    "description": "能发短信息，防拉黑骚扰、保护隐私的短信录音机软件!  [非常适合以下人群使用] @文职一各类大小会议; @商务-业务洽谈、合作沟通，全程清晰记录; @朋友之间拉黑屏蔽，沟通神器，短信限大陆手机号码使用；  【VIP自动订阅服务说明】 1、订阅服务：VIP连续包周（1个周）、VIP连续包月（1个月） 2、订阅价格：以App展示为准 3、付款：用户确认购买并付款后计入iTunes账户 4、苹果iTunes账户会在到期前24小时内扣费，扣费成功后订阅周期顺延一个订阅周期 5、如需取消订阅，请打开苹果手机“设置”－－进入“iTunes Store 与 App Store”－－点击“Apple ID”，",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 31,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b7/fd/d3/b7fdd3a6-64fe-871d-efee-86348369660c/7D2CDBCD8EDBBCA5ADA2B76CB1ECE772.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/50/04/d6/5004d682-e37e-0c96-8512-a9c5dd2842ad/94ACC83134A09566C3DA7B5A8E90EE44.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/52/8a/a3/528aa3c7-43ef-ec27-ed1e-8dbe8d1b6071/2A61241CBE27DA76961B33318656CADE.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5b/76/83/5b768383-2fc8-0f1f-3786-646889c48a73/8F5D94B534CB6931E4E2A0268BDA7930.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f0/cb/bc/f0cbbcd4-83c4-30ba-cc45-3da35670b62e/0062C8926320CD6BDE75818F4A72FE7D.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BD%91%E7%BB%9C%E7%9F%AD%E4%BF%A1%E5%BD%95%E9%9F%B3%E6%9C%BA-%E4%BF%9D%E6%8A%A4%E9%9A%90%E7%A7%81%E5%AE%89%E5%85%A8%E7%9A%84%E8%99%9A%E6%8B%9F%E7%BD%91%E7%BB%9C%E7%9F%AD%E4%BF%A1%E6%81%AF%E5%BD%95%E9%9F%B3%E6%9C%BA%E8%BD%AF%E4%BB%B6/id6757432394?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/59/ca/c8/59cac85c-16fd-2c82-28b2-f0f0f64efa5c/AppIcon-1x_U007emarketing-0-6-0-sRGB-85-220-0.png/512x512bb.jpg",
    "developer": "婷玲 陈",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 465,
    "slug": "id6764249465",
    "name": "迅箭VPN - 极速安全连接",
    "description": "迅箭加速器 — 快如闪电，安全无忧  全球高速节点，一键连接。  **【核心功能】** - 极速连接：IKEv2 协议，毫秒级响应，稳定不掉线 - 高级加密：更高级数据加密，全程保护您的隐私 - 全球节点：覆盖香港、日本、新加坡、韩国、美国、德国、英国等 8+ 个国家和地区 - 零日志：不记录任何用户行为，隐私完全由您掌控 - 智能选择：自动推荐最优节点，延迟最低、速度最快 - 实时监控：流量统计、连接时长、网速实时显示   注意：本应用内嵌谷歌 AdMob 第三方广告，部分页面会展示推广广告 注意：本应用仅供访问中国大陆地区合法合规网站时进行网络加速使用，请勿用于任何非法目的，并自觉遵守相关",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 655,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/21/5d/f4/215df498-a63c-9648-1dc2-7cb364c6d8a3/_U77e9_U5f62_10__U00282_U0029.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2a/30/51/2a30515a-85df-ad50-d791-cc7a2e110350/02.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c0/60/6d/c0606d82-1808-6399-ae42-74506d8683ac/03.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/98/ae/1298aea8-b127-7993-430e-30bf9e72def8/04.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/33/7e/83/337e8329-6c61-f3a6-2b6c-eb2fe27f034d/05.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BF%85%E7%AE%ADvpn-%E6%9E%81%E9%80%9F%E5%AE%89%E5%85%A8%E8%BF%9E%E6%8E%A5/id6764249465?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/aa/bc/ac/aabcacd3-0831-6236-2dcf-892b89c72a76/AppIcon-1x_U007epad-0-1-0-85-220-0.png/512x512bb.jpg",
    "developer": "Beijing Guoyu Huakang Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 466,
    "slug": "id1502051733",
    "name": "网易亲时光-记录宝宝成长照片视频的家庭共享相册",
    "description": "「AppStore精品推荐应用」 -- 由网易技术团队倾力打造，专注为家庭提供记录宝宝成长视频和照片的智能云相册。 安全可靠、简洁易用。  亲时光有哪些好用的功能： 【成长记录】 一键上传照片视频，自动按年龄时光轴排序 ，随时随地回忆宝宝成长 【家人共享】 邀请家人加入相册，共享宝宝成长乐趣，家庭互动方便又有爱。 仅属于家人的私密空间，精细贴心的权限管理，共同守护宝宝隐私。 【快速查找】  可按拍摄日期 或 宝宝年龄快速定位，迅速找到某个时间段的照片视频。 支持按标签/描述/评论以及拍摄位置进行搜索，简单又方便。 【智能推荐】  全新成长时光栏目， 根据宝宝成长过程中的重要时间点，智能生成时光",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 2597,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/da/b0/fe/dab0fea1-3c9d-7b8f-9e22-52b173013a77/b439a8a0-7fdc-4f03-92e9-9ba5e7ea6145_iOSx55-1242x2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/ec/cc/34/eccc34df-d704-a17f-e3aa-714c21ed5bb5/0f0d9b62-01f1-4edf-90fe-20dfb8ea9034_iOSx55-1242x2208-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/18/f5/5f/18f55ffa-f449-4736-7e2c-caee9e24e0da/29f3622a-893b-4f27-862b-acf01357f912_iOSx55-1242x2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/13/bc/72/13bc7204-880b-92a1-b8a9-a2e78ee25440/2dd29dbc-12de-47d8-b3e3-2e6f9b27bd24_iOSx55-1242x2208-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/a1/12/d0/a112d0b9-880a-5251-e494-8fc7cab14ee8/5fdfb9dd-6959-4ec8-8843-f0b31cf573e9_iOSx55-1242x2208-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BD%91%E6%98%93%E4%BA%B2%E6%97%B6%E5%85%89-%E8%AE%B0%E5%BD%95%E5%AE%9D%E5%AE%9D%E6%88%90%E9%95%BF%E7%85%A7%E7%89%87%E8%A7%86%E9%A2%91%E7%9A%84%E5%AE%B6%E5%BA%AD%E5%85%B1%E4%BA%AB%E7%9B%B8%E5%86%8C/id1502051733?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f3/5a/7a/f35a7a24-4745-65b6-078f-d6f3b48615cc/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou NetEase Computer System Co.Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 467,
    "slug": "id1061091881",
    "name": "生日提醒-农历公历双历生日倒计时",
    "description": "生日提醒帮助你记录所有重要的生日。准确提醒下次生日的时间。让你不再忘记他人的生日。 生日、纪念日、正数日、倒数日、节日、节气全都支持。 - 支持农历生日公历生日。 - 云备份功能让生日永不丢失。 - 支持生日、倒数日小组件，支持锁屏小组件。 - 支持批量生日导入。 - 支持生日数据导出。",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 18866,
    "platform": "iPhone / iPad",
    "tags": [
      "生日提醒"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/82/ee/b2/82eeb25f-c470-0990-9fc8-fad671d18ba7/cea642cc-5b6f-42d0-8a4d-255b1b2a91ef_screenshot1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/8a/b8/ca/8ab8cac3-e209-8c5b-5f64-ba1f26c0a2af/6ddebf7b-821c-4556-b638-8a2e17d341a6_IMG_1308.PNG/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/f7/49/1e/f7491e81-1848-040e-c5cb-ce275b3fbca2/f108bf7b-984c-42ca-9ca1-92cc8f9ba877_screenshot2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/a5/00/d0/a500d06f-7db6-6a3e-7c56-fb11136cec5d/4f6b6a93-04a0-4df0-ad2d-4385ef2c951c_screenshot3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/78/b9/2f/78b92ff0-d902-301b-f8f1-dbaed104a3e5/88d9259d-ff44-43a8-b3fa-8c8e8185d56e_screenshot4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%9F%E6%97%A5%E6%8F%90%E9%86%92-%E5%86%9C%E5%8E%86%E5%85%AC%E5%8E%86%E5%8F%8C%E5%8E%86%E7%94%9F%E6%97%A5%E5%80%92%E8%AE%A1%E6%97%B6/id1061091881?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/7b/50/c2/7b50c213-74ac-1979-a402-f236036ae836/AppIcon-0-0-1x_U007emarketing-0-0-0-6-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "益 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 468,
    "slug": "pokeplant",
    "name": "PokePlant",
    "description": "口袋植物 PokePlant  免注册 · 无广告 · 植物档案保存在本机，可开启个人 iCloud 同步（新用户默认关闭）  养植物这件事，最有趣的部分不是定时浇水，而是那些被记录的瞬间。 新叶展开、第一次开花、饱满的根系、植物的到家日期、与朋友分享的细节，都是你和植物之间的故事，值得被好好记录。  口袋植物想做的，就是陪你把这些瞬间一一收好，让每一次照顾，都成为它故事的一部分。  你可以用口袋植物做什么： • 养护记录：浇水、施肥、喷雾、换盆，每次打理完随手记一笔。也可以按植物设置循环提醒，在提醒页查看逾期、今天与即将到来的待办。 • 成长相册：用照片和文字记录新叶、开花、修剪、换盆的每一",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 125,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/18/6c/02/186c02e7-e5ee-7b46-c6ee-6c583ab2b437/01-_U7a7a_U690d_U7269.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d8/60/c6/d860c631-063a-bff9-28d9-e8d049d2d123/02-_U8d34_U7eb8_U5899.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e8/2a/c9/e82ac92b-8af2-c96a-606b-f79f396a5347/03-_U690d_U7269_U6863_U6848.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/93/12/64/931264b8-a923-c835-1ff2-9a3f372cc11f/04-_U690d_U7269_U8be6_U60c5.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/23/ec/72/23ec7252-99ca-5363-e969-baceeb479012/05-_U517b_U62a4_U63d0_U9192.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/pokeplant/id6743841100?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5a/8a/1e/5a8a1e56-4ee8-5a11-c015-5c89c03a3cb4/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "书瑜 张",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 469,
    "slug": "id1597303116",
    "name": "简约日历 - 万年历 黄历 纪念日 提醒 节假日",
    "description": "每天都在用的工具，就该足够纯粹、足够贴心。   主要功能亮点：  # 全能日历 · 公历、农历、节气、黄历、节日、节假日、休班补班自动识别显示 · 数九天、三伏天，传统节令也不错过  # 智能提醒 · 自定义提醒、日程、生日、纪念日，并支持丰富的重复提醒设置 · 多款提醒铃声可选，还可通过 iCloud 同步所有提醒和设置  # 黄历 · 每日宜忌、时辰吉凶、值神、冲煞、五行、胎神等全方位黄历信息 · 同样适合重视中华传统文化与择日习惯的用户  # 桌面小组件 · 多款可切换样式的日期、月历、提醒小组件，轻松查看关键信息 · 特色的桌面切换月份小组件(iOS17+)，让日历真正驻留在桌面  #",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 20644,
    "platform": "iPhone / iPad",
    "tags": [
      "简约日历",
      "万年历",
      "黄历",
      "纪念日",
      "提醒",
      "节假日"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7c/ac/35/7cac3591-dfda-c666-9b0b-8745c8f72fdf/3e85f64c-1f11-495e-961f-71f6f89f1d66_new_main1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8c/62/10/8c6210df-270c-ddbb-8610-9784b6dbba02/45b96780-c6ce-4ad5-857f-b7cc091e06a1_new_main2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/36/7f/7a/367f7a84-bc87-8a86-4574-7f322418274a/3f7cbf3b-927b-4060-a651-e2763b961160__U8282_U5047_U65e5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5f/03/7e/5f037eb6-5498-26b6-3e58-43530dd630b3/4bc97b89-83d4-436d-b876-5a805a74cb3d__U5c0f_U7ec4_U4ef6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c1/2d/7f/c12d7fcb-76a1-575a-c73b-6b7ad76f4f8d/829edd6a-9773-493f-9d56-85ebf4127ffa__U4e3b_U9898_U8272.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%AE%80%E7%BA%A6%E6%97%A5%E5%8E%86-%E4%B8%87%E5%B9%B4%E5%8E%86-%E9%BB%84%E5%8E%86-%E7%BA%AA%E5%BF%B5%E6%97%A5-%E6%8F%90%E9%86%92-%E8%8A%82%E5%81%87%E6%97%A5/id1597303116?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8a/f3/5c/8af35c5b-7991-3872-c29d-2e42ff5f0420/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    "developer": "莎莎 吴",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 470,
    "slug": "sorted3",
    "name": "Sorted³ - 日历 备忘 笔记 任务",
    "description": "Apple 在 130 多个地区中将 Sorted³ 列为[当日应用程序]，[我们现在爱的应用程序]和[完成工作]。  现在，我们已经从头开始重新构建了该应用程序，以使其更容易（并且更有趣）来从一个地方超调度您的一整天。  当您开始将 Sorted³ 集成到您的日常工作流程中时，您会发现3个基本好处：  ● 统一时间表  Sorted³ 将您的日历事件和任务无缝集成到一个时间轴中，因此您可以从一个地方管理一整天。 为了让事情变得更加令人愉悦，您可以在应用程序内的事件和任务中记录格式化的笔记，附件和绘图。  ● 轻松安排  Sorted³可帮助您轻松设置一天的时间表，并确定重要的事项，可以等待的",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 18387,
    "platform": "iPhone / iPad / Mac / Apple Watch",
    "tags": [
      "日历",
      "备忘",
      "笔记",
      "任务"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/dc/2e/ec/dc2eec04-2f70-8a25-185a-bb48a4022c83/c3b89f2f-2b46-4fc2-92fe-384be3f73a92_iPhone8Plus-01.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/24/f4/5a/24f45ab3-cc38-7cbd-4387-43573e946fbd/cc07e34c-e6c6-4119-ab1a-edb353574312_iPhone8Plus-02.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/4b/04/a7/4b04a777-6ad3-8473-bf1c-f38daf419775/d66aa36f-d9d5-4386-9613-444a325bb71f_iPhone8Plus-03.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/ad/5e/eb/ad5eeb10-c506-c206-3c08-9ad86383f587/83b89ad5-3d84-476b-9c83-3d3597413032_iPhone8Plus-04.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/30/0d/b1/300db109-63d9-2c40-d5ea-3c44c1d18c8e/0e34fbd6-acf5-4108-a133-4a8c0acebb12_iPhone8Plus-05.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/sorted-%E6%97%A5%E5%8E%86-%E5%A4%87%E5%BF%98-%E7%AC%94%E8%AE%B0-%E4%BB%BB%E5%8A%A1/id1306893526?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/76/00/f2/7600f2ef-1b86-1408-88d0-0fd8929bac73/AppIcon-0-0-1x_U007emarketing-0-0-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "StaySorted Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 471,
    "slug": "id1501070501",
    "name": "闪点清单—专业待办管理日程笔记共享",
    "description": "这是一款追求极致简洁与高效的清单APP，功能强大，设计却没有一丝赘肉。  闪点清单，一款灵活便捷的代办清单软件，帮助你进行高效率工作、生活安排。 闪点清单风格简洁，功能强大，支持丰富的任务管理功能，比如：日历视图、轻笔记、番茄工作法、分组管理、标签管理、循环提醒、子任务、云同步、多提醒等功能，目前所有功能均可以无限制使用。 闪点可以帮助你制定每天计划、每周工作安排，设置会议提醒、生日提醒、和其他事项提醒。还可以帮助你安排日程、整理备忘录、整理购物清单等等。闪点清单还可以云端同步你的数据。 闪点支持墨水屏电子日历客户端，可以同步提醒你所有的客户端数据，并支持订阅第三方日历。 【使用日历视图】 想",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 3158,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "闪点清单"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/35/a4/de/35a4dec1-652e-9b41-8dee-3a2e5cdc8eca/62e456ed-f689-443c-b22f-6d2202b5c4d7_1__U6982_U89c8.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cd/6e/c0/cd6ec079-9d70-9b59-28d7-7bfa4492d5e4/e49639f3-257f-4d39-917b-4d84e7810487_2__U65e5_U5386.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1c/e2/19/1ce219b5-dbb1-35ec-f3ca-2a084702f505/25339db1-de15-4a58-9b1f-bf5e2831d563_3__U591a_U7ec8_U7aef.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7c/96/d0/7c96d057-01d3-d1a9-9fa3-929800420cea/ff805562-91fe-4f6a-b9ce-b66d9d1a6bd4_4__U7b14_U8bb0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9f/af/aa/9fafaa58-8b96-ad33-55e9-5d0a659b3bdd/b45c30e2-5ee0-41b9-abfa-450fb650a855_5__U5171_U4eab.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%97%AA%E7%82%B9%E6%B8%85%E5%8D%95-%E4%B8%93%E4%B8%9A%E5%BE%85%E5%8A%9E%E7%AE%A1%E7%90%86%E6%97%A5%E7%A8%8B%E7%AC%94%E8%AE%B0%E5%85%B1%E4%BA%AB/id1501070501?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1c/9a/5c/1c9a5c23-6720-0504-e346-c9f39c64caf5/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Beijing Muye Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 472,
    "slug": "2do",
    "name": "2Do: 待办事项清单与任务管理",
    "description": "用 iPhone 上的 2Do 管理待办清单、日程计划和提醒事项。通过任务、项目、检查清单和笔记，安排工作、家务与学习，让每天要做的事井井有条。  iPad 版和 Mac 版 2Do 单独销售。  随时记下来 • 用平常的语言输入，2Do 会识别日期、时间、重复规则、提醒、时长、优先级、标签、列表和已保存的地点。 • 长按 [+]，就能连续添加任务。 • 用 Siri、快捷指令、小组件和控制中心添加任务，也能将分享的文字、链接、照片和视频变成任务。 • 向专属 Mail to 2Do 邮箱发送任务；发送编号列表，即可创建清单。 • 先把想法放入 GTD 收件箱，之后再整理。  任务、清单和项目",
    "category": "Productivity",
    "price": "¥68.00",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 8,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "2Do:"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/eb/28/22/eb2822bf-4e61-16aa-e451-78266fe96993/iphone-01-day.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/19/04/c5/1904c5d5-abda-7075-17b7-2c93ad75ab3e/iphone-02-projects.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/45/c8/1a/45c81a8f-18f0-a382-abb6-9a94fad689be/iphone-03-details.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f6/8a/c2/f68ac2ed-d194-1b91-4d03-22908d9ee1b9/iphone-04-search.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d3/dd/c2/d3ddc288-3c8c-4e0a-b3d0-a8acaaebc086/iphone-05-natural-input.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": false,
    "appStoreUrl": "https://apps.apple.com/cn/app/2do-%E5%BE%85%E5%8A%9E%E4%BA%8B%E9%A1%B9%E6%B8%85%E5%8D%95%E4%B8%8E%E4%BB%BB%E5%8A%A1%E7%AE%A1%E7%90%86/id1470214600?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/dc/f5/62/dcf5625d-d536-449d-9ba5-0616597acb1d/Icon2Do-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Beehive Innovations Services",
    "updatedAt": "2026-12-21"
  },
  {
    "id": 473,
    "slug": "id1294530516",
    "name": "我的待办-清单四象限日历提醒小组件",
    "description": "「我的待办」，一款简洁高效的待办清单(Todo)、日程管理(GTD)应用。在工作学习中，它可以帮你更好的制定任务清单、项目计划；在日常生活中还能用于记录备忘、整理购物清单等。「我的待办」集提醒事项、日历管理、四象限、日程清单、备忘录、闹钟、协同工具为一体，是您办公学习、日常生活中的得力助手。  「我的待办 效率神器」 - 待办列表：两列排版，简洁高效 - 四象限视图：管理事项重要性 - 日历视图：总览本月待办安排 - 桌面小组件：在小组件快捷查看和完成待办事项 - 标签分类：让你的工作、学习、生活都井井有条 - 进度圆环：关注你的待办进度，每完成一项带来一份成就感 - 周期视图：按周期查看待办",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 1739,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "我的待办"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/30/5b/c4/305bc4d6-d6ee-3d52-5a7e-82b168520df5/2470a8f1-6583-4bef-9e71-de8060f15574_1242x2208bb.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/00/c1/da/00c1da5f-36c5-3c0b-b33d-0ffe81a0b8e8/2c9281de-75a5-4be4-975c-de311e34b17c_1242x2208bb__U00281_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/09/e1/1e/09e11e40-7142-44dd-8b02-6e25a06ee8dd/183a06fb-2ea4-4571-ab00-9d45b3fceb7a_1242x2208bb__U00283_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3f/ef/44/3fef44e3-1964-4029-67d4-75f49920a7cc/005cdcfe-590f-40a7-8580-8646cbd8350e_1242x2208bb__U00282_U0029.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%91%E7%9A%84%E5%BE%85%E5%8A%9E-%E6%B8%85%E5%8D%95%E5%9B%9B%E8%B1%A1%E9%99%90%E6%97%A5%E5%8E%86%E6%8F%90%E9%86%92%E5%B0%8F%E7%BB%84%E4%BB%B6/id1294530516?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f7/ec/68/f7ec6844-1bf9-f2da-226b-50da79974f4e/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Paitui Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 474,
    "slug": "dive-health-ai",
    "name": "Dive Health: AI日记 & 冥想",
    "description": "Dive Health是一个关注身心健康的自助工具APP，Dive的工具包括： • 专属机器人DiveBot，帮助你自我理解和实现，解答你在自我认知、个人成长、职业发展、人际关系、情绪健康等各种人生课题上遇到的困惑，支持并深化你的心智成长。 • 简单、现代的冥想练习，帮助你学习真正的放松、专注，自爱和爱他人。练习方法多样，时长5-20分钟不等，对新手和长期习练者都适用。你可以在任何你想要暂停的时候使用它们。 • 助眠冥想，以及由旅行作家、建筑学者、艺术家等为你创作的睡前故事，希望帮助你平静入睡。 • 行动社区，萨特说，to be is to do，存在即行动。行动社区希望你通过自我发问、对话以",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 2961,
    "platform": "iPhone / iPad",
    "tags": [
      "Dive",
      "AI日记",
      "&",
      "冥想"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2a/22/5c/2a225cdb-0f2b-6411-a3ae-5c19c4c13cd0/3a6b6f48-a3e1-4d2d-b9d8-c1122154e9d3_Group_26.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/25/5a/11/255a1190-2e9f-4cae-253c-427084c683f3/14eabcac-a903-4ad1-ba7f-3bab1dfc3b86_Group_27.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7b/87/39/7b87393f-1283-8049-b0f0-caadef092de4/5c6a3dc8-e275-4b77-a046-439c3474f3ce_Group_28.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/64/6b/4c/646b4c2b-b34c-3399-1f55-2e3ee18d0757/25823435-50a5-45c2-86b3-d9af5f780613_Group_29.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d4/90/84/d49084ef-2a2c-bdc0-c467-7ba6ff16ea72/4726c2f7-971b-412b-8ddc-fdc989b2e7d4_Group_30.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/dive-health-ai%E6%97%A5%E8%AE%B0-%E5%86%A5%E6%83%B3/id1616553750?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e6/cb/eb/e6cbeb44-069c-2832-d705-ce3cc67deba3/AppIcon-0-0-1x_U007emarketing-0-10-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Siqian Technology (Beijing) Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 475,
    "slug": "id6737716136",
    "name": "小乖解压-HRV心理压力监测&健康习惯养成",
    "description": "小乖解压 - 你的AI情绪伙伴，告别压力，停止内耗  在快节奏的生活中，压力无处不在，但仅仅知道自己的压力状态远远不够。小乖解压是一款结合 HRV（心率变异性）压力检测与可个性化设定的AI情绪对话的智能应用，每个人都能自由设定AI角色，可以是知心朋友、伙伴等不同对话风格，让解压体验更贴合个性需求。小乖解压不仅能精准监测你的压力水平，还能通过根据你喜好定制的AI角色进行对话，帮助你真正释放压力、停止内耗、找回轻松的自己。 市面上大多数HRV应用只能告诉你“压力大”，而小乖解压更进一步，我们不仅监测，更关心如何帮你化解压力。无论是焦虑、疲惫，还是情绪低落，小乖都会陪伴你，用科学的分析和符合你偏好的",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 15722,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "小乖解压"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ad/f8/66/adf8666c-476e-6ba6-9330-b0332263cd8b/pro1_no_alpha.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/62/bf/47/62bf47a1-43f1-4c4f-82cf-7e78c6360f9b/pro2_no_alpha.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c2/a0/f1/c2a0f1ad-70f2-25f2-a7fa-320908336e19/pro3_no_alpha.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/8d/42/048d424b-8adb-4388-c07d-f8b5d3c3a8fa/pro4_no_alpha.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e9/0a/29/e90a2918-9a42-eb2f-23cd-b6eb5f89d3ec/pro5_no_alpha.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E4%B9%96%E8%A7%A3%E5%8E%8B-hrv%E5%BF%83%E7%90%86%E5%8E%8B%E5%8A%9B%E7%9B%91%E6%B5%8B-%E5%81%A5%E5%BA%B7%E4%B9%A0%E6%83%AF%E5%85%BB%E6%88%90/id6737716136?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/85/4d/d7/854dd73a-9645-dc87-b912-fedeb5b13cd3/AppIcon-0-0-1x_U007ephone-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "FREENOTES AI PTE. LTD.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 476,
    "slug": "id1306616132",
    "name": "墨尔冥想：睡眠焦虑专注力训练，冥想系统课",
    "description": "墨尔冥想，全球头部冥想练学平台，练冥想，来More。 More冥想提供专业级「东方心流冥想」：提升专注力、改善睡眠、情绪减压放松的身心健康平台。  More冥想扎根于古老东方智慧，致力于让一亿人爱上冥想，陪伴用户向内探索无限可能。 不论你是从未接触冥想的零基础同学，还是已经具备一定冥想基础的伙伴，在More，你都可以找到适合自己的冥想练习和专业课程。  More希望陪伴更多人，让智慧回归生命。助你开启自我觉知之路，睡得更好、焦虑更少，更快乐地工作与生活。  目前，全球有大量心理学、脑科学以及医学领域研究表明： （1）让你入睡更容易 冥想可以放松身心，改善失眠、多梦易醒的状况 （2）让你大脑更聪",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 6152,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/91/b2/28/91b228b8-7739-1cb5-0bae-9b78f2092cb5/3b5a3253-0873-4983-a6b2-1bcdb137c179_1242-2208_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d5/c4/c7/d5c4c77d-3c23-e8d2-4653-2e00873fa3a1/86ac778f-db2c-4cdf-99a2-12f4d7e338f7_1242-2208_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c3/0b/90/c30b9029-28b4-ba70-e0c8-63492a874ebd/1242-2208_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/03/6c/0b/036c0bb2-97c8-a518-3481-02ceebe9ed0d/1242-2208_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/39/33/15/393315a1-f81c-63af-d2c1-75ab90ecdb58/d38d902f-0d4b-4945-93fa-cc4e236cbc2a_1242-2208_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%A2%A8%E5%B0%94%E5%86%A5%E6%83%B3-%E7%9D%A1%E7%9C%A0%E7%84%A6%E8%99%91%E4%B8%93%E6%B3%A8%E5%8A%9B%E8%AE%AD%E7%BB%83-%E5%86%A5%E6%83%B3%E7%B3%BB%E7%BB%9F%E8%AF%BE/id1306616132?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/02/45/61/024561aa-8d03-a2f4-e752-f11bdc628918/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "More (Guangzhou) Educational Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 477,
    "slug": "kitchencraft",
    "name": "KitchenCraft:烹饪",
    "description": "在KitchenCraft中成为传奇大厨，管理自己的餐厅！在这款免费的烹饪游戏中，制作复杂的菜系，并学习来自世界各地的多种食谱，测试您的时间管理技能，成为最出色的餐厅经理！ 您将在游戏中做什么？ 接受客户订单，前往超市购买食材和工具，为顾客准备美味佳肴，您可以亲自完成所有任务，或者委派任务雇佣员工 功能亮点： 使用超过10种独特的厨房工具，轻松制作复杂菜系。 烹饪多样化菜单，包含40多种来自不同类别的食谱，如沙拉，主菜，快餐和甜品。 从超市购买过60种食材，填满厨房和橱柜，满足顾客的各种需求。 利用不同的室内升级和装设，打造梦想中的餐厅，创建一个反映您烹饪风格的空间，吸引更多饥饿的顾客。 精美",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 137,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/90/b5/90/90b59010-2a96-11ae-65a3-3b50d7205ee7/6484d369-c351-4347-926b-0ccf62944b09_1.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a9/c6/df/a9c6df32-1737-1983-3c9a-4b84a04fac99/8f162b5b-9c57-4976-ad51-dbea2a91f30a_2.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f1/f1/70/f1f170c8-9bbf-b987-98d7-c45bb1c43ca1/ecfb9dd6-8700-4ef0-94d1-28fc20ccca34_3.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3f/82/06/3f8206d0-471d-ee22-17ff-b31e4637f907/41fa4f62-650f-4e4d-be3e-fa7bf6c9cd07_4.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cb/d3/3b/cbd33bbb-efcb-7225-dd48-52b8d6a6d501/36bb26eb-a649-404a-b437-464f1c01d811_5.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/kitchencraft-%E7%83%B9%E9%A5%AA/id6541761451?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/76/e4/5d76e4cf-8125-8119-2210-63d65e88c9f1/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Darya Pochtvina",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 478,
    "slug": "id391564049",
    "name": "计时器+ 多功能计时器和秒表",
    "description": "为任何事创建计时器，从煮蛋计时器到会说话的间歇计时器。只需保存一次，之后轻点一下即可开始任意计时器。  为每个计时器命名，并设置专属颜色和声音，不用看就知道哪个结束了。计时器+是一款简单的计时器和秒表应用，支持 iPhone、iPad 和 Apple Watch，深受家长、运动员、厨师、老师和学生喜爱。  计时器  适合洗衣、做饭、小睡、开会和学习。 + 倒计时最长99天，最多重复64次 + 运行中增减时间 + 计时器结束后继续正计时 + 30多种声音可选 + 让计时器开口说话：大声念出名称、“时间过半”或“剩余10秒钟” + 设置时间过半、剩余时间或每隔几秒、几分钟的提醒 + iPhone ",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 2700,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "计时器+"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/79/19/b8/7919b8ff-8a2e-ad17-629b-6f8454142a3e/list-track_zh-Hans_3.14_537e39.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ec/73/b9/ec73b9b1-c5fc-7e31-0e40-9820b66c806b/adjust-time_zh-Hans_3.14_7220b8.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d8/bb/a9/d8bba961-60f5-8f94-bbf6-74eb50f1e57f/voice-move_zh-Hans_3.14_2786f6.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/49/e5/35/49e53502-ed45-c086-3214-e5773c22b3f4/stopwatch_zh-Hans_3.14_c0d05e.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/aa/ab/12/aaab12fc-9050-7959-3d8a-96021e2b47e9/widgets_zh-Hans_3.14_934e20.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%A1%E6%97%B6%E5%99%A8-%E5%A4%9A%E5%8A%9F%E8%83%BD%E8%AE%A1%E6%97%B6%E5%99%A8%E5%92%8C%E7%A7%92%E8%A1%A8/id391564049?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2d/7b/76/2d7b76b6-cc81-9d4a-8f52-7c6b828a17c7/AppIconClassic-0-0-1x_U007epad-0-1-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Minima Software LLC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 479,
    "slug": "id6717577824",
    "name": "蜡笔小新之小帮手大作战！- 烹饪,跑酷,益智,32+游戏",
    "description": "----------------------------------------------- ■营造对「帮忙」增加兴趣的内容■ ----------------------------------------------- 「帮忙」是如此快乐！ 在从大人到小孩皆拥有高人气的「蜡笔小新」的智育应用程式(适合小孩的应用程式)中，来一边游玩一边挑战各种可能吧！  从 “打扫” 和 “洗衣” 等各种家事的帮忙，到 “购物” 和 “照顾宠物”，有许多内容可进行。 即使不知道做法和顺序，也可在任务中体验到与小新一起玩从而轻快的感到开心！ 经由小朋友热衷任务的游玩，快乐的学习「帮忙」。  --------",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.8,
    "reviewCount": 7307,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7f/18/0f/7f180f4d-eea1-1f32-9f56-1cf8dd7b1c69/app_2868_1320_title.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ed/32/23/ed322328-0cd7-3852-e286-c2439fee8773/app_2868_1320_himakisekae.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/18/92/02/189202a2-1696-4ee7-1aec-6780dca4e9b0/app_2868_1320_souji.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/48/c4/ab/48c4ab4e-c2df-f84d-8c70-d75c5bd16ea8/app_2868_1320_sentaku.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/60/13/77/601377c3-69dd-e25a-4103-f839f318f6f7/app_2868_1320_himasewa.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%9C%A1%E7%AC%94%E5%B0%8F%E6%96%B0%E4%B9%8B%E5%B0%8F%E5%B8%AE%E6%89%8B%E5%A4%A7%E4%BD%9C%E6%88%98-%E7%83%B9%E9%A5%AA-%E8%B7%91%E9%85%B7-%E7%9B%8A%E6%99%BA-32-%E6%B8%B8%E6%88%8F/id6717577824?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/93/19/db/9319dbdf-9854-a5b2-3edb-fa4db8398b10/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Neos Corporation",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 480,
    "slug": "id1146395500",
    "name": "雪糕工厂-女生模拟烹饪制作美食",
    "description": "在这款APP中，儿童不仅可以畅游美食小镇，DIY雪糕、冰淇淋、汉堡、披萨、薯条、蛋糕、果汁等美食；更能逛遍“梦幻游乐园”，体验旋转木马、碰碰车、娃娃机、投篮机等儿童游乐设施。 此外，儿童还可以展示更多创意，创建专属于儿童的角色形象：五官、肤色、发型、服装……都由儿童设计搭配，轻松开启更真实的角色扮演。  准备好了吗？即刻打开【雪糕工厂】APP，角色扮演大厨，切西瓜、苹果等水果，DIY雪糕、冰淇淋等美味甜品；体验创意烹饪，制作汉堡、薯条、果汁、可乐、蛋糕、面包等美食；烹饪完成，还能畅玩热门的旋转木马、碰碰车、娃娃机、投篮机等儿童游乐项目哦！  探寻彩虹冰淇淋的制作配方 多样的味道是彩虹冰淇淋受欢",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 10269,
    "platform": "iPhone / iPad",
    "tags": [
      "雪糕工厂"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/61/dc/62/61dc62e5-8a2d-3046-0414-26af17316dd1/f1d9c7be-67cf-45ba-9b00-50832d3b9ee6_1.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1a/7a/34/1a7a3473-db86-44fb-f7ce-07a547673553/086dfd55-0119-4340-b5a0-b05b21badbdf_2.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/72/04/f6/7204f66f-a325-ce78-9917-b458a1fb4c92/7afa190e-7d28-46d9-8eee-14f3a7a73f94_3.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9a/44/df/9a44df9d-3d83-4d71-bcd8-5c761a37f231/23ba63c8-8127-476a-b0b8-fbab4951c5c3_4.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/16/03/ae/1603ae45-3198-728e-8ba7-ead616b9d3a8/858409df-3f80-4782-99dd-3cea9b58971a_5.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9B%AA%E7%B3%95%E5%B7%A5%E5%8E%82-%E5%A5%B3%E7%94%9F%E6%A8%A1%E6%8B%9F%E7%83%B9%E9%A5%AA%E5%88%B6%E4%BD%9C%E7%BE%8E%E9%A3%9F/id1146395500?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/53/b0/d2/53b0d295-f8cb-7224-3981-24d99631c52b/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "BABYBUS CO.,LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 481,
    "slug": "id1514844618",
    "name": "翻译",
    "description": "“翻译”可让你快速、轻松地将语音和文本翻译成另一种语言。“翻译”旨在成为翻译短语、对话甚至是你身边文本的最好且最易用的 App。“翻译”结合了高质量的翻译和直观的设计，使得翻译既快速又简单。  功能  • 文本翻译 — 文本翻译功能快速、简单且直观。所有支持的语言都附带各自的键盘，你无需下载或手动切换键盘 • 词典 - 轻点完整翻译中的字词，可在内建词典中查看其定义 • “翻译”相机 — 使用相机视图翻译你身边的文本。实时翻译文本，暂停视图以放大仔细查看，或者翻译照片图库中照片内的文本 • 自动翻译 — 对话时无需轻点麦克风按钮即可翻译对话内容。“自动翻译”会自动检测你何时开始和停止说话，另一",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 2.6,
    "reviewCount": 8429,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "翻译"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/50/ee/de/50eede63-0a85-ffc7-f6a4-2ac29d0ea151/ba70c56e-b8ab-4c83-9fb2-d6304b0326b1_Translation_card.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/01/a9/aa/01a9aa08-3e7d-94d6-6f7c-6af38dcce658/5ef05aff-c137-44ea-b2b1-54f7da934735_5.5inch_iPhone_text_translation.jpeg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a1/71/06/a17106f9-e3cd-c3df-1ace-c61a9c4dcfaa/034ea141-761d-427b-b7bf-8811886146a2_Conversation.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9e/4c/1d/9e4c1da6-6710-fbb9-81cc-1f0f74f777ef/6818840d-9925-4fba-b233-298bc2dcda75_Auto_translate.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e4/a8/ae/e4a8ae92-3b88-f88a-34eb-51bd0c8b8640/ddedc8dc-866c-4db7-bd05-3a84ce33d121_5.5inch_iPhone_face_to_face.jpeg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BF%BB%E8%AF%91/id1514844618?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/68/45/f4/6845f47f-7e71-4134-27fa-8a80ab88afe8/translateCalistoga-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Apple Distribution International",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 482,
    "slug": "id1390906072",
    "name": "韩语翻译官-韩国旅游韩语学习翻译词典",
    "description": "《韩语翻译官》随身拍照翻译、智能语音识别，语音转化为文字翻译黑科技！依托最新人工智能技术，高精度图像、语音识别模型，轻松智能翻译！ 韩语学习，旅游出行必备翻译利器！赶紧试试吧！  ——【核心功能】—— - 离线翻译：支持离线中韩互译，不费流量随时随地翻译。 - 翻译词典：接入韩国本土字词库，精准极速地道的中韩文互译，支持韩语词典查询！ - 拍照翻译：随身拍照片识别翻译、相册选图翻译任意选；拍照一键翻译，旅游出行、阅读韩语学习，高效率翻译利器。 - 语音翻译：最新人工智能技术，高分辨率人声识别转为文字翻译！韩国旅游/韩语学习必备翻译助手。 - 翻译注音：特色韩语罗马音注音，注音学习页面支持单词朗",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 11503,
    "platform": "iPhone / iPad",
    "tags": [
      "旅游",
      "出行",
      "导航"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/58/77/14/58771415-602e-17ac-e692-b0234b3043c3/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/39/81/be/3981bea4-40bd-e30d-8f13-4dc12c7214ed/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c7/f1/6f/c7f16f8d-3e9d-15a4-90ad-f12d236ff8f2/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/85/9f/30/859f305a-ddbc-c772-7ea9-e5c9295b06b5/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4f/4b/38/4f4b3897-e7e1-0ec6-a604-26bffdd5b6b7/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%9F%A9%E8%AF%AD%E7%BF%BB%E8%AF%91%E5%AE%98-%E9%9F%A9%E5%9B%BD%E6%97%85%E6%B8%B8%E9%9F%A9%E8%AF%AD%E5%AD%A6%E4%B9%A0%E7%BF%BB%E8%AF%91%E8%AF%8D%E5%85%B8/id1390906072?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b5/be/b8/b5beb8fb-9804-f29c-71b4-1fe19bdf2996/AppIcon-1x_U007emarketing-0-6-0-0-sRGB-85-220-0.png/512x512bb.jpg",
    "developer": "Shanghai Quentin network technology co. LTD",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 483,
    "slug": "id1348028646",
    "name": "翻译 - 立即翻译: 语言 翻译软件, 语音翻译, 拍照翻译",
    "description": "翻译文本、语音和照片，支持 320+ 种语言。包含翻译键盘和沉浸式工具。  立即翻译是一款强大的 AI 语言翻译器，专为旅行、日常使用和多语言交流打造。通过语音、文本、照片和相机工具即时翻译语言。我们的智能翻译器基于先进 AI 技术，灵活适应你的需求，让全球沟通更顺畅。  ▶ 提供哪些翻译工具？ 立即翻译支持文本、语音和照片的实时翻译，并提供可在常用应用中使用的翻译键盘。  ▶ 支持多少种语言？ 支持 320 多种语言。可通过输入、语音或相机，在英语、西班牙语、日语、法语、德语、中文、韩语、阿拉伯语、希伯来语、越南语、孟加拉语、牙买加语等语言之间翻译。  ▶ 如何实时翻译对话？ 使用免提 AI",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 92911,
    "platform": "iPhone / iPad / Mac / Apple Watch",
    "tags": [
      "翻译",
      "语言",
      "拍照翻译"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6a/80/cb/6a80cb19-a3dd-8122-e6db-adf3728825c1/1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/50/e9/43/50e943c0-a8e3-4097-ecf4-ecdf73a6b891/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3c/7e/89/3c7e893f-b7c7-acb2-a0ea-48864d57d9c9/3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/84/1b/fa/841bfa39-0246-c443-f852-4c237895e621/4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/08/f3/7c/08f37c19-fe76-c9e5-f234-b447f4f3b8c1/5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BF%BB%E8%AF%91-%E7%AB%8B%E5%8D%B3%E7%BF%BB%E8%AF%91-%E8%AF%AD%E8%A8%80-%E7%BF%BB%E8%AF%91%E8%BD%AF%E4%BB%B6-%E8%AF%AD%E9%9F%B3%E7%BF%BB%E8%AF%91-%E6%8B%8D%E7%85%A7%E7%BF%BB%E8%AF%91/id1348028646?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ea/82/64/ea8264b7-a077-82f0-33d8-5e52a23ede19/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "AIR APPS SYSTEMS, UNIPESSOAL, LDA",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 484,
    "slug": "w3cschool-ai",
    "name": "w3cschool-菜鸟编程入门AI软件及课程",
    "description": "● 17年编程学习平台，始于2009 ● 超500万用户选择在W3Cschool学习  W3Cschool是一款专为零基础学员打造的编程/AI入门学习App，致力于帮助初学者入门编程，学会AI  【编程微课】为初学者专门打造的互动式学习课程，随时随地，想学就学，0基础也能轻松入门; 【海量教程】已经提供了超过 1000 多种常见编程语言的教程和技术文档 【编程实战】真正实现在手机上也能敲代码做实战，边学边练，在实战中提升编程技能； 【编译工具】支持100+编程语言和编程工具，仅需要一台手机，随时随地都能可以进行代码编写和编译   用户寄语： 1、编程狮App 真的太棒了！它提供了丰富的编程语言",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 149,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/07/06/78/07067893-c358-f3f8-f21a-fc8be9a47557/01-_U968f_U65f6_U968f_U5730_U5b66_U6280_U80fd.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e7/0a/e9/e70ae9f2-c54c-8da4-e905-9775fc12883a/02-_U7f16_U7a0b_U8bed_U8a00_U4e0eAI_U5de5_U5177.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a1/31/d8/a131d8ca-56ee-c939-bf0c-7ae2254753c0/03-_U4ece_U5fae_U8bfe_U5230_U5b9e_U6218.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/60/c7/be/60c7beca-ac7e-0bbc-0e32-01d23c4e16d1/04-_U4e13_U5c5e_U5b66_U4e60_U8def_U5f84.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/37/24/db/3724db9c-9a92-6f23-8280-0fe6a4187a35/05-_U6bcf_U5929_U4e94_U5206_U949f.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/w3cschool-%E8%8F%9C%E9%B8%9F%E7%BC%96%E7%A8%8B%E5%85%A5%E9%97%A8ai%E8%BD%AF%E4%BB%B6%E5%8F%8A%E8%AF%BE%E7%A8%8B/id1353326369?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a2/cd/dd/a2cddde0-e65c-4ab9-9194-cdc5c1014d41/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Xiamen Yidong Network Technology Company Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 485,
    "slug": "id1215644262",
    "name": "编程狮(w3cschool)-随时随地学技能/编程/AI",
    "description": "学编程、玩转 AI，就从编程狮开始！ #  App Store 精品编辑推荐 10 次 # 530万+编程达人的口碑之选 # 12000+全球五星评价   # AI游戏化闯关“编程微课”+“编程实战”，给你不一样的编程学习方式；  W3Cschool 编程狮是一款AI 驱动型专业编程入门与提升 App，致力于通过智能化手段帮助初学者快速入门，并助力程序员全面提升开发效率。 目前，平台已提供 1000+ 常见编程语言教程、AI 专项课程及免费技术文档，全面涵盖 Python、前端开发、Java、C/C++、PHP 以及 AI 大模型应用、提示词工程、AI 编程实战 等热门与前沿技术。  【主要功",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 12208,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0c/2b/4f/0c2b4fef-cddf-18ae-bed4-d9a7c0d261ac/01.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ac/eb/51/aceb5195-34ba-f05a-bb61-7401adf9ff57/_U7f16_U7a0b_U72ee_U6d77_U62a5-1242x2688.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dd/3f/ce/dd3fcef1-6c57-9697-6aac-d061619e3995/80992d5c-908e-457d-a5f9-d0cb36a1028d_6.5-4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/78/c2/b6/78c2b6f5-8aba-c7f3-67c5-4a16bf9df1e4/6d09c6b1-28ac-4ade-a2ac-20f0a6db10c7_6.5-5.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/00/0e/58/000e58af-f28a-fd27-99c8-2e82b62eb4cc/b6c5751e-290e-4ff8-b6cc-f38da3ba683f_6.5-6_.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BC%96%E7%A8%8B%E7%8B%AE-w3cschool-%E9%9A%8F%E6%97%B6%E9%9A%8F%E5%9C%B0%E5%AD%A6%E6%8A%80%E8%83%BD-%E7%BC%96%E7%A8%8B-ai/id1215644262?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4b/81/a3/4b81a3dc-f549-8b2e-4c51-4cf1394eb811/AppIcon-0-0-1x_U007emarketing-0-5-85-220.png/512x512bb.jpg",
    "developer": "Xiamen Yidong Network Technology Company Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 486,
    "slug": "id1441842353",
    "name": "绘玩编程(PlayCode)-少儿编程智能学习创作",
    "description": "推荐课程：  【热门】PlayCode少儿编程基础课（对接小程序）  【优惠】幼儿积木建构课（积木创意拼搭）  【硬件】STEAM创意编程课（硬件编程）  为3-16岁孩子量身打造的少儿图形化编程学习平台，致力于培养新一代人工智能创造者。  1.丰富的编程项目，随时随地进行编程学习  2.大量的教学课程，在线智能学堂助力学习  3.统一的上课体验，线上线下均可授课学习 4.无成本加盟授课，完整专业服务体系支持  【产品特点】  1.量身定制代码块让孩子能轻松入门编程学习，完善的编程项目体系能激发孩子的编程兴趣，享受创造的乐趣。  2.围绕着不同的编程项目，通过图形化的编程指令，循序渐进的学习编",
    "category": "Education",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.8,
    "reviewCount": 77,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/ab/e9/b5/abe9b5ae-2239-8c8f-2c6a-b4665bde75ad/ba1614b3-979a-4861-802a-9d54f44b33ae_1.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/b1/c8/c5/b1c8c553-c325-77d5-1d52-de2fb0db052f/98191773-a326-4e4f-815f-8fe8a010a894_2.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/d9/9d/60/d99d6009-3423-6545-a71e-78953f2083eb/131d051f-5e19-4360-b170-7665d4df174e_3.jpg/406x228bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/2f/c5/65/2fc56558-9b6f-74ed-ed98-f0adedd42ddf/927c66a9-564f-4b9a-848c-1e456e46817f_4.jpg/406x228bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%BB%98%E7%8E%A9%E7%BC%96%E7%A8%8B-playcode-%E5%B0%91%E5%84%BF%E7%BC%96%E7%A8%8B%E6%99%BA%E8%83%BD%E5%AD%A6%E4%B9%A0%E5%88%9B%E4%BD%9C/id1441842353?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/da/2d/60/da2d60ef-8f22-a546-2d9c-e181ff919dd0/AppIcon-1x_U007emarketing-0-10-85-220.png/512x512bb.jpg",
    "developer": "Xiamen YAYA Information Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 487,
    "slug": "id1638674412",
    "name": "计算器专业版 - 新版计算器,简易计算器,主题皮肤",
    "description": "“计算器  Pro” 是一款可爱和时尚的计算器，“简单”，“可爱”和“方便”是这个计算器应用程序的概念。  多款精美可爱的主题皮肤，一键切换。  一键保存历史记录，方便查看。  一键复制，方便快捷。  根据需求切换折扣计算，快速计算不成问题！  我们推荐给这样的人 ◇◆◇◆◇  我想用一个可爱的计算器！  我一直在寻找一个易于阅读的计算器！  我喜欢可爱的东西。  此订阅将通过您的iTunes账号自动续订，在当前订阅期结束前24小时内按您的套餐扣除续订费。您可于账户设置处管理或取消自动续订，取消自动续订需在当前订阅期结束前至少提前24小时。如果您的试用还未结束，剩余的天数在您开始订阅后会自动失",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 3951,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cc/66/c5/cc66c599-fbb6-f5b7-55ff-aaae0da68d2b/101f61ce-0cf4-401c-9a7a-cce87dfc2480_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/01/20/73/0120738c-6b28-349b-97bc-7820eb1b470c/309e2713-615c-4d9a-bfdc-dfd052807f46_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cd/d4/49/cdd44988-0221-9f06-f7ce-5ed0d9a108e8/493c0884-09b0-42d3-8e14-aa9e7c4f94fb_5.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/24/ba/d0/24bad0c5-f2e2-d650-2dc5-0f3f73b56d3f/f43ff1ba-1930-4865-858c-25e619d4fae4_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3b/01/ba/3b01badc-32ca-1161-6f98-b7ee41805078/05dbfeac-04d3-4c94-a557-0b4c1922935e_4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%A1%E7%AE%97%E5%99%A8%E4%B8%93%E4%B8%9A%E7%89%88-%E6%96%B0%E7%89%88%E8%AE%A1%E7%AE%97%E5%99%A8-%E7%AE%80%E6%98%93%E8%AE%A1%E7%AE%97%E5%99%A8-%E4%B8%BB%E9%A2%98%E7%9A%AE%E8%82%A4/id1638674412?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/64/d6/3a/64d63a95-7cc3-0981-b50f-fa177b800753/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "敏华 黎",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 488,
    "slug": "id6462841711",
    "name": "计算机-精准计算器",
    "description": "计算器、计算、房贷计算器、汇率换算、个税计算、大写金额、单位换算。 精准计算器是一款计算功能强大的计算器。支持基础计算器、科学计算器、分数计算器、房贷计算器、汇率换算、个税计算、大写金额、进制转换、日期计算、年龄计算、BMI指数计算、单位换算的计算器。 ~可设置按等号前，实时自动出计算结果~ ~有历史记录、语音播报、按键震动、可大写金额转换、复制结果、编辑算式，操作简单方便！~ ~算式可编辑、可复制数字、多行显示~ ~历史记录可添加备注功能！~ ~多个精美主题随意切换，颜控首选！ ~新增年龄计算器、BMI计算器，春季减肥减脂配备~  功能介绍： [基础计算器]支持语音报数和按键震动；支持历史记",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 30,
    "platform": "iPhone / iPad",
    "tags": [
      "计算机"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5e/65/67/5e65673d-cd8c-d97d-8be1-468f65ce2071/_U591a_U9177_U8ba1_U7b97_U5668_U5ba3_U4f20_U56fe6.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/92/e7/ce/92e7ce03-71bd-ea3b-b767-6608ef5ebe50/_U591a_U9177_U8ba1_U7b97_U5668_U5ba3_U4f20_U56fe6__U00281_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8e/7b/b6/8e7bb6ab-aa96-45c3-e9de-32154883c942/_U591a_U9177_U8ba1_U7b97_U5668_U5ba3_U4f20_U56fe6__U00282_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a0/46/8c/a0468ca0-d728-66fe-c5e8-5ba136cfbb05/_U591a_U9177_U8ba1_U7b97_U5668_U5ba3_U4f20_U56fe6__U00283_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/91/ad/98/91ad98a4-a137-33f5-9180-6d3a577de6f8/_U591a_U9177_U8ba1_U7b97_U5668_U5ba3_U4f20_U56fe6__U00284_U0029.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%A1%E7%AE%97%E6%9C%BA-%E7%B2%BE%E5%87%86%E8%AE%A1%E7%AE%97%E5%99%A8/id6462841711?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/82/e5/24/82e5242f-aa8f-e3fe-faae-89f828b6cd01/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Chengdu Duoku Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 489,
    "slug": "id1521827072",
    "name": "超级计算器-科学计算器、全能计算器、计算机与汇率换算",
    "description": "超级计算器是一款简单、快速又实用的全能计算器。 无论是日常算数、学生作业、科学计算、百分比计算，还是汇率与单位换算，都可以在一个计算器中快速完成。 支持基础计算器、科学计算器、计算历史记录、实时汇率以及单位换算，让工作、学习和日常生活中的计算更加简单高效。  【基础计算器】 支持加、减、乘、除、百分比和小数等常用计算。 算式与计算结果清晰显示，支持复制、粘贴和继续计算，满足购物、学习、工作等日常计算需求。  【科学计算器】 需要进行复杂数学计算时，可以快速切换到科学计算模式。 支持平方、平方根、三角函数、对数、阶乘等常用科学计算功能，同时支持角度和弧度模式。  【计算历史记录】 自动保存计算历",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 3124,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/59/0d/0d/590d0d94-e1e7-1a86-1d62-f45192fb01c2/f82847ab-d2b0-42c9-9aff-f945579e90ba_1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a7/70/35/a770357e-a47b-7c2c-9822-15c505917865/5b92f42a-420b-4507-a6bd-2c21653bb0a0_2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d8/f8/ef/d8f8efbf-373e-96a6-6eb7-5af30a39e67c/2fc9a7fa-582c-40bc-a1a3-0e8a9226a8b1_3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ae/a8/23/aea8239e-d052-13ce-e4ec-404dd8a93848/2ef2587d-cff6-4d6f-be55-670210a0ff16_4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/55/5b/3e/555b3ed7-90b8-12b7-1cfe-a8f5d2036191/554dfefe-bf45-4dd2-99a2-5fbb907c7f0a_Simulator_Screen_Shot_-_iPhone_8_Plus_-_2020-12-28_at_23.19.47.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B6%85%E7%BA%A7%E8%AE%A1%E7%AE%97%E5%99%A8-%E7%A7%91%E5%AD%A6%E8%AE%A1%E7%AE%97%E5%99%A8-%E5%85%A8%E8%83%BD%E8%AE%A1%E7%AE%97%E5%99%A8-%E8%AE%A1%E7%AE%97%E6%9C%BA%E4%B8%8E%E6%B1%87%E7%8E%87%E6%8D%A2%E7%AE%97/id1521827072?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/10/0e/72/100e72ba-fee7-4606-df8e-d59e38b04efc/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Wuhan Ananta Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 490,
    "slug": "id6443823278",
    "name": "新版计算器 - 简洁计算器·可爱计算器·小明计算器",
    "description": "新版计算器，是工作生活必不可少的新版计算器。 计算器X让计算器更简单。  【APP特色】： - 记录完整的计算过程，方便查找； - 加、减、乘、除、百分比； - iPad也可以轻松使用； - 实时计算； - 公式计算一键选择； - 结果复制，公式复制； - 备忘录笔记，快速记录。  此订阅将通过您的iTunes账号自动续订，在当前订阅期结束前24小时内按您的套餐扣除续订费。您可于账户设置处管理或取消自动续订，取消自动续订需在当前订阅期结束前至少提前24小时。如果您的试用还未结束，剩余的天数在您开始订阅后会自动失效。开启订阅，您需要同意以下条款：  服务条款：https://junkeyd.gi",
    "category": "Reference",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.5,
    "reviewCount": 1734,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/51/c6/1d/51c61d5e-51fd-defd-a306-312bb2fb9f80/750363b2-e641-483d-8c56-8cb24867bc55_JSQ5.5-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7e/db/c5/7edbc551-2bbc-518f-9806-1c5c50a18656/5d910645-ffbf-4774-b1b5-71b0a32f2284_JSQ5.5-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c7/1e/c7/c71ec788-2d03-f621-df6d-0e46b57defba/3cedf0c3-b706-42f1-94b9-838dd2dad08a_JSQ5.5-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/92/10/6a/92106afd-41d8-a3e6-a28d-d5e3f374a809/0291b959-a6a6-4dc4-be41-e1b73f3f68cd_JSQ5.5-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%B0%E7%89%88%E8%AE%A1%E7%AE%97%E5%99%A8-%E7%AE%80%E6%B4%81%E8%AE%A1%E7%AE%97%E5%99%A8-%E5%8F%AF%E7%88%B1%E8%AE%A1%E7%AE%97%E5%99%A8-%E5%B0%8F%E6%98%8E%E8%AE%A1%E7%AE%97%E5%99%A8/id6443823278?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/80/49/09/80490907-f434-e3ad-2974-362659080cfc/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "俊柯 吴",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 491,
    "slug": "id6448885470",
    "name": "智能机器人-中文版AI聊天&做题&写作&创作神器",
    "description": "我们的应用程序由3.5和4.0模型提供支持，这是世界上最大、最先进的语言模型之一，可为范围广泛的问题提供准确且相关的答案。 【更多功能】 -智能聊天：探索未知的世界，像朋友一样聊天 -AI创作：让你的创作妙笔生花 -文章创作：帮您写出优质文章 -诗词歌赋：替您构思，写出精美诗句 -个性签名：制作属于您的签名 -创意文案：创作与众不同的高级文案 -智能翻译：支持多国语言翻译 -AI程序员：可以帮您写程序、提供解决方案 -情商高手：还不知道怎么哄她？让它来告诉您 【VIP会员】 提供以下订阅方式： 月卡 、年卡 、永久卡  订阅说明： 1、订阅费用将会在确认购买之后收取，并且费用将从iTunes中",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 306,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/d3/f7/fc/d3f7fc75-651a-d35c-f1bc-34fa9aa185f1/584d9c94-aca6-4e52-8355-2f10732ae948_5.5_U5bf8iPhone_5-5S-5C-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/95/11/b7/9511b741-506d-b279-b632-b21831982bb3/5be1d130-95a8-4e0b-9232-96db7549aad7_5.5_U5bf8iPhone_5-5S-5C-3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/29/cd/67/29cd676f-a082-5f10-bdcd-79314e7d15df/61ab0c51-4137-4ee6-b587-bfcc376f9958_5.5_U5bf8iPhone_5-5S-5C-4.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%99%BA%E8%83%BD%E6%9C%BA%E5%99%A8%E4%BA%BA-%E4%B8%AD%E6%96%87%E7%89%88ai%E8%81%8A%E5%A4%A9-%E5%81%9A%E9%A2%98-%E5%86%99%E4%BD%9C-%E5%88%9B%E4%BD%9C%E7%A5%9E%E5%99%A8/id6448885470?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/cd/ae/ea/cdaeeaf8-c05e-c6aa-d1ab-2e9f8bb70d62/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "添桂 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 492,
    "slug": "id6770465890",
    "name": "鸽子台－提词器、AI写作与封面制作",
    "description": "口播不用反复背稿，写文案和做封面也有帮手。鸽子台把提词拍摄、AI 文案和封面制作放在一起，帮你从一个想法，走到准备开拍。  让好想法，成为好表达。  【提词与拍摄】 边看文案边拍摄，按自己的节奏调整提词速度、文字大小和显示效果。也可以进入独立提词器模式，专注练习与表达。  【悬浮提词】 将提词内容放入悬浮窗口，在切换到其他应用时继续参考文案。通过系统画中画呈现，实际可用性受设备、系统和前台应用限制。  【手机与蓝牙遥控】 用另一部手机扫描二维码，在同一局域网内遥控提词和拍摄。也支持兼容的蓝牙遥控器，减少走近镜头操作的次数。  【鸽子台 Agent】 交代创作任务，让 Agent 按步骤推进，并",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 20,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7d/7f/fd/7d7ffdc4-8a8c-fa5b-8298-b8b3f5961f1f/06-iphone-_U7075_U611f_U6587_U6848_U6709_U5e8f_U6536_U7eb3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d8/b3/c1/d8b3c150-45dd-5305-cd90-f0ee0f5486b0/02-iphone-_U63d0_U8bcd_U62cd_U6444_U5f00_U53e3_U66f4_U4ece_U5bb9.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f9/d6/6f/f9d66f7c-7e73-5ebf-4969-5ada836af6f7/03-iphone-_U63d0_U8bcd_U9065_U63a7_U5c3d_U5728_U638c_U63e1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8c/ea/3d/8cea3d8e-bf3b-b6b0-2f65-36627acd341f/04-iphone-_U4ea4_U4ee3_U76ee_U6807_U6301_U7eed_U63a8_U8fdb.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/02/c3/0b/02c30ba2-e73a-a1b1-9eac-6fe3b3edac7a/01-iphone-_U591a_U79cd_U63d0_U8bcd_U4ece_U5bb9_U8868_U8fbe.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%B8%BD%E5%AD%90%E5%8F%B0-%E6%8F%90%E8%AF%8D%E5%99%A8-ai%E5%86%99%E4%BD%9C%E4%B8%8E%E5%B0%81%E9%9D%A2%E5%88%B6%E4%BD%9C/id6770465890?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6d/4e/0b/6d4e0b0f-3dad-dcde-f030-e55e17fe98d6/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "帅强 何",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 493,
    "slug": "chatai",
    "name": "ChatAI-聊天写作文案生成机器人&工作学习助手",
    "description": "与Chat AI进行对话，您将享受到与真人对话一样的互动体验。它能够理解您的问题，并通过强大的自然语言处理技术，给出详细的解答和建议。无论是学习、工作还是生活中的各种问题，Chat AI都能为您提供及时、热情的帮助。  除了解答疑惑，Chat AI还内置了丰富的中文场景优化的写作提示词库。不论您是在写作文章、撰写邮件，还是进行其他文字创作，Chat AI都能为您提供灵感和指导。它能够提供创意词汇、句式建议，甚至是整段文字的润色建议，让您的文字更加精彩、流畅。  具体来讲，Chat AI设置了以下写作场景： 工作：AI扩写，AI续写，写工作总结，申请书生成器，检讨书生成器，述职报告生成器，心得体",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 310,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/16/5a/87/165a8712-9957-6f6a-9087-92eab50d6ba6/6dd077d9-f5ba-42bf-b299-847e1f4f15c7__U4e2ds1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/7a/27/d9/7a27d967-c8a8-ec2e-d364-20e973fbfc7f/3da4eba8-bfa6-4627-b29f-099dc3b22a39__U4e2ds2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/0b/40/88/0b4088bb-250e-b38d-931b-4559ee06df9b/3ef17a4e-e3a8-461b-a011-9a6b83c7a67d__U4e2ds3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/f1/90/e1/f190e1d2-3da3-fa11-91a1-0286eca03242/65de7ffa-4f56-4987-98e3-b35d10aefff3__U4e2ds4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/14/b8/8b/14b88bd3-5dc8-7c8a-d3ed-eb0bf20e6cd5/8804ea87-88cd-46b7-b514-2b2993337eb9__U4e2ds5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/chatai-%E8%81%8A%E5%A4%A9%E5%86%99%E4%BD%9C%E6%96%87%E6%A1%88%E7%94%9F%E6%88%90%E6%9C%BA%E5%99%A8%E4%BA%BA-%E5%B7%A5%E4%BD%9C%E5%AD%A6%E4%B9%A0%E5%8A%A9%E6%89%8B/id6449243956?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/64/1e/bf/641ebf81-c581-415a-0c36-3ed43a0f3454/AppIcon-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "DY Design Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 494,
    "slug": "id6470614911",
    "name": "AI聊天-中文人工智能写作原创文案助手",
    "description": "AI聊天-中文版是一款强大的AI写作和创意助手，为您提供创意的可能性。是一项原创作品生成工具，具备高度智能的翻译、绘画、聊天和科技机器人功能，为用户创造了一个令人兴奋的智能创作体验。无论您是一名作家、翻译家、设计师还是只是想与机器人交谈，AI聊天都将成为您的得力助手。您可以依靠它生成文本，进行多语言翻译，绘制出令人惊艳的艺术作品，或者\t与机器人进行深入的智能对话。 内容创作：生成文章、故事、博客和广告文案，助您提高创作效率。 多语言翻译：快速准确地翻译文本，拓宽您的语言交流范围。 创意绘画：探索绘画艺术，创作惊艳的图像和插图。 有趣聊天：与AI机器人交流，让您的聊天充满乐趣和智慧。 AI聊天软",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 20222,
    "platform": "iPhone / iPad",
    "tags": [
      "AI聊天"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/51/48/b0/5148b096-b456-64cb-9eb6-4a505d4d0727/0d05aa65-f38a-463b-bf38-3034636da51b_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/05/e6/29/05e629fe-3a13-3dc9-c2fd-a6577e3592b0/a2e0bbc9-21bd-482d-8e3c-18c5d33062db_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/b2/7b/65/b27b6572-aafc-a07c-eed4-06eac4e6adfc/1c3a68a4-cbfd-461e-b5d1-6ba392d74f1e_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/e9/ca/20/e9ca20b3-58be-378d-f26f-eaff845af2ed/ae6f5cce-996c-487c-9774-623a3eb48331_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/3c/e6/c4/3ce6c4b8-de1e-dbfd-ba52-65b97b701d7a/c27690e6-79a2-40ee-af63-f69ecff28b45_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/ai%E8%81%8A%E5%A4%A9-%E4%B8%AD%E6%96%87%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%86%99%E4%BD%9C%E5%8E%9F%E5%88%9B%E6%96%87%E6%A1%88%E5%8A%A9%E6%89%8B/id6470614911?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/1e/7f/5f/1e7f5f91-ebcb-59df-2bab-1aed3361c695/AppIcon-0-0-1x_U007ephone-0-0-0-85-220.png/512x512bb.jpg",
    "developer": "维 王",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 495,
    "slug": "island-widgets",
    "name": "Island Widgets - 灵动岛&小组件",
    "description": "让灵动岛（实时活动）、桌面与锁屏小组件更实用、更个性化。  不用反复打开 App，即可查看网速、健康数据、倒计时、快递进度、待办、番茄钟、天气等常用信息，或从小组件快速启动 App、网页和快捷指令。  全程无广告。你可以免费体验精选功能；更多高级小组件、灵动岛玩法和个性化选项可通过会员解锁。具体可用功能会因设备、系统版本与 Apple 的刷新策略而有所不同。  【核心亮点】  - 灵动岛增强：数百种玩法，让你的灵动岛不再闲置。 - 免费体验：精选桌面小组件与灵动岛功能可免费使用，高级款式与功能可按需解锁。 - 独创的三种桌面小组件样式：全透明、液态玻璃、自定义颜色。 - 动态数据：在 Appl",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 985,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/33/78/60/33786019-7763-b14b-8598-848f115f6b92/1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/30/3e/8e/303e8e9d-9a54-31e4-c86f-89a9bc1418ef/2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7b/e4/ae/7be4aee7-f03b-2c5e-4d98-1329bcbcbb63/3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8b/ac/9d/8bac9df2-dba2-dec5-fb87-449322f7e5f5/4__U00281_U0029.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/28/5f/b8/285fb840-d4ca-f282-e7e6-7d3e4894e36d/5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/island-widgets-%E7%81%B5%E5%8A%A8%E5%B2%9B-%E5%B0%8F%E7%BB%84%E4%BB%B6/id6464542768?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/0f/17/cf/0f17cf2c-c90b-38d5-4e32-e4e2addac52f/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Tianjin Nankai Xuewei Technology Studio (Individually Owned Business)",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 496,
    "slug": "iwidget-2",
    "name": "iWidget - 一点小组件",
    "description": "iWidget（一点小组件）是一款桌面美化App，主要包含以下美化能力:  桌面小组件：时间小组件、日历小组件、模拟时钟、系统信息、健康运动 锁屏小组件：常见系统信息组件 透明小组件：小组件背景透明，让小组件与桌面壁纸融合更自然 Standby：小组件现在支持在iOS 17中的Standby模式 桌面壁纸：各种精美壁纸逐步更新中  更多的功能和能力正在不断迭代更新中...  现阶段完全免费，你可以选择订阅以下套餐来支持我们： 1、月度会员：订阅后每月自动续订，你可以随时取消，价格3元/月 2、年度会员：订阅后每年自动续订，可随时取消，价格28元/年 3、终生会员：一次性购买，购买后长久生效，价",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 4,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/7b/f7/09/7bf70939-5b08-7723-7d82-291165119cc7/86bad2cb-b675-47d2-a3d8-627bc5a18130_iPhone-14-0.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource122/v4/cf/b4/75/cfb475f0-1df9-d220-2bea-15bdbd595199/1d5d4228-7e27-4b4f-b8ca-8204dc81fc98_iPhone-14-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/a9/7e/b1/a97eb150-c1ef-3df0-9815-0feddc7f9014/4bac34c5-1b75-4ffc-8f14-97a7893b5834_iPhone-14-6.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource112/v4/27/86/b1/2786b191-d2aa-3d9d-abaf-c1470e4663d7/65cb9e55-9533-42f2-8517-710326b6d32a_iPhone-14-2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e7/26/bb/e726bbb7-674a-c455-32cb-dee69d6faa95/3ba560f6-f180-4894-ad40-edf2f87796a0_iPhone-14-5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/iwidget-%E4%B8%80%E7%82%B9%E5%B0%8F%E7%BB%84%E4%BB%B6/id6463234936?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/95/12/4c/95124c7c-f7a8-c39a-eb1f-a5343ed6d2e4/AppIcon-0-0-1x_U007ephone-0-0-85-220.png/512x512bb.jpg",
    "developer": "汉军 洪",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 497,
    "slug": "id1574611121",
    "name": "小组件盒子-Standby待机主题灵动岛手机壁纸",
    "description": "「小组件盒子」App 拥有上百种丰富的桌面小组件，能够为您提供多种实用的小工具，包括：系统信息、灵动岛、耳机弹窗、桌面语音、每日诗词、情绪电量、下班倒计时、敲木鱼、动态小风扇等等。除此之外，还有很多特色功能等你体验：  - 灵动岛功能：当您的设备充电、消息通知、播放音乐时，可以通过灵动岛的形式更好地提醒您。 - 充电动画：我们提供了多种有趣的充电动画，替换原有的系统充电效果，让您的充电过程更加有趣！  我们希望「小组件盒子」能够成为您的小助手，方便您在日常生活中使用。快来试试看吧！   【小组件盒子 App 会员服务说明】 1.会员包含几种订购类型 订阅周期：1个月、3个月、12个月 2.首次",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.9,
    "reviewCount": 2833,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e7/45/95/e7459508-c6e5-3728-e66e-6eca6baee2fd/bf6899eb-5f42-4ae6-bcfa-9f4611bcb3e1_iOS5.5__U603b_U89c8_ZH.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/47/29/b5/4729b52e-f793-7cfb-ae91-b6ab58ce73fd/95f847db-da31-4e88-98e3-5f68dc1fc17e_iOS5.5_Standby_ZH.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a2/92/5c/a2925c5c-1c73-c10f-4b9a-4a0a821e1d81/4c905816-87b1-4834-98f0-ca44b1950aab_iOS5.5__U97f3_U4e50_ZH.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6e/12/c0/6e12c0ea-61a9-a309-d64c-1c60543abec0/a465eaf2-3fe8-4f12-adf7-a87df4f5e3c6_iOS5.5_Standby_ZH-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/27/c7/5c/27c75c60-5f2a-61c2-0c13-762f70d174e1/0f671479-da1c-4e75-b9b4-381105965a7b_iOS5.5__U9501_U5c4f_ZH.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E7%BB%84%E4%BB%B6%E7%9B%92%E5%AD%90-standby%E5%BE%85%E6%9C%BA%E4%B8%BB%E9%A2%98%E7%81%B5%E5%8A%A8%E5%B2%9B%E6%89%8B%E6%9C%BA%E5%A3%81%E7%BA%B8/id1574611121?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c5/16/f8/c516f8b5-6d63-7955-e0f0-86f29d5a81d6/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Ningbo If Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 498,
    "slug": "id6478851662",
    "name": "悦目壁纸-表盘壁纸主题头像表情包社区",
    "description": "欢迎来到“悦目”—你的美图壁纸兴趣社区。本APP是一款壁纸类型的APP，基于手机应用的壁纸主题软件，它提供了丰富的壁纸素材和多种个性化主题功能，可以让用户自由选择自己喜欢的元素下载到自己的手机，来装扮自己的手机桌面。 【炫酷美图世界】：我们汇聚了全球数亿高清优质图片资源，构建了一个炫酷的美图世界。数千万用户的珍藏分享，每一张图都是精心挑选，每一种风格都是独特存在。在这个美图世界中，你可以尽情探索，随时发现让你惊艳的美。 【丰富图片品类】：我们为你收集了壁纸、头像、表情包、动漫、爱豆、摄影时尚、手工、艺术、插画绘画等各类风格的亿万高清美图。无论你是寻找个性化的壁纸、表情包，还是欣赏艺术插画，甚至",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 181,
    "platform": "iPhone / iPad",
    "tags": [
      "悦目壁纸"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bd/ee/e6/bdeee655-e54b-000d-1d38-5565a4401ece/screenshot_1758689312__U526f_U672c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/61/92/79/619279e0-b079-5bec-6cb0-a5db39b3a57e/screenshot_1758690731__U526f_U672c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/df/4b/90/df4b9037-d150-49ac-6410-604cecb60b79/screenshot_1758690751__U526f_U672c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a2/f3/ab/a2f3ab88-0eda-8e69-3781-605c5eed3a07/screenshot_1758690753__U526f_U672c.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d6/bd/6c/d6bd6cb2-e5f7-3905-9f99-f2c198f74c34/screenshot_1758690755__U526f_U672c.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%82%A6%E7%9B%AE%E5%A3%81%E7%BA%B8-%E8%A1%A8%E7%9B%98%E5%A3%81%E7%BA%B8%E4%B8%BB%E9%A2%98%E5%A4%B4%E5%83%8F%E8%A1%A8%E6%83%85%E5%8C%85%E7%A4%BE%E5%8C%BA/id6478851662?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9c/34/f7/9c34f7c5-a22a-420e-b87b-6cda13cecf9d/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Zhengzhou Chuangku Information Technology Service Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 499,
    "slug": "id749046891",
    "name": "我的壁纸库HD-高清主题&手机壁纸",
    "description": "用独特主题和壁纸装点您的手机屏幕！利用您的设备展现自我，获得乐趣和灵感！  大量内容供您欣赏： · 完美像素的壁纸，达到Retina分辨率和标准分辨率 · 12 种类别精美图像：抽象、动物、自然、名作、极简、卡通、城市、3D、科幻、假日与禅 · 利用酷炫的主题帮助您的主屏幕和锁定屏幕创建时尚和谐的外观 · 易于浏览：可勾选“新”选项卡浏览新推出的内容，或在“热门”选项卡中查看热门内容 · 预览功能：只需点击屏幕即可弹出图标，查看完整的外观 · 为 iPad 提供横向和纵向图片  在 Apple Watch 上可用！查看和您的 iPhone 外观相配的壁纸或者选择专门为您的表盘制作的壁纸！  精",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 16317,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/c6/04/cc/c604cc6b-07b2-0d60-62bf-b5b289829e6e/pr_source.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/2f/69/d7/2f69d737-2047-540a-119f-dd5339d0a060/mzl.hefekppb.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/d0/f9/05/d0f905e9-f414-5c02-1877-a5877b7f88bc/mzl.ltloosrf.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/8f/69/82/8f69823a-a0bc-bb86-0058-f38ac8843df8/mzl.ldrttfow.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/ef/d9/77/efd977e5-03df-1597-24b0-c719da78bb31/pr_source.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%91%E7%9A%84%E5%A3%81%E7%BA%B8%E5%BA%93hd-%E9%AB%98%E6%B8%85%E4%B8%BB%E9%A2%98-%E6%89%8B%E6%9C%BA%E5%A3%81%E7%BA%B8/id749046891?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c1/f5/bf/c1f5bf46-32a8-4056-4c21-42792ab89223/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Mosaic S.r.l.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 500,
    "slug": "mico",
    "name": "Mico米克锁屏- 万能桌面小组件&壁纸主题图标",
    "description": "Mico — 你的主屏幕个性化应用，专为 iOS 27 全面优化！  [打造专属主屏幕] 使用动画艺术图、3D 深度效果壁纸、液态玻璃主题、可自定义小组件等功能，打造彰显个人风格的主屏幕。  [iOS 27 深度效果壁纸与液态玻璃主题] 深度效果壁纸采用智能分层技术，融合时间、图标与壁纸元素，营造生动的立体景深效果。 液态玻璃主题融合光线、通透质感与流动纹理，带来焕然一新的视觉体验。 4×6 超大尺寸小组件，为照片、电池信息、健康数据、情侣小组件等内容提供更大展示空间。  [支持折叠设备与 iPad] Mico 针对折叠设备与 iPad 完成优化。在不同屏幕尺寸、屏幕方向、显示模式下均可获得自",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 14966,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/eb/3d/4b/eb3d4b30-d7b5-3daa-80a2-77b0327c8805/1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/98/2a/23/982a2346-d829-ca85-51c5-05bfac5063ea/2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b4/aa/64/b4aa645a-db87-855d-6999-eb6151b1080c/3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fc/24/83/fc248393-7300-8a42-0ddc-a04335604a1e/4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b9/7c/c9/b97cc962-d989-e42e-aed4-1e69ddf4fbb1/5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/mico%E7%B1%B3%E5%85%8B%E9%94%81%E5%B1%8F-%E4%B8%87%E8%83%BD%E6%A1%8C%E9%9D%A2%E5%B0%8F%E7%BB%84%E4%BB%B6-%E5%A3%81%E7%BA%B8%E4%B8%BB%E9%A2%98%E5%9B%BE%E6%A0%87/id1640653011?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6c/da/15/6cda1523-3939-912d-46fd-f25677b849fe/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Unbing International Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 501,
    "slug": "id1462738233",
    "name": "口袋壁纸-海量高清动态桌面主题壁纸",
    "description": "【原壁纸11，支持账号同步登陆】  「海量图库」免费高清优质图片，专为大屏打造，完美适配  「美图细致分类」每日200+高清壁纸头像更新，精美主题随意换； 21+主题分类，1000 +标签归类快速定位你的喜欢偏好  「智能搜索推荐」智能搜索壁纸，头像，表情包，贴心区分动态图，静态图，专辑条件筛选，轻松搜索你的最爱  「原创设计入驻」专业插画师，原画师，设计师，摄影师，品牌IP入驻平台，尊享为你设计壁纸头像特权  「产品体验升级」左右划屏快速切换预览，享受全屏无死角视觉盛宴，宽屏壁纸专为iPhone，iPad量身打造  「个人图集功能」用户可以通过创建图集将自己喜欢的图片进行归类，也可以通过查看",
    "category": "Book",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 105508,
    "platform": "iPhone / iPad",
    "tags": [
      "口袋壁纸"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/81/ff/d1/81ffd1b5-2980-8871-c890-0551c5321927/97b70ca3-2661-4b5f-be78-72ebc3298162__U6bcf_U65e5_U66f4_U65b0.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5c/26/fe/5c26fe0e-6953-30bd-c159-4f2f74fcecbd/415d6326-2e2c-4c76-b4e6-2b6c67143a10__U6d77_U91cf_U56fe_U5e93.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/51/af/8f51af73-904c-5636-9b6f-b8874254b129/c272a4c9-7e61-4263-8a8c-290285e5816f__U5b8c_U7f8e_U9002_U914d-2208.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e1/7c/27/e17c274e-88bf-895b-550f-a82286165939/6173a4b8-7287-41d0-add1-dabcd212ffed__U52a8_U6001_U58c1_U7eb8.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c9/39/80/c939806f-6006-1ea0-f1b0-5939dc825d25/5de92a5b-a867-418e-975c-5b1761ce3e1b__U5206_U7c7b_U7b5b_U9009.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8F%A3%E8%A2%8B%E5%A3%81%E7%BA%B8-%E6%B5%B7%E9%87%8F%E9%AB%98%E6%B8%85%E5%8A%A8%E6%80%81%E6%A1%8C%E9%9D%A2%E4%B8%BB%E9%A2%98%E5%A3%81%E7%BA%B8/id1462738233?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0d/b7/02/0db7029f-b9bc-c5e5-6af8-8953a92f10e0/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "NORTHLAKE CHARLOTTE APP INC",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 502,
    "slug": "id6761506530",
    "name": "抽卡求生：荒岛",
    "description": "开局有点慌，直接传送到荒岛......在这里你得依靠自己的特长持续找到生存资源以及栖息之地，既要头脑发达也要四肢不拖后腿，而恶劣的生存环境会一致维持着这片荒岛的危险性，除非你在哪一天能成为它的主人......",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.6,
    "reviewCount": 160,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2e/31/62/2e3162bc-7ecb-2a46-3f82-fd91f927f7d9/1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fc/c0/ad/fcc0ade7-49ef-8552-6787-6eae9291cf0b/2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/3a/58/94/3a58942a-6883-38de-eeff-b658bae5d954/3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f8/27/c9/f827c9b6-c686-7019-08a0-5a32e5ce2900/4.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ae/f1/a0/aef1a0bc-ec2a-effd-57fa-7373dd1c6262/5.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8A%BD%E5%8D%A1%E6%B1%82%E7%94%9F-%E8%8D%92%E5%B2%9B/id6761506530?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/77/5a/8b/775a8ba1-48c7-d203-1443-41813d464e1f/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "玉梅 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 503,
    "slug": "cindy-ai",
    "name": "Cindy - 全能 AI 助手",
    "description": "想到，就能做到。  Cindy 是心动打造的全能 AI 助理——她在你的电脑上工作，能操作文件、浏览器和各种软件，替你真正完成工作，而不只是给你答案。Cindy 手机版是她的随身指挥台：人不在电脑前，工作照样推进。  【随时掌控进度】 电脑上正在进行的每个任务，手机上实时同步。她在干什么、干到哪一步、花了多少，一目了然。  【随手派出新活】 通勤路上想到的事，打字或按住说话，直接交给她。任务立刻在你的电脑上跑起来，结果回到手机。  【关键操作，你来拍板】 拿不准的事她会停下来问你：删除文件、对外发送、执行计划——手机上看清楚，点一下批准或驳回。  【结果随身可查】 她产出的文档、表格、代码、图",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 57,
    "platform": "iPhone / iPad",
    "tags": [
      "全能",
      "AI",
      "助手"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8f/e7/24/8fe7244d-a672-5c28-7d8e-89e981aa4cc5/iPhone_CN_1.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2a/fc/07/2afc075b-d886-8d03-1a7a-3fff8096c0c8/iPhone_CN_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ef/95/f4/ef95f4ed-eec4-9dc4-a2fb-aab2bbd1129f/iPhone_CN_3.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b5/a8/73/b5a873eb-2eaf-0f76-ae4b-c4787166fbbf/iPhone_CN_4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a5/2a/f7/a52af714-b60d-745f-49bf-5bc8fab1a22f/iPhone_CN_5.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/cindy-%E5%85%A8%E8%83%BD-ai-%E5%8A%A9%E6%89%8B/id6788711632?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/13/3d/28/133d28c8-0720-9ea6-d02f-cfea9a2b0ebc/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "X.D. Network Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 504,
    "slug": "berrybelts",
    "name": "Berrybelts: 工厂自动化",
    "description": "搭建生产线，触发连锁反应，赶在液体流到之前铺好管道。三种模式，三种挑战。  浆果工厂 铺设传送带网络，利用机器切割、旋转、涂色和组合物品。交付订单以解锁新建筑和升级，再借助蓝图按自己的节奏扩建工厂。  奇巧装置工厂 摆放斜坡、球和其他机械零件，启动装置，观察连锁反应。调整零件的位置，直到达成关卡目标。  管道工厂 在液体追上来之前，按顺序放置管段。保持液体流动，封住或接通每条支路即可过关。",
    "category": "Games",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.8,
    "reviewCount": 10,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/55/0e/2e/550e2eef-4085-e153-cc2c-f5ed51a464b5/Screenshot_iPhone_16_Pro_11-07-2026_at_1.23.17_U202fPM.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/03/84/5d/03845d93-5775-b402-4b38-36d4fe732643/Screenshot_iPhone_18_Pro_11-28-2026_at_10.02.27_U202fAM.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/57/ea/82/57ea82f6-8a56-4211-8d8d-f27abb4623d3/Screenshot_iPhone_18_Pro_11-28-2026_at_10.03.25_U202fAM.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/berrybelts-%E5%B7%A5%E5%8E%82%E8%87%AA%E5%8A%A8%E5%8C%96/id6780234785?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/72/9a/50/729a50dc-596e-3a3f-1562-20511230ae4b/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "developer": "Jianfeng Wu",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 505,
    "slug": "id6745929253",
    "name": "连点器·自动点击器：网页连点",
    "description": "连点器·自动点击器会按你设定的顺序，在网站和网页游戏上自动点击，最快每秒 50 次。  在 App 内打开网站，在需要点击的位置放置带编号的点击点，然后轻点开始。实时计数显示每一次点击，大大的停止按钮随时结束。  功能 - 在网页任意位置拖放编号点击点 - 点击与向上、向下滑动步骤自由组合 - 点击间隔可设为 20 毫秒到 1 分钟 - 一直运行直到停止，或按轮数、按设定时间自动停止 - 模拟真人节奏：间隔和位置随机微调 - 保存脚本，一键重放任何操作流程 - 内置浏览器，支持返回、刷新和网址搜索  点得准 点击可以到达内嵌框架和网页组件中的按钮，每次按下都会保持足够时间，让 Canvas 和",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "连点器"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6f/3c/ce/6f3ccebf-22af-3ca4-7827-5a574431ac25/1-running.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9b/cb/7c/9bcb7c08-4754-de85-7f52-f817f7f45b74/2-browser.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/08/93/5d/08935d9b-b230-aac1-5f2a-0576111bebca/3-editor.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6b/14/9a/6b149aaf-2871-23c2-cda4-9048482098c4/4-settings.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c3/82/4f/c3824f73-dee6-557d-6ca6-f25683a7be53/5-home.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BF%9E%E7%82%B9%E5%99%A8-%E8%87%AA%E5%8A%A8%E7%82%B9%E5%87%BB%E5%99%A8-%E7%BD%91%E9%A1%B5%E8%BF%9E%E7%82%B9/id6745929253?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5a/fb/1b/5afb1b87-86be-7aa8-83ea-01ccb04277bf/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
    "developer": "Paulius Petrusauskas",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 506,
    "slug": "id1642306791",
    "name": "UU远程-流畅可靠，就是好用！",
    "description": "UU远程是一款流畅、可靠、好用、安全的专业远程控制软件，全面支持手机、平板、Mac、PC、TV等跨设备远控电脑，满足远程办公、远程AI、远程游戏、远程协助等多元需求。  跨设备远程软件，首选流畅好用的UU远程 低延迟稳定连接：毫秒级响应，远程操作精准跟手，带来如同操作本地设备般的顺畅体验。 4K 144 帧画质：无论设计制图还是高帧游戏，精准还原屏幕每一处细节，尽享高清视觉。 安全权威认证：端对端加密保护，ISO27001、ISO27701 双安全认证。 自研实力保障：依托网易 29 年自研技术，远控稳定可靠、值得信赖。  办公、游戏、运维，全场景远程控制解决方案 场景一：远程办公 —— 随时",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 35016,
    "platform": "iPhone / iPad",
    "tags": [
      "UU远程"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bb/9c/1b/bb9c1bdb-3fab-5c34-e301-f22604948163/01_414_U00d7736@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5d/9f/62/5d9f6296-a621-9613-ab18-e0be00b457e0/02_414_U00d7736@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a2/89/09/a2890959-5f47-d693-9647-77c9690a67b5/03_414_U00d7736@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/1b/db/a01bdbf6-f1b3-dd8b-53b4-109f25600b1c/04_414_U00d7736@3x.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f2/12/ae/f212ae3e-6ac0-854b-f80f-ea4bb845c37e/05_414_U00d7736@3x.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/uu%E8%BF%9C%E7%A8%8B-%E6%B5%81%E7%95%85%E5%8F%AF%E9%9D%A0-%E5%B0%B1%E6%98%AF%E5%A5%BD%E7%94%A8/id1642306791?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cb/94/5a/cb945a79-5f80-53ee-5380-0ffe3567106f/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou NetEase Computer System Co.Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 507,
    "slug": "id6450255324",
    "name": "向日葵私有化",
    "description": "向日葵远程控制私有化版是一款支持移动设备、Windows、Mac、Linux等跨系统跨设备间相互远程控制的软件，是有远程管理、远程协助、远程设备维护、远程培训、远程办公、移动办公等需求的IT运维、售后/技术支持、游戏玩家、设计师、自由职业与商务人士的不二选择。通过使用向日葵，可随时随地控制与监控异地电脑PC、手机、平板、自助终端、工控机床等工业设备，无人值守即可实现远程高危作业，执行远程开机、远程文件、游戏等等。更多精彩功能，等你来发现！  -----主要功能----------  1.私有化部署：用户可将系统部署在企业自由服务器或指定的云服务器中，使得用户信息、文件等数据完全处于可控的范围。",
    "category": "Business",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/b6/72/f0/b672f0ac-8b0a-9c87-4003-5958aa320816/03fcadb9-4f8b-4d49-95eb-e50708e109a7_00_U00281242x2208_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/4f/47/71/4f47712f-d7ac-5d21-c4e5-a30f2d5d608b/01fc4006-782d-4030-abc6-8ce529fa089f_01_U00281242x2208_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/23/cb/bf/23cbbfe6-ab5b-9c22-d69a-09d7003a8f90/72fb432b-670a-44f9-b666-c372b3dcd1f6_02_U00281242x2208_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/74/26/19/742619ff-8ccb-1567-2469-f8dae56c3af5/dffb3f81-0325-4d09-b591-9e3355c70c07_04_U00281242x2208_U0029.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/1a/17/d8/1a17d81c-15b1-9d11-a8b4-d18bc5bf9904/7f8a409f-968e-4580-a34a-68c104b9dc7d_05_U00281242x2208_U0029.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%90%91%E6%97%A5%E8%91%B5%E7%A7%81%E6%9C%89%E5%8C%96/id6450255324?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/11/e0/7a/11e07a8e-570d-66c4-b223-a592947ffd41/AppIcon-0-0-1x_U007emarketing-0-11-0-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai best oray information s&t co.,ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 508,
    "slug": "id1549637218",
    "name": "智能物联-远程控制",
    "description": "智能物联app 是一款主要与设备、智能家居进行远程控制的应用平台。 主要功能如何：   1、通过手机注册新用户。 2、通过局域网扫描绑定智能家电设备。 3、远程控制智能设备的开关及功能。 4、通过APP远程预约定时设置设备相应功能。 5、通过APP远程控制智能设备的安全断电模式。",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 5,
    "reviewCount": 1,
    "platform": "iPhone / iPad",
    "tags": [
      "智能物联",
      "远程控制"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/ff/ee/c6/ffeec6a5-a1a8-ed94-b6dd-12f445cb349a/43348f96-e49e-4008-b286-3fefe7a4b670_Simulator_Screen_Shot_-_iPhone_6s_Plus_-_2021-01-19_at_16.42.49.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource124/v4/13/c0/31/13c031db-fb80-64f5-5eb5-dfee9c67d12e/c07ccf17-72d8-4830-bfa2-b3c25e9ff62b_Simulator_Screen_Shot_-_iPhone_6s_Plus_-_2021-01-19_at_16.38.40.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource114/v4/39/a4/9d/39a49ddb-0a72-adcf-4e76-e9a630e949c9/5d22cf56-ebff-4209-b61e-d1d72d501506_Simulator_Screen_Shot_-_iPhone_6s_Plus_-_2021-01-19_at_16.38.56.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%99%BA%E8%83%BD%E7%89%A9%E8%81%94-%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6/id1549637218?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/38/a9/43/38a943b1-81e2-3adb-906f-1b9d343bdefa/AppIcon-0-0-1x_U007emarketing-0-0-0-10-0-85-220.png/512x512bb.jpg",
    "developer": "Guangzhou Lanmei Computer Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 509,
    "slug": "id1055593695",
    "name": "轻松抠图: p图修图美图.图片合成神器",
    "description": "最方便的抠图P图神器！ 使用Photo Cutout，数秒抠出需要的任意物体，精细到发丝和毛发。可以导出透明PNG或者从数百万背景图中选择。 可以批量抠图并存储。可以随意选择删除照片上不想要的物体。可以使用高级功能进行图层编辑，支持笔刷，文字，形状等各种图像编辑工具。 支持一键抠出人物、动物、植物、工业产品、随身物品，精细到物体的绒毛和棱角！ 支持一键制作证件照，完全免费制作！ 支持一键更换照片天空，将阴天变成晴天，白天变成星空，数千种天空可供选择!  7 种抠图工具 同时提供智能选择工具和人工选择工具，智能画笔，刷子，智能套索，形状等，总共多达7种。 几次点击就可完成抠图任务。  40多种滤",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 54687,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/8f/03/2d8f03ac-7157-7ae0-59ff-163f009f6875/273f7b67-a365-4c8c-ba24-6df239047b9c_l1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b0/95/14/b0951481-58b3-0806-ee19-be13cd2c3dcf/53c9b7ad-033b-43d4-ac94-52308420e908_l2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/73/fe/1d/73fe1d9c-44ee-f3c6-e563-8b81a33dbe75/5a585695-0d29-4981-9084-9854490136a6_l3.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%BD%BB%E6%9D%BE%E6%8A%A0%E5%9B%BE-p%E5%9B%BE%E4%BF%AE%E5%9B%BE%E7%BE%8E%E5%9B%BE-%E5%9B%BE%E7%89%87%E5%90%88%E6%88%90%E7%A5%9E%E5%99%A8/id1055593695?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/96/0c/11/960c112b-40a2-5608-6cea-0b395e48cc72/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.jpeg/512x512bb.jpg",
    "developer": "丽譞 牛",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 510,
    "slug": "id6771667654",
    "name": "页问 Tabbit",
    "description": "页问是一款将 AI 助手与极简浏览器融为一体的智能应用。你可以随时与 AI 对话，从多款主流模型中选择更适合当前问题的模型，也可以直接围绕正在查看的网页提问。对话、浏览、理解和处理信息，都能在一个应用中轻松完成。  1、遇到疑问时，可以帮助你解释概念、梳理思路、总结内容和获取灵感。支持快速模式与思考模式：简单问题快速回答，复杂问题深入分析，让不同任务都能获得合适的处理方式。 2、浏览网页时，无需反复复制和粘贴内容。Tabbit 可以结合当前网页进行问答，帮助你总结重点、解释难懂内容、提取关键信息，让长文章和复杂页面更容易理解。 3、支持上传图片和文档附件，可以围绕文件内容继续提问、分析和总结；",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 483,
    "platform": "iPhone / iPad",
    "tags": [
      "页问"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/07/a8/37/07a83799-8621-d412-5554-e2d95abd8ac3/IOS2-_U7f8e_U56e2_U4f18_U60e0_U5238.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0e/0d/b4/0e0db428-d3f9-1dc7-f7f7-87e6c605570d/IOS1-_U591a_U6a21_U578b_U9009_U62e9.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/bc/e2/20bce202-01a8-eb54-8b63-c771b1d2833c/IOS3-AI_U5bf9_U8bdd.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/ce/15/73ce153a-2dd0-0862-d8af-094cd2bfbee1/IOS5-_U7f51_U9875AI_U5bf9_U8bdd.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2b/c3/1f/2bc31ffb-a5d3-cc46-0b93-08eda7001c67/IOS4-_U6781_U7b80_U6d4f_U89c8_U5668.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E9%A1%B5%E9%97%AE-tabbit/id6771667654?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/28/d2/e5/28d2e598-714f-73ee-7f41-18bbcf3c9313/TabbitOrangeIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Beijing KuXun Interactive Technology Company Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 511,
    "slug": "id1435159279",
    "name": "效率控 - 聚合工作与生活中的实用工具",
    "description": "/ App Store 官方多次精选推荐，入选 2019 本土优秀 App /  30+ 工作与生活中用得上的小工具，持续更新中——比起追求功能数量，我们更关注它是否实用、常用、好用。  ◎ 图片与截图处理 · 视频转实况图 · 去除图片信息 · 缩小图片尺寸 · 图片打码 · 图片加水印 · 拼长图 · 切分长图 · 网页长截图 · 带壳截图  ◎ 文档处理 · 文档扫描 · PDF加水印  ◎ 素材与创意 · 精美图片 · 配色方案 · 照片变贴纸 · 表情包制作  ◎ 时间展示与提醒 · 纪念日提醒 · 番茄钟 · 全屏时钟 · 习惯打卡  ◎ 换算与统计 · 汇率换算 · 人民币大小写",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 4318,
    "platform": "iPhone / iPad / Mac",
    "tags": [
      "效率",
      "工具",
      "生产力",
      "效率控"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/fb/75/04/fb7504f1-c0f2-96aa-a572-1ef202ca0a18/iPhone_XR_U5e38_U7528_U5907_U4efd_5.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/62/f4/ca/62f4ca4b-d38e-2e7e-8e0a-38d5a95c0b2e/iPhone_XR_U5e38_U7528_U5907_U4efd_4.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/f5/cf/73f5cf0a-f109-18c8-83ea-3ae8f82a2c15/iPhone_XR_U5e38_U7528_U5907_U4efd_17.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/06/64/ab/0664abcd-2522-db45-0540-b0737f6ef0d0/iPhone_XR_U5e38_U7528_U5907_U4efd_6.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/46/aa/7c/46aa7cfe-daf9-31ec-842d-ca66b150d522/iPhone_XR_U5e38_U7528_U5907_U4efd_7.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%95%88%E7%8E%87%E6%8E%A7-%E8%81%9A%E5%90%88%E5%B7%A5%E4%BD%9C%E4%B8%8E%E7%94%9F%E6%B4%BB%E4%B8%AD%E7%9A%84%E5%AE%9E%E7%94%A8%E5%B7%A5%E5%85%B7/id1435159279?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3c/9e/ba/3c9eba1f-7733-a925-e2f0-31d9201db217/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "Hangzhou Youxiangfa Network Technology Co.,Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 512,
    "slug": "picnic-ai",
    "name": "PICNIC：AI修图·天空滤镜·照片拼图",
    "description": "PICNIC是一款AI照片编辑和天空滤镜相机应用。 让照片中不够完美的瞬间变得更美好。  使用AI天空滤镜，自然调整天空的光线、色彩与氛围。 一键让旅行照和风景照更加清晰动人。  从画质增强到人脸模糊，一款应用即可完成。 清晰留住珍贵瞬间，并在分享照片前轻松保护隐私。  选择照片和视频，将它们轻松放入网格模板。 快速制作Instagram动态、轮播和快拍内容。 还可以使用AI制作专属贴纸，自由装饰你的作品。 使用PICNIC STUDIO，让编辑更简单，让风格更独特。  -  [NEW! PICNIC STUDIO]  不知道下一条社交媒体内容该怎么做？ 使用PICNIC STUDIO的网格帖",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 4809,
    "platform": "iPhone / iPad",
    "tags": [
      "天空滤镜",
      "照片拼图"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/74/36/95/743695c8-0af1-31a7-e266-2fab17085dec/iphone_01.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d4/83/81/d48381d3-0592-8d85-76b9-59f9ba79b629/iOS_04__U00282_U0029.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ca/68/67/ca6867bd-87b1-80ce-61a1-9701b34635f6/iOS_02.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/80/8a/c6/808ac691-99ec-7a68-635d-163311db4e75/iphone_03.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/88/5d/7f/885d7ff4-7603-57e9-6a09-8a94420ddba6/iOS_04.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/picnic-ai%E4%BF%AE%E5%9B%BE-%E5%A4%A9%E7%A9%BA%E6%BB%A4%E9%95%9C-%E7%85%A7%E7%89%87%E6%8B%BC%E5%9B%BE/id1236058595?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c4/4e/8f/c44e8f2b-1cde-cc73-0f65-98c166f1d14e/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "ESTsoft corp.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 513,
    "slug": "proknockout-p",
    "name": "ProKnockOut抠图p图修图神器",
    "description": "ProKnockOut 是一款 AI 智能修图与抠图工具，专注于图片去背景、人物与商品抠图、物体消除和创意图片编辑。  无需复杂操作，几步即可制作干净、自然、专业的图片。  智能去背景 • 一键去除图片背景 • 快速抠出人物、商品、动物和物体 • 精细处理头发、毛发和图片边缘 • 制作透明 PNG 图片 • 使用自己的照片更换背景  抠图与图片合成 • 精准抠图和裁剪 • 套索、橡皮擦等多种选择工具 • 使用图层合成多张图片 • 制作自然流畅的图片合成效果 • 轻松调整和融合图片  AI 智能修图 • AI 图片编辑 • AI 创意效果 • AI 图片生成 • AI Expand 图片扩展 •",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 655262,
    "platform": "iPhone / iPad / Mac",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3f/0a/24/3f0a2453-f4a0-3828-02d5-56a0875a9037/1242_2208-1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bb/f7/af/bbf7afab-072b-d44d-c577-b325f3eb4a88/1242_2208-2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5c/82/a6/5c82a612-cdf1-6822-f7bb-fdf36381f3ef/1242_2208-3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bb/12/f2/bb12f23c-2e65-0f18-434f-b35ade96511e/1242_2208-4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/31/41/81/31418110-789b-83bd-0cc2-99de24a41751/1242_2208-5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/proknockout%E6%8A%A0%E5%9B%BEp%E5%9B%BE%E4%BF%AE%E5%9B%BE%E7%A5%9E%E5%99%A8/id944665061?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f4/85/6e/f4856e15-6d3b-6ef5-e6a7-017ae8bef7f3/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "RETOUCH AI PTE. LTD.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 514,
    "slug": "id1509846419",
    "name": "可可修图",
    "description": "可可修图 为照片增添复古记忆   【主要功能】  复古贴纸：1000+精选复古童趣贴纸  质感滤镜：每月上新流行质感滤镜  本地添加：添加本地贴纸，更多想象力  基础调节：满足细致调节的小心思  记忆存储：将复古记忆留在可可   复古/童趣/独特/记忆  感谢使用可可修图 如遇使用问题，可联系反馈 QQ:2061531363  --------------------------------  关于订阅制会员的说明  订阅选项：  • 连续包月会员 – 6元/每月 • 连续包年会员，含七天免费试用 – 30元/每年 关于试用期结束和更新订阅内容：  此价格仅适用于中国大陆用户。价格在其他国家可",
    "category": "Photo & Video",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 13202,
    "platform": "iPhone / iPad",
    "tags": [
      "可可修图"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/18/63/2f/18632f84-bc81-f9ec-7af3-29e95c01e3cf/1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/32/01/c0/3201c038-acb9-8f53-90b5-48d0508a1944/2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/66/4e/f6/664ef63e-55a4-0c93-e64a-45a71966722b/3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ab/82/7f/ab827fd0-3371-4f2d-1272-d8e94f16e070/4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fd/5f/cb/fd5fcb48-e094-ffc1-4e04-c332e1a10fbd/5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8F%AF%E5%8F%AF%E4%BF%AE%E5%9B%BE/id1509846419?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5c/61/1c/5c611c37-bbe6-7bfb-865f-e98b5f3a608d/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "developer": "海妮 黄",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 515,
    "slug": "8bit-pixel-art",
    "name": "8bit像素画家 - Pixel Art",
    "description": "8bit像素画家是一款适合初学者的 iPhone 和 iPad 像素画应用。你可以在空白画布上自由绘画，也可以导入照片，自动将其转换成像素画。  去掉照片背景，只留下人物或宠物，就能制作个性化的社交平台头像。还可以将作品导出为透明背景的 PNG 图片，用作游戏角色或精灵素材。  你也可以设计拼豆、十字绣和编织图案。在 iPad 上，你可以用 Apple Pencil 画画，用手指缩放和移动画布。  照片转像素画 无论是竖图还是横图，只要将照片缩小到裁剪框内，就能导入完整的画面。图片周围的空白区域会保持透明。 如果只想保留主体，可以缩小选取范围后重新抠图，也可以撤销上一次抠图操作。  画布尺寸 ",
    "category": "Entertainment",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 24063,
    "platform": "iPhone / iPad",
    "tags": [
      "Art"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ff/28/67/ff286705-0f09-d42b-8395-60aba2aca78c/ss01_HANS@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/12/01/ae/1201ae54-347e-8711-49b6-1ecea8c66e11/ss02_HANS@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/eb/cd/82/ebcd8206-c081-cd9d-7569-d0847d97f11c/ss03_HANS@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e0/ac/f2/e0acf21b-567e-5528-461a-5ef539646488/ss04_HANS@3x.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/08/50/7b/08507bb8-d5b6-a01d-b0d5-7fe890abfa7b/ss04_HANS@3x.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/8bit%E5%83%8F%E7%B4%A0%E7%94%BB%E5%AE%B6-pixel-art/id894301273?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cd/20/36/cd2036c2-06be-c1c4-7179-d02fc6350168/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "Takayuki Miyagawa",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 516,
    "slug": "id1614138871",
    "name": "画画宝-绘图绘画软件写字板",
    "description": "画画宝是一款绘画填色涂鸦软件 主要功能模块： 1、自由画板 可以在画图板上自由创作，自定义画板背景图片等功能 2、填色画板 自由选择你喜爱的颜色填充颜色，200种颜色供您选择 3、形状画板 可以选择圆形、椭圆、矩形等形状绘制图形",
    "category": "Utilities",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.3,
    "reviewCount": 3,
    "platform": "iPhone / iPad",
    "tags": [
      "画画宝"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/fb/7d/00/fb7d003f-61ed-2e71-fae3-5b18286b9dff/1b76fea6-655f-4163-a49c-81c52c88f628__U81ea_U7531_U753b_U677f.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/cc/d4/c1/ccd4c1ab-9acd-f313-65a8-74e4816d7e20/fe518352-5859-4127-841d-e3d5a1730638__U586b_U8272_U753b_U677f.png/406x228bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/7b/06/d7/7b06d7f1-137e-65eb-3e7c-da99cbe624e0/5f338000-c8fe-45fd-816f-e4376e7d9716__U5f62_U72b6_U753b_U677f.png/406x228bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%BB%E7%94%BB%E5%AE%9D-%E7%BB%98%E5%9B%BE%E7%BB%98%E7%94%BB%E8%BD%AF%E4%BB%B6%E5%86%99%E5%AD%97%E6%9D%BF/id1614138871?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/e6/6e/15/e66e15f7-ed42-60a9-886a-b51b1327731e/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "静 李",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 517,
    "slug": "id6670378649",
    "name": "灵动壁纸 - 动态壁纸&智能绘画",
    "description": "灵动壁纸 — 动态壁纸与图片滤镜特效App  【动态壁纸、静态壁纸】 内置海量高清动态壁纸和静态壁纸，超多分类，总有一张你喜欢。换个壁纸，换个心情。无论是炫酷的动态效果，还是精美的静态画面，都能让你的手机焕发新的活力。  【图片滤镜特效】 独特的图片滤镜特效，一张照片就能轻松制作。无论是流行粘土特效、日漫风格，还是搞怪创意的玩法，都能轻松拯救废片，让你在朋友圈中独树一帜，成为焦点。  【智能绘画】 尽情发散您的创意和想法，10 秒就能作画。没有想法也没有关系，海量内容精彩呈现，一键就能做同款。创意大作即刻生成。 新手友好，简单的文字也能生成超绝效果，原生中文模型，图文识别更准确，图片美感大升级",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 3117,
    "platform": "iPhone / iPad",
    "tags": [
      "灵动壁纸"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e9/7d/e5/e97de5fe-e4a0-ca78-0dc6-91413570ffd1/Frame_10985.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/4b/75/fe/4b75fe6c-8705-8e22-8163-8e8359e9b42a/Frame_10986.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/75/d5/51/75d55160-f0f9-4cea-3b06-cd276f190710/Frame_10988.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/45/5f/b0/455fb038-210d-e00b-f3ea-507cfe31f086/Frame_10989.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/73/2f/6c/732f6cfe-6ceb-c52a-ceb3-1f22e13617d8/Frame_10990.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%81%B5%E5%8A%A8%E5%A3%81%E7%BA%B8-%E5%8A%A8%E6%80%81%E5%A3%81%E7%BA%B8-%E6%99%BA%E8%83%BD%E7%BB%98%E7%94%BB/id6670378649?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b5/2f/91/b52f9160-0ed7-4c61-a716-4cd417048786/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "AI INNOVATION TECHNOLOGY LIMITED",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 518,
    "slug": "artstudio-pro",
    "name": "Artstudio Pro - 艺术绘画大师",
    "description": "Artstudio Pro，是支持iOS和macOS的最强大的绘图和照片编辑应用程序。我们著名的ArtStudio应用程序的后续版本经过重新设计，引入了许多新功能和升级更新，充分利用最新技术Metal、iCloud Drive、Apple Pencil，并针对64位多核处理器进行了优化，以实现最流畅的工作流。  具有数百种素材，用户能以最流行的格式（ABR、TPL、PAT、GRD、ASE、ACO）导入资源，从而立即访问数百万款笔刷、图案、渐变、色样和字体。它会提高您的创造力，帮您快速轻松地实现灵感。  新引擎 由Lucky Clan开发的强大ArtEngine，采用GPU加速，可以比以前的引擎",
    "category": "Graphics & Design",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 12339,
    "platform": "iPhone / iPad",
    "tags": [
      "Pro"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/a3/d8/49/a3d849d5-9731-e7f4-eb65-d4923cca99ef/067e3dc3-f013-44f9-81f5-a633a3a23fd4_Screen1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/31/7e/d5/317ed551-bcdd-eb58-2c5c-216873e110cc/35c92802-77a9-49a0-9e5c-6538ec7910a5_Screen2.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/6f/7d/72/6f7d72c1-473a-4438-b5f8-60d49b221ebc/8711f051-17ea-4301-904a-5fd49150b1ea_Screen3.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/40/2b/5c/402b5cd9-e04a-d7fa-7018-8c02db563234/cbb29d7e-b6c1-4dce-a1cd-9b3142ca03c4_Screen4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/86/38/a6/8638a625-ca9b-46e5-3234-ca09921e2cbc/cf75f132-1020-40c8-b48d-5b5b21c72bf4_Screen5.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/artstudio-pro-%E8%89%BA%E6%9C%AF%E7%BB%98%E7%94%BB%E5%A4%A7%E5%B8%88/id1244142051?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e5/6a/76/e56a76c5-3d98-c766-2151-d75b85124861/AppIcon-0-0-1x_U007emarketing-0-5-0-sRGB-0-0-85-220.png/512x512bb.jpg",
    "developer": "Sylwester Los",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 519,
    "slug": "id6720721188",
    "name": "小卡健康-AI减肥热量计算打卡&轻断食&减肥食谱卡路里锁外卖",
    "description": "小卡健康（CalorieMate），打开就拍、拍完就懂、说一句就记 —— 视觉大模型与 AR 分量测距技术结合 100 万级食物数据库，配合 AI 健康搭子，让你的饮食、运动、体重、围度、喝水都能轻松记下来。 --- 谁在用小卡健康 科学减脂的健身爱好者、增肌人群、私教、营养师；产后恢复 / 备孕 / 哺乳期妈妈；高血脂 / 糖尿病 / 痛风等需要饮食管理的人群；以及每个想\"吃得明白一点、动得清楚一点\"的普通人。  --- 科学减肥的完整闭环 · 为什么很多人选小卡健康 科学减肥的核心：长期保持适度的热量缺口 + 合理的营养结构 + 可持续的执行方式。小卡把一次完整的减脂周期拆解成 7 个环节",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 54268,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "小卡健康"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5d/4e/43/5d4e430c-e43c-c38c-9b7e-a7330dbf4857/1260-2736-_U4e2d_U6587_U7b80_U4f53-_U9ed1_U8272.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a9/67/38/a9673837-efc8-6433-d446-ca50b11c135c/1260-2736-_U4e2d_U6587_U7b80_U4f53-_U9ed1_U8272-1.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/16/6f/06/166f06e8-7256-b370-192f-5f44c8a02f96/1260-2736-_U4e2d_U6587_U7b80_U4f53-_U9ed1_U8272-2.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/be/1e/15/be1e15d5-c54d-72d8-4691-cf84e3684fd2/1260-2736-_U4e2d_U6587_U7b80_U4f53-_U9ed1_U8272-3.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f6/f5/3c/f6f53c86-3a4e-2f66-df9a-a6cff3899e2a/1260-2736-_U4e2d_U6587_U7b80_U4f53-_U9ed1_U8272-4.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E5%8D%A1%E5%81%A5%E5%BA%B7-ai%E5%87%8F%E8%82%A5%E7%83%AD%E9%87%8F%E8%AE%A1%E7%AE%97%E6%89%93%E5%8D%A1-%E8%BD%BB%E6%96%AD%E9%A3%9F-%E5%87%8F%E8%82%A5%E9%A3%9F%E8%B0%B1%E5%8D%A1%E8%B7%AF%E9%87%8C%E9%94%81%E5%A4%96%E5%8D%96/id6720721188?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9a/47/62/9a4762a0-b14a-6034-c3d5-4fe2d611c8be/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Speed AI Limited",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 520,
    "slug": "id685927675",
    "name": "去动-你的全能运动伙伴 | 免费健身教程和专业运动指南",
    "description": "「去动」是全国独具活力的全能运动社区，深受运动爱好者和专业教练喜爱的运动App。  「去动」让健身导师为你量身定制科学有效的运动课程及训练计划，丰富的运动指南经验分享，让你了解更多专业健身知识，帮你定制科学健康的生活方式。   在这里，有超过1000位认证教练和运动达人陪伴你左右，传授经验、答疑解惑、相互激励。和兴趣相投、热爱运动的型男美女，一起相约运动。  【健身导师打造科学有效的训练计划】  OneFit健身学院创始人——陈蕴（Jordan Chen），UA中国签约教练。  所有训练动作均由陈蕴及各认证教练进行准确视频示范，帮助你全面掌握动作要领，提升训练质量。  根据在线体测结果以及个人",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4,
    "reviewCount": 49,
    "platform": "iPhone / iPad",
    "tags": [
      "去动",
      "|"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple69/v4/1f/21/82/1f218296-574e-508f-0783-61d5efae1885/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple49/v4/99/f1/d3/99f1d364-7f18-e6cf-db8e-f0c045a404cd/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple49/v4/68/07/35/680735ea-8c64-1e0a-f3dc-554fa69d79f5/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple69/v4/5c/0f/86/5c0f864c-5fe0-87d1-2044-e142492105f9/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple69/v4/e8/04/ff/e804ffcb-d8be-ae02-af61-3c45e742f535/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%8E%BB%E5%8A%A8-%E4%BD%A0%E7%9A%84%E5%85%A8%E8%83%BD%E8%BF%90%E5%8A%A8%E4%BC%99%E4%BC%B4-%E5%85%8D%E8%B4%B9%E5%81%A5%E8%BA%AB%E6%95%99%E7%A8%8B%E5%92%8C%E4%B8%93%E4%B8%9A%E8%BF%90%E5%8A%A8%E6%8C%87%E5%8D%97/id685927675?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple71/v4/6c/43/09/6c430960-ccef-ba69-3f65-c13a513c40b7/mzl.jtebyfaa.png/512x512bb.jpg",
    "developer": "Shanghai Rhythm Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 521,
    "slug": "fitness-point-pro",
    "name": "Fitness Point Pro: 健身与居家",
    "description": "我们拥有9,000,000 次下载量！Apple Watch & Health app!   马上开始锻炼吧！创建一个新的训练计划，或从制定好的训练计划里选择一个适合你的。我们有世界上最好的体重锻炼发生器！ 我们与专业教练一起开发了人工智能算法，该算法可以根据您的健身水平自动创建体重锻炼。  Fitness Point操作简单，易上手。拥有海量健身训练方式。所有你健身需要的、想要的，都在这！我们的软件拥有最好的界面和易用性！  下载免费版帮助您打开眼界，下载付费标准版可获得附加训练内容！   标准版的功能:     - 数百个训练分解，跟着直观的动画图解达到最好的训练效果。  - 直观图表总结",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": "¥48.00",
    "rating": 4.3,
    "reviewCount": 368,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [
      "Pro:"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/12/fd/2e/12fd2e51-1b80-a689-a082-d9be405f529e/d33205d9-05d4-420d-9122-2f7508f81d8b_iPhone_8_Plus-1_framed.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/c2/af/ad/c2afada1-94e5-b6e6-8ef8-4c2e5038f393/70f8eff6-cd9e-4b7b-b57c-50a0e83c6a41_iPhone_8_Plus-2_framed.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/26/76/79/2676798b-d490-ea47-2805-7c2a28a582e9/2b0505c5-1c1f-4ecd-b01b-a072bd989b3b_iPhone_8_Plus-3_framed.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/82/0a/13/820a1391-deff-41e9-77bc-87a271356b40/a4993df6-e173-465b-a6f1-55f5c5f4f45c_iPhone_8_Plus-4_framed.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/3d/0c/5b/3d0c5b9b-944f-b981-7025-63631a9f8704/7cd9c788-78a7-444a-af9c-e3dee8652e9c_iPhone_8_Plus-5_framed.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/fitness-point-pro-%E5%81%A5%E8%BA%AB%E4%B8%8E%E5%B1%85%E5%AE%B6/id573916046?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c0/d4/e8/c0d4e80e-9837-27de-f8f6-b3d843f578cd/AppIcon_Pro-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg",
    "developer": "ZERO ONE GmbH",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 522,
    "slug": "id6759948271",
    "name": "二壮将军：跳舞、健身、运动、燃脂",
    "description": "全网五大平台 300 万减脂搭子都在追的二壮将军，专属 APP 来了！  如果你： 厌烦枯燥死板的运动健身，传统健身操越练越煎熬； 身体僵硬、手脚跟不上节拍，想简单跳一跳、轻松跳舞健身却无从下手； 练两分钟就只想躺平摆烂，硬邦邦的减脂操完全提不起劲； 不想饿肚子节食、不愿高强度自虐、更反感减脂内卷，只想舒服跳舞减肥； 那这款快乐减脂 APP，完全是为你量身打造！  我们主打一句话：娱乐大于专业，开心大于痛苦。 不用死磕训练、不用复杂套路。跟着二壮魔性跟练各式燃脂操，随便晃晃身子、随心扭动，不知不觉畅快暴汗，轻轻松松达成减脂目标。减脂从来不用苦大仇深，快乐才能长久坚持！  不管零基础小白、久坐打",
    "category": "Health & Fitness",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.4,
    "reviewCount": 26,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7e/3b/54/7e3b545b-61e7-bc1e-15f1-02357f4d4e1f/_U5bb9_U5668_2.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/76/c5/43/76c5432f-772d-d8fb-0606-729bc4ff05d2/_U5bb9_U5668_38.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f2/a1/fb/f2a1fb41-90e9-d13a-3b20-0c3fdc197a02/_U5bb9_U5668_65.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5c/13/ac/5c13ac6e-8384-dcff-16e6-08ecdcbe072a/_U5bb9_U5668_66.png/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c6/49/c2/c649c24e-46a4-7c25-d808-1decd42ba3de/_U5bb9_U5668_4.png/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BA%8C%E5%A3%AE%E5%B0%86%E5%86%9B-%E8%B7%B3%E8%88%9E-%E5%81%A5%E8%BA%AB-%E8%BF%90%E5%8A%A8-%E7%87%83%E8%84%82/id6759948271?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/54/60/68/54606821-a748-7319-45d5-b87b92f80406/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    "developer": "Shenzhen Yuanqi Shiguang Media Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 523,
    "slug": "flomo-ai",
    "name": "flomo浮墨笔记-AI语音备忘|卡片便签|日记回顾与洞察",
    "description": "App Store 编辑推荐 |《笔记的方法》《卡片笔记写作法》推荐应用 持续不断记录，意义自然浮现  flomo 浮墨笔记，你的专属 AI 思考伙伴与卡片笔记工具 【AI Agent 加持，连接与激活你的思考】 - 专属 Agent 伙伴：不仅是记录工具，更是懂你的 AI 思考伙伴。基于你的历史笔记进行深度对话、梳理脉络、自动串联碎片想法，让过往记录主动为你工作 - AI 洞察：深度分析你的笔记，识别核心主题、揭示思维盲点、提出启发式问题 - 相关笔记：AI 智能发现笔记间的隐藏联系，让零散灵感自然生长为个人知识库 - 随机漫步：可视化探索你的思维地图，在过往记录中偶遇意想不到的灵感连接 【",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 53647,
    "platform": "iPhone / iPad / Apple Watch",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/67/3f/14/673f1485-6dc5-a393-f53a-610ac0026e2d/dca8c83d-90a0-4849-97df-ac3db2c1f08b_appstore_01.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f0/64/7e/f0647ee4-6500-4af1-7221-d47c3eb3685a/ff9eaba7-062c-47da-9644-63e981f13e90_appstore_03.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f7/e2/13/f7e213a4-941e-3faf-90c8-c911535bfb4e/8c590809-484f-40e8-ba29-4840f63002d8_appstore_04.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/16/dd/5b/16dd5bfd-68ad-70b8-7d65-a1c6acfeb54f/3a448fe7-ea3e-4b69-9c98-2ee8c3ed21dc_appstore_05.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/22/16/13/22161399-4896-ab06-21af-ba3956234b41/cab713f0-882d-4a7f-9f5e-bcb359d58cb3_appstore_02.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/flomo%E6%B5%AE%E5%A2%A8%E7%AC%94%E8%AE%B0-ai%E8%AF%AD%E9%9F%B3%E5%A4%87%E5%BF%98-%E5%8D%A1%E7%89%87%E4%BE%BF%E7%AD%BE-%E6%97%A5%E8%AE%B0%E5%9B%9E%E9%A1%BE%E4%B8%8E%E6%B4%9E%E5%AF%9F/id1552314395?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c2/9f/97/c29f9774-7d4b-b989-0f49-d19638105ab4/AppIcon26-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Xiandi Network Technology Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 524,
    "slug": "id1388195923",
    "name": "简单日记 - 日常笔记写作和私人日记本",
    "description": "简单日记是一款简洁易用、还能保存照片的免费日记应用。  除了写每天的日记，还可以用来记录育儿点滴、孩子的成长、旅行回忆、宠物日常，或者写一本只属于自己的秘密日记。 界面干净无杂物，就算以前写日记总是半途而废，也能轻松坚持下去。  无需注册、无需账户，下载后立即开始写日记。 数据保存在设备本机，离线也能使用。  [功能介绍]  ■ 在日记中插入照片（最多10张） 像写博客一样，把图片插入文字之间。可以添加相册里的照片，也可以使用从网上保存的图片。  ■ 密码锁保护 用密码给日记上锁，不想被别人看到时也放心。支持 Face ID 和 Touch ID。  ■ 22种字体样式 更换文字字体，改变日记",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 4078,
    "platform": "iPhone / iPad",
    "tags": [
      "简单日记"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8a/76/1f/8a761fac-e10c-216e-8ee9-c0f148f45fe3/pr_source.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b0/ab/37/b0ab3717-9721-7e5c-8395-3af9586c9a67/9aa877e6-12d8-4cd8-a925-6d8d3314abad_200701_komorebi_simple_diary_screenshot_iphoneX_SC_02.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4b/69/26/4b69264c-70d2-1ad0-2c06-70780e1ffffd/pr_source.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/db/0f/69/db0f6980-7d1e-31d8-c881-72abbe7f8da7/pr_source.jpg/320x480bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c2/df/3e/c2df3e7c-b4e0-5d85-f362-451ab9f4a632/pr_source.jpg/320x480bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%AE%80%E5%8D%95%E6%97%A5%E8%AE%B0-%E6%97%A5%E5%B8%B8%E7%AC%94%E8%AE%B0%E5%86%99%E4%BD%9C%E5%92%8C%E7%A7%81%E4%BA%BA%E6%97%A5%E8%AE%B0%E6%9C%AC/id1388195923?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a5/9b/6f/a59b6fa3-a945-447b-e973-be0a83987649/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "Komorebi Inc.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 525,
    "slug": "id1052022731",
    "name": "时光日记.",
    "description": "由国外设计团队Vimeo精心打造的云笔记软件，超过168个国家效率类精品推荐，最佳用户体验App、千万级下载……考拉笔记可在iPhone、iPad等不同设备和平台间同步，一站式信息采集与整理，让您的生活变得井井有条。  让信息简洁明了    -匠心精神，追求极致的用户体验，只需轻点一下，即可完成创建    -超强文本编辑器，支持图片、音频等文件，还有更强大的图表功能    -标签分类，让您的生活井井有条    -全新的生活方式，日历与笔记的无缝结合  云端同步，协作创新    -所有笔记，可一键导出长图，一键分享    -云同步至iCloud，更安全，更放心    -支持FaceID、密码、T",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.7,
    "reviewCount": 863,
    "platform": "iPhone / iPad",
    "tags": [],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/34/62/55/346255ac-b3e6-6d4e-e8fb-d2bb5278fad8/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/21/7b/a6/217ba696-eac1-ded6-faf1-0d31501b56aa/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/5c/ce/48/5cce4865-ff88-69b4-3f60-fce549067a09/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/ae/6b/f1/ae6bf1e2-0dc3-5d98-66fd-12373c68c826/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple124/v4/8b/3b/cf/8b3bcf45-e986-b382-8807-20dd96db5a34/pr_source.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E6%97%B6%E5%85%89%E6%97%A5%E8%AE%B0/id1052022731?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/37/ee/09/37ee09a4-7995-d8b1-94cc-cdb72c09638a/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
    "developer": "传胜 贾",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 526,
    "slug": "id1224852681",
    "name": "小日记 - 私密日记本",
    "description": "轻量级应用，极简界面，无冗体验，存储占用极小，为您的手机节省更多内存空间  ●●●●极简焕新 | 轻装前行 | 小日记5.0●●●● 一目了然的界面、简便直观的用法使得写日记成为一种简单的乐趣； 不花哨，不复杂，回归本真，一切只为更好的记录； 无付费壁垒，全功能使用无限制，只为给每一位用户提供一片无负担的记录天地。  小日记为您带来超乎一般日记应用的使用体验： ■ 加密保护 - 为您的隐私提供多重安全保障 ■ 时间轴 - 用时间轴的方式显示您的日记列表 ■ 备份与恢复  - 通过iCloud或数据文件进行日记备份 ■ 日记年表 - 岁序成篇，往事可循 ■ 照片墙 - 片影成墙，情牵过往 ■ 日",
    "category": "Productivity",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.8,
    "reviewCount": 39043,
    "platform": "iPhone / iPad",
    "tags": [
      "小日记"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c3/e7/51/c3e7510d-609a-c1c1-63d8-e0ce0d93460c/pr_source.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/92/d8/d4/92d8d4c5-ab62-7e80-e927-da5055580932/5c79ecb6-16f7-4a11-990a-e8e00b5c59ac_Screenshot_2_1242x2688.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b1/aa/d3/b1aad33d-1b89-faae-c2f9-e82cdabd8856/57da7fdf-e43b-452a-a400-523255b4b7e9_Screenshot_3_1242x2688.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e7/bd/8d/e7bd8deb-1488-9398-bc9a-f607e381c2c4/618e3a47-8b00-4dcf-b0a8-f5764be97b41_Screenshot_4_1242x2688.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/65/4c/12/654c1298-ac21-7171-f62e-294af6c5c564/a579a383-0e98-45d2-a855-cb1f7a6e78b1_Screenshot_1_1242x2688.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E6%97%A5%E8%AE%B0-%E7%A7%81%E5%AF%86%E6%97%A5%E8%AE%B0%E6%9C%AC/id1224852681?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/21/0e/82/210e82f8-585d-522b-0126-3b86f3bb280a/AppIcon-0-0-1x_U007emarketing-0-5-0-sRGB-85-220.png/512x512bb.jpg",
    "developer": "春香 汪",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 527,
    "slug": "id1114665048",
    "name": "科普中国",
    "description": "科普中国客户端是中国科协打造的官方移动客户端，也是国家级的权威科普平台。旨在让科技知识在网上和生活中流行。 1、24小时随时随地获取最新科普资讯。 2、一键参与、分享最热门科普活动。 3、汇聚海量视听内容，全方位满足个性化浏览需求。 4、加入科普中国信息员社区，打造专属于你的科普“朋友圈”。",
    "category": "Lifestyle",
    "price": "免费",
    "originalPrice": null,
    "rating": 3.1,
    "reviewCount": 3980,
    "platform": "iPhone / iPad",
    "tags": [
      "科普中国"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/09/08/ae/0908aecd-e11c-9811-7a42-d7bf9439c00e/IPHONE6P-1.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4e/1f/79/4e1f7954-22cb-f117-d824-0a275e8e7f91/IPHONE6P-4.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d2/fc/96/d2fc96e2-e7aa-0653-bfd2-961f0b958e6f/33plus.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/77/0c/77/770c7773-2a71-2dc4-17ea-a748c3c77988/IPHONE6P-3.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%A7%91%E6%99%AE%E4%B8%AD%E5%9B%BD/id1114665048?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d7/03/4e/d7034e14-6acf-437a-9006-aab5024515f2/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    "developer": "China Science Digital Innovation Media Co., Ltd",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 528,
    "slug": "id945599334",
    "name": "财经头条-专业财经要闻股票投资资讯平台",
    "description": "【简介】 财经头条，致力于为您提供专业、全面的财经信息服务。我们深知时间无比珍贵，用心打造每一个功能点，让您轻松掌握经济动态。 【产品特点】 1.财经信息：7*24小时财经资讯服务，实时推送金融动态、商业情报，随时随地追踪市场行情； 2.行业资讯：全面覆盖股票、期货、外汇市场等多个投资领域。无论您是关注A股、港股、美股，还是期货、外汇，我们都能为您提供全面、准确的行业情报； 3.财经日历：提供全球经济数据、事件信息，助您提前布局，把握市场脉搏； 4.财友社区：与千万投资者交流心得，分享投资经验，共同学习成长。来这里，交个朋友！ 5.高效阅读：专业团队进行信息提炼筛选。更有音视频、多倍播放、等阅",
    "category": "Finance",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.9,
    "reviewCount": 3907,
    "platform": "iPhone / iPad",
    "tags": [
      "财经头条"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/af/45/ba/af45bab3-dd10-e8f5-9775-619ca29b9628/f9e1a9cd-fb8a-4bf7-9789-c0e040bd233b_1.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/09/8d/5f/098d5fc4-be56-5442-0f51-92eaef78262b/18d0a199-789d-419e-8bf3-4c8e6b382e43_2.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f7/be/a0/f7bea040-9ca6-0bec-535c-364f209108f8/b606cd8d-d54c-462d-b4be-361603221997_3.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/e7/cb/31/e7cb31f6-1950-518f-8470-f25b9ebefd33/c397205a-35d3-4151-bd0c-dc50e1c4f1b3_4.jpg/392x696bb.jpg",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b8/d9/01/b8d9012c-acf7-1b8c-ed41-488b87cb72b8/2c94765f-e6f9-4fb9-93f9-7556f4f51e63_5.jpg/392x696bb.jpg"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B4%A2%E7%BB%8F%E5%A4%B4%E6%9D%A1-%E4%B8%93%E4%B8%9A%E8%B4%A2%E7%BB%8F%E8%A6%81%E9%97%BB%E8%82%A1%E7%A5%A8%E6%8A%95%E8%B5%84%E8%B5%84%E8%AE%AF%E5%B9%B3%E5%8F%B0/id945599334?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/95/57/12/955712c5-7595-685b-3410-2c9c02b7a714/AppIcon-0-0-1x_U007emarketing-0-6-0-0-85-220.png/512x512bb.jpg",
    "developer": "Shanghai Feheadline Network Technology Co., Ltd.",
    "updatedAt": "2026-12-23"
  },
  {
    "id": 529,
    "slug": "id721642955",
    "name": "火柴盒 - 前往你自己的小宇宙",
    "description": "关于长大、关于理想、关于现实、 关于未来和现在的种种， 关于欲望、关于自我、关于被爱、 关于性与理性的迷茫… 火柴盒，是一个有趣话题的聚集地。 已经产生了—— 我喜欢的电影台词、 每次看到都会笑的笑话、 100 字的短故事创作大赛、 我今天的样子、 黑白摄影、 A Cup 是一种怎样的人生体验、 PO 我的笑、 大便的时候你在想什么、 旧物、 我的墓志铭、 喜欢为何不表白、 ………………等等好多好多优质话题。 创造了这里的小伙伴们干净有趣又真诚，那么， 快到盒子里来吧！",
    "category": "Social Networking",
    "price": "免费",
    "originalPrice": null,
    "rating": 4.2,
    "reviewCount": 4883,
    "platform": "iPhone / iPad",
    "tags": [
      "火柴盒"
    ],
    "screenshots": [
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/a1/1c/93/a11c9342-bced-60e6-f694-2e4d0a4b2653/mzl.gexoelyh.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/e6/5d/53/e65d5303-5329-5828-1635-8a2df2281a9e/mzl.yhruczfj.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/3a/e7/5b/3ae75be3-3262-7220-c5df-0db18d3404eb/mzl.lhjoirfp.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/f8/b9/b2/f8b9b205-9cd7-f6f0-5d0a-a4de0ce9e8f6/mzl.jxtkdjnb.png/392x696bb.png",
      "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/28/46/28/28462832-104c-512b-aadf-d9e5271ca320/mzl.qrrrblfb.png/392x696bb.png"
    ],
    "featured": false,
    "isFree": true,
    "appStoreUrl": "https://apps.apple.com/cn/app/%E7%81%AB%E6%9F%B4%E7%9B%92-%E5%89%8D%E5%BE%80%E4%BD%A0%E8%87%AA%E5%B7%B1%E7%9A%84%E5%B0%8F%E5%AE%87%E5%AE%99/id721642955?uo=4",
    "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/59/da/a6/59daa6fb-4ff1-42ba-8126-16de964cbf0c/AppIcon-0-0-1x_U007emarketing-0-0-0-5-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "developer": "miao zhiwei",
    "updatedAt": "2026-12-23"
  }
];
// Load from localStorage or fallback to defaults
function loadApps() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const ver = localStorage.getItem(STORAGE_KEY + '_v');
    if (stored && ver == DATA_VERSION) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch(e) {}
  return JSON.parse(JSON.stringify(defaultApps));
}

// Save to localStorage
function saveApps(newApps) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newApps));
  localStorage.setItem(STORAGE_KEY + '_v', DATA_VERSION);
}

// Reset to defaults (from admin panel)
function resetApps() {
  localStorage.removeItem(STORAGE_KEY);
  return JSON.parse(JSON.stringify(defaultApps));
}

// Get next available ID
function nextId(appList) {
  return appList.length ? Math.max(...appList.map(a => a.id)) + 1 : 1;
}

// Export as data.js file content
function exportDataJS(appList) {
  const list = appList || loadApps();
  return 'const defaultApps = ' + JSON.stringify(list, null, 2) + ';\n' +
    '\n// Load from localStorage or fallback to defaults\n' +
    'function loadApps() {\n' +
    '  try {\n' +
    '    const stored = localStorage.getItem(\'' + STORAGE_KEY + '\');\n' +
    '    const ver = localStorage.getItem(\'' + STORAGE_KEY + '_v\');\n' +
    '    if (stored && ver == DATA_VERSION) {\n' +
    '      const parsed = JSON.parse(stored);\n' +
    '      if (Array.isArray(parsed) && parsed.length > 0) return parsed;\n' +
    '    }\n' +
    '  } catch(e) {}\n' +
    '  return JSON.parse(JSON.stringify(defaultApps));\n' +
    '}\n\n' +
    'function saveApps(newApps) {\n' +
    '  localStorage.setItem(\'' + STORAGE_KEY + '\', JSON.stringify(newApps));\n' +
    '  localStorage.setItem(\'' + STORAGE_KEY + '_v\', DATA_VERSION);\n' +
    '}\n\n' +
    'function resetApps() {\n' +
    '  localStorage.removeItem(\'' + STORAGE_KEY + '\');\n' +
    '  return JSON.parse(JSON.stringify(defaultApps));\n' +
    '}\n\n' +
    'function nextId(appList) {\n' +
    '  return appList.length ? Math.max(...appList.map(a => a.id)) + 1 : 1;\n' +
    '}\n\n' +
    'function exportDataJS(appList) {\n' +
    '  return "function body omitted in export";\n' +
    '}\n';
}

// Shared categories
const categories = [
  { key: "all", name: "全部", emoji: "📱" },
  { key: "效率", name: "效率", emoji: "⚡" },
  { key: "摄影", name: "摄影", emoji: "📷" },
  { key: "图形设计", name: "图形设计", emoji: "🎨" },
  { key: "健康", name: "健康", emoji: "💚" },
  { key: "工具", name: "工具", emoji: "🔧" },
  { key: "天气", name: "天气", emoji: "🌤️" },
  { key: "新闻", name: "新闻", emoji: "📰" }
];
