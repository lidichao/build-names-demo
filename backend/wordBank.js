// 词汇库 - 存储不同场景的汉字词汇
const wordBank = {
  // 超市场景
  超市: {
    core: [
      { pinyin: 'shōu yín yuán', chinese: '收银员' },
      { pinyin: 'huò jià', chinese: '货架' },
      { pinyin: 'gòu wù chē', chinese: '购物车' },
      { pinyin: 'chū kǒu', chinese: '出口' },
      { pinyin: 'rù kǒu', chinese: '入口' }
    ],
    items: [
      { pinyin: 'píng guǒ', chinese: '苹果' },
      { pinyin: 'niú nǎi', chinese: '牛奶' },
      { pinyin: 'miàn bāo', chinese: '面包' },
      { pinyin: 'jī dàn', chinese: '鸡蛋' },
      { pinyin: 'shuǐ guǒ', chinese: '水果' },
      { pinyin: 'shū cài', chinese: '蔬菜' },
      { pinyin: 'diàn huà', chinese: '电话' },
      { pinyin: 'bīng xiāng', chinese: '冰箱' }
    ],
    environment: [
      { pinyin: 'dēng', chinese: '灯' },
      { pinyin: 'qiáng', chinese: '墙' },
      { pinyin: 'mén', chinese: '门' },
      { pinyin: 'chuāng', chinese: '窗' },
      { pinyin: 'zhǐ tiáo', chinese: '纸条' }
    ]
  },

  // 医院场景
  医院: {
    core: [
      { pinyin: 'yī shēng', chinese: '医生' },
      { pinyin: 'hù shi', chinese: '护士' },
      { pinyin: 'bìng chuáng', chinese: '病床' },
      { pinyin: 'zhěn suǒ', chinese: '诊所' },
      { pinyin: 'yào fáng', chinese: '药房' }
    ],
    items: [
      { pinyin: 'tǐ wēn jì', chinese: '体温计' },
      { pinyin: 'yì máo zhēn', chinese: '疫苗针' },
      { pinyin: 'yào', chinese: '药' },
      { pinyin: 'chá', chinese: '茶' },
      { pinyin: 'mián qiú', chinese: '棉球' },
      { pinyin: 'chuáng dān', chinese: '床单' },
      { pinyin: 'yī yuàn', chinese: '医院' },
      { pinyin: 'kǒu zhào', chinese: '口罩' }
    ],
    environment: [
      { pinyin: 'zǒu láng', chinese: '走廊' },
      { pinyin: 'dēng guāng', chinese: '灯光' },
      { pinyin: 'yǐ zi', chinese: '椅子' },
      { pinyin: 'zhuō zi', chinese: '桌子' },
      { pinyin: 'xǐ shǒu yè', chinese: '洗手液' }
    ]
  },

  // 公园场景
  公园: {
    core: [
      { pinyin: 'huā tán', chinese: '花坛' },
      { pinyin: 'qiāo qiāo bǎn', chinese: '跷跷板' },
      { pinyin: 'qiū qiān', chinese: '秋千' },
      { pinyin: 'cháng yǐ', chinese: '长椅' },
      { pinyin: 'xiǎo lù', chinese: '小路' }
    ],
    items: [
      { pinyin: 'huā', chinese: '花' },
      { pinyin: 'shù', chinese: '树' },
      { pinyin: 'niǎo', chinese: '鸟' },
      { pinyin: 'hú dié', chinese: '蝴蝶' },
      { pinyin: 'xiǎo niǎo', chinese: '小鸟' },
      { pinyin: 'shuǐ chí', chinese: '水池' },
      { pinyin: 'cǎo', chinese: '草' },
      { pinyin: 'yè zi', chinese: '叶子' }
    ],
    environment: [
      { pinyin: 'tài yáng', chinese: '太阳' },
      { pinyin: 'yún', chinese: '云' },
      { pinyin: 'tiān kōng', chinese: '天空' },
      { pinyin: 'wéi qiáng', chinese: '围墙' },
      { pinyin: 'lù dēng', chinese: '路灯' }
    ]
  },

  // 学校场景
  学校: {
    core: [
      { pinyin: 'lǎo shī', chinese: '老师' },
      { pinyin: 'jiǎng tái', chinese: '讲台' },
      { pinyin: 'hēi bǎn', chinese: '黑板' },
      { pinyin: 'zhuō yǐ', chinese: '桌椅' },
      { pinyin: 'tú shū guǎn', chinese: '图书馆' }
    ],
    items: [
      { pinyin: 'shū', chinese: '书' },
      { pinyin: 'bǐ', chinese: '笔' },
      { pinyin: 'běn zi', chinese: '本子' },
      { pinyin: 'wén jù hé', chinese: '文具盒' },
      { pinyin: 'zhuō zi', chinese: '桌子' },
      { pinyin: 'yǐ zi', chinese: '椅子' },
      { pinyin: 'shuǐ bēi', chinese: '水杯' },
      { pinyin: 'shū bāo', chinese: '书包' }
    ],
    environment: [
      { pinyin: 'jiào shì', chinese: '教室' },
      { pinyin: 'chuāng', chinese: '窗' },
      { pinyin: 'mén', chinese: '门' },
      { pinyin: 'cāo chǎng', chinese: '操场' },
      { pinyin: 'lóu tī', chinese: '楼梯' }
    ]
  },

  // 动物园场景
  动物园: {
    core: [
      { pinyin: 'hóu zi', chinese: '猴子' },
      { pinyin: 'dà xiàng', chinese: '大象' },
      { pinyin: 'lǎo hǔ', chinese: '老虎' },
      { pinyin: 'xióng māo', chinese: '熊猫' },
      { pinyin: 'cháng jǐng lù', chinese: '长颈鹿' }
    ],
    items: [
      { pinyin: 'xiǎo niǎo', chinese: '小鸟' },
      { pinyin: 'yú', chinese: '鱼' },
      { pinyin: 'huā', chinese: '花' },
      { pinyin: 'shù', chinese: '树' },
      { pinyin: 'cǎo', chinese: '草' },
      { pinyin: 'shuǐ', chinese: '水' },
      { pinyin: 'shí tou', chinese: '石头' },
      { pinyin: 'guǒ zi', chinese: '果子' }
    ],
    environment: [
      { pinyin: 'lóng zi', chinese: '笼子' },
      { pinyin: 'pái zi', chinese: '牌子' },
      { pinyin: 'xiǎo lù', chinese: '小路' },
      { pinyin: 'qiáo', chinese: '桥' },
      { pinyin: 'shuǐ chí', chinese: '水池' }
    ]
  },

  // 餐厅场景
  餐厅: {
    core: [
      { pinyin: 'cān tīng', chinese: '餐厅' },
      { pinyin: 'fú wù yuán', chinese: '服务员' },
      { pinyin: 'chú shī', chinese: '厨师' },
      { pinyin: 'cān zhuō', chinese: '餐桌' },
      { pinyin: 'cài dān', chinese: '菜单' }
    ],
    items: [
      { pinyin: 'wǎn', chinese: '碗' },
      { pinyin: 'kuài zi', chinese: '筷子' },
      { pinyin: 'pán zi', chinese: '盘子' },
      { pinyin: 'bēi zi', chinese: '杯子' },
      { pinyin: 'wán jù', chinese: '玩具' },
      { pinyin: 'yǐ zi', chinese: '椅子' },
      { pinyin: 'yáo yuàn', chinese: '药丸' },
      { pinyin: 'cài', chinese: '菜' }
    ],
    environment: [
      { pinyin: 'dēng', chinese: '灯' },
      { pinyin: 'qiáng', chinese: '墙' },
      { pinyin: 'mén', chinese: '门' },
      { pinyin: 'chuāng', chinese: '窗' },
      { pinyin: 'qīng jié gōng', chinese: '清洁工' }
    ]
  },

  // 交通场景
  交通: {
    core: [
      { pinyin: 'qì chē', chinese: '汽车' },
      { pinyin: 'gōng gòng qì chē', chinese: '公共汽车' },
      { pinyin: 'chū zū chē', chinese: '出租车' },
      { pinyin: 'dì tiě', chinese: '地铁' },
      { pinyin: 'jiāo tóng dēng', chinese: '交通灯' }
    ],
    items: [
      { pinyin: 'lù', chinese: '路' },
      { pinyin: 'qiáo', chinese: '桥' },
      { pinyin: 'zhàn', chinese: '站' },
      { pinyin: 'mén piào', chinese: '门票' },
      { pinyin: 'sī jī', chinese: '司机' },
      { pinyin: 'lù kǒu', chinese: '路口' },
      { pinyin: 'bāo kuǎn', chinese: '包含' },
      { pinyin: 'biāo zhì', chinese: '标志' }
    ],
    environment: [
      { pinyin: 'tiān qì', chinese: '天气' },
      { pinyin: 'shí jiān', chinese: '时间' },
      { pinyin: 'fāng xiàng', chinese: '方向' },
      { pinyin: 'wén zi', chinese: '文字' },
      { pinyin: 'xìng hǎo', chinese: '型号' }
    ]
  },

  // 海洋场景
  海洋: {
    core: [
      { pinyin: 'hǎi', chinese: '海' },
      { pinyin: 'hǎi tún', chinese: '海豚' },
      { pinyin: 'jīng yú', chinese: '鲸鱼' },
      { pinyin: 'hǎi guī', chinese: '海龟' },
      { pinyin: 'shā yú', chinese: '鲨鱼' }
    ],
    items: [
      { pinyin: 'yú', chinese: '鱼' },
      { pinyin: 'xiā', chinese: '虾' },
      { pinyin: 'páng xiè', chinese: '螃蟹' },
      { pinyin: 'hǎi xīng', chinese: '海星' },
      { pinyin: 'shān hú', chinese: '珊瑚' },
      { pinyin: 'hǎi zǎo', chinese: '海草' },
      { pinyin: 'bèi ké', chinese: '贝壳' },
      { pinyin: 'chuán', chinese: '船' }
    ],
    environment: [
      { pinyin: 'làng', chinese: '浪' },
      { pinyin: 'shuǐ dǐ', chinese: '水底' },
      { pinyin: 'shā tān', chinese: '沙滩' },
      { pinyin: 'tài yáng', chinese: '太阳' },
      { pinyin: 'tiān kōng', chinese: '天空' }
    ]
  },

  // 农场场景
  农场: {
    core: [
      { pinyin: 'nóng chǎng', chinese: '农场' },
      { pinyin: 'nóng mín', chinese: '农民' },
      { pinyin: 'cāng kù', chinese: '仓库' },
      { pinyin: 'tuō lā jī', chinese: '拖拉机' },
      { pinyin: 'tián dì', chinese: '田地' }
    ],
    items: [
      { pinyin: 'niú', chinese: '牛' },
      { pinyin: 'jī', chinese: '鸡' },
      { pinyin: 'zhū', chinese: '猪' },
      { pinyin: 'yáng', chinese: '羊' },
      { pinyin: 'gǔ', chinese: '谷' },
      { pinyin: 'dào', chinese: '稻' },
      { pinyin: 'cài', chinese: '菜' },
      { pinyin: 'guǒ', chinese: '果' }
    ],
    environment: [
      { pinyin: 'fáng zi', chinese: '房子' },
      { pinyin: 'wéi qiáng', chinese: '围墙' },
      { pinyin: 'jǐng', chinese: '井' },
      { pinyin: 'lù', chinese: '路' },
      { pinyin: 'shù', chinese: '树' }
    ]
  },

  // 图书馆场景
  图书馆: {
    core: [
      { pinyin: 'tú shū guǎn', chinese: '图书馆' },
      { pinyin: 'guǎn lǐ yuán', chinese: '管理员' },
      { pinyin: 'shū jià', chinese: '书架' },
      { pinyin: 'yuè lǎn shì', chinese: '阅览室' },
      { pinyin: 'jiè shū tái', chinese: '借书台' }
    ],
    items: [
      { pinyin: 'shū', chinese: '书' },
      { pinyin: 'bào zhǐ', chinese: '报纸' },
      { pinyin: 'zá zhì', chinese: '杂志' },
      { pinyin: 'diàn nǎo', chinese: '电脑' },
      { pinyin: 'zhuō zi', chinese: '桌子' },
      { pinyin: 'yǐ zi', chinese: '椅子' },
      { pinyin: 'dēng', chinese: '灯' },
      { pinyin: 'bǐ', chinese: '笔' }
    ],
    environment: [
      { pinyin: 'ān jìng', chinese: '安静' },
      { pinyin: 'qiáng', chinese: '墙' },
      { pinyin: 'dì bǎn', chinese: '地板' },
      { pinyin: 'chuāng', chinese: '窗' },
      { pinyin: 'mén', chinese: '门' }
    ]
  },

  // 家庭场景
  家: {
    core: [
      { pinyin: 'bà ba', chinese: '爸爸' },
      { pinyin: 'mā ma', chinese: '妈妈' },
      { pinyin: 'shū fà', chinese: '沙发' },
      { pinyin: 'chuáng', chinese: '床' },
      { pinyin: 'zhuō zi', chinese: '桌子' }
    ],
    items: [
      { pinyin: 'diàn shì', chinese: '电视' },
      { pinyin: 'diàn huà', chinese: '电话' },
      { pinyin: 'shū', chinese: '书' },
      { pinyin: 'wán jù', chinese: '玩具' },
      { pinyin: 'yǐ zi', chinese: '椅子' },
      { pinyin: 'bēi zi', chinese: '杯子' },
      { pinyin: 'wǎn', chinese: '碗' },
      { pinyin: 'kuài zi', chinese: '筷子' }
    ],
    environment: [
      { pinyin: 'mén', chinese: '门' },
      { pinyin: 'chuāng', chinese: '窗' },
      { pinyin: 'dēng', chinese: '灯' },
      { pinyin: 'qiáng', chinese: '墙' },
      { pinyin: 'dì bǎn', chinese: '地板' }
    ]
  }
};

// 根据主题获取词汇
function getWordsByTheme(theme) {
  // 尝试精确匹配
  if (wordBank[theme]) {
    return wordBank[theme];
  }

  // 尝试模糊匹配
  for (const key in wordBank) {
    if (theme.includes(key) || key.includes(theme)) {
      return wordBank[key];
    }
  }

  // 如果没有匹配，返回默认的词汇（以超市为例）
  return wordBank['超市'];
}

// 获取随机主题的词汇
function getRandomThemeWords() {
  const themes = Object.keys(wordBank);
  const randomTheme = themes[Math.floor(Math.random() * themes.length)];
  return {
    theme: randomTheme,
    words: wordBank[randomTheme]
  };
}

module.exports = {
  wordBank,
  getWordsByTheme,
  getRandomThemeWords
};