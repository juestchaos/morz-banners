(function () {
"use strict";

/* Morz Native SDK plugin - morz-banners (Banners)
 * Contract: CommonJS/IIFE, no import/require, all host access through ctx.
 */

const PLUGIN_ID = "morz-banners";
const DEFAULT_BANNER_CONTENT_GAP = 6;
const MAX_EXPLICIT_CONTENT_GAP = 32;
const PAGE_ICON_MIN_SIZE = 20;
const PAGE_ICON_MAX_SIZE = 240;
const PAGE_ICON_MIN_OFFSET = 0;
const PAGE_ICON_MAX_OFFSET = 600;
const PAGE_ICON_EMOJI_GROUPS = [
  { id: "common", label: "常用", emojis: ["📄","📝","📌","📚","📁","🗂️","🧭","🗺️","🧩","💡","🎯","🚀","⭐","✨","🔥","🌟","🏠","🏡","🏢","🏫","☕","🍀","🌿","🌸","🌻","🌈","☀️","🌙","⛰️","🌊","🎵","🎨","📷","🎬","📊","📈","📅","⏰","✅","📎","🔖","🔔","💬","❤️","💎","🎁","🏆","⚽","🚗","✈️","🧳","🐱","🐶","🦊","🐼","🦋","🍎","🍋","🍰","🎂","☁️","❄️","⚡","🧠"] },
  { id: "faces", label: "表情", emojis: ["😀","😃","😄","😁","😆","😅","🤣","😂","🙂","🙃","😉","😊","😇","🥰","😍","🤩","😘","😗","😋","😛","😜","🤪","🤗","🤔","🤨","😐","😑","🙄","😏","😒","😴","😪","😌","😔","😎","🤓","🥳","😷","🤒","🤕","🤠","🥸","🤡","👻","💀","👽","🤖","😺","😸","😻","🙈","🙉","🙊","💋","👋","👍"] },
  { id: "nature", label: "自然", emojis: ["🌱","🌲","🌳","🌴","🌵","🌾","🌺","🌼","🌷","🌹","🥀","🍁","🍂","🍃","🍄","🌰","🪐","🌍","🌎","🌏","🌕","🌛","🌜","🌚","🌞","🌝","🌤️","⛅","🌦️","🌧️","⛈️","🌩️","🌨️","🌪️","🌫️","🌅","🌄","🌇","🌆","🎑","🪴","🏔️","🗻","🌋","🏝️","🏜️","🏕️","⛺","🏖️"] },
  { id: "animals", label: "动物", emojis: ["🐭","🐹","🐰","🐻","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐒","🐔","🐧","🐦","🐤","🦆","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🐛","🐌","🐞","🐜","🦗","🕷️","🕸️","🦂","🐢","🐍","🦎","🦖","🦕","🐙","🦑","🦐","🦞","🦀","🐡","🐠","🐟","🐬","🐳","🐋","🐊","🐅","🐆","🦓","🦍","🐘","🦛","🦏","🐪","🐫","🦒","🦘","🐿️","🦔","🦦","🦥","🐇"] },
  { id: "food", label: "美食", emojis: ["🍏","🍐","🍊","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🥑","🥦","🥬","🥒","🌶️","🫑","🥕","🥔","🥐","🥯","🥖","🥨","🧇","🧀","🍳","🥚","🥓","🥞","🍔","🍟","🍕","🌭","🥪","🌮","🌯","🥗","🍿","🧈","🍱","🍜","🍣","🍤","🍚","🍙","🍢","🍡","🍧","🍨","🍦","🥧","🧁","🍩","🍪","🍫","🍬","🍭","🍮","🍯","🥛","🍵","🍶","🍺","🍻","🥂","🍷","🥃"] },
  { id: "activity", label: "活动", emojis: ["🏀","🏈","🏉","🎾","🎱","🏓","🏸","🥊","🥋","🎮","🕹️","🎲","🎰","🎳","🎭","🎤","🎧","🎼","🎹","🥁","🎷","🎺","🎸","🪕","🎻","🏅","🥇","🥈","🥉","🏋️","🤸","🤺","🤾","🏊","🚴","🚵","🧘","🎿","🏂","🛹","⛸️","🥌","🎣","🏹","🎽","🥅","⛳","🏌️","🏄","🏇","🧗","🤿","🪂","🤼","⛷️"] },
  { id: "objects", label: "物件", emojis: ["💻","🖥️","🖨️","⌨️","🖱️","🖲️","💽","💾","💿","📀","📱","☎️","📞","📟","📠","📺","📻","🎙️","⏱️","⏲️","🕰️","⌛","⏳","📡","🔋","🔌","🔦","🕯️","🧯","🛢️","💰","💵","💳","🧾","💹","✉️","📧","📨","📩","📤","📥","📦","📫","📮","🗳️","✏️","🖊️","🖌️","🖍️","📐","📏","📍","✂️","🗃️","🗄️","🗑️","🔒","🔓","🔑","🗝️","🔨","🪓","⛏️","🔧","🔩","⚙️","🧰","🧲","🧪","🧫","🧬","🔬","🔭","🛒","🎒","🧸","🪁","🧵","🧶","🪡","🪢","👓","🕶️","🥽","🥼","🦺","👔","👗","👑","💄"] },
  { id: "symbols", label: "符号", emojis: ["🧡","💛","💚","💙","💜","🖤","🤍","🤎","💔","❣️","💕","💞","💓","💗","💖","💘","💝","☮️","✝️","☪️","🕉️","☸️","✡️","🔯","🕎","☯️","☦️","🛐","♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓","🆔","⚛️","☢️","☣️","📴","📳","📵","🔕","🔇","🔈","🔉","🔊","➕","➖","➗","✖️","🟰","♾️","‼️","⁉️","❓","❔","❕","❗","〰️","💱","💲","💶","💷","💴","☑️","✔️","❌","❎","💯","💢","💥","💫","💦","💨","🕳️","💭","🗯️","💤"] }
];
const PAGE_ICON_EMOJIS = (function () {
  const out = [];
  const seen = Object.create(null);
  PAGE_ICON_EMOJI_GROUPS.forEach(function (g) {
    g.emojis.forEach(function (e) { if (!seen[e]) { seen[e] = true; out.push(e); } });
  });
  return out;
})();
const EMOJI_SEARCH = {
  "📄": "page facing up 常用 common 文档 文件 笔记 页面 纸张 资料 归档", "📝": "memo 常用 common 文档 文件 笔记 页面 纸张 资料 归档 清单 待办 列表 任务 计划 备忘 学习 学校 教育 课程 知识 读书 笔记本 写字 笔 铅笔 钢笔 画笔 尺子", "📌": "pushpin 常用 common 清单 待办 列表 任务 计划 备忘 标记 收藏 书签 重点 置顶 图钉 定位 位置 坐标 指南针", "📚": "books 常用 common 文档 文件 笔记 页面 纸张 资料 归档 清单 待办 列表 任务 计划 备忘 学习 学校 教育 课程 知识 读书 笔记本 写字 笔 铅笔 钢笔 画笔 尺子",
  "📁": "file folder 常用 common 文档 文件 笔记 页面 纸张 资料 归档", "🗂️": "card index dividers 常用 common 文档 文件 笔记 页面 纸张 资料 归档 清单 待办 列表 任务 计划 备忘", "🧭": "compass 常用 common 旅行 出游 旅游 度假 出行 风景 地图 定位 位置 坐标 指南针", "🗺️": "world map 常用 common 旅行 出游 旅游 度假 出行 风景 地图 地球 世界 全球 地球仪 国际",
  "🧩": "jigsaw puzzle piece 常用 common 拼图 拼图块", "💡": "electric light bulb 常用 common 思考 灵感 点子 想法 聪明 智商", "🎯": "direct hit 常用 common 目标 专注 聚焦 命中 狙击 靶心 定位 位置 坐标 指南针 计划 打卡 坚持 待办", "🚀": "rocket 常用 common 发布 上线 启动 火箭 冲刺",
  "⭐": "white medium star 常用 common 星 星星 闪耀 亮点 闪亮 标记 收藏 书签 重点 置顶 图钉", "✨": "sparkles 常用 common 星 星星 闪耀 亮点 闪亮", "🔥": "fire 常用 common 火 热门 燃烧 爆款 火苗", "🌟": "glowing star 常用 common 星 星星 闪耀 亮点 闪亮",
  "🏠": "house building 常用 common 家 房子 住宅 主页 首页 家居", "🏡": "house with garden 常用 common 家 房子 住宅 主页 首页 家居", "🏢": "office building 常用 common 工作 办公 公司 职场 上班 面试", "🏫": "school 常用 common 工作 办公 公司 职场 上班 面试 学习 学校 教育 课程 知识 读书",
  "☕": "hot beverage 常用 common 咖啡 提神 下午茶 咖啡馆 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒", "🍀": "four leaf clover 常用 common 植物 绿植 叶子 绿叶 环保 自然", "🌿": "herb 常用 common 植物 绿植 叶子 绿叶 环保 自然", "🌸": "cherry blossom 常用 common 花 鲜花 花卉 春天 开花 花朵",
  "🌻": "sunflower 常用 common 花 鲜花 花卉 春天 开花 花朵", "🌈": "rainbow 常用 common 彩虹", "☀️": "black sun with rays 常用 common 太阳 晴天 阳光 天气 晴", "🌙": "crescent moon 常用 common 月亮 晚安 夜晚 月 月牙 睡觉 困 睡眠 休息 摸鱼",
  "⛰️": "mountain 常用 common 旅行 出游 旅游 度假 出行 风景 地图 山 爬山 登山 徒步 山峰", "🌊": "water wave 常用 common 旅行 出游 旅游 度假 出行 风景 地图 海 大海 海洋 水 浪 海边 海浪", "🎵": "musical note 常用 common 音乐 歌 歌曲 唱歌 乐器 音频 听歌", "🎨": "artist palette 常用 common 设计 画画 艺术 绘画 调色板 颜料 图片 图像 相册 图库 相机",
  "📷": "camera 常用 common 相机 摄影 拍照 照片 拍摄 视频 电影 影视 剪辑 大片 图片 图像 相册 图库", "🎬": "clapper board 常用 common 相机 摄影 拍照 照片 拍摄 视频 电影 影视 剪辑 大片", "📊": "bar chart 常用 common 数据 图表 报表 统计 分析 增长 趋势 业绩", "📈": "chart with upwards trend 常用 common 数据 图表 报表 统计 分析 增长 趋势 业绩",
  "📅": "calendar 常用 common 日历 日程 日期 时间 安排 排期 计划 打卡 坚持 目标 待办", "⏰": "alarm clock 常用 common 日历 日程 日期 时间 安排 排期 提醒 闹钟 时钟 定时 钟表 手表 计时 倒计时 计划 打卡 坚持 目标 待办", "✅": "white heavy check mark 常用 common 完成 正确 确认 通过 对勾 成功 搞定 点赞 赞 棒 厉害 牛 加油 好的 顶 手势 计划 打卡 坚持 目标 待办", "📎": "paperclip 常用 common 清单 待办 列表 任务 计划 备忘",
  "🔖": "bookmark 常用 common 清单 待办 列表 任务 计划 备忘 标记 收藏 书签 重点 置顶 图钉", "🔔": "bell 常用 common 通知 铃铛 响铃 铃声", "💬": "speech balloon 常用 common 消息 聊天 评论 沟通 对话 短信", "❤️": "heavy black heart 常用 common 心 爱心 喜欢 爱 红心 心动",
  "💎": "gem stone 常用 common 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖", "🎁": "wrapped present 常用 common 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖 购物 买东西 商场 逛街 消费 生日 庆祝 节日 派对 周年", "🏆": "trophy 常用 common 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖 生日 庆祝 节日 派对 周年", "⚽": "soccer ball 常用 common 运动 体育 健身 锻炼 比赛 竞技",
  "🚗": "automobile 常用 common 车 汽车 交通 自驾 开车", "✈️": "airplane 常用 common 旅行 出游 旅游 度假 出行 风景 地图 飞机 航班 飞行 出国 旅行箱 行李箱", "🧳": "luggage 常用 common 旅行 出游 旅游 度假 出行 风景 地图 飞机 航班 飞行 出国 旅行箱 行李箱", "🐱": "cat face 常用 common 猫 小猫 猫咪 喵 猫脸 面部 表情 脸 情绪 动物脸 可爱 萌",
  "🐶": "dog face 常用 common 狗 小狗 狗狗 汪 狗脸 面部 表情 脸 情绪 动物脸 可爱 萌", "🦊": "fox face 常用 common 动物 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌", "🐼": "panda face 常用 common 动物 宠物 小动物 熊猫 国宝 面部 表情 脸 情绪 动物脸 可爱 萌", "🦋": "butterfly 常用 common 动物 宠物 小动物 蝴蝶",
  "🍎": "red apple 常用 common 水果 新鲜水果 苹果", "🍋": "lemon 常用 common 水果 新鲜水果", "🍰": "shortcake 常用 common 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🎂": "birthday cake 常用 common 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 生日 庆祝 节日 派对 周年",
  "☁️": "cloud 常用 common 云 多云 阴天 白云", "❄️": "snowflake 常用 common 雪 下雪 冬天 冷 冰 冰雪", "⚡": "high voltage sign 常用 common 雷 闪电 打雷 充电 电力 高压 电", "🧠": "brain 常用 common 学习 学校 教育 课程 知识 读书 思考 灵感 点子 想法 聪明 智商 大脑 智能 人工智能 脑",
  "😀": "grinning face 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "😃": "smiling face with open mouth 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 惊讶 震惊 吃惊 惊 面部 脸 情绪", "😄": "smiling face with open mouth and smiling eyes 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 惊讶 震惊 吃惊 惊 面部 脸 情绪", "😁": "grinning face with smiling eyes 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪",
  "😆": "smiling face with open mouth and tightly-closed eyes 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 惊讶 震惊 吃惊 惊 面部 脸 情绪", "😅": "smiling face with open mouth and cold sweat 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 惊讶 震惊 吃惊 惊 面部 脸 情绪", "🤣": "rolling on the floor laughing 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑", "😂": "face with tears of joy 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪",
  "🙂": "slightly smiling face 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "🙃": "upside-down face 表情 faces 面部 脸 情绪", "😉": "winking face 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "😊": "smiling face with smiling eyes 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪",
  "😇": "smiling face with halo 表情 faces 面部 脸 情绪", "🥰": "smiling face with smiling eyes and three hearts 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "😍": "smiling face with heart-shaped eyes 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "🤩": "grinning face with star eyes 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪",
  "😘": "face throwing a kiss 表情 faces 面部 脸 情绪", "😗": "kissing face 表情 faces 面部 脸 情绪", "😋": "face savouring delicious food 表情 faces 面部 脸 情绪", "😛": "face with stuck-out tongue 表情 faces 面部 脸 情绪",
  "😜": "face with stuck-out tongue and winking eye 表情 faces 惊讶 震惊 吃惊 惊 面部 脸 情绪", "🤪": "grinning face with one large and one small eye 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "🤗": "hugging face 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "🤔": "thinking face 表情 faces 思考 灵感 点子 想法 聪明 智商 面部 脸 情绪",
  "🤨": "face with one eyebrow raised 表情 faces 面部 脸 情绪", "😐": "neutral face 表情 faces 生气 愤怒 烦 无语 翻白眼 白眼 面部 脸 情绪", "😑": "expressionless face 表情 faces 生气 愤怒 烦 无语 翻白眼 白眼 面部 脸 情绪", "🙄": "face with rolling eyes 表情 faces 生气 愤怒 烦 无语 翻白眼 白眼 面部 脸 情绪",
  "😏": "smirking face 表情 faces 面部 脸 情绪", "😒": "unamused face 表情 faces 生气 愤怒 烦 无语 翻白眼 白眼 面部 脸 情绪", "😴": "sleeping face 表情 faces 睡觉 晚安 困 睡眠 休息 摸鱼 面部 脸 情绪", "😪": "sleepy face 表情 faces 睡觉 晚安 困 睡眠 休息 摸鱼 难过 伤心 哭 委屈 失落 沮丧 丧 叹气 面部 脸 情绪",
  "😌": "relieved face 表情 faces 难过 伤心 哭 委屈 失落 沮丧 丧 叹气 面部 脸 情绪", "😔": "pensive face 表情 faces 难过 伤心 哭 委屈 失落 沮丧 丧 叹气 面部 脸 情绪", "😎": "smiling face with sunglasses 表情 faces 酷 墨镜 帅 自信 面部 脸 情绪", "🤓": "nerd face 表情 faces 思考 灵感 点子 想法 聪明 智商 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪",
  "🥳": "face with party horn and party hat 表情 faces 开心 高兴 快乐 笑 哈哈 微笑 大笑 生日 庆祝 节日 派对 周年 面部 脸 情绪", "😷": "face with medical mask 表情 faces 面部 脸 情绪", "🤒": "face with thermometer 表情 faces 面部 脸 情绪", "🤕": "face with head-bandage 表情 faces 面部 脸 情绪",
  "🤠": "face with cowboy hat 表情 faces 面部 脸 情绪", "🥸": "disguised face 表情 faces 面部 脸 情绪", "🤡": "clown face 表情 faces 游戏 电竞 娱乐 玩 棋牌 桌游 街机 面部 脸 情绪", "👻": "ghost 表情 faces 幽灵 鬼 万圣节",
  "💀": "skull 表情 faces 骷髅 骨头 死亡", "👽": "extraterrestrial alien 表情 faces 外星人 宇宙 行星 太空 银河", "🤖": "robot face 表情 faces 机器人 智能 机械 面部 脸 情绪", "😺": "smiling cat face with open mouth 表情 faces 猫 小猫 猫咪 喵 猫脸 开心 高兴 快乐 笑 哈哈 微笑 大笑 惊讶 震惊 吃惊 惊 面部 脸 情绪",
  "😸": "grinning cat face with smiling eyes 表情 faces 猫 小猫 猫咪 喵 猫脸 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "😻": "smiling cat face with heart-shaped eyes 表情 faces 猫 小猫 猫咪 喵 猫脸 开心 高兴 快乐 笑 哈哈 微笑 大笑 面部 脸 情绪", "🙈": "see-no-evil monkey 表情 faces 动物 宠物 小动物", "🙉": "hear-no-evil monkey 表情 faces 动物 宠物 小动物",
  "🙊": "speak-no-evil monkey 表情 faces 动物 宠物 小动物", "💋": "kiss mark 表情 faces 亲吻 唇印 嘴唇", "👋": "waving hand sign 表情 faces 点赞 赞 棒 厉害 牛 加油 好的 顶 手势", "👍": "thumbs up sign 表情 faces 点赞 赞 棒 厉害 牛 加油 好的 顶 手势",
  "🌱": "seedling 自然 nature 植物 绿植 叶子 绿叶 环保 树 树苗 大树 森林 树木", "🌲": "evergreen tree 自然 nature 植物 绿植 叶子 绿叶 环保 树 树苗 大树 森林 树木", "🌳": "deciduous tree 自然 nature 植物 绿植 叶子 绿叶 环保 树 树苗 大树 森林 树木", "🌴": "palm tree 自然 nature 植物 绿植 叶子 绿叶 环保 树 树苗 大树 森林 树木",
  "🌵": "cactus 自然 nature 植物 绿植 叶子 绿叶 环保", "🌾": "ear of rice 自然 nature 植物 绿植 叶子 绿叶 环保", "🌺": "hibiscus 自然 nature 花 鲜花 花卉 春天 开花 花朵", "🌼": "blossom 自然 nature 花 鲜花 花卉 春天 开花 花朵",
  "🌷": "tulip 自然 nature 花 鲜花 花卉 春天 开花 花朵", "🌹": "rose 自然 nature 花 鲜花 花卉 春天 开花 花朵", "🥀": "wilted flower 自然 nature 花 鲜花 花卉 春天 开花 花朵", "🍁": "maple leaf 自然 nature 植物 绿植 叶子 绿叶 环保",
  "🍂": "fallen leaf 自然 nature 植物 绿植 叶子 绿叶 环保", "🍃": "leaf fluttering in wind 自然 nature 植物 绿植 叶子 绿叶 环保 风 台风 龙卷风 刮风 雾 雾霾", "🍄": "mushroom 自然 nature 植物 绿植 叶子 绿叶 环保", "🌰": "chestnut 自然 nature 植物 绿植 叶子 绿叶 环保",
  "🪐": "ringed planet 自然 nature 外星人 宇宙 行星 太空 银河", "🌍": "earth globe europe-africa 自然 nature 地球 世界 全球 地球仪 国际", "🌎": "earth globe americas 自然 nature 地球 世界 全球 地球仪 国际", "🌏": "earth globe asia-australia 自然 nature 地球 世界 全球 地球仪 国际",
  "🌕": "full moon symbol 自然 nature 月亮 晚安 夜晚 月 月牙", "🌛": "first quarter moon with face 自然 nature 月亮 晚安 夜晚 月 月牙 面部 表情 脸 情绪", "🌜": "last quarter moon with face 自然 nature 月亮 晚安 夜晚 月 月牙 面部 表情 脸 情绪", "🌚": "new moon with face 自然 nature 月亮 晚安 夜晚 月 月牙 面部 表情 脸 情绪",
  "🌞": "sun with face 自然 nature 太阳 晴天 阳光 天气 晴 面部 表情 脸 情绪", "🌝": "full moon with face 自然 nature 月亮 晚安 夜晚 月 月牙 面部 表情 脸 情绪", "🌤️": "white sun with small cloud 自然 nature 太阳 晴天 阳光 天气 晴 云 多云 阴天 白云", "⛅": "sun behind cloud 自然 nature 太阳 晴天 阳光 天气 晴 云 多云 阴天 白云",
  "🌦️": "white sun behind cloud with rain 自然 nature 太阳 晴天 阳光 天气 晴 云 多云 阴天 白云 雨 下雨 雨季 雨天", "🌧️": "cloud with rain 自然 nature 云 多云 阴天 白云 雨 下雨 雨季 雨天", "⛈️": "thunder cloud and rain 自然 nature 云 多云 阴天 白云 雨 下雨 雨季 雨天 雷 闪电 打雷 充电 电力 高压 电", "🌩️": "cloud with lightning 自然 nature 云 多云 阴天 白云 雷 闪电 打雷 充电 电力 高压 电",
  "🌨️": "cloud with snow 自然 nature 云 多云 阴天 白云 雪 下雪 冬天 冷 冰 冰雪", "🌪️": "cloud with tornado 自然 nature 云 多云 阴天 白云 风 台风 龙卷风 刮风 雾 雾霾", "🌫️": "fog 自然 nature 风 台风 龙卷风 刮风 雾 雾霾", "🌅": "sunrise 自然 nature 太阳 晴天 阳光 天气 晴 旅行 出游 旅游 度假 出行 风景 地图 日出 日落 黄昏 傍晚 城市 夜景",
  "🌄": "sunrise over mountains 自然 nature 太阳 晴天 阳光 天气 晴 旅行 出游 旅游 度假 出行 风景 地图 日出 日落 黄昏 傍晚 城市 夜景", "🌇": "sunset over buildings 自然 nature 太阳 晴天 阳光 天气 晴 旅行 出游 旅游 度假 出行 风景 地图 日出 日落 黄昏 傍晚 城市 夜景", "🌆": "cityscape at dusk 自然 nature 旅行 出游 旅游 度假 出行 风景 地图 日出 日落 黄昏 傍晚 城市 夜景", "🎑": "moon viewing ceremony 自然 nature 月亮 晚安 夜晚 月 月牙 日出 日落 黄昏 傍晚 城市 夜景",
  "🪴": "potted plant 自然 nature 植物 绿植 叶子 绿叶 环保", "🏔️": "snow capped mountain 自然 nature 雪 下雪 冬天 冷 冰 冰雪 旅行 出游 旅游 度假 出行 风景 地图 山 爬山 登山 徒步 山峰", "🗻": "mount fuji 自然 nature 山 爬山 登山 徒步 山峰", "🌋": "volcano 自然 nature 山 爬山 登山 徒步 山峰",
  "🏝️": "desert island 自然 nature 旅行 出游 旅游 度假 出行 风景 地图 海 大海 海洋 水 浪 海边 海浪 岛 海岛 沙滩 海滩 露营 野营", "🏜️": "desert 自然 nature 岛 海岛 沙滩 海滩 露营 野营", "🏕️": "camping 自然 nature 旅行 出游 旅游 度假 出行 风景 地图 岛 海岛 沙滩 海滩 露营 野营", "⛺": "tent 自然 nature 旅行 出游 旅游 度假 出行 风景 地图 岛 海岛 沙滩 海滩 露营 野营",
  "🏖️": "beach with umbrella 自然 nature 旅行 出游 旅游 度假 出行 风景 地图 海 大海 海洋 水 浪 海边 海浪 岛 海岛 沙滩 海滩 露营 野营", "🐭": "mouse face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌", "🐹": "hamster face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌", "🐰": "rabbit face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌",
  "🐻": "bear face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌", "🐨": "koala 动物 animals 宠物 小动物 动物脸 可爱 萌", "🐯": "tiger face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌", "🦁": "lion face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌",
  "🐮": "cow face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌", "🐷": "pig face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌", "🐸": "frog face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌", "🐵": "monkey face 动物 animals 宠物 小动物 面部 表情 脸 情绪 动物脸 可爱 萌",
  "🐒": "monkey 动物 animals 宠物 小动物", "🐔": "chicken 动物 animals 宠物 小动物", "🐧": "penguin 动物 animals 宠物 小动物", "🐦": "bird 动物 animals 宠物 小动物",
  "🐤": "baby chick 动物 animals 宠物 小动物", "🦆": "duck 动物 animals 宠物 小动物", "🦅": "eagle 动物 animals 宠物 小动物", "🦉": "owl 动物 animals 宠物 小动物",
  "🦇": "bat 动物 animals 宠物 小动物", "🐺": "wolf face 动物 animals 宠物 小动物 面部 表情 脸 情绪", "🐗": "boar 动物 animals 宠物 小动物", "🐴": "horse face 动物 animals 宠物 小动物 面部 表情 脸 情绪",
  "🦄": "unicorn face 动物 animals 宠物 小动物 面部 表情 脸 情绪", "🐝": "honeybee 动物 animals 宠物 小动物", "🐛": "bug 动物 animals 宠物 小动物", "🐌": "snail 动物 animals 宠物 小动物",
  "🐞": "lady beetle 动物 animals 宠物 小动物", "🐜": "ant 动物 animals 宠物 小动物", "🦗": "cricket 动物 animals 宠物 小动物", "🕷️": "spider 动物 animals 宠物 小动物",
  "🕸️": "spider web 动物 animals 宠物 小动物", "🦂": "scorpion 动物 animals 宠物 小动物", "🐢": "turtle 动物 animals 宠物 小动物", "🐍": "snake 动物 animals 宠物 小动物",
  "🦎": "lizard 动物 animals 宠物 小动物", "🦖": "t-rex 动物 animals 宠物 小动物", "🦕": "sauropod 动物 animals 宠物 小动物", "🐙": "octopus 动物 animals 宠物 小动物",
  "🦑": "squid 动物 animals 宠物 小动物", "🦐": "shrimp 动物 animals 宠物 小动物", "🦞": "lobster 动物 animals 宠物 小动物", "🦀": "crab 动物 animals 宠物 小动物",
  "🐡": "blowfish 动物 animals 宠物 小动物", "🐠": "tropical fish 动物 animals 海 大海 海洋 水 浪 海边 海浪 宠物 小动物", "🐟": "fish 动物 animals 海 大海 海洋 水 浪 海边 海浪 宠物 小动物", "🐬": "dolphin 动物 animals 海 大海 海洋 水 浪 海边 海浪 宠物 小动物",
  "🐳": "spouting whale 动物 animals 海 大海 海洋 水 浪 海边 海浪 宠物 小动物", "🐋": "whale 动物 animals 宠物 小动物", "🐊": "crocodile 动物 animals 宠物 小动物", "🐅": "tiger 动物 animals 宠物 小动物",
  "🐆": "leopard 动物 animals 宠物 小动物", "🦓": "zebra face 动物 animals 宠物 小动物 面部 表情 脸 情绪", "🦍": "gorilla 动物 animals 宠物 小动物", "🐘": "elephant 动物 animals 宠物 小动物",
  "🦛": "hippopotamus 动物 animals 宠物 小动物", "🦏": "rhinoceros 动物 animals 宠物 小动物", "🐪": "dromedary camel 动物 animals 宠物 小动物", "🐫": "bactrian camel 动物 animals 宠物 小动物",
  "🦒": "giraffe face 动物 animals 宠物 小动物 面部 表情 脸 情绪", "🦘": "kangaroo 动物 animals 宠物 小动物", "🐿️": "chipmunk 动物 animals 宠物 小动物", "🦔": "hedgehog 动物 animals 宠物 小动物",
  "🦦": "otter 动物 animals 宠物 小动物", "🦥": "sloth 动物 animals 宠物 小动物", "🐇": "rabbit 动物 animals 宠物 小动物", "🍏": "green apple 美食 food 水果 新鲜水果 苹果",
  "🍐": "pear 美食 food 水果 新鲜水果", "🍊": "tangerine 美食 food 水果 新鲜水果", "🍌": "banana 美食 food 水果 新鲜水果", "🍉": "watermelon 美食 food 水果 新鲜水果",
  "🍇": "grapes 美食 food 水果 新鲜水果", "🍓": "strawberry 美食 food 水果 新鲜水果", "🫐": "blueberries 美食 food 水果 新鲜水果", "🍈": "melon 美食 food 水果 新鲜水果",
  "🍒": "cherries 美食 food 水果 新鲜水果", "🍑": "peach 美食 food 水果 新鲜水果", "🥭": "mango 美食 food 水果 新鲜水果", "🍍": "pineapple 美食 food 水果 新鲜水果",
  "🥥": "coconut 美食 food 水果 新鲜水果", "🥝": "kiwifruit 美食 food 水果 新鲜水果", "🍅": "tomato 美食 food 水果 新鲜水果 蔬菜 青菜 素菜", "🥑": "avocado 美食 food 水果 新鲜水果 蔬菜 青菜 素菜",
  "🥦": "broccoli 美食 food 蔬菜 青菜 素菜", "🥬": "leafy green 美食 food 植物 绿植 叶子 绿叶 环保 自然 蔬菜 青菜 素菜", "🥒": "cucumber 美食 food 蔬菜 青菜 素菜", "🌶️": "hot pepper 美食 food 蔬菜 青菜 素菜",
  "🫑": "bell pepper 美食 food 通知 铃铛 响铃 铃声 蔬菜 青菜 素菜", "🥕": "carrot 美食 food 蔬菜 青菜 素菜", "🥔": "potato 美食 food 蔬菜 青菜 素菜", "🥐": "croissant 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 早餐 早晨 早上 元气",
  "🥯": "bagel 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 早餐 早晨 早上 元气", "🥖": "baguette bread 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 早餐 早晨 早上 元气", "🥨": "pretzel 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 早餐 早晨 早上 元气", "🧇": "waffle 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 早餐 早晨 早上 元气",
  "🧀": "cheese wedge 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🍳": "cooking 美食 food 煎蛋 荷包蛋 做饭 下厨 煮", "🥚": "egg 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 早餐 早晨 早上 元气", "🥓": "bacon 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 早餐 早晨 早上 元气",
  "🥞": "pancakes 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶 早餐 早晨 早上 元气", "🍔": "hamburger 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🍟": "french fries 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🍕": "slice of pizza 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料",
  "🌭": "hot dog 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🥪": "sandwich 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🌮": "taco 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🌯": "burrito 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料",
  "🥗": "green salad 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🍿": "popcorn 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🧈": "butter 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料 早餐 早晨 早上 元气", "🍱": "bento box 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料",
  "🍜": "steaming bowl 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🍣": "sushi 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🍤": "fried shrimp 美食 food 动物 宠物 小动物 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🍚": "cooked rice 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料 早餐 早晨 早上 元气",
  "🍙": "rice ball 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料 早餐 早晨 早上 元气", "🍢": "oden 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🍡": "dango 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料", "🍧": "shaved ice 美食 food 食物 快餐 吃饭 午餐 晚餐 好吃 料理 日料",
  "🍨": "ice cream 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🍦": "soft ice cream 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🥧": "pie 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🧁": "cupcake 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶",
  "🍩": "doughnut 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🍪": "cookie 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🍫": "chocolate bar 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🍬": "candy 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶",
  "🍭": "lollipop 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🍮": "custard 美食 food 面包 甜点 蛋糕 零食 烘焙 甜品 糕点 下午茶", "🍯": "honey pot 美食 food 蜂蜜 蜜糖", "🥛": "glass of milk 美食 food 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒",
  "🍵": "teacup without handle 美食 food 茶 喝茶 茶杯 清茶 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒", "🍶": "sake bottle and cup 美食 food 茶 喝茶 茶杯 清茶 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒", "🍺": "beer mug 美食 food 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒", "🍻": "clinking beer mugs 美食 food 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒",
  "🥂": "clinking glasses 美食 food 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒", "🍷": "wine glass 美食 food 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒", "🥃": "tumbler glass 美食 food 饮料 酒 牛奶 喝水 干杯 喝酒 啤酒 红酒 敬酒", "🏀": "basketball and hoop 活动 activity 运动 体育 健身 锻炼 比赛 竞技",
  "🏈": "american football 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🏉": "rugby football 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🎾": "tennis racquet and ball 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🎱": "billiards 活动 activity 运动 体育 健身 锻炼 比赛 竞技",
  "🏓": "table tennis paddle and ball 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🏸": "badminton racquet and shuttlecock 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🥊": "boxing glove 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🥋": "martial arts uniform 活动 activity 运动 体育 健身 锻炼 比赛 竞技",
  "🎮": "video game 活动 activity 视频 电影 影视 剪辑 大片 游戏 电竞 娱乐 玩 棋牌 桌游 街机", "🕹️": "joystick 活动 activity 游戏 电竞 娱乐 玩 棋牌 桌游 街机", "🎲": "game die 活动 activity 游戏 电竞 娱乐 玩 棋牌 桌游 街机", "🎰": "slot machine 活动 activity 游戏 电竞 娱乐 玩 棋牌 桌游 街机",
  "🎳": "bowling 活动 activity 游戏 电竞 娱乐 玩 棋牌 桌游 街机", "🎭": "performing arts 活动 activity 游戏 电竞 娱乐 玩 棋牌 桌游 街机", "🎤": "microphone 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌", "🎧": "headphone 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌",
  "🎼": "musical score 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌", "🎹": "musical keyboard 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌 电脑 设备 科技 数码 手机 办公设备 硬件", "🥁": "drum with drumsticks 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌", "🎷": "saxophone 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌",
  "🎺": "trumpet 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌", "🎸": "guitar 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌", "🪕": "banjo 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌", "🎻": "violin 活动 activity 音乐 歌 歌曲 唱歌 乐器 音频 听歌",
  "🏅": "sports medal 活动 activity 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖", "🥇": "first place medal 活动 activity 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖", "🥈": "second place medal 活动 activity 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖", "🥉": "third place medal 活动 activity 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖",
  "🏋️": "weight lifter 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🤸": "person doing cartwheel 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🤺": "fencer 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🤾": "handball 活动 activity 运动 体育 健身 锻炼 比赛 竞技",
  "🏊": "swimmer 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🚴": "bicyclist 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🚵": "mountain bicyclist 活动 activity 旅行 出游 旅游 度假 出行 风景 地图 山 爬山 登山 徒步 山峰 运动 体育 健身 锻炼 比赛 竞技", "🧘": "person in lotus position 活动 activity 运动 体育 健身 锻炼 比赛 竞技",
  "🎿": "ski and ski boot 活动 activity 雪 下雪 冬天 冷 冰 冰雪 运动 体育 健身 锻炼 比赛 竞技", "🏂": "snowboarder 活动 activity 雪 下雪 冬天 冷 冰 冰雪 运动 体育 健身 锻炼 比赛 竞技", "🛹": "skateboard 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "⛸️": "ice skate 活动 activity 雪 下雪 冬天 冷 冰 冰雪 运动 体育 健身 锻炼 比赛 竞技",
  "🥌": "curling stone 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🎣": "fishing pole and fish 活动 activity 海 大海 海洋 水 浪 海边 海浪 运动 体育 健身 锻炼 比赛 竞技 动物 宠物 小动物", "🏹": "bow and arrow 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🎽": "running shirt with sash 活动 activity 运动 体育 健身 锻炼 比赛 竞技",
  "🥅": "goal net 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "⛳": "flag in hole 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🏌️": "golfer 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🏄": "surfer 活动 activity 运动 体育 健身 锻炼 比赛 竞技",
  "🏇": "horse racing 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🧗": "person climbing 活动 activity 山 爬山 登山 徒步 山峰 运动 体育 健身 锻炼 比赛 竞技", "🤿": "diving mask 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "🪂": "parachute 活动 activity 运动 体育 健身 锻炼 比赛 竞技",
  "🤼": "wrestlers 活动 activity 运动 体育 健身 锻炼 比赛 竞技", "⛷️": "skier 活动 activity 雪 下雪 冬天 冷 冰 冰雪 运动 体育 健身 锻炼 比赛 竞技", "💻": "personal computer 物件 objects 工作 办公 公司 职场 上班 面试 电脑 设备 科技 数码 手机 办公设备 硬件", "🖥️": "desktop computer 物件 objects 工作 办公 公司 职场 上班 面试 电脑 设备 科技 数码 手机 办公设备 硬件",
  "🖨️": "printer 物件 objects 工作 办公 公司 职场 上班 面试 电脑 设备 科技 数码 手机 办公设备 硬件", "⌨️": "keyboard 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "🖱️": "three button mouse 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "🖲️": "trackball 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件",
  "💽": "minidisc 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "💾": "floppy disk 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "💿": "optical disc 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "📀": "dvd 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件",
  "📱": "mobile phone 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "☎️": "black telephone 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "📞": "telephone receiver 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "📟": "pager 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件",
  "📠": "fax machine 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "📺": "television 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "📻": "radio 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "🎙️": "studio microphone 物件 objects 音乐 歌 歌曲 唱歌 乐器 音频 听歌 电脑 设备 科技 数码 手机 办公设备 硬件",
  "⏱️": "stopwatch 物件 objects 日历 日程 日期 时间 安排 排期 提醒 闹钟 时钟 定时 钟表 手表 计时 倒计时", "⏲️": "timer clock 物件 objects 日历 日程 日期 时间 安排 排期 提醒 闹钟 时钟 定时 钟表 手表 计时 倒计时", "🕰️": "mantelpiece clock 物件 objects 日历 日程 日期 时间 安排 排期 提醒 闹钟 时钟 定时 钟表 手表 计时 倒计时", "⌛": "hourglass 物件 objects 日历 日程 日期 时间 安排 排期 提醒 闹钟 时钟 定时 钟表 手表 计时 倒计时",
  "⏳": "hourglass with flowing sand 物件 objects 日历 日程 日期 时间 安排 排期 提醒 闹钟 时钟 定时 钟表 手表 计时 倒计时", "📡": "satellite antenna 物件 objects 电脑 设备 科技 数码 手机 办公设备 硬件", "🔋": "battery 物件 objects 雷 闪电 打雷 充电 电力 高压 电 电脑 设备 科技 数码 手机 办公设备 硬件", "🔌": "electric plug 物件 objects 雷 闪电 打雷 充电 电力 高压 电 电脑 设备 科技 数码 手机 办公设备 硬件",
  "🔦": "electric torch 物件 objects 雷 闪电 打雷 充电 电力 高压 电 电脑 设备 科技 数码 手机 办公设备 硬件", "🕯️": "candle 物件 objects 蜡烛 烛光", "🧯": "fire extinguisher 物件 objects 火 热门 燃烧 爆款 火苗", "🛢️": "oil drum 物件 objects 汽油 油桶 燃料 石油",
  "💰": "money bag 物件 objects 钱 支付 财务 工资 收入 银行 购物 理财 花钱 买东西 商场 逛街 消费", "💵": "banknote with dollar sign 物件 objects 钱 支付 财务 工资 收入 银行 购物 理财 花钱", "💳": "credit card 物件 objects 钱 支付 财务 工资 收入 银行 购物 理财 花钱 买东西 商场 逛街 消费", "🧾": "receipt 物件 objects 数据 图表 报表 统计 分析 增长 趋势 业绩 钱 支付 财务 工资 收入 银行 购物 理财 花钱",
  "💹": "chart with upwards trend and yen sign 物件 objects 数据 图表 报表 统计 分析 增长 趋势 业绩 钱 支付 财务 工资 收入 银行 购物 理财 花钱", "✉️": "envelope 物件 objects 消息 聊天 评论 沟通 对话 短信 邮件 邮箱 寄件 收件 快递 包裹", "📧": "e-mail symbol 物件 objects 消息 聊天 评论 沟通 对话 短信 邮件 邮箱 寄件 收件 快递 包裹", "📨": "incoming envelope 物件 objects 消息 聊天 评论 沟通 对话 短信 邮件 邮箱 寄件 收件 快递 包裹",
  "📩": "envelope with downwards arrow above 物件 objects 消息 聊天 评论 沟通 对话 短信 邮件 邮箱 寄件 收件 快递 包裹", "📤": "outbox tray 物件 objects 邮件 邮箱 寄件 收件 快递 包裹", "📥": "inbox tray 物件 objects 邮件 邮箱 寄件 收件 快递 包裹", "📦": "package 物件 objects 邮件 邮箱 寄件 收件 快递 包裹",
  "📫": "closed mailbox with raised flag 物件 objects 邮件 邮箱 寄件 收件 快递 包裹", "📮": "postbox 物件 objects 邮件 邮箱 寄件 收件 快递 包裹", "🗳️": "ballot box with ballot 物件 objects 投票 选举 选票", "✏️": "pencil 物件 objects 笔记本 写字 笔 铅笔 钢笔 画笔 尺子",
  "🖊️": "lower left ballpoint pen 物件 objects 笔记本 写字 笔 铅笔 钢笔 画笔 尺子", "🖌️": "lower left paintbrush 物件 objects 设计 画画 艺术 绘画 调色板 颜料 笔记本 写字 笔 铅笔 钢笔 画笔 尺子", "🖍️": "lower left crayon 物件 objects 设计 画画 艺术 绘画 调色板 颜料 笔记本 写字 笔 铅笔 钢笔 画笔 尺子", "📐": "triangular ruler 物件 objects 笔记本 写字 笔 铅笔 钢笔 画笔 尺子",
  "📏": "straight ruler 物件 objects 笔记本 写字 笔 铅笔 钢笔 画笔 尺子", "📍": "round pushpin 物件 objects 清单 待办 列表 任务 计划 备忘 标记 收藏 书签 重点 置顶 图钉 定位 位置 坐标 指南针", "✂️": "black scissors 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🗃️": "card file box 物件 objects 文档 文件 笔记 页面 纸张 资料 归档",
  "🗄️": "file cabinet 物件 objects 文档 文件 笔记 页面 纸张 资料 归档 工作 办公 公司 职场 上班 面试", "🗑️": "wastebasket 物件 objects 文档 文件 笔记 页面 纸张 资料 归档", "🔒": "lock 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复 密码 安全 锁 加密 隐私", "🔓": "open lock 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复 密码 安全 锁 加密 隐私",
  "🔑": "key 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复 密码 安全 锁 加密 隐私", "🗝️": "old key 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复 密码 安全 锁 加密 隐私", "🔨": "hammer 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🪓": "axe 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复",
  "⛏️": "pick 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🔧": "wrench 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🔩": "nut and bolt 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "⚙️": "gear 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复",
  "🧰": "toolbox 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🧲": "magnet 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🧪": "test tube 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🧫": "petri dish 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复",
  "🧬": "dna double helix 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🔬": "microscope 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🔭": "telescope 物件 objects 工具 维修 设置 配置 开发 工程 调试 修复", "🛒": "shopping trolley 物件 objects 钱 支付 财务 工资 收入 银行 购物 理财 花钱 买东西 商场 逛街 消费",
  "🎒": "school satchel 物件 objects 工作 办公 公司 职场 上班 面试 学习 学校 教育 课程 知识 读书 购物 买东西 商场 逛街 消费 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜", "🧸": "teddy bear 物件 objects 玩具 泰迪熊 玩偶 熊", "🪁": "kite 物件 objects 风筝 放风筝", "🧵": "spool of thread 物件 objects 线 针线 缝补",
  "🧶": "ball of yarn 物件 objects 毛线 编织 团", "🪡": "sewing needle 物件 objects 线 针线 缝补", "🪢": "knot 物件 objects 打结 绳子 结", "👓": "eyeglasses 物件 objects 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜",
  "🕶️": "dark sunglasses 物件 objects 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜", "🥽": "goggles 物件 objects 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜", "🥼": "lab coat 物件 objects 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜", "🦺": "safety vest 物件 objects 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜",
  "👔": "necktie 物件 objects 工作 办公 公司 职场 上班 面试 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜", "👗": "dress 物件 objects 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜", "👑": "crown 物件 objects 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜", "💄": "lipstick 物件 objects 衣服 穿搭 时尚 服装 领带 裙子 帽子 皇冠 口红 眼镜",
  "🧡": "orange heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "💛": "yellow heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "💚": "green heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "💙": "blue heart 符号 symbols 心 爱心 喜欢 爱 红心 心动",
  "💜": "purple heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "🖤": "black heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "🤍": "white heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "🤎": "brown heart 符号 symbols 心 爱心 喜欢 爱 红心 心动",
  "💔": "broken heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "❣️": "heavy heart exclamation mark ornament 符号 symbols 心 爱心 喜欢 爱 红心 心动 感叹号 注意 强调 重要 警告", "💕": "two hearts 符号 symbols 心 爱心 喜欢 爱 红心 心动", "💞": "revolving hearts 符号 symbols 心 爱心 喜欢 爱 红心 心动",
  "💓": "beating heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "💗": "growing heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "💖": "sparkling heart 符号 symbols 心 爱心 喜欢 爱 红心 心动", "💘": "heart with arrow 符号 symbols 心 爱心 喜欢 爱 红心 心动",
  "💝": "heart with ribbon 符号 symbols 心 爱心 喜欢 爱 红心 心动", "☮️": "peace symbol 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳", "✝️": "latin cross 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳", "☪️": "star and crescent 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳",
  "🕉️": "om symbol 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳", "☸️": "wheel of dharma 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳", "✡️": "star of david 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳", "🔯": "six pointed star with middle dot 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳",
  "🕎": "menorah with nine branches 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳", "☯️": "yin yang 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳", "☦️": "orthodox cross 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳", "🛐": "place of worship 符号 symbols 宗教 信仰 祈祷 佛 十字架 和平 阴阳",
  "♈": "aries 符号 symbols 星座 占星 运势 白羊座 白羊", "♉": "taurus 符号 symbols 星座 占星 运势 金牛座 金牛", "♊": "gemini 符号 symbols 星座 占星 运势 双子座 双子", "♋": "cancer 符号 symbols 星座 占星 运势 巨蟹座 巨蟹",
  "♌": "leo 符号 symbols 星座 占星 运势 狮子座 狮子", "♍": "virgo 符号 symbols 星座 占星 运势 处女座 处女", "♎": "libra 符号 symbols 星座 占星 运势 天秤座 天秤", "♏": "scorpius 符号 symbols 星座 占星 运势 天蝎座 天蝎",
  "♐": "sagittarius 符号 symbols 星座 占星 运势 射手座 射手", "♑": "capricorn 符号 symbols 星座 占星 运势 摩羯座 摩羯", "♒": "aquarius 符号 symbols 星座 占星 运势 水瓶座 水瓶", "♓": "pisces 符号 symbols 星座 占星 运势 双鱼座 双鱼",
  "🆔": "squared id 符号 symbols 号码 身份 编号 身份证", "⚛️": "atom symbol 符号 symbols 原子 物理 科学", "☢️": "radioactive sign 符号 symbols 辐射 核 危险", "☣️": "biohazard sign 符号 symbols 辐射 核 危险",
  "📴": "mobile phone off 符号 symbols 电脑 设备 科技 数码 手机 办公设备 硬件", "📳": "vibration mode 符号 symbols 震动 手机模式 静音 禁用", "📵": "no mobile phones 符号 symbols 震动 手机模式 静音 禁用", "🔕": "bell with cancellation stroke 符号 symbols 通知 铃铛 响铃 铃声 声音 音量 静音 喇叭 扬声器 有声",
  "🔇": "speaker with cancellation stroke 符号 symbols 声音 音量 静音 喇叭 扬声器 有声", "🔈": "speaker 符号 symbols 声音 音量 静音 喇叭 扬声器 有声", "🔉": "speaker with one sound wave 符号 symbols 声音 音量 静音 喇叭 扬声器 有声", "🔊": "speaker with three sound waves 符号 symbols 声音 音量 静音 喇叭 扬声器 有声",
  "➕": "heavy plus sign 符号 symbols 数学 运算 加减乘除 等于 计算 公式", "➖": "heavy minus sign 符号 symbols 数学 运算 加减乘除 等于 计算 公式", "➗": "heavy division sign 符号 symbols 数学 运算 加减乘除 等于 计算 公式", "✖️": "heavy multiplication x 符号 symbols 数学 运算 加减乘除 等于 计算 公式",
  "🟰": "heavy equals sign 符号 symbols 数学 运算 加减乘除 等于 计算 公式", "♾️": "permanent paper sign 符号 symbols 循环 无限 永久", "‼️": "double exclamation mark 符号 symbols 感叹号 注意 强调 重要 警告", "⁉️": "exclamation question mark 符号 symbols 问号 疑问 为什么 帮助 不懂",
  "❓": "black question mark ornament 符号 symbols 问号 疑问 为什么 帮助 不懂", "❔": "white question mark ornament 符号 symbols 问号 疑问 为什么 帮助 不懂", "❕": "white exclamation mark ornament 符号 symbols 感叹号 注意 强调 重要 警告", "❗": "heavy exclamation mark symbol 符号 symbols 感叹号 注意 强调 重要 警告",
  "〰️": "wavy dash 符号 symbols 波浪线", "💱": "currency exchange 符号 symbols 钱 支付 财务 工资 收入 银行 购物 理财 花钱", "💲": "heavy dollar sign 符号 symbols 钱 支付 财务 工资 收入 银行 购物 理财 花钱", "💶": "banknote with euro sign 符号 symbols 钱 支付 财务 工资 收入 银行 购物 理财 花钱",
  "💷": "banknote with pound sign 符号 symbols 钱 支付 财务 工资 收入 银行 购物 理财 花钱", "💴": "banknote with yen sign 符号 symbols 钱 支付 财务 工资 收入 银行 购物 理财 花钱", "☑️": "ballot box with check 符号 symbols 清单 待办 列表 任务 计划 备忘 完成 正确 确认 通过 对勾 成功 搞定", "✔️": "heavy check mark 符号 symbols 完成 正确 确认 通过 对勾 成功 搞定",
  "❌": "cross mark 符号 symbols 错误 失败 不行 叉 取消 打叉", "❎": "negative squared cross mark 符号 symbols 错误 失败 不行 叉 取消 打叉", "💯": "hundred points symbol 符号 symbols 礼物 奖励 奖品 成就 荣誉 冠军 奖杯 领奖 点赞 赞 棒 厉害 牛 加油 好的 顶 手势", "💢": "anger symbol 符号 symbols 生气 愤怒 烦 无语 翻白眼 白眼",
  "💥": "collision symbol 符号 symbols 碰撞 爆炸 冲击 撞击", "💫": "dizzy symbol 符号 symbols 星 星星 闪耀 亮点 闪亮", "💦": "splashing sweat symbol 符号 symbols 汗水 流汗 汗", "💨": "dash symbol 符号 symbols 风 飞奔 快 烟",
  "🕳️": "hole 符号 symbols 洞 漏洞 坑", "💭": "thought balloon 符号 symbols 消息 聊天 评论 沟通 对话 短信", "🗯️": "right anger bubble 符号 symbols 消息 聊天 评论 沟通 对话 短信 生气 愤怒 烦 无语 翻白眼 白眼 咒骂", "💤": "sleeping symbol 符号 symbols 睡觉 晚安 困 睡眠 休息 摸鱼 打呼"
};

const VIDEO_EXT = /\.(mp4|mov|webm)$/i;
const IMAGE_EXT = /\.(jpe?g|png|gif|svg|webp|bmp|avif)$/i;

const FIELDS = [
  { id: "banner", namesKey: "customBannerField", group: "banner" },
  { id: "xPosition", namesKey: "customXPositionField", settingKey: "xPosition", folderKey: "xPosition", group: "banner" },
  { id: "yPosition", namesKey: "customYPositionField", settingKey: "yPosition", folderKey: "yPosition", group: "banner" },
  { id: "contentStart", namesKey: "customContentStartField", settingKey: "contentStartPosition", folderKey: "contentStartPosition", group: "banner" },
  { id: "imageDisplay", namesKey: "customImageDisplayField", settingKey: "imageDisplay", folderKey: "imageDisplay", group: "banner" },
  { id: "imageRepeat", namesKey: "customImageRepeatField", settingKey: "imageRepeat", folderKey: "imageRepeat", group: "banner" },
  { id: "maxWidth", namesKey: "customBannerMaxWidthField", settingKey: "bannerMaxWidth", group: "banner" },
  { id: "alignment", namesKey: "customBannerAlignmentField", default: "center", group: "banner" },
  { id: "height", namesKey: "customBannerHeightField", settingKey: "bannerHeight", folderKey: "bannerHeight", group: "banner" },
  { id: "fade", namesKey: "customFadeField", settingKey: "fade", folderKey: "fade", group: "banner" },
  { id: "borderRadius", namesKey: "customBorderRadiusField", settingKey: "borderRadius", folderKey: "borderRadius", group: "banner" },
  { id: "titleColor", namesKey: "customTitleColorField", settingKey: "titleColor", folderKey: "titleColor", group: "banner" },
  { id: "shuffle", namesKey: "customBannerShuffleField", group: "banner" },
  { id: "icon", namesKey: "customBannerIconField", group: "icon" },
  { id: "iconImage", namesKey: "customBannerIconImageField", group: "icon" },
  { id: "pageIcon", namesKey: "customPageIconField", group: "page-icon" },
  { id: "pageIconSize", namesKey: "customPageIconSizeField", settingKey: "pageIconSize", group: "page-icon" },
  { id: "pageIconOffset", namesKey: "customPageIconOffsetField", settingKey: "pageIconOffset", group: "page-icon" },
  { id: "confetti", namesKey: "customBannerConfettiField", group: "confetti" }
];
const FIELDS_BY_ID = Object.create(null);
FIELDS.forEach(function (f) { FIELDS_BY_ID[f.id] = f; });

const DEFAULT_SETTINGS = {
  apiProvider: "all",
  pexelsApiKey: "",
  pixabayApiKey: "",
  flickrApiKey: "",
  unsplashApiKey: "",
  imageSize: "medium",
  imageOrientation: "landscape",
  numberOfImages: 10,
  defaultKeywords: "nature, abstract, landscape, technology, art, cityscape, wildlife, ocean, mountains, forest, space, architecture, food, travel, science, music, sports, fashion, business, education, health, culture, history, weather, transportation, industry, people, animals, plants, patterns",
  xPosition: 50,
  yPosition: 60,
  customBannerField: ["banner"],
  customXPositionField: ["banner-x", "x"],
  customYPositionField: ["banner-y", "y"],
  customContentStartField: ["content-start"],
  customImageDisplayField: ["banner-display"],
  customImageRepeatField: ["banner-repeat"],
  customBannerMaxWidthField: ["banner-max-width"],
  customBannerAlignmentField: ["banner-align"],
  customBannerHeightField: ["banner-height"],
  customFadeField: ["banner-fade"],
  customBorderRadiusField: ["banner-radius"],
  customTitleColorField: ["banner-inline-title-color"],
  customBannerShuffleField: ["banner-shuffle"],
  customBannerIconField: ["icon"],
  customBannerIconImageField: ["icon-image"],
  customPageIconField: ["page-icon"],
  customPageIconSizeField: ["page-icon-size"],
  customPageIconOffsetField: ["page-icon-offset"],
  customBannerConfettiField: ["banner-confetti"],
  contentStartPosition: 350,
  imageDisplay: "cover",
  imageRepeat: false,
  bannerHeight: 350,
  bannerMaxWidth: 2560,
  bannerMaxWidthReadable: false,
  bannerPositionTransition: true,
  fade: -40,
  bannerFadeInAnimationDuration: 300,
  borderRadius: 17,
  showPinIcon: false,
  pinnedImageFolder: "banners-images",
  pinnedImageFilename: "banner-image",
  useNoteFilenameForBanner: false,
  imagePropertyFormat: "image",
  showReleaseNotes: true,
  lastVersion: null,
  showRefreshIcon: false,
  showViewImageIcon: false,
  titleColor: "var(--inline-title-color)",
  // v1.5：移除 banner 右上角「旗」按钮，入口统一收敛到命令/菜单/右栏面板。
  selectImageIconOpacity: 40,
  // v1.5：默认高度、拖拽、page-icon 与移动端适配
  bannerHeightMobile: 200,
  bannerMobileMaxVh: 35,
  enableDragResize: true,
  enableDragFocus: true,
  mobileLongPressMs: 250,
  pageIconEnabled: true,
  pageIconSize: 48,
  pageIconAlignInlineTitle: true,
  // v1.6：page-icon 居左/居右（与页内标题相邻或在独立行中）
  pageIconAlign: "left",
  pageIconGap: 12,
  // v1.7：页面图标（及页内标题行）距 banner 左右边界的内缩
  pageIconOffset: 16
};

function sField(key, label, type, extra) {
  const out = { key: key, label: label, type: type || "text" };
  if (extra) Object.keys(extra).forEach(function (k) { out[k] = extra[k]; });
  return out;
}

const SETTING_SCHEMA = [
  sField("imagePropertyFormat", "图片属性格式", "select", { options: [["image", "纯路径"], ["[[image]]", "Wiki 链接"], ["![[image]]", "嵌入 Wiki 链接"]] }),
  sField("bannerHeight", "默认横幅高度(px)", "number", { min: 80, max: 900 }),
  sField("bannerHeightMobile", "移动端默认高度(px)", "number", { min: 80, max: 900 }),
  sField("bannerMobileMaxVh", "移动端高度上限(视口%)", "number", { min: 20, max: 80 }),
  sField("enableDragResize", "拖拽缩放横幅高度", "boolean"),
  sField("enableDragFocus", "拖拽调整图片焦点", "boolean"),
  sField("mobileLongPressMs", "移动端长按触发焦点拖拽(ms)", "number", { min: 100, max: 800 }),
  sField("pageIconEnabled", "启用页面图标", "boolean"),
  sField("pageIconSize", "页面图标尺寸(px)", "number", { min: 24, max: 240 }),
  sField("pageIconAlignInlineTitle", "页内标题与页面图标同一行", "boolean"),
  sField("pageIconAlign", "页面图标对齐", "select", { options: [["left", "居左"], ["right", "居右"]] }),
  sField("pageIconOffset", "页面图标距横幅边界(px)", "number", { min: 0, max: 600 }),
  sField("pageIconGap", "页面图标与标题间距(px)", "number", { min: 0, max: 48 }),
  sField("contentStartPosition", "正文起始位置(px)", "number", { min: 0, max: 900 }),
  sField("xPosition", "默认焦点 X(%)", "number", { min: 0, max: 100 }),
  sField("yPosition", "默认焦点 Y(%)", "number", { min: 0, max: 100 }),
  sField("bannerMaxWidth", "横幅最大宽度(px)", "number", { min: 200, max: 4000 }),
  sField("bannerMaxWidthReadable", "匹配可读行宽", "boolean"),
  sField("bannerPositionTransition", "位置变化时动画", "boolean"),
  sField("fade", "渐变强度", "number", { min: -100, max: 100 }),
  sField("bannerFadeInAnimationDuration", "淡入时长(ms)", "number", { min: 0, max: 2000 }),
  sField("borderRadius", "圆角(px)", "number", { min: 0, max: 80 }),
  sField("bannerGap", "横幅与正文间距(px)", "number", { min: 0, max: 120 }),
  sField("imageDisplay", "显示模式", "select", { options: [["cover", "cover"], ["contain", "contain"], ["auto", "auto"]] }),
  sField("imageRepeat", "平铺", "boolean"),
  sField("alignment", "横幅对齐", "select", { options: [["center", "居中"], ["left", "左"], ["right", "右"]] }),
  sField("titleColor", "标题颜色", "text", { placeholder: "var(--inline-title-color)" }),
  sField("showPinIcon", "显示 Pin 按钮", "boolean"),
  sField("showRefreshIcon", "显示 Refresh 按钮", "boolean"),
  sField("showViewImageIcon", "显示 View 按钮", "boolean"),
  sField("pinnedImageFolder", "默认保存目录", "text"),
  sField("pinnedImageFilename", "默认保存文件名", "text"),
  sField("useNoteFilenameForBanner", "用笔记名命名图片", "boolean"),
  sField("defaultKeywords", "默认关键词", "textarea", { rows: 3 }),
  sField("apiProvider", "图床来源", "select", { options: [["all", "自动"], ["pexels", "Pexels"], ["unsplash", "Unsplash"], ["pixabay", "Pixabay"], ["flickr", "Flickr"]] }),
  sField("imageSize", "图片尺寸", "select", { options: [["small", "small"], ["medium", "medium"], ["large", "large"], ["original", "original"]] }),
  sField("imageOrientation", "图片方向", "select", { options: [["landscape", "横向"], ["portrait", "纵向"], ["square", "方形"]] }),
  sField("numberOfImages", "每次返回数量", "number", { min: 1, max: 30 }),
  sField("showReleaseNotes", "显示版本提示", "boolean"),

  sField("pexelsApiKey", "Pexels API Key", "password", { secret: true }),
  sField("unsplashApiKey", "Unsplash Access Key", "password", { secret: true }),
  sField("pixabayApiKey", "Pixabay API Key", "password", { secret: true }),
  sField("flickrApiKey", "Flickr API Key", "password", { secret: true }),

  sField("customBannerField", "横幅字段别名", "text"),
  sField("customXPositionField", "X 字段别名", "text"),
  sField("customYPositionField", "Y 字段别名", "text"),
  sField("customContentStartField", "起始位置字段别名", "text"),
  sField("customImageDisplayField", "显示模式字段别名", "text"),
  sField("customImageRepeatField", "平铺字段别名", "text"),
  sField("customBannerMaxWidthField", "最大宽度字段别名", "text"),
  sField("customBannerAlignmentField", "对齐字段别名", "text"),
  sField("customBannerHeightField", "高度字段别名", "text"),
  sField("customFadeField", "渐变字段别名", "text"),
  sField("customBorderRadiusField", "圆角字段别名", "text"),
  sField("customTitleColorField", "标题颜色字段别名", "text"),
  sField("customBannerShuffleField", "轮播字段别名", "text"),
  sField("customPageIconField", "页面图标字段别名", "text"),
  sField("customPageIconSizeField", "页面图标尺寸字段别名", "text"),
  sField("customPageIconOffsetField", "页面图标水平偏移字段别名", "text"),
  sField("customBannerConfettiField", "特效字段别名", "text")
];

const CONFETTI_PRESETS = {
  snow: { shape: "circle", colors: ["#ffffff"], count: 60, speed: 0.6, size: 3 },
  leaves: { shape: "leaf", colors: ["#8fbc5a", "#c7d36f", "#6f8f3a"], count: 45, speed: 0.5, size: 5 },
  "light-rain": { shape: "line", colors: ["#9ecbff"], count: 70, speed: 2.4, size: 6 },
  "heavy-rain": { shape: "line", colors: ["#6fa8ff"], count: 120, speed: 3.2, size: 8 },
  fireworks: { shape: "circle", colors: ["#ff6b6b", "#ffd93d", "#6bcBff"], count: 80, speed: 1.2, size: 3 },
  confetti: { shape: "rect", colors: ["#ff6b6b", "#ffd93d", "#6bcBff", "#7bed9f"], count: 90, speed: 0.9, size: 5 },
  hearts: { shape: "heart", colors: ["#ff7b9c"], count: 40, speed: 0.5, size: 6 },
  sparkles: { shape: "circle", colors: ["#fff3a0", "#ffffff"], count: 70, speed: 0.7, size: 2 },
  bubbles: { shape: "ring", colors: ["#bfe9ff"], count: 45, speed: 0.4, size: 6 },
  petals: { shape: "leaf", colors: ["#ffb3c6", "#ffc9d9"], count: 55, speed: 0.5, size: 4 },
  stars: { shape: "star", colors: ["#ffe066", "#ffffff"], count: 50, speed: 0.6, size: 5 },
  embers: { shape: "circle", colors: ["#ff9f43", "#ff6b35"], count: 60, speed: 0.8, size: 2 },
  mist: { shape: "circle", colors: ["#d9e8ff"], count: 35, speed: 0.2, size: 10 },
  neon: { shape: "rect", colors: ["#00e5ff", "#ff00d4"], count: 60, speed: 1.0, size: 3 }
};

const CSS_TEXT = [
  ".pb-banner{position:relative;width:100%;overflow:hidden;box-sizing:border-box;background:transparent}",
  ".pb-banner-img{position:absolute;top:0;left:0;width:100%;height:100%;max-width:100%;object-fit:cover;object-position:var(--pb-x) var(--pb-y);border-radius:var(--pb-radius);opacity:0;animation:pb-fade var(--pb-fade-in) ease forwards}",
  ".pb-media{position:absolute;inset:0;background-position:var(--pb-x) var(--pb-y);background-size:var(--pb-display);background-repeat:var(--pb-repeat);border-radius:var(--pb-radius);transition:background-position .35s ease;opacity:0;animation:pb-fade var(--pb-fade-in) ease forwards}",
  "video.pb-media{width:100%;height:100%;object-fit:var(--pb-display);object-position:var(--pb-x) var(--pb-y)}",
  ".pb-fade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,var(--pb-fade-top)) 0%,rgba(0,0,0,0) 55%,rgba(0,0,0,var(--pb-fade-bottom)) 100%)}",
  ".pb-actions{position:absolute;right:8px;top:8px;display:flex;gap:6px;z-index:4;opacity:var(--pb-flag-opacity)}",
  ".pb-actions button{border:0;border-radius:6px;background:var(--ui-panel,var(--bg-color,#fff));color:var(--ui-text,var(--text-color,#222));cursor:pointer;padding:3px 7px;font-size:12px;line-height:1.4}",
  ".pb-canvas{position:absolute;inset:0;pointer-events:none;z-index:2}",
  ".pb-view{padding:16px;overflow:auto;font-family:var(--ui-font,var(--text-font,sans-serif));color:var(--ui-text,var(--text-color,#222))}",
  ".pb-view h2{font-size:15px;font-weight:500;margin:0 0 12px}",
  ".pb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px}",
  ".pb-grid button{border:1px solid var(--ui-border,rgba(127,127,127,.3));border-radius:var(--border-radius-md,8px);background:var(--ui-panel,var(--side-bar-bg-color,transparent));color:var(--ui-text,var(--text-color,#222));padding:6px;cursor:pointer;text-align:center}",
  ".pb-grid img{width:100%;height:76px;object-fit:cover;border-radius:5px;display:block;margin-bottom:4px}",
  ".pb-form{display:flex;flex-direction:column;gap:10px;max-width:620px}",
  ".pb-form label{display:flex;align-items:center;gap:10px;font-size:13px}",
  ".pb-form label>span{min-width:96px}",
  ".pb-form input,.pb-form select{flex:1;min-width:0;padding:5px 8px;border-radius:6px;border:1px solid var(--ui-border,rgba(127,127,127,.3));background:var(--ui-bg,var(--bg-color,#fff));color:var(--ui-text,var(--text-color,#222))}",
  ".pb-table{width:100%;border-collapse:collapse;font-size:12px}",
  ".pb-table th,.pb-table td{border-bottom:1px solid var(--ui-border,rgba(127,127,127,.2));padding:6px;text-align:left}",
  ".pb-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}",
  ".pb-note{font-size:12px;opacity:.75;line-height:1.6}",
  ".pb-controls{padding:8px 10px 14px}",
  ".pb-panel-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 8px}",
  ".pb-panel-title{font-size:15px;font-weight:700;margin:0;letter-spacing:.2px}",
  ".pb-panel-sub{font-size:11px;opacity:.6;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".pb-sec{border:1px solid var(--ui-border,rgba(127,127,127,.2));border-radius:10px;margin:0 0 8px;overflow:hidden;background:var(--ui-bg,rgba(127,127,127,.04))}",
  ".pb-sec-head{display:flex;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;border:0;border-radius:0;background:transparent;color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;text-align:left}",
  ".pb-sec-head:hover{background:rgba(127,127,127,.1)}",
  ".pb-sec-head::after{content:\"▾\";font-size:10px;opacity:.55;margin-left:6px;transition:transform .15s ease}",
  ".pb-sec-head.pb-sec-collapsed::after{transform:rotate(-90deg)}",
  ".pb-sec-tag{font-size:10px;font-weight:400;opacity:.55;margin-left:6px}",
  ".pb-sec-body{padding:8px 10px 10px;border-top:1px solid var(--ui-border,rgba(127,127,127,.14));display:flex;flex-direction:column;gap:8px}",
  ".pb-sec-body.pb-sec-closed{display:none}",
  ".pb-sec-body .pb-row{margin-bottom:0}",
  ".pb-sec-body .pb-form{gap:8px}",
  ".pb-slider-row{display:flex;align-items:center;gap:6px;font-size:12px;min-height:24px}",
  ".pb-slider-row>span:first-child{flex:0 0 68px;min-width:68px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".pb-slider-row input[type=range]{flex:1;min-width:0;padding:0}",
  ".pb-range-out{flex:0 0 38px;text-align:right;font-size:11px;opacity:.75;font-variant-numeric:tabular-nums}",
  ".pb-seg{display:flex;gap:4px}",
  ".pb-seg-btn{padding:3px 10px;border-radius:6px;border:1px solid var(--ui-border,rgba(127,127,127,.3));background:transparent;color:inherit;cursor:pointer;font-size:12px}",
  ".pb-seg-btn.pb-seg-active{background:var(--ui-accent,var(--accent-color,#4c8bf5));border-color:transparent;color:#fff}",
  ".pb-inline-editor{display:flex;gap:6px;align-items:center}",
  ".pb-inline-editor input{flex:1;min-width:0;padding:4px 7px;font-size:12px;border-radius:6px;border:1px solid var(--ui-border,rgba(127,127,127,.3));background:var(--ui-bg,var(--bg-color,#fff));color:var(--ui-text,var(--text-color,#222))}",
  ".pb-preview-box{max-height:160px;overflow:hidden;border-radius:8px;border:1px solid var(--ui-border,rgba(127,127,127,.2))}",
  ".pb-preview-box img,.pb-preview-box video{display:block;width:100%;max-height:160px;object-fit:cover}",
  ".pb-gallery-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 10px;font-size:12px}",
  ".pb-controls .pb-form label{gap:6px;font-size:12px}",
  ".pb-controls button{padding:4px 8px;font-size:12px}",
  ".pb-controls .pb-sec-head{padding:8px 10px;border:0}",
  ".pb-controls .pb-note{font-size:11px}",
  // v1.5：拖拽缩放手柄、焦点拖拽态、页面图标与页内标题相邻布局
  ".pb-widget-root{position:relative;width:100%;box-sizing:border-box}",
  ".pb-resize-handle{position:absolute;left:0;right:0;bottom:0;height:14px;z-index:6;cursor:ns-resize;touch-action:none;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .15s ease}",
  ".pb-resize-grip{width:44px;height:4px;border-radius:999px;background:rgba(255,255,255,.85);box-shadow:0 1px 3px rgba(0,0,0,.35)}",
  ".pb-resize-handle:hover,.pb-banner.pb-resizing .pb-resize-handle{opacity:1}",
  ".pb-banner.pb-resizing{user-select:none;cursor:ns-resize}",
  ".pb-banner.pb-dragging-focus{touch-action:none;user-select:none;cursor:grabbing}",
  ".pb-page-header{display:flex;align-items:center;gap:var(--pb-page-icon-gap,12px);padding:10px 0 6px;min-height:calc(var(--pb-page-icon-size,48px) + 16px);box-sizing:border-box}",
  ".pb-page-header-hidden{display:none!important}",
  ".pb-page-title{font-size:28px;font-weight:700;line-height:1.3;color:var(--text-normal,var(--text-color,#222));min-width:0;flex:0 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".pb-page-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:var(--pb-page-icon-size,48px);height:var(--pb-page-icon-size,48px);font-size:calc(var(--pb-page-icon-size,48px) * .78);line-height:1;user-select:none;cursor:pointer;border-radius:10px;vertical-align:middle;touch-action:pan-y}",
  ".pb-page-icon img{width:100%;height:100%;object-fit:contain;display:block;border-radius:10px}",
  ".pb-page-icon.pb-icon-dragging{cursor:grabbing;opacity:.9}",
  ".pb-icon-resize{position:absolute;right:-5px;bottom:-5px;width:18px;height:18px;border-radius:50%;background:var(--ui-panel,var(--bg-color,#fff));border:1px solid var(--ui-border,rgba(127,127,127,.55));box-shadow:0 1px 4px rgba(0,0,0,.3);cursor:nwse-resize;opacity:0;transition:opacity .15s ease;touch-action:none;z-index:2}",
  ".pb-icon-resize::after{content:\"\";position:absolute;left:5px;top:7px;width:7px;height:1.5px;border-radius:1px;background:var(--ui-text,var(--text-color,#444));transform:rotate(45deg)}",
  ".pb-page-icon:hover .pb-icon-resize,.pb-page-icon.pb-icon-resizing .pb-icon-resize{opacity:1}",
  ".pb-icon-badge{position:absolute;left:50%;top:-24px;transform:translateX(-50%);padding:1px 6px;border-radius:6px;background:rgba(0,0,0,.75);color:#fff;font-size:11px;line-height:1.6;white-space:nowrap;pointer-events:none;z-index:3}",
  ".pb-emoji-pop{position:fixed;left:8px;top:8px;z-index:2147483000;width:296px;max-width:calc(100vw - 16px);box-sizing:border-box;padding:10px;border-radius:12px;background:var(--ui-panel,var(--bg-color,#fff));color:var(--ui-text,var(--text-color,#222));border:1px solid var(--ui-border,rgba(127,127,127,.3));box-shadow:0 10px 30px rgba(0,0,0,.28);font-family:var(--ui-font,var(--text-font,system-ui,sans-serif))}",
  ".pb-emoji-title{font-size:12px;font-weight:600;margin:0 0 6px;opacity:.8}",
  ".pb-emoji-chooser{display:flex;flex-direction:column;gap:4px;margin-bottom:8px}",
  ".pb-emoji-tabs{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:2px}",
  ".pb-emoji-tab{padding:2px 8px;border-radius:999px;border:1px solid var(--ui-border,rgba(127,127,127,.3));background:transparent;color:inherit;font-size:11px;cursor:pointer;line-height:1.6}",
  ".pb-emoji-tab:hover{background:rgba(127,127,127,.14)}",
  ".pb-emoji-tab.pb-emoji-tab-active{background:var(--ui-accent,var(--accent-color,#4c8bf5));border-color:transparent;color:#fff}",
  ".pb-emoji-chooser .pb-emoji-grid{max-height:150px;margin-bottom:0}",
  ".pb-emoji-pop .pb-emoji-grid{max-height:176px}",
  ".pb-emoji-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:2px;max-height:184px;overflow:auto;margin-bottom:8px}",
  ".pb-emoji-grid button{width:100%;height:32px;min-width:0;padding:0;border:0;border-radius:6px;background:transparent;font-size:18px;line-height:1;cursor:pointer;color:inherit;display:flex;align-items:center;justify-content:center}",
  ".pb-emoji-grid button:hover{background:rgba(127,127,127,.18)}",
  ".pb-emoji-grid button.pb-emoji-active{outline:2px solid var(--ui-accent,var(--accent-color,#4c8bf5));outline-offset:-2px}",
  ".pb-emoji-input{width:100%;box-sizing:border-box;padding:6px 8px;border-radius:6px;border:1px solid var(--ui-border,rgba(127,127,127,.3));background:var(--ui-bg,var(--bg-color,#fff));color:var(--ui-text,var(--text-color,#222));font-size:13px;margin-bottom:8px}",
  ".pb-emoji-row{display:flex;gap:6px;align-items:center;justify-content:flex-end}",
  ".pb-emoji-row button{padding:5px 9px;border-radius:6px;border:1px solid var(--ui-border,rgba(127,127,127,.3));background:transparent;color:inherit;cursor:pointer;font-size:12px}",
  ".pb-emoji-row button.pb-emoji-remove{margin-right:auto;color:#e5484d;border-color:rgba(229,72,77,.45)}",
  ".pb-emoji-hint{font-size:11px;opacity:.65;line-height:1.5;margin-top:8px}",
  ".pb-inline-title-row{display:flex;align-items:center;gap:var(--pb-page-icon-gap,12px);flex-wrap:nowrap;width:100%;box-sizing:border-box}",
  ".pb-inline-title-row>textarea.md-inline-title{flex:1 1 auto;min-width:0;width:auto}",
  ".pb-inline-title-row.pb-title-align-right>textarea.md-inline-title{text-align:right}",
  ".pb-inline-title-row>.md-inline-title-meta{flex:0 0 auto;white-space:nowrap}",
  "@keyframes pb-fade{to{opacity:1}}",
  "@media(hover:hover)and(pointer:fine){.pb-resize-handle{opacity:.35}.pb-banner:hover .pb-resize-handle{opacity:.85}}",
  "@media(max-width:640px),(pointer:coarse){.pb-resize-handle{height:40px;align-items:flex-end;padding-bottom:7px;opacity:.7}.pb-resize-grip{width:56px;height:5px}.pb-page-header{padding:8px 0 4px}.pb-page-title{font-size:22px}.pb-page-icon{min-width:0;min-height:0}.pb-page-icon::before{content:\"\";position:absolute;inset:-8px}.pb-icon-resize{opacity:.6;width:22px;height:22px;right:-6px;bottom:-6px}.pb-slider-row>span:first-child{flex-basis:60px;min-width:60px}.pb-emoji-tab{font-size:12px;padding:3px 9px}.pb-emoji-grid button{height:36px;font-size:20px}}",
  "@media(prefers-reduced-motion:reduce){.pb-media,.pb-resize-handle{animation:none;opacity:1;transition:none}}",
  ".reading-mode.hide-reading-images .pb-banner{display:none}",
  ".pb-gal-selected{outline:2px solid var(--ui-accent,var(--accent-color,#4c8bf5));outline-offset:1px}",
  ".pb-controls{scrollbar-width:thin;scrollbar-color:rgba(127,127,127,.3) transparent;overscroll-behavior:contain}",
  ".pb-panel-scroll{scrollbar-width:thin;scrollbar-color:rgba(127,127,127,.3) transparent}",
  ".pb-controls::-webkit-scrollbar,.pb-panel-scroll::-webkit-scrollbar,.pb-emoji-grid::-webkit-scrollbar{width:8px;height:8px}",
  ".pb-controls::-webkit-scrollbar-track,.pb-panel-scroll::-webkit-scrollbar-track,.pb-emoji-grid::-webkit-scrollbar-track{background:transparent}",
  ".pb-controls::-webkit-scrollbar-thumb,.pb-panel-scroll::-webkit-scrollbar-thumb,.pb-emoji-grid::-webkit-scrollbar-thumb{background:rgba(127,127,127,.26);border-radius:999px;border:2px solid transparent;background-clip:padding-box;min-height:40px}",
  ".pb-controls:hover::-webkit-scrollbar-thumb,.pb-panel-scroll:hover::-webkit-scrollbar-thumb,.pb-emoji-grid:hover::-webkit-scrollbar-thumb{background:rgba(127,127,127,.42);background-clip:padding-box}",
  ".pb-controls::-webkit-scrollbar-thumb:hover,.pb-panel-scroll::-webkit-scrollbar-thumb:hover,.pb-emoji-grid::-webkit-scrollbar-thumb:hover{background:rgba(127,127,127,.58);background-clip:padding-box}",
  ".pb-controls::-webkit-scrollbar-thumb:active,.pb-panel-scroll::-webkit-scrollbar-thumb:active,.pb-emoji-grid::-webkit-scrollbar-thumb:active{background:rgba(127,127,127,.7);background-clip:padding-box}",
  ".pb-controls::-webkit-scrollbar-corner,.pb-panel-scroll::-webkit-scrollbar-corner,.pb-emoji-grid::-webkit-scrollbar-corner{background:transparent}",
  ".pb-emoji-grid{scrollbar-width:thin;scrollbar-color:rgba(127,127,127,.26) transparent;overscroll-behavior:contain}",
  ".pb-emoji-empty{grid-column:1/-1;padding:10px 4px;font-size:12px;opacity:.62;text-align:center;line-height:1.5}"
].join("\n");

const MOBILE_MQ = "(max-width: 640px), (pointer: coarse)";
// Morz「显示页面内标题」的 DOM 选择器候选（按优先级）。未命中时回退到横幅下方独立行，并用文件名作为页内标题填充。
const INLINE_TITLE_SELECTORS = [
  ".md-inline-title",
  ".mz-inline-title",
  ".inline-title",
  "#inline-title",
  ".page-inline-title",
  ".doc-inline-title",
  ".editor-inline-title",
  ".note-inline-title",
  ".cm-inline-title",
  ".mz-doc-title",
  ".mz-page-title",
  ".doc-title",
  ".page-title",
  ".editor-title",
  "[data-inline-title]",
  '[data-role="inline-title"]',
  '[data-role="title"]',
  ".title-input",
  "#write > .title",
  "#write > h1.title"
];

function isNotSet(v) { return v === null || v === undefined || v === ""; }
function num(v, fallback) { const n = typeof v === "number" ? v : parseFloat(v); return Number.isFinite(n) ? n : fallback; }
function hasText(v) { return typeof v === "string" && v.trim().length > 0; }
function normalizePath(p) { return String(p || "").replace(/\\/g, "/").replace(/^\.\//, ""); }
function dirname(p) { const s = normalizePath(p); const i = s.lastIndexOf("/"); return i < 0 ? "" : s.slice(0, i + 1); }
function basename(p) { const s = normalizePath(p); return s.slice(s.lastIndexOf("/") + 1); }

function getFieldNames(settings, id) {
  const def = FIELDS_BY_ID[id];
  if (!def) return [];
  const configured = settings ? settings[def.namesKey] : undefined;
  if (configured === null || configured === undefined) return [];
  const entries = Array.isArray(configured) ? configured : [configured];
  const out = [];
  entries.forEach(function (name) {
    if (typeof name !== "string") return;
    name.split(",").forEach(function (part) { const t = part.trim(); if (t) out.push(t); });
  });
  return out;
}

function flattenFirst(v) {
  if (Array.isArray(v)) return flattenFirst(v[0]);
  return v;
}

function getFrontmatterValue(fm, names) {
  if (!fm || typeof fm !== "object") return undefined;
  for (let i = 0; i < names.length; i++) {
    if (Object.prototype.hasOwnProperty.call(fm, names[i])) {
      const v = flattenFirst(fm[names[i]]);
      if (!isNotSet(v)) return v;
    }
  }
  return undefined;
}

function resolveField(settings, id, fm, folder) {
  const def = FIELDS_BY_ID[id];
  if (!def) return undefined;
  const fromFm = getFrontmatterValue(fm, getFieldNames(settings, id));
  if (!isNotSet(fromFm)) return fromFm;
  if (def.folderKey && folder && typeof folder === "object" && !isNotSet(folder[def.folderKey])) return folder[def.folderKey];
  if (def.settingKey && settings && !isNotSet(settings[def.settingKey])) return settings[def.settingKey];
  return def.default;
}

function writeField(fm, settings, id, value) {
  if (!fm || typeof fm !== "object") return;
  const names = getFieldNames(settings, id);
  if (!names.length) return;
  if (value === null || value === undefined) {
    names.forEach(function (n) { delete fm[n]; });
    return;
  }
  const target = names.find(function (n) { return Object.prototype.hasOwnProperty.call(fm, n); }) || names[0];
  names.forEach(function (n) { if (n !== target) delete fm[n]; });
  fm[target] = value;
}

function parseFrontmatterText(text) {
  const out = Object.create(null);
  const src = String(text || "");
  if (!/^---\s*\r?\n/.test(src)) return out;
  const end = src.indexOf("\n---", 4);
  const block = end < 0 ? src.slice(4) : src.slice(4, end);
  block.split(/\r?\n/).forEach(function (line) {
    const m = line.match(/^([A-Za-z0-9_\u4e00-\u9fa5-]+)\s*:\s*(.*)$/);
    if (!m) return;
    let v = m[2].trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (v === "true") v = true; else if (v === "false") v = false;
    out[m[1]] = v;
  });
  return out;
}

// 同步解析 frontmatter 区间：从第 1 行开始查找 --- ... ---。
// 返回 { fm, startLine, endLine, endPos, hasFrontmatter }；
// endPos 为 frontmatter 结束行之后那一行的行首（无下一行时为 doc.length）。
function frontmatterInfo(doc) {
  const out = { fm: Object.create(null), startLine: -1, endLine: -1, endPos: 0, hasFrontmatter: false };
  if (!doc || typeof doc.line !== "function") return out;
  const total = typeof doc.lines === "number" ? doc.lines : 0;
  if (total < 1) return out;
  const first = doc.line(1);
  const firstText = first && first.text != null ? String(first.text) : "";
  if (!/^---[ \t]*$/.test(firstText)) return out;
  for (let i = 2; i <= total; i++) {
    const line = doc.line(i);
    const t = line && line.text != null ? String(line.text) : "";
    if (/^---[ \t]*$/.test(t)) {
      out.hasFrontmatter = true;
      out.startLine = 1;
      out.endLine = i;
      if (i < total) {
        const next = doc.line(i + 1);
        out.endPos = next && typeof next.from === "number" ? next.from : doc.length;
      } else {
        out.endPos = typeof doc.length === "number" ? doc.length : 0;
      }
      const lines = [];
      for (let j = 2; j < i; j++) lines.push(String(doc.line(j).text));
      out.fm = parseFrontmatterText("---\n" + lines.join("\n") + "\n---");
      return out;
    }
  }
  return out;
}

function stripYamlQuotes(s) {
  if (s.length >= 2) {
    const a = s.charAt(0);
    const b = s.charAt(s.length - 1);
    if ((a === '"' && b === '"') || (a === "'" && b === "'")) return s.slice(1, -1);
  }
  return s;
}

function decodeSafe(s) {
  try { return decodeURIComponent(s); } catch (e) { return s; }
}

function parseMarkdownTarget(inner) {
  let s = String(inner || "").trim();
  if (!s) return "";
  // 尖括号包裹目标：<url>（其后可跟可选 title）
  if (s.charAt(0) === "<") {
    const gt = s.indexOf(">");
    if (gt >= 0) s = s.slice(1, gt);
  }
  // 剥离末尾可选 "title" 或 'title'
  s = s.replace(/[ \t]+(["'])[^"']*\1[ \t]*$/, "");
  return decodeSafe(s.trim());
}

const DANGEROUS_PROTOCOL = /^(javascript|vbscript|file|about|chrome|edge|moz-extension|chrome-extension|ms-browser-extension):/i;

function classifySource(t) {
  const v = String(t == null ? "" : t).trim();
  if (!v) return { type: "none", value: "" };
  // 协议白名单：显式拒绝危险协议，接受 http/https/data/blob
  if (DANGEROUS_PROTOCOL.test(v)) return { type: "unsupported", value: v };
  if (/^(https?:|data:|blob:)/i.test(v)) return { type: "url", value: v };
  if (VIDEO_EXT.test(v) || IMAGE_EXT.test(v)) return { type: "path", value: v };
  return { type: "keyword", value: v };
}

function parseBannerValue(raw) {
  if (raw === null || raw === undefined) return { type: "none", value: "" };
  // 先去掉 YAML 首尾成对引号（单/双引号）
  let s = stripYamlQuotes(String(raw).trim());
  if (!s) return { type: "none", value: "" };

  // Wiki 嵌入：![[target|alias]] / [[target]]，取 | 前目标
  let m = s.match(/^(!?)\[\[([^\]]+)\]\]$/);
  if (m) {
    const target = m[2].split("|")[0].trim();
    if (!target) return { type: "none", value: "" };
    if (/^(https?:|data:|blob:)/i.test(target)) return { type: "url", value: target };
    if (DANGEROUS_PROTOCOL.test(target)) return { type: "unsupported", value: target };
    // wiki 嵌入/链接无论是否带扩展名都按库内资源处理，由 resolveVaultMedia 解析
    return { type: "path", value: target };
  }
  // Markdown 图片/链接：![](...) 与 [alt](...)，支持 <...> 包裹目标与可选 title
  m = s.match(/^!\[[^\]]*\]\(([^)]+)\)$/);
  if (m) {
    const target = parseMarkdownTarget(m[1]);
    const c = classifySource(target);
    // Markdown 图片语法本身就是图片引用：无扩展名时也按库内资源处理
    if (c.type === "keyword") return { type: "path", value: target };
    return c;
  }
  m = s.match(/^\[[^\]]*\]\(([^)]+)\)$/);
  if (m) {
    return classifySource(parseMarkdownTarget(m[1]));
  }
  return classifySource(decodeSafe(s));
}

function getHeaderMode(input) {
  if (input.hasBannerSource) return "banner";
  return "none";
}

function resolveMaxWidth(settings, fm) {
  const noteValue = getFrontmatterValue(fm, getFieldNames(settings, "maxWidth"));
  if (typeof noteValue === "string") {
    const k = noteValue.trim().toLowerCase();
    if (k === "readable" || k === "unset") return k;
    const n = parseInt(noteValue, 10);
    if (Number.isFinite(n)) return n;
  } else if (typeof noteValue === "number" && Number.isFinite(noteValue)) return noteValue;
  if (settings && settings.bannerMaxWidthReadable === true) return "readable";
  if (settings && Number.isFinite(settings.bannerMaxWidth)) return settings.bannerMaxWidth;
  return "unset";
}

function maxWidthCssValue(v) {
  if (v === "readable") return "var(--write-max-width, none)";
  if (typeof v === "number") return v + "px";
  return "none";
}

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

// 标准 Levenshtein 编辑距离，用于无扩展名附件的近似名匹配
function editDistance(a, b) {
  const s = String(a == null ? "" : a);
  const t = String(b == null ? "" : b);
  const m = s.length, n = t.length;
  if (!m) return n;
  if (!n) return m;
  let prev = new Array(n + 1);
  let cur = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    const tmp = prev; prev = cur; cur = tmp;
  }
  return prev[n];
}

function isMobileViewport() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia) {
    try { return window.matchMedia(MOBILE_MQ).matches; } catch (e) { /* noop */ }
  }
  return typeof window.innerWidth === "number" && window.innerWidth <= 640;
}

function mobileHeightCap(settings) {
  if (!isMobileViewport()) return 900;
  const vh = typeof window.innerHeight === "number" ? window.innerHeight : 800;
  const pct = num(settings && settings.bannerMobileMaxVh, 35);
  return Math.max(120, Math.round(vh * pct / 100));
}

function guessExt(url, type) {
  const t = String(type || "").toLowerCase();
  if (t.indexOf("png") >= 0) return "png";
  if (t.indexOf("gif") >= 0) return "gif";
  if (t.indexOf("svg") >= 0) return "svg";
  if (t.indexOf("webp") >= 0) return "webp";
  if (t.indexOf("mp4") >= 0) return "mp4";
  if (t.indexOf("quicktime") >= 0) return "mov";
  const m = String(url || "").match(/\.(jpe?g|png|gif|svg|webp|mp4|mov|avif)(?:[?#]|$)/i);
  return m ? m[1].toLowerCase() : "jpg";
}

function cssUrl(u) {
  return 'url("' + String(u).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '")';
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function clearChildren(node) {
  if (!node) return;
  if (typeof node.replaceChildren === "function") { node.replaceChildren(); return; }
  while (node.firstChild) node.removeChild(node.firstChild);
}

function emojiMatchesQuery(em, terms) {
  const text = String(EMOJI_SEARCH[em] || "").toLowerCase();
  for (let i = 0; i < terms.length; i++) {
    const t = terms[i];
    if (!t) continue;
    if (text.indexOf(t) < 0 && String(em).indexOf(t) < 0) return false;
  }
  return true;
}

function filterEmojisByQuery(query) {
  const q = String(query == null ? "" : query).trim().toLowerCase();
  if (!q) return null;
  const terms = q.split(/\s+/).filter(Boolean);
  if (!terms.length) return null;
  const out = [];
  for (let i = 0; i < PAGE_ICON_EMOJIS.length; i++) {
    if (emojiMatchesQuery(PAGE_ICON_EMOJIS[i], terms)) out.push(PAGE_ICON_EMOJIS[i]);
  }
  return out;
}

// v2.3：共享 emoji 选择器（分组标签 + 关键词过滤网格）
function buildEmojiChooser(currentValue, onPick) {
  const wrap = el("div", "pb-emoji-chooser");
  const tabs = el("div", "pb-emoji-tabs");
  const grid = el("div", "pb-emoji-grid");
  let current = currentValue == null ? "" : String(currentValue);
  let query = "";
  function findGroup(v) {
    if (!v) return -1;
    for (let i = 0; i < PAGE_ICON_EMOJI_GROUPS.length; i++) {
      if (PAGE_ICON_EMOJI_GROUPS[i].emojis.indexOf(v) >= 0) return i;
    }
    return -1;
  }
  let activeGroup = findGroup(current);
  if (activeGroup < 0) activeGroup = 0;
  function stop(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    if (ev && ev.stopPropagation) ev.stopPropagation();
  }
  function syncTabsVisible() {
    if (tabs.style) tabs.style.display = query ? "none" : "";
  }
  function drawTabs() {
    clearChildren(tabs);
    PAGE_ICON_EMOJI_GROUPS.forEach(function (g, i) {
      const b = el("button", "pb-emoji-tab" + (i === activeGroup ? " pb-emoji-tab-active" : ""), g.label);
      b.type = "button";
      b.setAttribute("aria-pressed", i === activeGroup ? "true" : "false");
      b.addEventListener("click", function (ev) {
        stop(ev);
        query = "";
        activeGroup = i;
        syncTabsVisible();
        drawTabs();
        drawGrid();
      });
      tabs.appendChild(b);
    });
    syncTabsVisible();
  }
  function renderItems(list) {
    list.forEach(function (em) {
      const b = el("button", "pb-emoji-item" + (em === current ? " pb-emoji-active" : ""), em);
      b.type = "button";
      b.title = em;
      b.addEventListener("click", function (ev) {
        stop(ev);
        current = em;
        const actives = grid.querySelectorAll ? grid.querySelectorAll(".pb-emoji-active") : [];
        for (let i = 0; i < actives.length; i++) actives[i].classList.remove("pb-emoji-active");
        b.classList.add("pb-emoji-active");
        if (typeof onPick === "function") onPick(em);
      });
      grid.appendChild(b);
    });
  }
  function drawGrid() {
    clearChildren(grid);
    if (query) {
      const hit = filterEmojisByQuery(query) || [];
      if (!hit.length) {
        grid.appendChild(el("div", "pb-emoji-empty", "没有匹配的 emoji，可直接点「应用」使用输入内容"));
        return;
      }
      renderItems(hit);
      return;
    }
    const group = PAGE_ICON_EMOJI_GROUPS[activeGroup];
    renderItems(group ? group.emojis : []);
  }
  wrap.appendChild(tabs);
  wrap.appendChild(grid);
  wrap.__pbSetValue = function (v) {
    current = v == null ? "" : String(v);
    query = "";
    const gi = findGroup(current);
    if (gi >= 0) activeGroup = gi;
    syncTabsVisible();
    drawTabs();
    drawGrid();
  };
  wrap.__pbSetQuery = function (q) {
    query = String(q == null ? "" : q).trim();
    syncTabsVisible();
    drawGrid();
  };
  drawTabs();
  drawGrid();
  return wrap;
}

function parseJson(body) {
  if (body === null || body === undefined) return {};
  if (typeof body === "object") return body;
  try { return JSON.parse(String(body)); } catch (e) { return {}; }
}

function safeColor(v) {
  const s = String(v || "").trim();
  return /^(#[0-9a-fA-F]{3,8}|var\(--[A-Za-z0-9-]+\)|[a-zA-Z]{3,20})$/.test(s) ? s : "";
}

let runtime = null;

function createRuntime(ctx) {
  const rt = {
    ctx: ctx,
    settings: Object.assign({}, DEFAULT_SETTINGS),
    settingsVersion: 0,
    rules: [],
    model: null,
    modelDirty: true,
    disposed: false,
    blobUrls: Object.create(null),
    attachments: null,
    pagesCache: Object.create(null),
    bannerPaths: new Set(),
    styleEl: null,
    extensionOff: null,
    stateField: null,
    stateFieldRegistered: false,
    fieldFacetSource: null,
    stateFieldRetryArmed: false,
    rebuildToken: 0,
    resolveToken: 0,
    pendingSignature: null,
    pendingResolves: Object.create(null),
    suppressUntil: 0,
    // v1.5：拖拽乐观值（宿主 setFrontmatter 同步缓冲前的过渡保护）
    optimistic: null,
    bannerRoot: null,
    pageIconNode: null,
    pageIconNodeKey: "",
    inlineTitleEl: null,
    inlineTitleRow: null,
    pageIconObserver: null
    ,pageIconPicker: null
    // v2.0：单页分组控制面板状态
    ,panelOpen: { source: true, style: true, "page-icon": true, rules: false, more: false }
    ,sourceMode: null
    ,showPreview: false
    ,controlsHost: null
    ,panelPath: ""
    ,panelHandle: null
    ,galleryInlineDispose: null
    ,galleryInlineToken: 0
    ,galleryThumbs: null
    // v2.2：面板自管理重绘状态（不依赖宿主 refresh 是否重新执行 render）
    ,panelDrawnSig: ""
    ,panelSyncTimer: null
    ,panelSyncPending: false
    ,panelHoldUntil: 0
  };
  const storage = ctx.storage;
  const cache = storage && storage.scope ? storage.scope("cache") : null;
  const ruleStore = storage && storage.scope ? storage.scope("rules") : null;

  function notice(msg, kind) {
    try { ctx.ui.notice(msg, kind ? { kind: kind } : undefined); } catch (e) { /* noop */ }
  }

  function onDispose(fn) {
    try {
      if (ctx.lifecycle && ctx.lifecycle.onUnload) ctx.lifecycle.onUnload(fn);
      else if (ctx.onDispose) ctx.onDispose(fn);
      else fn();
    } catch (e) { /* noop */ }
  }

  function addOff(off) {
    if (typeof off === "function") onDispose(off);
  }

  function injectStyle() {
    // 宿主 API 仅为可选加速路径：即便它存在，也可能因签名差异静默失败。
    // 因此无条件注入 <style>，确保 .pb-media 的定位与尺寸生效。
    if (typeof ctx.ui.addStyle === "function") {
      try { ctx.ui.addStyle(CSS_TEXT); } catch (e) { /* 宿主 API 失败，忽略，依赖下方兜底 */ }
    }
    if (typeof document !== "undefined" && document.head) {
      const style = document.createElement("style");
      style.setAttribute("data-pb-style", PLUGIN_ID);
      style.textContent = CSS_TEXT;
      document.head.appendChild(style);
      rt.styleEl = style;
      const titleStyle = document.createElement("style");
      document.head.appendChild(titleStyle);
      rt.titleStyle = titleStyle;
      onDispose(function () { if (titleStyle.parentNode) titleStyle.parentNode.removeChild(titleStyle); });
    }
    onDispose(function () { if (rt.styleEl && rt.styleEl.parentNode) rt.styleEl.parentNode.removeChild(rt.styleEl); });
  }

  function installTitleColor() {
    if (!ctx.editor || !ctx.editor.highlight) return;
    const color = safeColor(rt.settings.titleColor);
    if (rt.titleStyle) rt.titleStyle.textContent = color ? ".pb-title-color{color:" + color + "!important}" : "";
    if (rt.titleOff) { try { rt.titleOff(); } catch (e) { /* noop */ } rt.titleOff = null; }
    if (color) {
      try {
        rt.titleOff = ctx.editor.highlight({
          pattern: "^#{1,6} .+$",
          regex: true,
          className: "pb-title-color",
          maxMatches: 20
        });
      } catch (e) { rt.titleOff = null; }
    }
  }

  async function ensureAttachments() {
    if (rt.attachments) return rt.attachments;
    if (!ctx.vault || !ctx.vault.attachments) return [];
    try { rt.attachments = (await ctx.vault.attachments()) || []; } catch (e) { rt.attachments = []; }
    return rt.attachments;
  }

  async function objectUrl(blob, key) {
    if (rt.blobUrls[key]) return rt.blobUrls[key];
    const url = URL.createObjectURL(blob);
    rt.blobUrls[key] = url;
    return url;
  }

  async function resolveVaultMedia(raw, docPath) {
    const cleaned = normalizePath(raw).replace(/^\/+/, "");
    if (!cleaned) return { url: null, isVideo: false, path: null, source: "none" };
    let realPath = null;

    // 优先使用宿主 v1.30 资源解析 API：resolveLink 把 [[短名]]/相对路径/库根路径解析成库内真实路径，
    // resourceUrl 返回可直接用于 <img>/<video>/<iframe> 的 URL。其返回值由宿主按 mtime/size 缓存并自动释放，绝不能 revoke。
    const resolveLink = ctx.vault && typeof ctx.vault.resolveLink === "function" ? ctx.vault.resolveLink : null;
    const resourceUrl = ctx.vault && typeof ctx.vault.resourceUrl === "function" ? ctx.vault.resourceUrl : null;
    if (resolveLink && resourceUrl) {
      try { realPath = await resolveLink.call(ctx.vault, cleaned, { source: docPath }); } catch (e) { realPath = null; }
      const candidates = [];
      if (realPath) candidates.push(realPath);
      if (!realPath || normalizePath(realPath) !== cleaned) candidates.push(cleaned);
      for (let i = 0; i < candidates.length; i++) {
        const p = candidates[i];
        try {
          const url = await resourceUrl.call(ctx.vault, p);
          if (url) {
            return { url: url, isVideo: VIDEO_EXT.test(p), path: normalizePath(p), source: "resourceUrl" };
          }
        } catch (e) { /* try next */ }
      }
    }

    // 回退路径：exists + readBlob + URL.createObjectURL（仅此路径创建的 blob 由 deactivate 负责 revoke）。
    const candidates = [cleaned];
    const dir = dirname(docPath);
    if (dir) candidates.push(dir + cleaned);
    if (realPath) candidates.unshift(normalizePath(realPath));
    const atts = await ensureAttachments();
    const base = basename(cleaned).toLowerCase();
    const hasExt = /\.[a-z0-9]{1,8}$/i.test(base);
    const attPaths = (atts || []).map(function (a) { return a && typeof a === "object" ? a.path : a; }).filter(Boolean);
    const stemOf = function (p) { return basename(p).toLowerCase().replace(/\.[^.]+$/, ""); };
    let stemMatched = false;
    attPaths.forEach(function (ap) {
      const ab = basename(ap).toLowerCase();
      if (ab === base) { candidates.push(normalizePath(ap)); return; }
      if (!hasExt && stemOf(ap) === base) { stemMatched = true; candidates.push(normalizePath(ap)); }
    });
    // 无扩展名时允许 1~2 个字符的拼写误差，仅当唯一最优匹配时采用
    if (!hasExt && !stemMatched && base.length >= 4 && attPaths.length) {
      let best = null, bestDist = 99, tie = false;
      attPaths.forEach(function (ap) {
        const stem = stemOf(ap);
        if (Math.abs(stem.length - base.length) > 2) return;
        const d = editDistance(base, stem);
        if (d < bestDist) { bestDist = d; best = normalizePath(ap); tie = false; }
        else if (d === bestDist) { tie = true; }
      });
      if (best && bestDist > 0 && bestDist <= 2 && !tie) candidates.push(best);
    }
    for (let i = 0; i < candidates.length; i++) {
      const p = candidates[i];
      try {
        if (typeof resourceUrl === "function") {
          try {
            const u = await resourceUrl.call(ctx.vault, p);
            if (u) return { url: u, isVideo: VIDEO_EXT.test(p), path: normalizePath(p), source: "resourceUrl" };
          } catch (e) { /* try next */ }
        }
        if (await ctx.vault.exists(p)) {
          const blob = await ctx.vault.readBlob(p);
          if (blob) {
            const url = await objectUrl(blob, "vault:" + p);
            return { url: url, isVideo: VIDEO_EXT.test(p), path: normalizePath(p), source: "blob" };
          }
        }
      } catch (e) { /* try next */ }
    }
    return { url: null, isVideo: false, path: null, source: "none" };
  }

  function apiKeyFor(provider) {
    if (provider === "pexels") return rt.settings.pexelsApiKey;
    if (provider === "unsplash") return rt.settings.unsplashApiKey;
    if (provider === "pixabay") return rt.settings.pixabayApiKey;
    if (provider === "flickr") return rt.settings.flickrApiKey;
    return "";
  }

  async function httpJson(url, headers) {
    const res = await ctx.http.request(url, {
      method: "GET",
      headers: headers || {}
    });
    return parseJson(res && res.body);
  }

  async function fetchProvider(provider, keyword) {
    const key = apiKeyFor(provider);
    if (!key) throw new Error("未配置 " + provider + " API Key");
    const q = encodeURIComponent(keyword);
    const size = rt.settings.imageSize || "medium";
    const orientation = rt.settings.imageOrientation || "landscape";
    const count = num(rt.settings.numberOfImages, 10);
    let j;
    if (provider === "pexels") {
      j = await httpJson("https://api.pexels.com/v1/search?query=" + q + "&per_page=" + count + "&orientation=" + orientation + "&size=" + size, { Authorization: key });
      const photo = (j.photos || [])[0];
      return photo && photo.src ? (photo.src[size] || photo.src.medium || photo.src.original) : null;
    }
    if (provider === "unsplash") {
      const map = { small: "small", medium: "regular", large: "full", original: "raw" };
      j = await httpJson("https://api.unsplash.com/search/photos?query=" + q + "&per_page=" + count + "&orientation=" + orientation, { Authorization: "Client-ID " + key });
      const photo = (j.results || [])[0];
      return photo && photo.urls ? (photo.urls[map[size]] || photo.urls.regular) : null;
    }
    if (provider === "pixabay") {
      j = await httpJson("https://pixabay.com/api/?key=" + encodeURIComponent(key) + "&q=" + q + "&image_type=photo&orientation=" + (orientation === "landscape" ? "horizontal" : orientation === "portrait" ? "vertical" : "all") + "&per_page=" + count);
      const hit = (j.hits || [])[0];
      return hit ? (size === "original" ? hit.imageURL : hit.webformatURL || hit.largeImageURL) : null;
    }
    if (provider === "flickr") {
      j = await httpJson("https://www.flickr.com/services/rest/?method=flickr.photos.search&api_key=" + encodeURIComponent(key) + "&text=" + q + "&format=json&nojsoncallback=1&per_page=" + count);
      const photo = j && j.photos && j.photos.photo && j.photos.photo[0];
      if (!photo) return null;
      const suffix = size === "original" ? "_o" : size === "large" ? "_b" : "_z";
      return "https://live.staticflickr.com/" + photo.server + "/" + photo.id + "_" + photo.secret + suffix + ".jpg";
    }
    return null;
  }

  async function searchKeyword(keyword) {
    const key = String(keyword || "").trim();
    if (!key) return { url: null };
    const ck = "kw:" + rt.settings.apiProvider + ":" + key;
    if (cache) {
      try { const hit = await cache.get(ck); if (hit && hit.url) return hit; } catch (e) { /* noop */ }
    }
    let provider = rt.settings.apiProvider || "all";
    if (provider === "all") {
      provider = ["pexels", "unsplash", "pixabay", "flickr"].find(function (p) { return !!apiKeyFor(p); }) || "pexels";
    }
    try {
      const url = await fetchProvider(provider, key);
      if (url) {
        const value = { url: url, provider: provider, at: Date.now() };
        if (cache) { try { await cache.set(ck, value); } catch (e) { /* noop */ } }
        return value;
      }
      return { url: null, error: "未找到图片" };
    } catch (e) {
      return { url: null, error: String((e && e.message) || e) };
    }
  }

  async function fetchBlob(url) {
    const res = await fetch(url, { signal: ctx.lifecycle && ctx.lifecycle.signal });
    if (!res.ok) throw new Error("下载失败 " + res.status);
    return await res.blob();
  }

  function findFolderRule(path) {
    const p = normalizePath(path);
    let best = null;
    rt.rules.forEach(function (rule) {
      if (!rule || !rule.folder) return;
      const folder = normalizePath(rule.folder);
      if (!p.startsWith(folder)) return;
      if (rule.directChildren) {
        const rest = p.slice(folder.length).replace(/^\/+/, "");
        if (rest.indexOf("/") >= 0) return;
      }
      if (!best || folder.length > normalizePath(best.folder).length) best = rule;
    });
    return best;
  }

  // v1.6：读取 frontmatter。原始文本解析优先，并用其覆盖宿主 meta 返回的 frontmatter，
  // 避免宿主 YAML 把 ![[..]] / ![](..) 解析为数组/对象/null 而吞掉 page-icon。
  async function readFrontmatter(path) {
    const out = Object.create(null);
    const target = normalizePath(path);
    let rawFm = null;
    let hostFm = null;
    // 1) 原始文本解析：当前激活文件优先，其次 vault.read
    try {
      let txt = null;
      try {
        const current = ctx.active && typeof ctx.active.path === "function" ? ctx.active.path() : null;
        if (current && normalizePath(current) === target && typeof ctx.active.text === "function") {
          const t = ctx.active.text();
          if (typeof t === "string" && t.length > 0) txt = t;
        }
      } catch (e) { /* noop */ }
      if (txt === null) {
        try {
          if (ctx.vault && typeof ctx.vault.read === "function") {
            const t = await ctx.vault.read(path);
            if (typeof t === "string" && t.length > 0) txt = t;
          }
        } catch (e) { /* noop */ }
      }
      if (typeof txt === "string" && txt.length > 0) rawFm = parseFrontmatterText(txt);
    } catch (e) { rawFm = null; }
    // 2) 宿主 meta 页面索引作为补全
    try {
      if (ctx.meta && typeof ctx.meta.pages === "function") {
        const pages = await ctx.meta.pages({ light: true });
        const page = (pages || []).find(function (p) { return p && normalizePath(p.path) === target; });
        if (page && page.frontmatter && typeof page.frontmatter === "object" && !Array.isArray(page.frontmatter)) hostFm = page.frontmatter;
      }
    } catch (e) { hostFm = null; }
    // 3) 合并：rawFm 中存在的 key 一律覆盖宿主值
    try {
      if (hostFm) Object.keys(hostFm).forEach(function (k) { out[k] = hostFm[k]; });
      if (rawFm) Object.keys(rawFm).forEach(function (k) { out[k] = rawFm[k]; });
    } catch (e) { /* noop */ }
    return out;
  }

  function applyRuleImage(rule, path) {
    if (!rule || !rule.shuffle || !rule.images || !rule.images.length) return rule ? rule.image : null;
    const doc = storage && storage.document ? storage.document(path) : null;
    const idxState = rt.shuffleIndex || (rt.shuffleIndex = Object.create(null));
    const key = normalizePath(path);
    const idx = ((idxState[key] || 0) + 1) % rule.images.length;
    idxState[key] = idx;
    if (doc) { try { doc.set("shuffleIndex", idx); } catch (e) { /* noop */ } }
    return rule.images[idx];
  }

  function isVideoUrl(u) {
    const s = String(u || "");
    return VIDEO_EXT.test(s) || /^data:video\//i.test(s);
  }

  function computeSignature(path, bannerRaw, icon, iconImage, parsed, pageIcon, extra) {
    return [
      normalizePath(path),
      rt.settingsVersion,
      String(bannerRaw == null ? "" : bannerRaw),
      parsed.type,
      parsed.value,
      hasText(icon) ? String(icon).trim() : "",
      hasText(iconImage) ? String(iconImage).trim() : "",
      hasText(pageIcon) ? String(pageIcon).trim() : "",
      extra || ""
    ].join("|");
  }

  // 从 frontmatter 对象同步计算 banner/page-icon 上下文（不含异步 URL 解析）。
  // 旧笔记可能仍使用 icon / icon-image 字段，page-icon 为空时回退读取旧字段作为页面图标。
  // applyShuffle 为 true 时按文件夹规则轮播推进（仅在异步 buildModel 中使用）。
  function makeSyncContextFromFm(path, fm, applyShuffle) {
    let folder = findFolderRule(path);
    if (folder && folder.image && applyShuffle) folder = Object.assign({}, folder, { image: applyRuleImage(folder, path) });
    const bannerRaw = resolveField(rt.settings, "banner", fm, folder) || (folder && folder.image) || null;
    const pageIconField = resolveField(rt.settings, "pageIcon", fm, folder);
    const legacyIcon = resolveField(rt.settings, "icon", fm, folder);
    const legacyIconImage = resolveField(rt.settings, "iconImage", fm, folder);
    const pageIcon = rt.settings.pageIconEnabled !== false ? (hasText(pageIconField) ? pageIconField : (hasText(legacyIcon) ? legacyIcon : (hasText(legacyIconImage) ? legacyIconImage : null))) : null;
    const parsed = parseBannerValue(bannerRaw);
    const mode = getHeaderMode({
      hasBannerSource: parsed.type !== "none" && parsed.type !== "unsupported"
    });
    // v1.8：布局/样式类 frontmatter 修改也会触发同步模型重建
    const extra = JSON.stringify([
      resolveField(rt.settings, "height", fm, folder),
      resolveField(rt.settings, "contentStart", fm, folder),
      resolveField(rt.settings, "xPosition", fm, folder),
      resolveField(rt.settings, "yPosition", fm, folder),
      resolveField(rt.settings, "imageDisplay", fm, folder),
      resolveField(rt.settings, "imageRepeat", fm, folder),
      resolveField(rt.settings, "alignment", fm, folder),
      resolveField(rt.settings, "fade", fm, folder),
      resolveField(rt.settings, "borderRadius", fm, folder),
      JSON.stringify(resolveMaxWidth(rt.settings, fm)),
      resolveField(rt.settings, "titleColor", fm, folder),
      resolveField(rt.settings, "confetti", fm, folder),
      resolveField(rt.settings, "shuffle", fm, folder),
      resolveField(rt.settings, "pageIconSize", fm, folder),
      resolveField(rt.settings, "pageIconOffset", fm, folder),
      rt.settings.pageIconAlign
    ]);
    const signature = computeSignature(path, bannerRaw, legacyIcon, legacyIconImage, parsed, pageIcon, extra);
    return { fm: fm, folder: folder, bannerRaw: bannerRaw, pageIcon: pageIcon, parsed: parsed, mode: mode, signature: signature };
  }

  function assembleModel(path, sc, resolvedUrl, isVideo, mediaPath, mediaSource, error, pageIconUrl) {
    const fm = sc.fm;
    const folder = sc.folder;
    const bannerRaw = sc.bannerRaw;
    const pageIcon = sc.pageIcon;
    const parsed = sc.parsed;
    const mode = sc.mode;
    const mobile = isMobileViewport();
    const cap = mobileHeightCap(rt.settings);
    const optimized = rt.optimistic && rt.optimistic.path === path && Date.now() < rt.optimistic.expires ? rt.optimistic : null;

    let height;
    let rawHeight;
    if (mode === "banner") {
      const defH = mobile ? num(rt.settings.bannerHeightMobile, 200) : num(rt.settings.bannerHeight, 350);
      const fmH = getFrontmatterValue(fm, getFieldNames(rt.settings, "height"));
      const folderH = folder && !isNotSet(folder[FIELDS_BY_ID.height.folderKey]) ? folder[FIELDS_BY_ID.height.folderKey] : undefined;
      height = !isNotSet(fmH) ? num(fmH, defH) : (!isNotSet(folderH) ? num(folderH, defH) : defH);
      if (optimized && Number.isFinite(optimized.height)) height = optimized.height;
      rawHeight = clamp(height, 80, 900);
      if (mobile) height = Math.min(height, cap);
      height = clamp(height, 80, 900);
    } else {
      // v2.1：没有横幅时不再预留空白横幅区域，页面图标从文档顶部开始
      height = 0;
      rawHeight = 0;
    }
    // v1.8：banner 在文档流内，content-start 不再按绝对值撑开间距：
    // 未显式设置（fm/folder）时固定默认间距 6px，不受 banner-height 影响；显式设置时按 contentStart - 原始高度，封顶 32px
    const startFm = getFrontmatterValue(fm, getFieldNames(rt.settings, "contentStart"));
    const startFolder = folder && !isNotSet(folder[FIELDS_BY_ID.contentStart.folderKey]) ? folder[FIELDS_BY_ID.contentStart.folderKey] : undefined;
    const explicitStart = !isNotSet(startFm) ? startFm : startFolder;
    let gap;
    if (mode === "banner") {
      gap = !isNotSet(explicitStart) ? Math.min(MAX_EXPLICIT_CONTENT_GAP, Math.max(0, num(explicitStart, 0) - rawHeight)) : DEFAULT_BANNER_CONTENT_GAP;
    } else {
      gap = 0;
    }
    // v1.9：page-icon 尺寸/水平偏移支持 rt.optimistic 过渡值，避免拖拽提交到宿主落盘前回弹
    const pageIconSize = clampPageIconSize(optimized && optimized.pageIconSize !== undefined ? optimized.pageIconSize : resolveField(rt.settings, "pageIconSize", fm, folder), 48);
    const pageIconOffset = clampPageIconOffset(optimized && optimized.pageIconOffset !== undefined ? optimized.pageIconOffset : resolveField(rt.settings, "pageIconOffset", fm, folder), 16);
    const pageIconAlign = rt.settings.pageIconAlign === "right" ? "right" : "left";
    const display = String(resolveField(rt.settings, "imageDisplay", fm, folder) || "cover");
    const repeat = !!resolveField(rt.settings, "imageRepeat", fm, folder);
    const alignment = String(resolveField(rt.settings, "alignment", fm, folder) || "center");
    // page-icon 与 banner 不同：非 URL / 非图片路径的值直接视为 emoji / 文字图标，不走图床关键词搜索。
    const pageIconParsed = parseBannerValue(pageIcon);
    const pageIconTextValue = hasText(pageIcon) && (pageIconParsed.type === "none" || pageIconParsed.type === "keyword")
      ? String(pageIcon).trim() : "";
    const hasPageIcon = rt.settings.pageIconEnabled !== false && (
      !!pageIconTextValue ||
      (pageIconParsed.type === "url" && !DANGEROUS_PROTOCOL.test(pageIconParsed.value)) ||
      (pageIconParsed.type === "path" && !!pageIconUrl)
    );
    const model = {
      path: path,
      fm: fm,
      folder: folder,
      mode: mode,
      bannerRaw: bannerRaw,
      parsed: parsed,
      resolvedUrl: resolvedUrl,
      isVideo: isVideo,
      mediaPath: mediaPath,
      mediaSource: mediaSource,
      pageIconRaw: hasText(pageIcon) ? String(pageIcon).trim() : "",
      pageIconParsed: pageIconParsed,
      pageIconUrl: pageIconUrl || null,
      pageIconText: pageIconTextValue,
      pageIconSize: pageIconSize,
      pageIconOffset: pageIconOffset,
      pageIconAlign: pageIconAlign,
      hasPageIcon: hasPageIcon,
      error: error,
      height: Math.max(0, height),
      gap: Math.max(0, gap),
      x: optimized && Number.isFinite(optimized.x) ? optimized.x : num(resolveField(rt.settings, "xPosition", fm, folder), 50),
      y: optimized && Number.isFinite(optimized.y) ? optimized.y : num(resolveField(rt.settings, "yPosition", fm, folder), 60),
      display: display,
      repeat: repeat,
      fade: num(resolveField(rt.settings, "fade", fm, folder), -40),
      radius: num(resolveField(rt.settings, "borderRadius", fm, folder), 17),
      maxWidth: maxWidthCssValue(resolveMaxWidth(rt.settings, fm)),
      alignment: alignment,
      transition: !!rt.settings.bannerPositionTransition,
      fadeIn: num(rt.settings.bannerFadeInAnimationDuration, 300),
      flagOpacity: num(rt.settings.selectImageIconOpacity, 40),
      titleColor: String(resolveField(rt.settings, "titleColor", fm, folder) || ""),
      confetti: String(resolveField(rt.settings, "confetti", fm, folder) || "").trim(),
      shuffle: !!resolveField(rt.settings, "shuffle", fm, folder),
      mobile: mobile,
      heightCap: cap
    };
    model.signature = sc.signature;
    // key 不含 resolvedUrl（URL 异步回填走 img.src 原地更新，不触发 DOM 重建）；
    // 但 isVideo / pageIconUrl 改变 DOM 结构，必须纳入以触发重建。
    model.key = [
      model.signature, model.mode, model.height, model.gap, model.x, model.y, model.display,
      String(model.repeat), String(model.isVideo),
      String(model.pageIconUrl || ""), model.pageIconText, String(model.hasPageIcon),
      model.fade, model.radius, model.maxWidth, model.alignment, model.titleColor,
      model.flagOpacity, model.confetti,
      model.pageIconSize, model.pageIconOffset, model.pageIconAlign
    ].join("|");
    return model;
  }

  async function buildModel(path) {
    const fm = await readFrontmatter(path);
    const sc = makeSyncContextFromFm(path, fm, true);
    let resolvedUrl = null;
    let isVideo = false;
    let mediaPath = null;
    let mediaSource = "none";
    let error = sc.parsed.type === "unsupported" ? "不支持 file:// 等外部协议，请改用库内图片或 http(s) 地址" : null;
    if (sc.mode === "banner") {
      if (sc.parsed.type === "path") {
        const r = await resolveVaultMedia(sc.parsed.value, path);
        resolvedUrl = r.url;
        isVideo = r.isVideo;
        mediaPath = r.path || null;
        mediaSource = r.source || "none";
        if (!resolvedUrl) error = "找不到图片：" + sc.parsed.value;
      } else if (sc.parsed.type === "url") {
        resolvedUrl = sc.parsed.value;
        isVideo = isVideoUrl(sc.parsed.value);
        mediaSource = "url";
      } else if (sc.parsed.type === "keyword") {
        const r = await searchKeyword(sc.parsed.value);
        resolvedUrl = r.url;
        error = r.error || null;
        mediaSource = "keyword";
      }
    }
    let pageIconUrl = null;
    const pageIconParsed = parseBannerValue(sc.pageIcon);
    if (pageIconParsed.type === "path") {
      const r = await resolveVaultMedia(pageIconParsed.value, path);
      pageIconUrl = r.url;
    } else if (pageIconParsed.type === "url") {
      pageIconUrl = pageIconParsed.value;
    }
    return assembleModel(path, sc, resolvedUrl, isVideo, mediaPath, mediaSource, error, pageIconUrl);
  }

  function requestRender() {
    rt.modelDirty = true;
    if (!ctx.editor || !ctx.editor.view) return;
    try {
      const view = ctx.editor.view();
      if (view && typeof view.dispatch === "function") view.dispatch({});
    } catch (e) { /* noop */ }
  }

  const scheduleRebuild = ctx.timers && ctx.timers.debounce ? ctx.timers.debounce(function () {
    rebuild();
  }, 140) : function () { setTimeout(function () { rebuild(); }, 140); };

  function syncContext(path, doc) {
    const info = frontmatterInfo(doc);
    const sc = makeSyncContextFromFm(path, info.fm, false);
    sc.info = info;
    return sc;
  }

  function currentViewDoc() {
    try {
      const v = ctx.editor && ctx.editor.view ? ctx.editor.view() : null;
      return v && v.state ? v.state.doc : null;
    } catch (e) { return null; }
  }

  function syncSignatureFromDoc(path) {
    try {
      const doc = currentViewDoc();
      if (!doc) return null;
      return syncContext(path, doc).signature;
    } catch (e) { return null; }
  }

  // StateField.update 的主路径：同步解析 frontmatter，实时跟随编辑并按 view 隔离。
  function syncUpdate(value, tr) {
    const cm = ctx.editor && ctx.editor.cm;
    const doc = tr && tr.state ? tr.state.doc : null;
    if (!doc || !cm || !cm.Decoration) return value || null;
    const path = ctx.active.path && ctx.active.path();
    if (!path) {
      rt.model = null;
      queuePanelSync();
      return cm.Decoration.none;
    }
    const sc = syncContext(path, doc);
    const pageIconParsed = parseBannerValue(sc.pageIcon);
    const hasPageIconSource = rt.settings.pageIconEnabled !== false && hasText(sc.pageIcon);
    if (sc.mode === "none" && !hasPageIconSource) {
      // banner 与 page-icon 均无：立即返回 none，且不弹通知。
      rt.model = null;
      rt.pendingSignature = null;
      rt.resolveToken = rt.resolveToken + 1; // 使在途异步解析失效，避免旧 model 复活
      return cm.Decoration.none;
    }
    const bannerAsync = sc.mode === "banner" && (sc.parsed.type === "path" || sc.parsed.type === "keyword");
    const pageIconAsync = hasPageIconSource && pageIconParsed.type === "path";
    const needsAsync = bannerAsync || pageIconAsync;

    if (!needsAsync) {
      // 同步即可确定 URL（http/https/data/blob），或仅 page-icon（emoji / 文字 / URL）。
      const resolvedUrl = sc.parsed.type === "url" ? sc.parsed.value : null;
      const isVideo = sc.parsed.type === "url" ? isVideoUrl(sc.parsed.value) : false;
      const pageIconUrl = pageIconParsed.type === "url" ? pageIconParsed.value : null;
      const model = assembleModel(path, sc, resolvedUrl, isVideo, null, sc.parsed.type === "url" ? "url" : "none", null, pageIconUrl);
      model.syncSig = sc.signature;
      rt.model = model;
      rt.pendingSignature = null;
      rt.resolveToken = rt.resolveToken + 1; // 使在途异步解析失效
      queuePanelSync();
      return buildDecoration(doc) || cm.Decoration.none;
    }

    // 已由上一次异步解析完成（syncSig 匹配），直接复用，避免重复 dispatch。
    if (rt.model && rt.model.syncSig === sc.signature && !rt.model.pending) {
      return buildDecoration(doc) || value || cm.Decoration.none;
    }
    // 已发起同 signature 的异步解析，等待回填即可。
    if (rt.pendingSignature === sc.signature && rt.model && rt.model.pending) {
      return buildDecoration(doc) || value || cm.Decoration.none;
    }

    // 构建 pending model，发起一次异步 buildModel（resolveVaultMedia / keyword 搜索）。
    const pending = assembleModel(path, sc, null, false, null, "pending", null,
      pageIconParsed.type === "url" ? pageIconParsed.value : null);
    pending.pending = true;
    pending.syncSig = sc.signature;
    rt.model = pending;
    rt.pendingSignature = sc.signature;
    queuePanelSync();
    const token = ++rt.resolveToken;
    rt.pendingResolves[sc.signature] = {
      token: token,
      promise: buildModel(path).then(function (model) {
        if (rt.disposed || token !== rt.resolveToken) return model;
        model.syncSig = sc.signature;
        rt.model = model;
        rt.pendingSignature = null;
        rt.bannerPaths.add(normalizePath(path));
        queuePanelSync();
        requestRender();
        return model;
      }).catch(function () {
        // 异步失败静默：保留 pending model，不弹通知。
        if (!rt.disposed && token === rt.resolveToken && rt.model && rt.model.signature === sc.signature) {
          rt.pendingSignature = null;
          requestRender();
        }
        return null;
      })
    };
    return buildDecoration(doc) || cm.Decoration.none;
  }

  async function rebuild() {
    if (rt.disposed) return;
    const token = ++rt.rebuildToken;
    const path = ctx.active.path && ctx.active.path();
    if (!path) {
      rt.model = null;
      queuePanelSync();
      requestRender();
      return;
    }
    try {
      // 同步路径已就绪或已发起异步解析时，跳过重复 buildModel。
      const syncSig = syncSignatureFromDoc(path);
      if (rt.model && syncSig && rt.model.syncSig === syncSig && !rt.model.pending) return;
      if (syncSig && rt.pendingSignature === syncSig) return;
      const model = await buildModel(path);
      if (rt.disposed || token !== rt.rebuildToken) return;
      model.syncSig = syncSig || model.signature;
      rt.model = (model.mode === "none" && !model.hasPageIcon) ? null : model;
      rt.pendingSignature = null;
      rt.bannerPaths.add(normalizePath(path));
      queuePanelSync();
      requestRender();
    } catch (e) {
      // 无 banner / 解析失败不弹通知，也不报错。
    }
  }

  function buildDecoration(doc) {
    const cm = ctx.editor && ctx.editor.cm;
    if (!cm || !cm.Decoration) return null;
    if (!rt.model || (rt.model.mode === "none" && !rt.model.hasPageIcon)) return cm.Decoration.none;
    try {
      // v1.7：装饰固定在文档位置 0、side:-2。
      // CM6 block widget 排序：startSide≈-400000000+side，而 block replace（frontmatter 属性块）startSide=-300000001，
      // 因此本 widget(0, side:-2) 排在 Morz 页内标题 widget(0, side:-1) 与 frontmatter 属性块之前，使页内标题落在 banner 下方。
      const widget = new BannerWidget(rt, rt.model);
      return cm.Decoration.set([cm.Decoration.widget({ widget: widget, block: true, side: -2 }).range(0)]);
    } catch (e) {
      return cm.Decoration.none;
    }
  }

  function installExtension() {
    rt.stateFieldRegistered = false;
    rt.fieldFacetSource = null;
    const cm = ctx.editor && ctx.editor.cm;
    if (!cm || !cm.StateField || typeof cm.StateField.define !== "function" || !cm.Decoration || typeof ctx.editor.registerExtension !== "function") {
      return;
    }

    // 解析 EditorView：优先 cm.EditorView，缺失时回退到 ctx.editor.view() 的 constructor。
    let EditorView = cm.EditorView;
    let facetSource = "ctx.editor.cm.EditorView";
    if (!EditorView && ctx.editor.view) {
      try {
        const v = ctx.editor.view();
        EditorView = v && v.constructor;
        facetSource = "ctx.editor.view().constructor";
      } catch (e) { EditorView = null; }
    }
    const decorationsFacet = EditorView && EditorView.decorations;
    const facetOk = !!decorationsFacet && typeof decorationsFacet.from === "function";
    rt.fieldFacetSource = facetOk ? facetSource : null;
    if (!facetOk) {
      // 不静默失败：EditorView / EditorView.decorations 不可用时，诊断视图会显示未注册与 facet 来源。
      // 文档未打开时 view() 可能为 null、cm.EditorView 可能尚不可用：注册延迟重试，避免启用插件后永久无横幅。
      if (!rt.stateFieldRetryArmed) {
        rt.stateFieldRetryArmed = true;
        const retry = function () {
          if (rt.stateFieldRegistered || rt.disposed) return;
          installExtension();
        };
        if (ctx.editor && ctx.editor.onViewsChange) {
          try { addOff(ctx.editor.onViewsChange(retry)); } catch (e) { /* noop */ }
        }
        if (ctx.active && ctx.active.onPathChange) {
          try { addOff(ctx.active.onPathChange(retry)); } catch (e) { /* noop */ }
        }
      }
      return;
    }

    // 主渲染路径：StateField + EditorView.decorations.from。
    // 禁止通过 ViewPlugin 提供 block decoration（CodeMirror 会抛 RangeError: Block decorations may not be specified via plugins）。
    const field = cm.StateField.define({
      create: function () { try { return buildDecoration() || cm.Decoration.none; } catch (e) { return cm.Decoration.none; } },
      update: function (value, tr) {
        try {
          // 同步解析优先：每次事务都从 tr.state.doc 计算 banner，实时跟随编辑。
          const dec = syncUpdate(value, tr);
          rt.modelDirty = false;
          return dec || cm.Decoration.none;
        } catch (e) {
          // CM 事务内绝不能向外抛错，否则会破坏编辑器 state 与撤销历史。
          rt.modelDirty = false;
          return cm.Decoration.none;
        }
      },
      provide: function (f) {
        if (facetOk) return decorationsFacet.from(f);
        return [];
      }
    });

    rt.stateField = field;
    try {
      rt.extensionOff = ctx.editor.registerExtension(field);
      rt.stateFieldRegistered = true;
      addOff(rt.extensionOff);
    } catch (e) {
      rt.stateFieldRegistered = false;
      rt.extensionOff = null;
    }
  }

  function startConfetti(root, model) {
    if (!model.confetti || window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const key = model.confetti.toLowerCase();
    const preset = CONFETTI_PRESETS[key] || CONFETTI_PRESETS.confetti;
    const canvas = el("canvas", "pb-canvas");
    root.appendChild(canvas);
    const ctx2d = canvas.getContext && canvas.getContext("2d");
    if (!ctx2d) return;
    const colors = preset.colors.slice();
    if (ctx.theme && ctx.theme.isDark && ctx.theme.isDark() && key === "snow") colors[0] = "#dbe9ff";
    const particles = [];
    function resize() {
      canvas.width = Math.max(1, root.clientWidth);
      canvas.height = Math.max(1, root.clientHeight);
    }
    resize();
    for (let i = 0; i < preset.count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -Math.random() * canvas.height,
        r: preset.size * (0.6 + Math.random() * 0.8),
        vy: preset.speed * (0.6 + Math.random()),
        vx: (Math.random() - 0.5) * preset.speed * 0.5,
        c: colors[i % colors.length],
        rot: Math.random() * Math.PI
      });
    }
    const timer = ctx.timers && ctx.timers.setInterval ? ctx.timers.setInterval(function () {
      if (!canvas.isConnected) return;
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function (p) {
        p.y += p.vy + 0.02;
        p.x += p.vx;
        p.rot += 0.05;
        if (p.y > canvas.height + 10) { p.y = -10; p.x = Math.random() * canvas.width; }
        ctx2d.save();
        ctx2d.translate(p.x, p.y);
        ctx2d.rotate(p.rot);
        ctx2d.fillStyle = p.c;
        if (preset.shape === "rect") ctx2d.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
        else if (preset.shape === "line") ctx2d.fillRect(-0.5, -p.r * 2, 1, p.r * 4);
        else if (preset.shape === "ring") { ctx2d.strokeStyle = p.c; ctx2d.lineWidth = 1; ctx2d.beginPath(); ctx2d.arc(0, 0, p.r, 0, Math.PI * 2); ctx2d.stroke(); }
        else if (preset.shape === "heart") { ctx2d.beginPath(); ctx2d.arc(-p.r / 2, 0, p.r / 2, 0, Math.PI * 2); ctx2d.arc(p.r / 2, 0, p.r / 2, 0, Math.PI * 2); ctx2d.moveTo(0, p.r / 2); ctx2d.lineTo(0, p.r * 1.6); ctx2d.stroke(); }
        else { ctx2d.beginPath(); ctx2d.arc(0, 0, p.r, 0, Math.PI * 2); ctx2d.fill(); }
        ctx2d.restore();
      });
    }, 24) : null;
    root.__pbConfetti = timer;
    if (ctx.lifecycle && ctx.lifecycle.onUnload) ctx.lifecycle.onUnload(function () { if (timer && ctx.timers.clear) ctx.timers.clear(timer); });
  }

  function displayToFit(display) {
    return display === "contain" ? "contain" : display === "auto" ? "none" : "cover";
  }

  function applyMediaInlineStyle(node, model) {
    const s = node.style;
    s.position = "absolute";
    s.top = "0";
    s.left = "0";
    s.right = "0";
    s.bottom = "0";
    s.width = "100%";
    s.height = "100%";
    s.borderRadius = model.radius + "px";
    s.objectFit = displayToFit(model.display);
    s.objectPosition = model.x + "% " + model.y + "%";
    s.opacity = "1";
  }

  // 构建媒体主体：视频用 <video>，普通图片用 <img>（直接设 src），
  // imageRepeat 为 true 时退化为背景图平铺方案。
  function makeMedia(root, model) {
    if (model.isVideo) {
      const video = el("video", "pb-media");
      video.src = model.resolvedUrl;
      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      applyMediaInlineStyle(video, model);
      root.appendChild(video);
      return video;
    }
    if (model.repeat) {
      const media = el("div", "pb-media");
      applyMediaInlineStyle(media, model);
      media.style.backgroundImage = model.resolvedUrl ? cssUrl(model.resolvedUrl) : "";
      media.style.backgroundRepeat = "repeat";
      media.style.backgroundSize = "auto";
      media.style.backgroundPosition = "0 0";
      root.appendChild(media);
      return media;
    }
    const img = el("img", "pb-media pb-banner-img");
    img.alt = "";
    if (model.resolvedUrl) img.src = model.resolvedUrl;
    applyMediaInlineStyle(img, model);
    img.style.maxWidth = "100%";
    root.appendChild(img);
    return img;
  }

  // ===== v1.5：拖拽交互（PC 鼠标 / 移动端手指长按） =====
  function pointFromEvent(ev) {
    const t = (ev.touches && ev.touches[0]) || (ev.changedTouches && ev.changedTouches[0]) || ev;
    return {
      x: t.clientX,
      y: t.clientY,
      type: ev.pointerType || (ev.touches || ev.changedTouches ? "touch" : "mouse"),
      button: ev.button,
      raw: ev
    };
  }

  function bindDrag(target, onStart, onMove, onEnd) {
    const hasPointer = typeof window !== "undefined" && "PointerEvent" in window;
    let active = null;
    function start(ev) {
      const pt = pointFromEvent(ev);
      const state = onStart(pt);
      if (!state) return;
      active = state;
      if (state.preventDefault !== false && ev.preventDefault) ev.preventDefault();
      if (ev.stopPropagation) ev.stopPropagation();
      if (hasPointer && typeof target.setPointerCapture === "function") {
        try { target.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ }
      }
    }
    function move(ev) {
      if (!active) return;
      onMove(active, pointFromEvent(ev));
    }
    function end(ev) {
      if (!active) return;
      const state = active;
      active = null;
      onEnd(state, pointFromEvent(ev));
    }
    if (hasPointer) {
      target.addEventListener("pointerdown", start);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
      return function () {
        target.removeEventListener("pointerdown", start);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
      };
    }
    target.addEventListener("mousedown", start);
    target.addEventListener("touchstart", start, { passive: false });
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("mouseup", end);
    window.addEventListener("touchend", end);
    window.addEventListener("touchcancel", end);
    return function () {
      target.removeEventListener("mousedown", start);
      target.removeEventListener("touchstart", start);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("mouseup", end);
      window.removeEventListener("touchend", end);
      window.removeEventListener("touchcancel", end);
    };
  }

  function applyOptimistic(fields) {
    const p = ctx.active.path && ctx.active.path();
    rt.optimistic = Object.assign({ path: p, expires: Date.now() + 1800 }, fields);
  }

  // 拖拽结束一次性写 frontmatter；拖动过程中只改 DOM inline style，不触发 CM6 事务。
  function commitDragFields(fields) {
    applyOptimistic(fields);
    writeFields(fields).then(function (ok) {
      if (!ok) rt.optimistic = null;
      requestRender();
    });
  }

  function installBannerInteractions(root, model, media) {
    let currentX = model.x;
    let currentY = model.y;
    const handle = root.querySelector(".pb-resize-handle");
    if (handle && rt.settings.enableDragResize !== false && model.mode === "banner") {
      bindDrag(handle, function (pt) {
        if (pt.type === "mouse" && pt.button !== 0) return null;
        const h = root.getBoundingClientRect().height;
        root.classList.add("pb-resizing");
        return { startY: pt.y, startH: h, h: h, moved: false, preventDefault: true };
      }, function (state, pt) {
        const dy = pt.y - state.startY;
        if (!state.moved && Math.abs(dy) < 2) return;
        state.moved = true;
        const h = clamp(Math.round(state.startH + dy), 80, mobileHeightCap(rt.settings));
        state.h = h;
        root.style.height = h + "px";
      }, function (state) {
        root.classList.remove("pb-resizing");
        if (state.moved) {
          const fields = Object.create(null);
          fields[primaryField("height")] = state.h;
          commitDragFields(fields);
        }
      });
    }

    // 焦点拖拽：PC 直接拖；移动端长按 250ms 后进入（短按/滑动不拦截，保证正常滚动）。
    const canPan = rt.settings.enableDragFocus !== false
      && model.mode === "banner"
      && model.display === "cover"
      && !model.repeat
      && media
      && (media.tagName === "IMG" || media.tagName === "VIDEO");
    if (canPan) {
      bindDrag(root, function (pt) {
        if (pt.type === "mouse" && pt.button !== 0) return null;
        const t = pt.raw && pt.raw.target;
        if (t && t.closest && t.closest(".pb-resize-handle,.pb-actions,.pb-page-icon")) return null;
        const isTouch = pt.type === "touch" || pt.type === "pen";
        const state = {
          isTouch: isTouch,
          startX: pt.x, startY: pt.y,
          originX: currentX, originY: currentY,
          moved: false, active: !isTouch, timer: null,
          rect: root.getBoundingClientRect(),
          preventDefault: !isTouch
        };
        if (isTouch) {
          state.timer = setTimeout(function () {
            state.active = true;
            root.classList.add("pb-dragging-focus");
          }, clamp(num(rt.settings.mobileLongPressMs, 250), 100, 800));
        }
        return state;
      }, function (state, pt) {
        const dx = pt.x - state.startX;
        const dy = pt.y - state.startY;
        if (!state.active) {
          if (Math.hypot(dx, dy) > 10 && state.timer) { clearTimeout(state.timer); state.timer = null; }
          return;
        }
        if (!state.moved && Math.hypot(dx, dy) < 3) return;
        state.moved = true;
        if (state.timer) { clearTimeout(state.timer); state.timer = null; }
        if (pt.raw && pt.raw.preventDefault) pt.raw.preventDefault();
        const natW = media.naturalWidth || 0;
        const natH = media.naturalHeight || 0;
        const rect = state.rect && state.rect.width ? state.rect : root.getBoundingClientRect();
        const scale = natW && natH ? Math.max(rect.width / natW, rect.height / natH) : 1;
        const renderedW = natW ? natW * scale : rect.width;
        const renderedH = natH ? natH * scale : rect.height;
        // 1:1 跟手平移：按实际溢出像素反推 object-position 百分比
        const overflowX = Math.max(1, renderedW - rect.width);
        const overflowY = Math.max(1, renderedH - rect.height);
        const x = clamp(state.originX - (dx / overflowX) * 100, 0, 100);
        const y = clamp(state.originY - (dy / overflowY) * 100, 0, 100);
        state.x = x;
        state.y = y;
        currentX = x;
        currentY = y;
        media.style.objectPosition = x + "% " + y + "%";
        root.style.setProperty("--pb-x", x + "%");
        root.style.setProperty("--pb-y", y + "%");
      }, function (state) {
        if (state.timer) clearTimeout(state.timer);
        root.classList.remove("pb-dragging-focus");
        if (state.moved && Number.isFinite(state.x) && Number.isFinite(state.y)) {
          const fields = Object.create(null);
          fields[primaryField("xPosition")] = Math.round(state.x);
          fields[primaryField("yPosition")] = Math.round(state.y);
          commitDragFields(fields);
        }
      });
    }
  }

  // ===== v1.5：page-icon 与 Morz「显示页面内标题」相邻布局 =====
  function isSafeInlineTitleRow(parent) {
    if (!parent || parent === document.body || parent === document.documentElement) return false;
    if (parent.closest && (parent.closest(".pb-widget-root, .pb-controls"))) return false;
    // Morz 页内标题是 CM6 block widget（div.md-inline-title-wrap > textarea.md-inline-title + span.md-inline-title-meta），需要放行
    if (parent.classList && parent.classList.contains("md-inline-title-wrap")) return true;
    if (parent.closest && parent.closest(".cm-editor")) return false;
    return true;
  }

  // 当前活动编辑器根节点（优先 ctx.editor.view()，避免误匹配到其它 .cm-editor）
  function activeEditorRoot() {
    try {
      const v = ctx.editor && ctx.editor.view ? ctx.editor.view() : null;
      if (!v) return null;
      if (v.dom && v.dom.querySelector) return v.dom;
      if (v.contentDOM && v.contentDOM.closest) return v.contentDOM.closest(".cm-editor");
    } catch (e) { /* noop */ }
    return null;
  }

  // v2.1：检测 Morz「显示页面内标题」的 DOM 元素（不受 pageIconAlignInlineTitle 开关影响）
  function detectInlineTitleEl() {
    if (typeof document === "undefined" || !document.querySelector) return null;
    const root = activeEditorRoot();
    const scope = root && root.querySelector ? root : document;
    for (let i = 0; i < INLINE_TITLE_SELECTORS.length; i++) {
      let found = null;
      try { found = scope.querySelector(INLINE_TITLE_SELECTORS[i]); } catch (e) { continue; }
      if (!found) continue;
      // 跳过落在插件自身 DOM（banner/控制面板）内的元素
      if (found.closest && found.closest(".pb-widget-root")) continue;
      if (isSafeInlineTitleRow(found.parentElement)) return found;
    }
    // 结构兜底：编辑区顶部可编辑、非 CM6 行、文本像页面标题的元素
    const host = activeEditorRoot() || document.querySelector(".md-live, #write, .editor-container, .cm-editor") || document.body;
    if (host && host.querySelectorAll) {
      const path = ctx.active.path && ctx.active.path();
      const fmTitle = rt.model && getFrontmatterValue(rt.model.fm, ["title"]);
      const expected = [];
      if (path) expected.push(basename(path).replace(/\.md$/i, "").toLowerCase());
      if (hasText(fmTitle)) expected.push(String(fmTitle).trim().toLowerCase());
      const nodes = host.querySelectorAll('[contenteditable="true"],[contenteditable="plaintext-only"],input,textarea');
      for (let j = 0; j < nodes.length; j++) {
        const n = nodes[j];
        if (n.closest && (n.closest(".cm-content") || n.closest(".pb-widget-root") || n.closest(".pb-controls"))) continue;
        if (!isSafeInlineTitleRow(n.parentElement)) continue;
        const t = String(n.tagName === "INPUT" || n.tagName === "TEXTAREA" ? (n.value || "") : (n.textContent || "")).trim();
        if (!t || t.length > 120 || /^#/.test(t)) continue;
        if (!expected.length || expected.indexOf(t.toLowerCase()) >= 0) return n;
      }
    }
    return null;
  }

  function findInlineTitleEl() {
    if (!rt.settings.pageIconAlignInlineTitle) return null;
    return detectInlineTitleEl();
  }

  function makePageIconNode(m) {
    const size = clampPageIconSize(m.pageIconSize, num(rt.settings.pageIconSize, 48));
    const align = m.pageIconAlign === "right" ? "right" : "left";
    const key = [m.pageIconText, m.pageIconUrl || "", size, clampPageIconOffset(m.pageIconOffset, num(rt.settings.pageIconOffset, 16)), align].join("|");
    if (rt.pageIconNode && rt.pageIconNodeKey === key) return rt.pageIconNode;
    const node = el("div", "pb-page-icon");
    node.style.setProperty("--pb-page-icon-size", size + "px");
    node.title = "点击更换图标；拖动调整水平距离；拖动右下角缩放";
    node.setAttribute("role", "button");
    node.setAttribute("tabindex", "0");
    node.setAttribute("aria-label", "页面图标：点击更换，拖动调整水平距离，拖动右下角缩放");
    if (m.pageIconUrl) {
      const img = el("img");
      img.src = m.pageIconUrl;
      img.alt = "";
      img.draggable = false;
      node.appendChild(img);
    } else {
      node.appendChild(document.createTextNode(m.pageIconText || ""));
    }
    const grip = el("span", "pb-icon-resize");
    grip.setAttribute("aria-hidden", "true");
    grip.title = "拖动缩放图标";
    node.appendChild(grip);
    installPageIconInteractions(node);
    node.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar") {
        if (ev.preventDefault) ev.preventDefault();
        if (ev.stopPropagation) ev.stopPropagation();
        if (rt.pageIconPicker && rt.pageIconPicker.anchor === node) closePageIconPicker();
        else openPageIconPicker(node);
      }
    });
    if (rt.pageIconNode && rt.pageIconNode.parentNode) {
      try { rt.pageIconNode.parentNode.removeChild(rt.pageIconNode); } catch (e) { /* noop */ }
    }
    rt.pageIconNode = node;
    rt.pageIconNodeKey = key;
    return node;
  }

  // v1.9：page-icon 交互（emoji 选择浮层 / 拖动调水平距离 / 右下角拖拽缩放）
  function clampPageIconSize(v, fallback) {
    return clamp(Math.round(num(v, fallback)), PAGE_ICON_MIN_SIZE, PAGE_ICON_MAX_SIZE);
  }

  function clampPageIconOffset(v, fallback) {
    return clamp(Math.round(num(v, fallback)), PAGE_ICON_MIN_OFFSET, PAGE_ICON_MAX_OFFSET);
  }

  function setPageIconValue(value) {
    const v = String(value == null ? "" : value).trim();
    const fields = Object.create(null);
    fields[primaryField("pageIcon")] = v ? v : undefined;
    return writeFields(fields).then(function (ok) {
      if (ok) setTimeout(syncPageIcon, 60);
      return ok;
    });
  }

  function showIconBadge(node, text) {
    if (!node || !node.querySelector) return;
    let badge = node.querySelector(".pb-icon-badge");
    if (!badge || !badge.parentNode) {
      badge = el("span", "pb-icon-badge");
      node.appendChild(badge);
    }
    badge.textContent = String(text);
  }

  function hideIconBadge(node) {
    if (!node || !node.querySelector) return;
    const badge = node.querySelector(".pb-icon-badge");
    if (badge && badge.parentNode) { try { badge.parentNode.removeChild(badge); } catch (e) { /* noop */ } }
  }

  function closePageIconPicker() {
    const pk = rt.pageIconPicker;
    if (!pk) return;
    rt.pageIconPicker = null;
    try {
      if (typeof document !== "undefined" && document.removeEventListener) {
        document.removeEventListener("pointerdown", pk.onOutside, true);
        document.removeEventListener("mousedown", pk.onOutside, true);
        document.removeEventListener("keydown", pk.onKey, true);
      }
      if (typeof window !== "undefined" && window.removeEventListener) {
        window.removeEventListener("resize", pk.onResize);
        window.removeEventListener("scroll", pk.onScroll, true);
      }
    } catch (e) { /* noop */ }
    if (pk.pop && pk.pop.parentNode) {
      try { pk.pop.parentNode.removeChild(pk.pop); } catch (e) { /* noop */ }
    }
  }

  function positionPageIconPicker(pk) {
    try {
      const pop = pk.pop;
      const rect = pk.anchor && pk.anchor.getBoundingClientRect ? pk.anchor.getBoundingClientRect() : null;
      const vw = (typeof window !== "undefined" && window.innerWidth) || 1024;
      const vh = (typeof window !== "undefined" && window.innerHeight) || 768;
      const pw = pop.offsetWidth || 296;
      const ph = pop.offsetHeight || 320;
      const left0 = rect ? rect.left : 16;
      const top0 = rect ? rect.bottom : 64;
      const topStart = rect ? rect.top : 32;
      let left = Math.round(left0);
      left = Math.max(8, Math.min(left, Math.max(8, vw - pw - 8)));
      let top = Math.round(top0 + 8);
      if (top + ph > vh - 8) top = Math.max(8, Math.round(topStart - ph - 8));
      pop.style.left = left + "px";
      pop.style.top = top + "px";
    } catch (e) { /* noop */ }
  }

  function openPageIconPicker(anchor) {
    closePageIconPicker();
    if (typeof document === "undefined" || !document.body || !document.createElement) return;
    const m = rt.model;
    if (!m || !m.hasPageIcon) return;
    const pop = el("div", "pb-emoji-pop");
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "选择页面图标");
    pop.appendChild(el("div", "pb-emoji-title", "选择页面图标"));
    const chooser = buildEmojiChooser(m.pageIconText || "", function (em) {
      closePageIconPicker();
      setPageIconValue(em);
    });
    pop.appendChild(chooser);
    const input = el("input", "pb-emoji-input");
    input.type = "text";
    input.placeholder = "输入关键词筛选（如 猫、咖啡）/ 自定义 emoji / 文字 / 图片路径 / URL";
    input.value = m.pageIconText || (m.pageIconParsed && m.pageIconParsed.type === "path" && m.pageIconRaw ? m.pageIconRaw : "");
    input.addEventListener("input", function () {
      if (chooser && typeof chooser.__pbSetQuery === "function") chooser.__pbSetQuery(input.value);
    });
    pop.appendChild(input);
    const row = el("div", "pb-emoji-row");
    const applyBtn = el("button", "pb-emoji-apply", "应用");
    applyBtn.type = "button";
    const removeBtn = el("button", "pb-emoji-remove", "移除图标");
    removeBtn.type = "button";
    const closeBtn = el("button", "pb-emoji-close", "关闭");
    closeBtn.type = "button";
    const apply = function () {
      const v = String(input.value || "").trim();
      closePageIconPicker();
      setPageIconValue(v);
    };
    applyBtn.addEventListener("click", function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      apply();
    });
    removeBtn.addEventListener("click", function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      closePageIconPicker();
      setPageIconValue("");
    });
    closeBtn.addEventListener("click", function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      closePageIconPicker();
    });
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") { if (ev.preventDefault) ev.preventDefault(); apply(); }
      if (ev.stopPropagation) ev.stopPropagation();
    });
    row.appendChild(applyBtn);
    row.appendChild(removeBtn);
    row.appendChild(closeBtn);
    pop.appendChild(row);
    pop.appendChild(el("div", "pb-emoji-hint", "点击 emoji 立即更换，也可输入自定义内容后点「应用」。拖动图标可调水平距离，拖动右下角可缩放。"));
    pop.addEventListener("pointerdown", function (ev) { if (ev.stopPropagation) ev.stopPropagation(); });
    pop.addEventListener("mousedown", function (ev) { if (ev.stopPropagation) ev.stopPropagation(); });
    document.body.appendChild(pop);
    const pk = { pop: pop, anchor: anchor, input: input };
    pk.onOutside = function (ev) {
      const t = ev && ev.target;
      if (!pk.pop) return;
      if (t && pk.pop.contains && pk.pop.contains(t)) return;
      if (anchor && anchor.contains && anchor.contains(t)) return;
      closePageIconPicker();
    };
    pk.onKey = function (ev) { if (ev && ev.key === "Escape") { if (ev.stopPropagation) ev.stopPropagation(); closePageIconPicker(); } };
    pk.onResize = function () { positionPageIconPicker(pk); };
    pk.onScroll = function (ev) { if (ev && ev.target && pk.pop && pk.pop.contains && pk.pop.contains(ev.target)) return; closePageIconPicker(); };
    rt.pageIconPicker = pk;
    positionPageIconPicker(pk);
    if (document.addEventListener) {
      document.addEventListener("pointerdown", pk.onOutside, true);
      document.addEventListener("mousedown", pk.onOutside, true);
      document.addEventListener("keydown", pk.onKey, true);
    }
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("resize", pk.onResize);
      window.addEventListener("scroll", pk.onScroll, true);
    }
  }

  function installPageIconInteractions(node) {
    let active = null;
    const hasPointer = typeof window !== "undefined" && typeof window.PointerEvent !== "undefined";
    function pt(ev) {
      const t = (ev.touches && ev.touches[0]) || (ev.changedTouches && ev.changedTouches[0]) || ev;
      return { x: t.clientX, y: t.clientY };
    }
    function detach() {
      if (typeof window === "undefined" || !window.removeEventListener) return;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
      window.removeEventListener("touchcancel", onCancel);
    }
    function onDown(ev) {
      if (active) return;
      if (ev.type === "mousedown" && ev.button !== 0) return;
      if (ev.type === "pointerdown" && ev.pointerType === "mouse" && ev.button !== 0) return;
      const m = rt.model;
      if (!m || !m.hasPageIcon) return;
      const row = node.parentElement;
      if (!row) return;
      const target = ev.target;
      const grip = target && target.closest ? target.closest(".pb-icon-resize") : null;
      const hadPicker = !!(rt.pageIconPicker && rt.pageIconPicker.anchor === node);
      if (rt.pageIconPicker) closePageIconPicker();
      const size0 = clampPageIconSize(m.pageIconSize, num(rt.settings.pageIconSize, 48));
      const offset0 = clampPageIconOffset(m.pageIconOffset, num(rt.settings.pageIconOffset, 16));
      const p0 = pt(ev);
      active = {
        mode: grip ? "resize" : "move",
        align: m.pageIconAlign === "right" ? "right" : "left",
        row: row,
        startX: p0.x,
        startY: p0.y,
        pointerId: ev.pointerId,
        baseSize: size0,
        baseOffset: offset0,
        size: size0,
        offset: offset0,
        moved: false,
        hadPicker: hadPicker
      };
      if (ev.stopPropagation) ev.stopPropagation();
      if (grip && ev.preventDefault) ev.preventDefault();
      if (hasPointer && ev.pointerId !== undefined && typeof node.setPointerCapture === "function") {
        try { node.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ }
      }
      if (typeof window !== "undefined" && window.addEventListener) {
        if (hasPointer) {
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
          window.addEventListener("pointercancel", onCancel);
        } else {
          window.addEventListener("mousemove", onMove);
          window.addEventListener("mouseup", onUp);
          window.addEventListener("touchmove", onMove, { passive: false });
          window.addEventListener("touchend", onUp);
          window.addEventListener("touchcancel", onCancel);
        }
      }
    }
    function onMove(ev) {
      if (!active) return;
      if (active.pointerId !== undefined && ev.pointerId !== undefined && ev.pointerId !== active.pointerId) return;
      const p = pt(ev);
      const dx = p.x - active.startX;
      const dy = p.y - active.startY;
      if (!active.moved) {
        if (Math.sqrt(dx * dx + dy * dy) < 4) return;
        active.moved = true;
        node.classList.add(active.mode === "resize" ? "pb-icon-resizing" : "pb-icon-dragging");
      }
      if (active.mode === "resize") {
        if (ev.cancelable !== false && ev.preventDefault) { try { ev.preventDefault(); } catch (e) { /* noop */ } }
        const next = clampPageIconSize(active.baseSize + Math.max(dx, dy), active.baseSize);
        active.size = next;
        node.style.setProperty("--pb-page-icon-size", next + "px");
        if (active.row && active.row.style && active.row.style.setProperty) active.row.style.setProperty("--pb-page-icon-size", next + "px");
        showIconBadge(node, next + "px");
      } else {
        const delta = active.align === "right" ? -dx : dx;
        const next = clampPageIconOffset(active.baseOffset + delta, active.baseOffset);
        active.offset = next;
        applyPageIconRowPadding(active.row, active.align, next);
        showIconBadge(node, next + "px");
      }
    }
    function finish(commit) {
      if (!active) return;
      const st = active;
      active = null;
      detach();
      node.classList.remove("pb-icon-dragging", "pb-icon-resizing");
      hideIconBadge(node);
      if (typeof node.releasePointerCapture === "function" && st.pointerId !== undefined) {
        try { node.releasePointerCapture(st.pointerId); } catch (e) { /* noop */ }
      }
      if (st.moved) {
        const fields = Object.create(null);
        if (st.mode === "resize") {
          fields[primaryField("pageIconSize")] = st.size;
          applyOptimistic({ pageIconSize: st.size });
        } else {
          fields[primaryField("pageIconOffset")] = st.offset;
          applyOptimistic({ pageIconOffset: st.offset });
        }
        writeFields(fields).then(function (ok) {
          if (!ok) rt.optimistic = null;
          syncPageIcon();
        });
        return;
      }
      if (commit && st.mode === "move" && !st.hadPicker) openPageIconPicker(node);
      if (!commit) setTimeout(syncPageIcon, 0);
    }
    function onUp(ev) {
      if (!active) return;
      if (active.pointerId !== undefined && ev && ev.pointerId !== undefined && ev.pointerId !== active.pointerId) return;
      finish(true);
    }
    function onCancel(ev) {
      if (!active) return;
      if (active.pointerId !== undefined && ev && ev.pointerId !== undefined && ev.pointerId !== active.pointerId) return;
      finish(false);
    }
    node.addEventListener(hasPointer ? "pointerdown" : "mousedown", onDown);
    if (!hasPointer) node.addEventListener("touchstart", onDown, { passive: false });
  }

  // 清理页内标题行/独立行上的行内样式与对齐类
  function clearRowChrome(row) {
    if (!row || !row.style) return;
    row.style.removeProperty("--pb-page-icon-gap");
    row.style.paddingLeft = "";
    row.style.paddingRight = "";
    row.classList.remove("pb-inline-title-row", "pb-title-align-right");
  }

  // 计算行相对 banner 左右边界的额外偏移（行宽与 banner 不一致时补偿）
  function bannerBoundaryExtra(row, align) {
    try {
      const bannerEl = rt.bannerRoot ? rt.bannerRoot.querySelector(".pb-banner") : null;
      if (!bannerEl || !row || typeof bannerEl.getBoundingClientRect !== "function" || typeof row.getBoundingClientRect !== "function") return 0;
      const br = bannerEl.getBoundingClientRect();
      const rr = row.getBoundingClientRect();
      if (!br || !rr || !br.width || !rr.width) return 0;
      const extra = align === "right" ? (rr.right - br.right) : (br.left - rr.left);
      return extra > 1 ? Math.round(extra) : 0;
    } catch (e) { return 0; }
  }

  // 仅设置相对 banner 边界的水平内缩（供拖动过程中实时更新）
  function applyPageIconRowPadding(row, align, offsetPx) {
    if (!row || !row.style) return;
    const extra = bannerBoundaryExtra(row, align);
    const pad = Math.max(0, num(offsetPx, 0)) + extra;
    row.style.paddingLeft = align === "left" ? pad + "px" : "0px";
    row.style.paddingRight = align === "right" ? pad + "px" : "0px";
  }

  // 应用间距变量与左右内缩
  function applyPageRowChrome(row, align, gapPx, offsetPx) {
    if (!row || !row.style) return;
    row.style.setProperty("--pb-page-icon-gap", gapPx + "px");
    applyPageIconRowPadding(row, align, offsetPx);
  }

  function clearInlineTitleRow() {
    if (rt.inlineTitleRow) {
      clearRowChrome(rt.inlineTitleRow);
      rt.inlineTitleRow = null;
    }
    rt.inlineTitleEl = null;
  }

  function syncPageIcon() {
    const m = rt.model;
    const header = rt.bannerRoot ? rt.bannerRoot.querySelector(".pb-page-header") : null;
    if (!m || !m.hasPageIcon) {
      if (rt.pageIconPicker) closePageIconPicker();
      if (rt.pageIconNode && rt.pageIconNode.parentNode) {
        try { rt.pageIconNode.parentNode.removeChild(rt.pageIconNode); } catch (e) { /* noop */ }
      }
      clearInlineTitleRow();
      if (header) header.classList.add("pb-page-header-hidden");
      return;
    }
    const gapNum = num(rt.settings.pageIconGap, 12);
    const offsetPx = clampPageIconOffset(m.pageIconOffset, num(rt.settings.pageIconOffset, 16));
    const align = m.pageIconAlign === "right" ? "right" : "left";
    const sizePx = clampPageIconSize(m.pageIconSize, num(rt.settings.pageIconSize, 48));
    const node = makePageIconNode(m);
    const titleEl = findInlineTitleEl();
    if (titleEl) {
      const row = titleEl.parentElement;
      if (rt.inlineTitleRow && rt.inlineTitleRow !== row) clearRowChrome(rt.inlineTitleRow);
      row.classList.add("pb-inline-title-row");
      if (align === "right") row.classList.add("pb-title-align-right"); else row.classList.remove("pb-title-align-right");
      applyPageRowChrome(row, align, gapNum, offsetPx);
      if (align === "right") {
        // 居右：图标在行末（标题右侧）
        if (row.children[row.children.length - 1] !== node) row.appendChild(node);
      } else {
        // 居左：图标紧贴标题左侧
        if (node.parentNode !== row || node.nextElementSibling !== titleEl) row.insertBefore(node, titleEl);
      }
      rt.inlineTitleRow = row;
      rt.inlineTitleEl = titleEl;
      if (header) header.classList.add("pb-page-header-hidden");
    } else {
      clearInlineTitleRow();
      // v2.1：Morz 页内标题不存在时，用当前笔记文件名作为页内标题填充在图标旁；
      // 若 Morz 标题存在但用户关闭了 pageIconAlignInlineTitle，则只显示图标，避免重复标题。
      const morzTitle = detectInlineTitleEl();
      const fallbackTitle = !morzTitle;
      if (header) {
        header.classList.remove("pb-page-header-hidden");
        header.style.setProperty("--pb-page-icon-size", sizePx + "px");
        header.style.setProperty("justify-content", align === "right" ? "flex-end" : "flex-start");
        applyPageRowChrome(header, align, gapNum, offsetPx);
        if (fallbackTitle) {
          const docPath = m.path || (ctx.active.path && ctx.active.path ? ctx.active.path() : "") || "";
          const titleNode = el("div", "pb-page-title", basename(docPath).replace(/\.md$/i, ""));
          titleNode.title = docPath;
          if (align === "right") header.replaceChildren(titleNode, node);
          else header.replaceChildren(node, titleNode);
        } else {
          header.replaceChildren(node);
        }
      } else if (node.parentNode) {
        try { node.parentNode.removeChild(node); } catch (e) { /* noop */ }
      }
    }
  }

  function installPageIconObserver() {
    if (rt.pageIconObserver || typeof MutationObserver === "undefined" || typeof document === "undefined" || !document.body) return;
    let timer = null;
    const schedule = function () {
      if (rt.disposed || !rt.model || !rt.model.hasPageIcon) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { timer = null; syncPageIcon(); }, 120);
    };
    rt.pageIconObserver = new MutationObserver(schedule);
    try { rt.pageIconObserver.observe(document.body, { childList: true, subtree: true }); } catch (e) { /* noop */ }
    // v1.7：窗口尺寸变化时重新计算内缩（banner 与标题行边界可能变化）
    const onResize = function () { schedule(); };
    if (typeof window !== "undefined" && window.addEventListener) window.addEventListener("resize", onResize);
    onDispose(function () {
      if (rt.pageIconPicker) closePageIconPicker();
      if (timer) clearTimeout(timer);
      if (typeof window !== "undefined" && window.removeEventListener) window.removeEventListener("resize", onResize);
      if (rt.pageIconObserver) { try { rt.pageIconObserver.disconnect(); } catch (e) { /* noop */ } rt.pageIconObserver = null; }
      clearInlineTitleRow();
      if (rt.pageIconNode && rt.pageIconNode.parentNode) {
        try { rt.pageIconNode.parentNode.removeChild(rt.pageIconNode); } catch (e) { /* noop */ }
      }
      rt.pageIconNode = null;
    });
  }

  function renderBanner(root, model) {
    root.className = "pb-banner";
    // 关键样式内联化：即使宿主 CSS 注入通道失效，横幅仍然可见。
    root.style.position = "relative";
    root.style.width = "100%";
    root.style.overflow = "hidden";
    root.style.boxSizing = "border-box";
    root.style.background = "transparent";
    root.style.height = model.height + "px";
    root.style.marginBottom = model.gap + "px";
    root.style.setProperty("--pb-x", model.x + "%");
    root.style.setProperty("--pb-y", model.y + "%");
    root.style.setProperty("--pb-display", displayToFit(model.display));
    root.style.setProperty("--pb-repeat", model.repeat ? "repeat" : "no-repeat");
    root.style.setProperty("--pb-radius", model.radius + "px");
    root.style.setProperty("--pb-fade-top", model.fade < 0 ? String(Math.abs(model.fade) / 200) : "0");
    root.style.setProperty("--pb-fade-bottom", model.fade > 0 ? String(model.fade / 200) : "0");
    root.style.setProperty("--pb-fade-in", model.fadeIn + "ms");
    root.style.setProperty("--pb-flag-opacity", String(model.flagOpacity / 100));
    root.style.maxWidth = model.maxWidth;
    root.style.marginLeft = model.alignment === "left" ? "0" : model.alignment === "right" ? "0 auto 0 auto" : "auto";
    root.style.marginRight = model.alignment === "right" ? "0" : "auto";

    let media = null;
    if (model.mode === "banner") {
      media = makeMedia(root, model);
      if (model.fade !== 0) {
        const fade = el("div", "pb-fade");
        const ft = model.fade < 0 ? String(Math.abs(model.fade) / 200) : "0";
        const fb = model.fade > 0 ? String(model.fade / 200) : "0";
        fade.style.position = "absolute";
        fade.style.top = "0";
        fade.style.left = "0";
        fade.style.right = "0";
        fade.style.bottom = "0";
        fade.style.pointerEvents = "none";
        fade.style.background = "linear-gradient(to bottom,rgba(0,0,0," + ft + ") 0%,rgba(0,0,0,0) 55%,rgba(0,0,0," + fb + ") 100%)";
        root.appendChild(fade);
      }
    }

    const actions = el("div", "pb-actions");
    function actionButton(label, title, fn) {
      const b = el("button", "", label);
      b.title = title;
      b.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); fn(); });
      actions.appendChild(b);
    }
    // v1.5：已移除 banner 右上角「旗」按钮，入口收敛至命令/菜单/右栏面板。
    if (rt.settings.showPinIcon) actionButton("钉", "保存到库内", pinCurrent);
    if (rt.settings.showRefreshIcon) actionButton("刷", "重新获取", refreshCurrent);
    if (rt.settings.showViewImageIcon) actionButton("看", "查看大图", viewCurrent);
    if (actions.childNodes.length) root.appendChild(actions);

    if (model.error) {
      const hint = el("div", "pb-note", model.error);
      hint.style.cssText = "position:absolute;left:8px;bottom:6px;z-index:5;color:#ffb4b4";
      root.appendChild(hint);
    }
    if (model.mode === "banner" && rt.settings.enableDragResize !== false) {
      const handle = el("div", "pb-resize-handle");
      handle.setAttribute("role", "separator");
      handle.setAttribute("aria-label", "拖动调整横幅高度");
      handle.appendChild(el("div", "pb-resize-grip"));
      root.appendChild(handle);
    }
    installBannerInteractions(root, model, media);
    startConfetti(root, model);
    return media;
  }

  const BannerWidgetBase = ctx.editor && ctx.editor.cm && ctx.editor.cm.WidgetType ? ctx.editor.cm.WidgetType : function () {};
  class BannerWidget extends BannerWidgetBase {
    constructor(rtRef, model) {
      super();
      this.rt = rtRef;
      this.model = model;
      this.dom = null;
    }
    eq(other) {
      return !!other && !!other.model && other.model.key === this.model.key;
    }
    toDOM() {
      // v1.5：外层 host 容纳 banner + page-icon 行；banner 保持 overflow:hidden 与固定高度。
      const host = document.createElement("div");
      host.className = "pb-widget-root";
      const root = document.createElement("div");
      host.appendChild(root);
      let media = null;
      try { media = renderBanner(root, this.model); } catch (e) { /* keep empty banner */ }
      const header = el("div", "pb-page-header" + (this.model.hasPageIcon ? "" : " pb-page-header-hidden"));
      host.appendChild(header);
      host.__pbConfetti = root.__pbConfetti;
      this.dom = host;
      this.rt.bannerRoot = host;
      const rtRef = this.rt;
      setTimeout(function () {
        if (rtRef.disposed || rtRef.bannerRoot !== host) return;
        if (host.isConnected === false) return;
        installPageIconObserver();
        syncPageIcon();
      }, 0);
      // 异步回填：resolvedUrl 尚未就绪但存在待解析任务时，先建好 DOM；
      // 拿到 URL 后仅在未销毁、DOM 仍连接且代际 token 未过期时回填媒体地址。
      if (this.model.mode === "banner" && !this.model.resolvedUrl && media && this.model.signature) {
        const pend = this.rt.pendingResolves && this.rt.pendingResolves[this.model.signature];
        if (pend && pend.token === this.rt.resolveToken && pend.promise && typeof pend.promise.then === "function") {
          const mediaRef = media;
          const rootRef = root;
          pend.promise.then(function () {
            if (rtRef.disposed || rootRef.isConnected === false) return;
            const m = rtRef.model;
            if (!m || !m.resolvedUrl || mediaRef.isConnected === false) return;
            if (m.isVideo) { if (mediaRef.tagName === "VIDEO") mediaRef.src = m.resolvedUrl; }
            else if (mediaRef.tagName === "IMG") mediaRef.src = m.resolvedUrl;
            else if (mediaRef.tagName === "DIV") mediaRef.style.backgroundImage = cssUrl(m.resolvedUrl);
          }).catch(function () { /* noop */ });
        }
      }
      return host;
    }
    ignoreEvent() { return true; }
    destroy(dom) {
      if (!dom) return;
      const timer = dom.__pbConfetti;
      if (timer && this.rt.ctx.timers && this.rt.ctx.timers.clear) { try { this.rt.ctx.timers.clear(timer); } catch (e) { /* noop */ } }
      dom.__pbConfetti = null;
      if (this.rt.bannerRoot === dom) this.rt.bannerRoot = null;
      this.dom = null;
    }
  }

  async function writeFields(fields) {
    const path = ctx.active.path && ctx.active.path();
    if (!path) return false;
    rt.suppressUntil = Date.now() + 700;
    const keys = Object.keys(fields);
    for (let i = 0; i < keys.length; i++) {
      try { await ctx.vault.setFrontmatter(path, keys[i], fields[keys[i]]); }
      catch (e) { notice("写入属性失败：" + keys[i], "error"); return false; }
    }
    const fm = await readFrontmatter(path);
    if (rt.model) {
      rt.model.fm = fm;
      rt.model.key = rt.model.key + "|w" + Date.now();
      queuePanelSync();
      requestRender();
    }
    return true;
  }

  function primaryField(id) { return (getFieldNames(rt.settings, id)[0]) || id; }

  function formatImagePath(p) {
    const fmt = rt.settings.imagePropertyFormat;
    if (fmt === "[[image]]") return "[[" + p + "]]";
    if (fmt === "![[image]]") return "![[" + p + "]]";
    return p;
  }

  async function setBannerValue(value) {
    const ok = await writeFields(Object.assign(Object.create(null), { [primaryField("banner")]: value }));
    if (ok) scheduleRebuild();
    return ok;
  }

  function openPageIconInput() {
    openControls("page-icon");
  }

  // v2.2：面板数据始终跟随当前活动笔记
  function activeNotePath() {
    // v2.3：以宿主当前活动路径为准，模型路径仅作回退，避免切笔记瞬间仍指向上一篇
    let p = "";
    try { p = (ctx.active && ctx.active.path && ctx.active.path()) || ""; } catch (e) { p = ""; }
    if (!p) { const m = rt.model; if (m && m.path) p = m.path; }
    return normalizePath(p || "");
  }

  // 当前路径下不属于本笔记的旧模型不参与面板渲染（切笔记瞬间不显示上一篇的数据）
  function panelModel() {
    const m = rt.model;
    const p = activeNotePath();
    if (m && m.path && p && normalizePath(m.path) !== p) return null;
    return m || null;
  }

  function panelModelSig() {
    const m = panelModel();
    const path = activeNotePath();
    const manual = (rt.sourceMode === null || rt.sourceMode === undefined) ? "auto" : String(rt.sourceMode);
    if (!m) return "none|" + path + "|" + effectiveSourceMode() + "|" + manual;
    return [
      path, m.mode || "", m.bannerRaw || "", m.resolvedUrl || "", m.mediaPath || "",
      m.pageIconRaw || "", m.pageIconUrl || "", m.pageIconSize, m.pageIconOffset, m.pageIconAlign,
      m.hasPageIcon ? 1 : 0, m.height, m.gap, m.x, m.y, m.fade, m.radius,
      m.pending ? "p" : "", rt.settings.pageIconAlign === "right" ? "r" : "l",
      effectiveSourceMode(), manual
    ].join("|");
  }

  // 来源模式：未手动指定时由当前笔记 banner 类型派生（url / keyword / 库内 gallery）
  function noteSourceMode(m) {
    if (!m || m.mode !== "banner" || !m.parsed) return "";
    const t = m.parsed.type;
    if (t === "url") return "url";
    if (t === "keyword") return "keyword";
    if (t === "path") return "gallery";
    return "";
  }

  function effectiveSourceMode() {
    if (rt.sourceMode === null || rt.sourceMode === undefined) return noteSourceMode(panelModel());
    return rt.sourceMode;
  }

  function panelHasTextFocus() {
    try {
      const host = rt.controlsHost;
      const ae = typeof document !== "undefined" ? document.activeElement : null;
      return !!(host && ae && typeof host.contains === "function" && host.contains(ae) && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName || ""));
    } catch (e) { return false; }
  }

  // v2.3：切换笔记时重置面板会话态（来源自动派生、预览关闭、清理挂起的同步定时器）
  function resetPanelSession() {
    rt.sourceMode = null;
    rt.showPreview = false;
    rt.panelSyncPending = false;
    rt.panelHoldUntil = 0;
    if (rt.panelSyncTimer) { try { clearTimeout(rt.panelSyncTimer); } catch (e) { /* noop */ } rt.panelSyncTimer = null; }
  }

  // 模型变化后按签名去重、防抖同步面板；用户正在面板输入时挂起，等失焦/拖动结束后补同步
  function queuePanelSync() {
    if (rt.disposed || !rt.controlsHost) return;
    const curPath = activeNotePath();
    if (rt.panelPath && curPath && normalizePath(curPath) !== normalizePath(rt.panelPath)) resetPanelSession();
    if (rt.panelSyncTimer) { try { clearTimeout(rt.panelSyncTimer); } catch (e) { /* noop */ } rt.panelSyncTimer = null; }
    const waitHold = Math.max(0, (rt.panelHoldUntil || 0) - Date.now());
    if (waitHold > 0) {
      rt.panelSyncPending = true;
      rt.panelSyncTimer = setTimeout(function () { rt.panelSyncTimer = null; queuePanelSync(); }, waitHold + 30);
      return;
    }
    if (panelHasTextFocus()) { rt.panelSyncPending = true; return; }
    rt.panelSyncTimer = setTimeout(function () {
      rt.panelSyncTimer = null;
      if (rt.disposed || !rt.controlsHost) return;
      if (panelHasTextFocus() || Date.now() < (rt.panelHoldUntil || 0)) { rt.panelSyncPending = true; return; }
      rt.panelSyncPending = false;
      if (panelModelSig() === rt.panelDrawnSig) return;
      refreshControlsPanel(true);
    }, 60);
  }

  function refreshControlsPanel(preserveScroll) {
    // v2.2：自管理重绘——直接重绘已挂载的 rt.controlsHost（保留折叠与滚动），
    // 不依赖宿主 panelHandle.refresh() 是否重新执行 render。
    const oldHost = rt.controlsHost;
    const curPath = activeNotePath();
    if (rt.panelPath && curPath && normalizePath(curPath) !== normalizePath(rt.panelPath)) resetPanelSession();
    if (oldHost) {
      const oldParent = oldHost.parentNode || null;
      let oldTop = 0;
      let oldParentTop = 0;
      if (preserveScroll) {
        try { oldTop = oldHost.scrollTop || 0; } catch (e) { oldTop = 0; }
        try { oldParentTop = oldParent ? (oldParent.scrollTop || 0) : 0; } catch (e) { oldParentTop = 0; }
      }
      renderControlsPanel(oldHost);
      if (preserveScroll) {
        try {
          oldHost.scrollTop = oldTop;
          if (oldHost.parentNode) oldHost.parentNode.scrollTop = oldParentTop;
        } catch (e) { /* noop */ }
      }
      return;
    }
    if (rt.panelHandle && typeof rt.panelHandle.refresh === "function") {
      try { rt.panelHandle.refresh(); } catch (e) { /* noop */ }
    }
  }

  function openControls(section) {
    if (section && rt.panelOpen[section] === false) rt.panelOpen[section] = true;
    refreshControlsPanel();
    if (ctx.ui && typeof ctx.ui.openPanel === "function") {
      try { ctx.ui.openPanel("pb-controls"); }
      catch (e) { notice("请从命令面板运行「Banners：打开面板」"); }
    } else {
      notice("请从命令面板运行「Banners：打开面板」");
    }
    if (rt.controlsHost && section && typeof rt.controlsHost.querySelector === "function") {
      try {
        const sec = rt.controlsHost.querySelector('.pb-sec[data-sec="' + section + '"]');
        if (sec && typeof sec.scrollIntoView === "function") sec.scrollIntoView({ block: "nearest" });
      } catch (e) { /* noop */ }
    }
    return rt.panelHandle;
  }

  // v2.0：右侧单页分组面板（所有设置原地展开，不再跳转子页）
  function renderControlsPanel(host) {
    rt.controlsHost = host;
    const m0 = panelModel();
    rt.panelPath = activeNotePath();
    rt.panelDrawnSig = panelModelSig();
    // v2.2：面板内文本框失焦后，补一次挂起的同步重绘（只绑定一次）
    if (!host.__pbFieldBound && host.addEventListener) {
      host.__pbFieldBound = true;
      host.addEventListener("focusout", function () {
        setTimeout(function () {
          if (rt.panelSyncPending && !panelHasTextFocus()) queuePanelSync();
        }, 90);
      });
    }
    // 重建面板前释放旧内联图库的 blob URL
    if (typeof rt.galleryInlineDispose === "function") {
      try { rt.galleryInlineDispose(); } catch (e) { /* noop */ }
      rt.galleryInlineDispose = null;
    }
    host.className = "pb-controls";
    try {
      if (host.parentElement && host.parentElement.classList) host.parentElement.classList.add("pb-panel-scroll");
    } catch (e) { /* noop */ }
    clearChildren(host);
    const panelHead = el("div", "pb-panel-head");
    panelHead.appendChild(el("div", "pb-panel-title", "Banners"));
    panelHead.appendChild(el("div", "pb-panel-sub", rt.panelPath ? basename(rt.panelPath) : "当前笔记横幅"));
    host.appendChild(panelHead);

    function makeSection(key, title, tagText, builder, startOpen) {
      const sec = el("div", "pb-sec");
      sec.setAttribute("data-sec", key);
      let isOpen = rt.panelOpen && typeof rt.panelOpen[key] === "boolean" ? rt.panelOpen[key] : (startOpen !== false);
      rt.panelOpen[key] = isOpen;
      let built = false;
      const headBtn = el("button", "pb-sec-head");
      headBtn.type = "button";
      headBtn.appendChild(document.createTextNode(title));
      if (tagText) headBtn.appendChild(el("span", "pb-sec-tag", tagText));
      headBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (!isOpen) headBtn.classList.add("pb-sec-collapsed");
      const body = el("div", "pb-sec-body");
      if (!isOpen) body.classList.add("pb-sec-closed");
      function build() {
        if (built) return;
        built = true;
        try { builder(body, setOpen); }
        catch (e) { body.appendChild(el("div", "pb-note", "内容渲染失败")); }
      }
      function setOpen(open) {
        isOpen = !!open;
        rt.panelOpen[key] = isOpen;
        headBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (isOpen) {
          headBtn.classList.remove("pb-sec-collapsed");
          body.classList.remove("pb-sec-closed");
          if (!built) build();
        } else {
          headBtn.classList.add("pb-sec-collapsed");
          body.classList.add("pb-sec-closed");
        }
      }
      headBtn.addEventListener("click", function (ev) {
        if (ev && ev.preventDefault) ev.preventDefault();
        if (ev && ev.stopPropagation) ev.stopPropagation();
        setOpen(!isOpen);
      });
      sec.appendChild(headBtn);
      sec.appendChild(body);
      if (isOpen) build();
      return sec;
    }

    // （1）横幅来源
    host.appendChild(makeSection("source", "横幅来源", "图片 / URL / 关键词", function (body) {
      const row = el("div", "pb-row");
      const btnGallery = button("库内图片", function () { setMode("gallery"); });
      const btnUrl = button("图片 URL", function () { setMode("url"); });
      const btnKeyword = button("关键词", function () { setMode("keyword"); });
      btnGallery.classList.add("pb-seg-btn");
      btnUrl.classList.add("pb-seg-btn");
      btnKeyword.classList.add("pb-seg-btn");
      row.appendChild(btnGallery);
      row.appendChild(btnUrl);
      row.appendChild(btnKeyword);
      body.appendChild(row);
      const editor = el("div", "pb-inline-editor");
      body.appendChild(editor);
      function syncButtons() {
        const mode = effectiveSourceMode();
        if (mode === "gallery") btnGallery.classList.add("pb-seg-active"); else btnGallery.classList.remove("pb-seg-active");
        if (mode === "url") btnUrl.classList.add("pb-seg-active"); else btnUrl.classList.remove("pb-seg-active");
        if (mode === "keyword") btnKeyword.classList.add("pb-seg-active"); else btnKeyword.classList.remove("pb-seg-active");
      }
      function drawInline() {
        const mode = effectiveSourceMode();
        // 切换来源模式时释放上一次内联图库创建的 blob URL
        if (typeof rt.galleryInlineDispose === "function") {
          try { rt.galleryInlineDispose(); } catch (e) { /* noop */ }
          rt.galleryInlineDispose = null;
        }
        // 竞态保护：每次重绘递增令牌，过期的异步结果直接释放
        rt.galleryInlineToken = (rt.galleryInlineToken || 0) + 1;
        const myToken = rt.galleryInlineToken;
        clearChildren(editor);
        editor.style.display = mode === "gallery" ? "block" : "";
        const cur = panelModel();
        const parsed = cur && cur.parsed ? cur.parsed : null;
        if (mode === "gallery") {
          const box = el("div", "pb-gallery-inline");
          editor.appendChild(box);
          const pre = parsed && parsed.type === "path" ? parsed.value : (cur && cur.mediaPath ? cur.mediaPath : "");
          fillGalleryInto(box, true, pre).then(function (dispose) {
            if (myToken !== rt.galleryInlineToken || rt.disposed) {
              try { dispose(); } catch (e) { /* noop */ }
              return;
            }
            rt.galleryInlineDispose = dispose;
          }).catch(function (e) {
            notice("加载图库失败：" + String((e && e.message) || e), "error");
          });
        } else if (mode === "url") {
          const input = el("input");
          input.type = "text";
          input.placeholder = "https://example.com/banner.jpg";
          input.value = parsed && parsed.type === "url" ? String(parsed.value || "") : "";
          editor.appendChild(input);
          editor.appendChild(button("应用", function () {
            const url = String(input.value || "").trim();
            if (!/^https?:\/\//i.test(url)) { notice("请输入 http(s) 地址", "error"); return; }
            setBannerValue(url);
          }));
        } else if (mode === "keyword") {
          const input = el("input");
          input.type = "text";
          input.placeholder = "关键词";
          input.value = parsed && parsed.type === "keyword" ? String(parsed.value || "") : String(rt.settings.defaultKeywords || "").split(",")[0].trim();
          editor.appendChild(input);
          editor.appendChild(button("应用", function () {
            setBannerValue(String(input.value || "").trim());
          }));
        }
      }
      function setMode(mode) {
        rt.sourceMode = mode;
        syncButtons();
        drawInline();
      }
      syncButtons();
      if (effectiveSourceMode()) drawInline();
      const actions = el("div", "pb-row");
      if (rt.settings.showPinIcon) actions.appendChild(button("Pin 到本地", pinCurrent));
      if (rt.settings.showRefreshIcon) actions.appendChild(button("刷新", refreshCurrent));
      if (rt.settings.showViewImageIcon) actions.appendChild(button(rt.showPreview ? "收起预览" : "查看大图", function () {
        rt.showPreview = !rt.showPreview;
        rt.panelOpen.source = true;
        openControls("source");
      }));
      body.appendChild(actions);
      const m = panelModel();
      if (rt.showPreview && m && m.resolvedUrl) {
        const box = el("div", "pb-preview-box");
        if (m.isVideo) {
          const v = el("video");
          v.src = m.resolvedUrl;
          v.controls = true;
          box.appendChild(v);
        } else {
          const img = el("img");
          img.src = m.resolvedUrl;
          img.alt = "";
          box.appendChild(img);
        }
        body.appendChild(box);
      }
      body.appendChild(el("div", "pb-note", "当前笔记的横幅类型会自动展开对应来源：" + "URL 预填地址、关键词预填词、库内图片高亮当前图。" + "file:/// 外部文件在 Morz 中不可用，请将图片放入库内。"));
    }, true));

    // （2）位置与样式
    host.appendChild(makeSection("style", "位置与样式", "实时写入属性", function (body) {
      const m = panelModel();
      if (!m || m.mode !== "banner") {
        body.appendChild(el("div", "pb-note", "当前笔记未设置横幅；在上方「横幅来源」选择图片后，这里会显示当前笔记的位置与样式参数。"));
        return;
      }
      const pending = Object.create(null);
      const flush = ctx.timers && ctx.timers.debounce ? ctx.timers.debounce(function () {
        writeFields(pending);
      }, 320) : function () { writeFields(pending); };
      function add(label, key, prop, value, min, max, step) {
        const row = el("label", "pb-slider-row");
        row.appendChild(el("span", "", label));
        const input = el("input");
        input.type = "range";
        input.min = String(min);
        input.max = String(max);
        if (step !== undefined) input.step = String(step);
        input.value = String(value);
        const out = el("output", "pb-range-out", String(value));
        input.addEventListener("input", function () {
          out.textContent = input.value;
          pending[key] = num(input.value, value);
          m[key] = pending[key];
          if (prop) m[prop] = pending[key];
          const hKey = primaryField("height");
          const cKey = primaryField("contentStart");
          if (key === hKey || key === cKey) {
            const hVal = clamp(num(pending[hKey] !== undefined ? pending[hKey] : m.height, 350), 80, 900);
            const cVal = num(pending[cKey] !== undefined ? pending[cKey] : (hVal + num(m.gap, DEFAULT_BANNER_CONTENT_GAP)), hVal);
            m.height = hVal;
            m.gap = Math.min(MAX_EXPLICIT_CONTENT_GAP, Math.max(0, cVal - hVal));
          }
          m.key += "|t" + Date.now();
          requestRender();
          flush();
          // v2.2：拖动滑杆期间不被面板同步重绘打断；同步签名与当前模型一致
          rt.panelHoldUntil = Date.now() + 300;
          rt.panelDrawnSig = panelModelSig();
        });
        row.appendChild(input);
        row.appendChild(out);
        return row;
      }
      body.appendChild(add("焦点 X", primaryField("xPosition"), "x", m.x, 0, 100, 1));
      body.appendChild(add("焦点 Y", primaryField("yPosition"), "y", m.y, 0, 100, 1));
      body.appendChild(add("高度", primaryField("height"), "height", m.height, 80, 900, 10));
      body.appendChild(add("正文起点", primaryField("contentStart"), null, m.height + m.gap, 0, 1000, 10));
      body.appendChild(add("渐变", primaryField("fade"), "fade", m.fade, -100, 100, 5));
      body.appendChild(add("圆角", primaryField("borderRadius"), "radius", m.radius, 0, 80, 1));
    }, true));

    // （3）页面图标
    host.appendChild(makeSection("page-icon", "页面图标", "点击图标也可更换", function (body) {
      const m = panelModel();
      let value = m && m.pageIconRaw ? m.pageIconRaw : "";
      const editor = el("div", "pb-inline-editor");
      const input = el("input");
      input.type = "text";
      input.value = value;
      input.placeholder = "搜索 emoji（如 猫、咖啡），或输入 emoji / 文字 / 路径 / URL";
      input.addEventListener("input", function () {
        value = input.value;
        if (chooser && typeof chooser.__pbSetQuery === "function") chooser.__pbSetQuery(input.value);
      });
      editor.appendChild(input);
      body.appendChild(editor);
      const chooserHost = el("div", "pb-chooser-host");
      const chooser = buildEmojiChooser(value, function (em) {
        input.value = em;
        value = em;
        if (chooser && typeof chooser.__pbSetValue === "function") chooser.__pbSetValue(em);
      });
      chooserHost.appendChild(chooser);
      body.appendChild(chooserHost);
      const row = el("div", "pb-row");
      row.appendChild(button("应用", function () {
        setPageIconValue(value).then(function () { setTimeout(syncPageIcon, 60); });
      }));
      row.appendChild(button("移除", function () {
        setPageIconValue("");
        input.value = "";
        value = "";
        if (chooser && typeof chooser.__pbSetValue === "function") chooser.__pbSetValue("");
      }));
      body.appendChild(row);
      function addSlider(label, key, val, min, max, clampFn) {
        const lr = el("label", "pb-slider-row");
        lr.appendChild(el("span", "", label));
        const inp = el("input");
        inp.type = "range";
        inp.min = String(min);
        inp.max = String(max);
        inp.step = "1";
        inp.value = String(val);
        const out = el("output", "pb-range-out", String(val));
        inp.addEventListener("input", function () {
          out.textContent = inp.value;
          const v = clampFn(inp.value, val);
          const opt = Object.create(null);
          opt[key] = v;
          applyOptimistic(opt);
          if (rt.model) {
            rt.model[key] = v;
            rt.model.key += "|pi" + Date.now();
            requestRender();
            rt.panelHoldUntil = Date.now() + 300;
            rt.panelDrawnSig = panelModelSig();
          }
        });
        inp.addEventListener("change", function () {
          const v = clampFn(inp.value, val);
          out.textContent = String(v);
          const fields = Object.create(null);
          fields[primaryField(key)] = v;
          writeFields(fields).then(function () { syncPageIcon(); });
        });
        lr.appendChild(inp);
        lr.appendChild(out);
        return lr;
      }
      body.appendChild(addSlider("图标尺寸", "pageIconSize", clampPageIconSize(m ? m.pageIconSize : rt.settings.pageIconSize, 48), PAGE_ICON_MIN_SIZE, PAGE_ICON_MAX_SIZE, clampPageIconSize));
      body.appendChild(addSlider("水平距离", "pageIconOffset", clampPageIconOffset(m ? m.pageIconOffset : rt.settings.pageIconOffset, 16), PAGE_ICON_MIN_OFFSET, PAGE_ICON_MAX_OFFSET, clampPageIconOffset));
      const alignRow = el("div", "pb-row");
      alignRow.appendChild(el("span", "", "对齐"));
      const seg = el("div", "pb-seg");
      const alignBtns = {};
      ["left", "right"].forEach(function (align) {
        const label = align === "left" ? "居左" : "居右";
        const b = button(label, function () {
          rt.settings.pageIconAlign = align;
          if (ctx.settings && typeof ctx.settings.set === "function") {
            try { ctx.settings.set({ pageIconAlign: align }); } catch (e) { /* noop */ }
          }
          if (rt.model) {
            rt.model.key += "|align" + Date.now();
            requestRender();
          }
          setTimeout(syncPageIcon, 40);
          Object.keys(alignBtns).forEach(function (k) {
            if (k === align) alignBtns[k].classList.add("pb-seg-active");
            else alignBtns[k].classList.remove("pb-seg-active");
          });
        });
        b.type = "button";
        b.classList.add("pb-seg-btn");
        if ((rt.settings.pageIconAlign === "right" ? "right" : "left") === align) b.classList.add("pb-seg-active");
        alignBtns[align] = b;
        seg.appendChild(b);
      });
      alignRow.appendChild(seg);
      body.appendChild(alignRow);
      body.appendChild(el("div", "pb-note", "支持 emoji / 文字 / 库内图片路径 / ![[图片]] / ![](路径或 URL) / http(s) 图片地址；也可直接点击笔记里的页面图标弹出选择浮层；拖动图标微调水平距离，拖动右下角缩放尺寸；留空或点「移除」则清除。"));
    }, true));

    // （4）文件夹规则（懒加载）
    host.appendChild(makeSection("rules", "文件夹规则", "按文件夹自动匹配", function (body) {
      body.appendChild(el("div", "pb-note", "规则按最长前缀匹配，按文件夹自动套用横幅。"));
      const rulesHost = el("div", "pb-rules-host");
      body.appendChild(rulesHost);
      fillRulesEditor(rulesHost, true).catch(function (e) {
        notice("加载文件夹规则失败：" + String((e && e.message) || e), "error");
      });
    }, false));

    // （5）工具与诊断
    host.appendChild(makeSection("more", "工具与诊断", "诊断 / 视图", function (body) {
      const row = el("div", "pb-row");
      row.appendChild(button("渲染诊断", function () { ctx.views.open("diagnostics"); }));
      row.appendChild(button("纯净阅读", function () { ctx.views.open("clean-read"); }));
      body.appendChild(row);
      body.appendChild(el("div", "pb-note", "Banners · 单页分组面板；渲染诊断与纯净阅读为独立视图。上方分组可点击标题折叠。"));
    }, false));
  }

  function button(label, fn) {
    const b = el("button", "", label);
    b.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); fn(); });
    return b;
  }

  function openBannerMenu() {
    openControls("source");
  }

  function openTargeting() {
    openControls("style");
  }

  async function pinCurrent() {
    const m = rt.model;
    if (!m || !m.resolvedUrl || m.isVideo) { notice("当前横幅没有可保存的图片", "error"); return; }
    try {
      const blob = await fetchBlob(m.resolvedUrl);
      const ext = guessExt(m.resolvedUrl, blob.type);
      const folder = (rt.settings.pinnedImageFolder || "banners-images").replace(/^\/+|\/+$/g, "");
      const base = rt.settings.useNoteFilenameForBanner && m.path
        ? basename(m.path).replace(/\.md$/i, "")
        : (rt.settings.pinnedImageFilename || "banner-image");
      const target = folder + "/" + base + "-" + Date.now() + "." + ext;
      await ctx.vault.writeBlob(target, blob);
      await setBannerValue(formatImagePath(target));
      notice("已保存到 " + target);
    } catch (e) {
      notice("保存失败：" + String((e && e.message) || e), "error");
    }
  }

  function refreshCurrent() {
    const m = rt.model;
    if (!m || m.parsed.type !== "keyword") { notice("只有关键词横幅可以刷新"); return; }
    const ck = "kw:" + rt.settings.apiProvider + ":" + m.parsed.value;
    if (cache) { try { cache.remove(ck); } catch (e) { /* noop */ } }
    scheduleRebuild();
    notice("已重新获取横幅");
  }

  function viewCurrent() {
    const m = rt.model;
    if (!m || !m.resolvedUrl) { notice("当前没有可查看的横幅"); return; }
    rt.showPreview = !rt.showPreview;
    rt.panelOpen.source = true;
    openControls("source");
  }

  function registerCommands() {
    const cmds = [
      { id: "pin-banner-image", name: "📌 Pin current banner image", run: function () { const m = rt.model; if (!m || (m.parsed.type !== "url" && m.parsed.type !== "keyword")) return false; pinCurrent(); return true; } },
      { id: "refresh-banner-image", name: "🔄 Refresh current banner image", run: function () { const m = rt.model; if (!m || m.parsed.type !== "keyword") return false; refreshCurrent(); return true; } },
      { id: "set-banner-image", name: "🖼️ 选择横幅图片（图库）", run: function () { if (!ctx.active.path || !ctx.active.path()) return false; rt.sourceMode = "gallery"; rt.panelOpen.source = true; openControls("source"); return true; } },
      { id: "set-page-icon", name: "📌 设置页面图标", run: function () { if (!ctx.active.path || !ctx.active.path()) return false; openPageIconInput(); return true; } },
      { id: "set-banner-position", name: "🎯 调整位置、尺寸与样式", run: function () { if (!rt.model || rt.model.mode === "none") return false; openTargeting(); return true; } },
      { id: "open-clean-read", name: "🧹 纯净阅读", run: function () { ctx.views.open("clean-read"); return true; } },
      { id: "diagnose-render", name: "🔍 Banners：诊断渲染状态", run: function () { ctx.views.open("diagnostics"); return true; } },
      { id: "open-controls", name: "🚩 Banners：打开面板", run: function () { openControls(); return true; } }
    ];
    cmds.forEach(function (c) {
      try { ctx.ui.command({ id: c.id, name: c.name, run: c.run }); }
      catch (e) { notice("注册命令失败：" + c.id, "error"); }
    });
  }

  // v0.6.9：图库缩略图加载器（rt 级单例）：每个路径最多解析一次；优先宿主 resourceUrl（宿主负责缓存、容量与回收，绝不 revoke），
  // 仅在不可用时回退 readBlob + createObjectURL（由 deactivate 统一 revoke）；全局并发上限 6，结果就地回填 <img>，不整表重绘。
  function getGalleryThumbs() {
    if (rt.galleryThumbs) return rt.galleryThumbs;
    const cache = Object.create(null);
    const pending = Object.create(null);
    const failed = Object.create(null);
    const waiters = Object.create(null);
    const queue = [];
    const MAX_ACTIVE = 6;
    let active = 0;
    let disposed = false;
    function notify(path) {
      const list = waiters[path];
      delete waiters[path];
      const entry = cache[path];
      if (!list || !entry) return;
      list.forEach(function (img) {
        try { img.src = entry.url; } catch (e) { /* noop */ }
      });
    }
    function pump() {
      while (!disposed && active < MAX_ACTIVE && queue.length) {
        const run = queue.shift();
        active++;
        let p;
        try { p = run(); } catch (e) { p = Promise.resolve(); }
        Promise.resolve(p).catch(function () { /* noop */ }).then(function () {
          active--;
          pump();
        });
      }
    }
    function request(path) {
      if (disposed || cache[path] || failed[path] || pending[path]) return;
      pending[path] = true;
      queue.push(function () {
        return (async function () {
          const rUrl = ctx.vault && typeof ctx.vault.resourceUrl === "function" ? ctx.vault.resourceUrl : null;
          let entry = null;
          if (rUrl) {
            try {
              const u = await rUrl.call(ctx.vault, path);
              if (u) entry = { url: u, owned: false };
            } catch (e) { /* fallback */ }
          }
          if (!entry && !disposed && ctx.vault && typeof ctx.vault.readBlob === "function") {
            try {
              if (await ctx.vault.exists(path)) {
                const blob = await ctx.vault.readBlob(path);
                if (blob && !disposed) entry = { url: URL.createObjectURL(blob), owned: true };
              }
            } catch (e) { /* noop */ }
          }
          delete pending[path];
          if (disposed) {
            if (entry && entry.owned) { try { URL.revokeObjectURL(entry.url); } catch (e) { /* noop */ } }
            return;
          }
          if (entry) { cache[path] = entry; notify(path); }
          else failed[path] = true;
        })();
      });
      pump();
    }
    rt.galleryThumbs = {
      attach: function (path, img) {
        const entry = cache[path];
        if (entry) { try { img.src = entry.url; } catch (e) { /* noop */ } return; }
        if (failed[path]) return;
        const list = waiters[path] || (waiters[path] = []);
        if (list.indexOf(img) < 0) list.push(img);
        request(path);
      },
      failed: function (path) { return !!failed[path]; },
      clearWaiters: function () {
        Object.keys(waiters).forEach(function (k) { delete waiters[k]; });
      },
      dispose: function () {
        disposed = true;
        queue.length = 0;
        Object.keys(waiters).forEach(function (k) { delete waiters[k]; });
        Object.keys(cache).forEach(function (k) {
          const e = cache[k];
          if (e && e.owned) { try { URL.revokeObjectURL(e.url); } catch (err) { /* noop */ } }
        });
        Object.keys(cache).forEach(function (k) { delete cache[k]; });
      }
    };
    return rt.galleryThumbs;
  }

  // v2.1：共享图库渲染（侧面板内联图库与独立视图共用），返回释放 blob URL 的 dispose 函数
  async function fillGalleryInto(container, compact, preselectPath) {
    const bar = el("div", "pb-row");
    const filter = el("input");
    filter.type = "text";
    filter.placeholder = "筛选文件名";
    bar.appendChild(filter);
    const sort = el("select");
    [["name", "按名称"], ["ext", "按类型"]].forEach(function (o) {
      const op = el("option", "", o[1]);
      op.value = o[0];
      sort.appendChild(op);
    });
    bar.appendChild(sort);
    container.appendChild(bar);
    const actions = el("div", "pb-gallery-actions");
    container.appendChild(actions);
    const grid = el("div", "pb-grid");
    if (compact) grid.style.gridTemplateColumns = "repeat(auto-fill,minmax(84px,1fr))";
    container.appendChild(grid);
    const thumbs = getGalleryThumbs();
    let disposed = false;
    let selected = null;
    const cards = Object.create(null);
    function drawActions() {
      clearChildren(actions);
      if (!selected) { actions.style.display = "none"; return; }
      actions.style.display = "";
      actions.appendChild(el("span", "", "已选：" + basename(selected.path)));
      actions.appendChild(button("设为横幅", function () { setBannerValue(formatImagePath(selected.path)); }));
      actions.appendChild(button("设为页面图标", function () {
        setPageIconValue(formatImagePath(selected.path)).then(function () { setTimeout(syncPageIcon, 60); });
      }));
      actions.appendChild(button("取消", function () { selected = null; drawActions(); }));
    }
    const atts = await ensureAttachments();
    const media = atts.filter(function (a) { return a && a.path && (IMAGE_EXT.test(a.path) || VIDEO_EXT.test(a.path)); });
    // v2.2：自动高亮当前笔记已使用的库内图片
    const pre = preselectPath ? normalizePath(String(preselectPath)) : "";
    if (pre) {
      const hit = media.filter(function (a) {
        return normalizePath(a.path) === pre || basename(a.path) === basename(pre);
      })[0];
      if (hit) selected = hit;
    }
    drawActions();
    function draw() {
      if (disposed) return;
      thumbs.clearWaiters();
      grid.replaceChildren();
      Object.keys(cards).forEach(function (k) { delete cards[k]; });
      const q = filter.value.trim().toLowerCase();
      let list = media.filter(function (a) { return !q || basename(a.path).toLowerCase().indexOf(q) >= 0; });
      if (sort.value === "ext") list = list.slice().sort(function (a, b) { return basename(a.path).split(".").pop().localeCompare(basename(b.path).split(".").pop()); });
      list.slice(0, 300).forEach(function (a) {
        const card = el("button");
        let thumb;
        if (IMAGE_EXT.test(a.path)) {
          thumb = el("img");
          if (thumbs.failed(a.path)) thumb.alt = "无法预览";
          else thumbs.attach(a.path, thumb);
        } else {
          thumb = el("div", "pb-note", "VIDEO");
          thumb.style.cssText = "height:76px;display:flex;align-items:center;justify-content:center";
        }
        card.appendChild(thumb);
        card.appendChild(el("div", "", basename(a.path)));
        if (selected && selected.path === a.path) card.classList.add("pb-gal-selected");
        card.addEventListener("click", function () {
          if (selected && selected.path === a.path) { drawActions(); return; }
          const prevCard = selected ? cards[selected.path] : null;
          if (prevCard && prevCard.classList) prevCard.classList.remove("pb-gal-selected");
          selected = a;
          if (card.classList) card.classList.add("pb-gal-selected");
          drawActions();
        });
        cards[a.path] = card;
        grid.appendChild(card);
      });
      if (!list.length) grid.appendChild(el("div", "pb-note", "没有匹配的图片"));
    }
    filter.addEventListener("input", draw);
    sort.addEventListener("change", draw);
    draw();
    return function () {
      disposed = true;
      thumbs.clearWaiters();
      Object.keys(cards).forEach(function (k) { delete cards[k]; });
    };
  }

  // v2.0：文件夹规则编辑器（独立视图与右侧面板共用）
  async function fillRulesEditor(container, compact) {
    try {
      const list = el("div");
      const atts = await ensureAttachments();
      if (rt.disposed) return;
      const images = atts.filter(function (a) { return a && a.path && IMAGE_EXT.test(a.path); }).map(function (a) { return a.path; });
      const docs = await ctx.vault.list();
      if (rt.disposed) return;
      const folders = Array.from(new Set((docs || []).map(function (d) { return dirname(d.path); }).filter(Boolean)));
      function choose(options, value, onPick) {
        const sel = el("select");
        const blank = el("option", "", "—");
        blank.value = "";
        sel.appendChild(blank);
        options.forEach(function (o) {
          const op = el("option", "", o);
          op.value = o;
          sel.appendChild(op);
        });
        sel.value = value || "";
        sel.addEventListener("change", function () { onPick(sel.value); });
        return sel;
      }
      async function save() {
        if (ruleStore) { try { await ruleStore.set("list", rt.rules); } catch (e) { /* noop */ } }
        scheduleRebuild();
      }
      function draw() {
        clearChildren(list);
        rt.rules.forEach(function (rule, index) {
          const row = el("div", "pb-form");
          row.style.marginBottom = compact ? "10px" : "14px";
          row.appendChild(choose(folders, rule.folder, function (v) { rule.folder = v; save(); }));
          const imageInput = el("input");
          imageInput.type = "text";
          imageInput.value = rule.image || "";
          imageInput.placeholder = "图片路径";
          imageInput.addEventListener("input", function () { rule.image = imageInput.value.trim(); save(); });
          row.appendChild(imageInput);
          const imageChoices = el("div", "pb-row");
          images.slice(0, 12).forEach(function (p) { imageChoices.appendChild(button(basename(p), function () { imageInput.value = p; rule.image = p; save(); })); });
          row.appendChild(imageChoices);
          const nums = el("div", "pb-row");
          [["xPosition", "X", 0, 100], ["yPosition", "Y", 0, 100], ["bannerHeight", "高度", 80, 900], ["fade", "渐变", -100, 100], ["borderRadius", "圆角", 0, 80]].forEach(function (spec) {
            const lab = el("label");
            lab.appendChild(el("span", "", spec[1]));
            const inp = el("input");
            inp.type = "number";
            inp.min = String(spec[2]);
            inp.max = String(spec[3]);
            inp.value = String(rule[spec[0]] === undefined ? "" : rule[spec[0]]);
            inp.addEventListener("input", function () { rule[spec[0]] = num(inp.value, undefined); save(); });
            lab.appendChild(inp);
            nums.appendChild(lab);
          });
          row.appendChild(nums);
          const flags = el("div", "pb-row");
          [["directChildren", "仅直接子级"], ["shuffle", "轮播"]].forEach(function (f) {
            const lab = el("label");
            const cb = el("input");
            cb.type = "checkbox";
            cb.checked = !!rule[f[0]];
            cb.addEventListener("change", function () { rule[f[0]] = cb.checked; save(); });
            lab.appendChild(cb);
            lab.appendChild(document.createTextNode(f[1]));
            flags.appendChild(lab);
          });
          flags.appendChild(button("删除", function () { rt.rules.splice(index, 1); save(); draw(); }));
          row.appendChild(flags);
          list.appendChild(row);
        });
        list.appendChild(button("+ 新增规则", function () {
          rt.rules.push({ folder: folders[0] || "", image: "", directChildren: false, shuffle: false });
          save();
          draw();
        }));
      }
      draw();
      container.appendChild(list);
    } catch (e) {
      notice("加载文件夹规则失败：" + String((e && e.message) || e), "error");
    }
  }

  async function renderRules(container) {
    container.className = "pb-view";
    container.appendChild(el("h2", "", "文件夹规则"));
    const note = el("div", "pb-note", "规则按最长前缀匹配；同一文件夹内可用「仅直接子级」限制层级。图片用逗号分隔，开启轮播时随机切换。");
    container.appendChild(note);
    const host = el("div");
    container.appendChild(host);
    await fillRulesEditor(host, false);
    return function () { /* nothing to clean */ };
  }

  function stripFrontmatter(text) {
    const src = String(text || "");
    if (/^---\s*\r?\n/.test(src)) {
      const end = src.indexOf("\n---", 4);
      if (end >= 0) return src.slice(end + 4).replace(/^\s*\r?\n/, "");
    }
    return src;
  }

  async function renderCleanRead(container, view) {
    container.className = "pb-view";
    const path = ctx.active.path && ctx.active.path();
    if (!path) { container.appendChild(el("div", "pb-note", "请先打开一篇笔记")); return function () {}; }
    const bannerHost = el("div");
    container.appendChild(bannerHost);
    const model = await buildModel(path);
    if (model && model.mode !== "none") renderBanner(bannerHost, model);
    const text = await ctx.vault.read(path);
    let editor = null;
    if (ctx.editor && ctx.editor.create) {
      try {
        editor = ctx.editor.create({ parent: container, doc: stripFrontmatter(text), editable: false, variant: "focus" });
      } catch (e) { container.appendChild(el("div", "pb-note", "内嵌编辑器创建失败")); }
    } else {
      const pre = el("pre", "", stripFrontmatter(text));
      pre.style.whiteSpace = "pre-wrap";
      container.appendChild(pre);
    }
    const bar = el("div", "pb-row");
    bar.appendChild(button("打开源文档", function () { ctx.openFile(path); }));
    bar.appendChild(button("关闭", function () { if (view && view.close) view.close(); }));
    container.insertBefore(bar, bannerHost);
    return function () { if (editor && editor.destroy) editor.destroy(); };
  }

  function diagnoseInfo() {
    const cm = (ctx.editor && ctx.editor.cm) || {};
    const m = rt.model;
    const doc = typeof document !== "undefined" ? document : null;
    let styleInjected = false;
    let bannerDom = -1;
    let domStructure = "无";
    try {
      if (doc && doc.querySelector) styleInjected = !!doc.querySelector('style[data-pb-style="' + PLUGIN_ID + '"]');
      if (doc && doc.querySelectorAll) {
        bannerDom = doc.querySelectorAll(".pb-banner").length;
        const banner = doc.querySelector(".pb-banner");
        if (banner) {
          const parts = [banner.tagName.toLowerCase() + (banner.className && typeof banner.className === "string" ? "." + String(banner.className).trim().replace(/\s+/g, ".") : "")];
          const img = banner.querySelector("img.pb-banner-img");
          const video = banner.querySelector("video.pb-media");
          if (img) parts.push("img.pb-banner-img" + (img.getAttribute("src") ? "[src]" : "[pending]"));
          if (video) parts.push("video.pb-media[src]");
          domStructure = parts.join(" > ");
        }
      }
    } catch (e) { /* noop */ }
    // v2.1：文件名补标题节点（Morz 页内标题未命中时的回退标题）
    let pageTitleEl = null;
    try { if (doc && doc.querySelector) pageTitleEl = doc.querySelector(".pb-page-header .pb-page-title"); } catch (e) { pageTitleEl = null; }
    const info = frontmatterInfo(currentViewDoc());
    const resolveLinkAvail = !!(ctx.vault && typeof ctx.vault.resolveLink === "function");
    const resourceUrlAvail = !!(ctx.vault && typeof ctx.vault.resourceUrl === "function");
    const decActive = !!(m && (m.mode !== "none" || m.hasPageIcon));
    return [
      ["StateField 扩展", rt.stateFieldRegistered ? "已注册" : "未注册（StateField / registerExtension 不可用）"],
      ["decorations facet 来源", rt.fieldFacetSource || (rt.stateFieldRegistered ? "未知" : "无")],
      ["resolveLink", resolveLinkAvail ? "可用" : "不可用"],
      ["resourceUrl", resourceUrlAvail ? "可用" : "不可用"],
      ["CM API", "StateField=" + typeof cm.StateField + " / StateEffect=" + typeof cm.StateEffect + " / EditorView=" + typeof cm.EditorView + " / Decoration=" + typeof cm.Decoration],
      ["当前文档", (ctx.active.path && ctx.active.path()) || "无"],
      ["Frontmatter 字段", m ? Object.keys(m.fm || {}).join(", ") : "无 model"],
      ["banner 原始值", m && m.bannerRaw !== null && m.bannerRaw !== undefined ? String(m.bannerRaw) : "无"],
      ["解析类型", m && m.parsed ? m.parsed.type + " : " + m.parsed.value : "-"],
      ["渲染模式", m ? m.mode : "-"],
      ["装饰位置", decActive ? "0（banner 置于页内标题与属性卡之前）" : "-"],
      ["装饰 side", decActive ? "-2" : "-"],
      ["frontmatter 结束行", info.hasFrontmatter ? String(info.endLine) : "无"],
      ["同步解析 signature", m && m.signature ? String(m.signature).slice(0, 80) : "-"],
      ["DOM 结构", domStructure],
      ["解析后 URL", m && m.resolvedUrl ? String(m.resolvedUrl).slice(0, 90) : "无"],
      ["解析后真实路径", (m && m.mediaPath) || "无"],
      ["URL 来源", (m && m.mediaSource) || "无"],
      ["错误提示", m && m.error ? m.error : "无"],
      ["CSS style 标签", styleInjected ? "已注入" : "未注入"],
      ["DOM .pb-banner 数量", String(bannerDom)],
      ["图片附件数", rt.attachments ? String(rt.attachments.length) : "未加载"],
      ["右上角旗标按钮", "已移除（1.5.0）"],
      ["banner 下方间距", m ? m.gap + "px（默认 " + DEFAULT_BANNER_CONTENT_GAP + "px；显式 content-start 上限 " + MAX_EXPLICIT_CONTENT_GAP + "px）" : "-"],
      ["page-icon 原始值", (m && m.pageIconRaw) || "无"],
      ["page-icon 图片地址", (m && m.pageIconUrl) || "无（文字/emoji 或未解析）"],
      ["page-icon 对齐与内缩", (rt.settings.pageIconAlign === "right" ? "居右" : "居左") + " / " + num(rt.settings.pageIconOffset, 16) + "px（距 banner 边界）"],
      ["page-icon 尺寸/水平偏移", (m && m.hasPageIcon) ? (m.pageIconSize + "px / " + m.pageIconOffset + "px") : "无"],
      ["page-icon 浮层状态", rt.pageIconPicker ? "已打开" : "未打开"],
      ["page-icon 位置", !m || !m.hasPageIcon ? "无"
        : (rt.inlineTitleEl ? "与页内标题同一行（" + (rt.settings.pageIconAlign === "right" ? "标题左、图标右" : "图标左、标题右") + "）"
          : (pageTitleEl ? "横幅下方独立行（未开启页内标题，使用文件名补标题）" : "横幅下方独立行"))],
      ["页内标题检测", rt.inlineTitleEl ? "已命中（页内标题位于 banner 下方）"
        : (pageTitleEl ? "未命中（或关闭 pageIconAlignInlineTitle）；使用文件名补标题" : "未命中（或关闭 pageIconAlignInlineTitle）")],
      ["内置页面图标", PAGE_ICON_EMOJIS.length + " 个 · " + PAGE_ICON_EMOJI_GROUPS.length + " 组"],
      ["emoji 搜索关键词", Object.keys(EMOJI_SEARCH).length + " 条"],
      ["控制面板模式", "单页分组（自管理重绘，v2.2）"],
      ["面板数据路径", rt.panelPath || "无"],
      ["面板同步签名", (rt.panelDrawnSig || "-").slice(0, 80)],
      ["来源模式", (rt.sourceMode === null || rt.sourceMode === undefined) ? ("自动(" + (noteSourceMode(panelModel()) || "无") + ")") : String(rt.sourceMode)],
      ["移动端适配", (isMobileViewport() ? "移动端" : "桌面端") + " / 高度上限 " + mobileHeightCap(rt.settings) + "px / 触控长按 " + num(rt.settings.mobileLongPressMs, 250) + "ms"]
    ];
  }

  function renderDiagnostics(container) {
    const box = el("div", "pb-view");
    box.appendChild(el("h2", "", "Banners 渲染诊断"));
    const table = el("table", "pb-table");
    diagnoseInfo().forEach(function (row) {
      const tr = el("tr");
      tr.appendChild(el("th", "", row[0]));
      tr.appendChild(el("td", "", row[1]));
      table.appendChild(tr);
    });
    box.appendChild(table);
    const note = el("div", "pb-note");
    note.textContent = "判读：解析后 URL 为「无」→ 检查 banner 字段值；URL 有值但 DOM 数为 0 → CM6 widget 未挂载（先看 StateField 扩展与 facet 来源）；URL 与 DOM 均有值但仍看不到图 → 检查宿主 CSP 是否拦截 blob:/https 图片；URL 来源为 blob 表示走了 createObjectURL 回退（resourceUrl 不可用）。";
    box.appendChild(note);
    box.appendChild(button("重新诊断", function () { container.replaceChildren(); renderDiagnostics(container); }));
    container.replaceChildren(box);
    console.log("[Banners] diagnose", diagnoseInfo());
  }

  function viewRenderer(fn) {
    return function (container, view) {
      let dispose = null;
      let cancelled = false;
      Promise.resolve(fn(container, view)).then(function (cleanup) {
        if (cancelled) { if (typeof cleanup === "function") cleanup(); return; }
        if (typeof cleanup === "function") dispose = cleanup;
      }).catch(function (e) { notice("视图加载失败：" + String((e && e.message) || e), "error"); });
      return function () {
        cancelled = true;
        if (dispose) { try { dispose(); } catch (e) { /* noop */ } }
      };
    };
  }

  function registerViews() {
    if (!ctx.views || !ctx.views.register) return;
    ctx.views.register({ id: "folder-rules", name: "文件夹规则", icon: "folder-cog", render: viewRenderer(renderRules) });
    ctx.views.register({ id: "clean-read", name: "纯净阅读", icon: "book-open", render: viewRenderer(renderCleanRead) });
    ctx.views.register({ id: "diagnostics", name: "渲染诊断", icon: "bug", render: viewRenderer(renderDiagnostics) });
  }

  function registerUi() {
    if (ctx.ui.ribbon) {
      ctx.ui.ribbon({ title: "Banners 面板", icon: "flag", onClick: function () { openControls(); } });
    }
    if (ctx.ui.statusBar) {
      const bar = ctx.ui.statusBar({
        id: "morz-banners-state",
        text: function () {
          const m = rt.model;
          return m ? (m.mode === "banner" ? "🚩 横幅" : m.hasPageIcon ? "⭐ 页面图标" : "") : "";
        },
        title: "Banners 状态",
        onClick: openBannerMenu
      });
      if (bar && bar.refresh) addOff(ctx.active.onScroll ? ctx.active.onScroll(function () { bar.refresh(); }) : null);
    }
    if (ctx.ui.panel) {
      rt.panelHandle = ctx.ui.panel({
        id: "pb-controls",
        name: "Banners",
        icon: '<path d="M4 21V10m0 0 6-3v14M4 10h6m0 0 6-6v17m0-17h4v17h-4"/>',
        render: function () {
          const host = el("div", "pb-controls");
          renderControlsPanel(host);
          return host;
        }
      });
    }
    if (ctx.ui.menu) {
      // v2.2：合并为单个入口，右键菜单不再出现两条语义重叠的 Banners 选项
      ctx.ui.menu({ label: "Banners：打开面板", icon: "flag", run: function () { openControls(); } });
    }
    if (ctx.ui.fileTreeMenu) {
      ctx.ui.fileTreeMenu({
        label: "为文件夹设置横幅规则",
        icon: "folder-cog",
        when: "folder",
        run: function (target) {
          rt.rules.push({ folder: target && target.path ? target.path : "", image: "", directChildren: true, shuffle: false });
          if (ruleStore) { try { ruleStore.set("list", rt.rules); } catch (e) { /* noop */ } }
          ctx.views.open("folder-rules");
        }
      });
    }
    // 已移除文件树「旗」徽标：bannerPaths 只记录打开过的文档，
    // 不能代表文档确实写入了 banner 属性，对新建笔记会造成误标。
  }

  async function activate() {
    rt.settings = Object.assign({}, DEFAULT_SETTINGS, await ctx.settings.get());
    if (ctx.settings.defineSchema) { try { ctx.settings.defineSchema(SETTING_SCHEMA); } catch (e) { notice("设置表单注册失败", "error"); } }
    if (ruleStore) {
      try { rt.rules = (await ruleStore.get("list")) || []; } catch (e) { rt.rules = []; }
    }
    injectStyle();
    installTitleColor();
    onDispose(function () { if (rt.titleOff) { try { rt.titleOff(); } catch (e) { /* noop */ } rt.titleOff = null; } });
    installExtension();
    installPageIconObserver();
    if (typeof window !== "undefined" && window.addEventListener) {
      const onViewportChange = function () {
        if (rt.model) { rt.model.key += "|vp" + String(isMobileViewport()); requestRender(); }
        setTimeout(syncPageIcon, 60);
      };
      window.addEventListener("resize", onViewportChange);
      onDispose(function () { window.removeEventListener("resize", onViewportChange); });
    }
    addOff(ctx.active.onPathChange && ctx.active.onPathChange(function () {
      rt.optimistic = null;
      // v2.2/v2.3：切换笔记时重置面板会话态，来源模式/预览/选中态由新笔记模型重新派生
      resetPanelSession();
      scheduleRebuild();
      setTimeout(syncPageIcon, 100);
      // v2.2：模型就绪前先重绘一次（新文件名 + 空态），模型到位后由 queuePanelSync 再同步
      setTimeout(function () { queuePanelSync(); }, 40);
    }));
    addOff(ctx.active.onChange && ctx.active.onChange(function () {
      if (Date.now() < rt.suppressUntil) return;
      scheduleRebuild();
    }));
    addOff(ctx.meta.onChange && ctx.meta.onChange(function () { scheduleRebuild(); }));
    addOff(ctx.settings.onChange && ctx.settings.onChange(async function () {
      rt.settings = Object.assign({}, DEFAULT_SETTINGS, await ctx.settings.get());
      rt.settingsVersion++;
      installTitleColor();
      scheduleRebuild();
      setTimeout(syncPageIcon, 180);
    }));
    addOff(ctx.theme.onChange && ctx.theme.onChange(function () {
      if (rt.model) { rt.model.key += "|theme"; requestRender(); }
    }));
    addOff(ctx.vault.on && ctx.vault.on("rename", function (from, to) {
      let changed = false;
      rt.rules.forEach(function (r) {
        if (r && r.folder && normalizePath(r.folder) === normalizePath(from)) { r.folder = normalizePath(to); changed = true; }
      });
      if (changed && ruleStore) { try { ruleStore.set("list", rt.rules); } catch (e) { /* noop */ } }
    }));
    registerCommands();
    registerUi();
    registerViews();
    if (ctx.timers && ctx.timers.setTimeout) ctx.timers.setTimeout(function () { scheduleRebuild(); }, 0);
    else setTimeout(function () { scheduleRebuild(); }, 0);
    const version = ctx.manifest && ctx.manifest.version;
    if (rt.settings.showReleaseNotes && version && version !== rt.settings.lastVersion) {
      notice("Banners " + version + " 已就绪");
      ctx.settings.set({ lastVersion: version }).catch(function () {});
    }
  }

  function deactivate() {
    rt.disposed = true;
    if (rt.galleryThumbs && typeof rt.galleryThumbs.dispose === "function") {
      try { rt.galleryThumbs.dispose(); } catch (e) { /* noop */ }
      rt.galleryThumbs = null;
    }
    if (scheduleRebuild && scheduleRebuild.cancel) { try { scheduleRebuild.cancel(); } catch (e) { /* noop */ } }
    // 只 revoke 自己通过 URL.createObjectURL 创建的 blob（resourceUrl 返回的 URL 由宿主托管，绝不触碰）。
    Object.keys(rt.blobUrls).forEach(function (k) {
      try { URL.revokeObjectURL(rt.blobUrls[k]); } catch (e) { /* noop */ }
    });
    rt.blobUrls = Object.create(null);
    if (rt.styleEl && rt.styleEl.parentNode) rt.styleEl.parentNode.removeChild(rt.styleEl);
  }

  return { activate: activate, deactivate: deactivate, runtime: rt };
}

module.exports = {
  async activate(ctx) {
    runtime = createRuntime(ctx);
    await runtime.activate();
  },
  deactivate() {
    if (runtime) { runtime.deactivate(); runtime = null; }
  },
  __test: {
    FIELDS: FIELDS,
    DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    SETTING_SCHEMA: SETTING_SCHEMA,
    getFieldNames: getFieldNames,
    resolveField: resolveField,
    writeField: writeField,
    parseFrontmatterText: parseFrontmatterText,
    frontmatterInfo: frontmatterInfo,
    parseBannerValue: parseBannerValue,
    classifySource: classifySource,
    stripYamlQuotes: stripYamlQuotes,
    decodeSafe: decodeSafe,
    parseMarkdownTarget: parseMarkdownTarget,
    getHeaderMode: getHeaderMode,
    resolveMaxWidth: resolveMaxWidth,
    guessExt: guessExt,
    maxWidthCssValue: maxWidthCssValue,
    clamp: clamp,
    editDistance: editDistance,
    PAGE_ICON_EMOJIS: PAGE_ICON_EMOJIS,
    PAGE_ICON_EMOJI_GROUPS: PAGE_ICON_EMOJI_GROUPS,
    EMOJI_SEARCH: EMOJI_SEARCH,
    filterEmojisByQuery: filterEmojisByQuery,
    PAGE_ICON_MIN_SIZE: PAGE_ICON_MIN_SIZE,
    PAGE_ICON_MAX_SIZE: PAGE_ICON_MAX_SIZE,
    PAGE_ICON_MIN_OFFSET: PAGE_ICON_MIN_OFFSET,
    PAGE_ICON_MAX_OFFSET: PAGE_ICON_MAX_OFFSET,
    isMobileViewport: isMobileViewport,
    mobileHeightCap: mobileHeightCap,
    MOBILE_MQ: MOBILE_MQ,
    INLINE_TITLE_SELECTORS: INLINE_TITLE_SELECTORS,
    getRuntime: function () { return runtime ? runtime.runtime : null; }
  }
};
})();
