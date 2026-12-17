// ============================================================
// 《給我投票！東京修羅場 〜金黃色的純友誼〜》完整惡搞劇本資料
// 聚焦 2026.12 日本東京旅遊 × 雙線曖昧 × LINE 群組「給我投票」吃瓜
// ============================================================

const ASSETS = {
  bg: {
    todai: 'assets/todai_ginkgo.jpg',
    shrine: 'assets/tokyo_daijingu.jpg',
    cafe: 'assets/shibuya_cafe_onsen.jpg',
    yokohama: 'assets/yokohama_night.jpg',
  },
  char: {
    chun: { name: '小峮', img: 'assets/char_chun.jpg', cls: 'sp-chun', sub: '海外赴約・毒舌傲嬌' },
    yuanbao: { name: '元寶', img: 'assets/char_yuanbao.jpg', cls: 'sp-yuanbao', sub: '大阪殺來・可愛弟弟' },
    shining: { name: '時寧', img: 'assets/char_shining.jpg', cls: 'sp-shining', sub: '東京地頭蛇・戲精' },
    kaien: { name: '楷恩', img: 'assets/char_kaien.jpg', cls: 'sp-kaien', sub: '天秤B型大兩歲・神籤天選' },
  },
};

// 群組人物頭貼色票設定
const GROUP_MEMBERS = {
  '小峮': { abbr: '峮', color: '#f59e0b' },
  '小謙': { abbr: '謙', color: '#475569', self: true },
  '元寶': { abbr: '寶', color: '#0ea5e9' },
  '時寧': { abbr: '寧', color: '#fb7185' },
  '楷恩': { abbr: '凱', color: '#8b5cf6' },
  '黃品禎': { abbr: '禎', color: '#ec4899' },
  '湯曜遠': { abbr: '遠', color: '#14b8a6' },
  '湯': { abbr: '湯', color: '#0d9488' },
  '黃竣顯': { abbr: '顯', color: '#6366f1' },
  'Haley': { abbr: '海', color: '#ef4444' },
  '宜均': { abbr: '均', color: '#f97316' },
  'Nancy': { abbr: '南', color: '#84cc16' },
};

// 主線劇情節點（採 label 跳轉與分支設計）
const STORY_NODES = [
  // ==================== SCENE 1: 東大銀杏大道 ====================
  {
    id: 'start',
    chapter: 'Day 1 ‧ 東大銀杏大道',
    bg: 'todai',
    fx: 'ginkgo',
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '2026 年 12 月 16 日，日本東京大學。\n十二月的銀杏大道灑滿金黃色落葉，浪漫得像日劇現場。',
    portraits: {},
  },
  {
    speaker: '小謙',
    speakerCls: 'sp-qian',
    speakerSub: '（也就是你）',
    text: '（內心OS）原本只是跟在國外念書的小峮約好來東京玩，順便找住在東京的時寧一起晃晃。\n照理來說，這應該是一趟純潔又和平的出國旅遊……吧？',
    portraits: {},
  },
  {
    speaker: '小峮',
    speakerCls: 'sp-chun',
    speakerSub: '把手機舉到比頭還高',
    text: '欸張以謙！不要動，看那邊的銀杏樹，手拿一片葉子！\n快點啦，這樣拍起來很像《東大特訓班》海報！',
    portraits: { center: { key: 'chun', speaking: true, anim: 'bounce' } },
  },
  {
    speaker: '小謙',
    speakerCls: 'sp-qian',
    text: '乾，妳相機幹嘛一直拿那麼高啦！我都唸很久了，拍起來腿很短欸！',
    portraits: { center: { key: 'chun', speaking: false } },
  },
  {
    speaker: '時寧',
    speakerCls: 'sp-shining',
    speakerSub: '東京地頭蛇（正在狂看自拍）',
    text: '哇靠你們兩個在銀杏樹下氣氛也太好了吧！\n等一下，剛剛那張合照我有入鏡嗎……天啊我好醜撞牆！！！',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'shining', speaking: true, anim: 'bounce' },
    },
  },
  {
    speaker: '小峮',
    speakerCls: 'sp-chun',
    text: '不管啦，拍了三張我覺得超神，我要直接丟群組讓大家評分！',
    portraits: {
      left: { key: 'chun', speaking: true },
      right: { key: 'shining', speaking: false },
    },
    lineMsgs: [
      { sender: '小峮', type: 'photo', text: '📸 [照片 x3：東大銀杏・高角度女友視角小謙]', time: '17:55' },
      { sender: '小峮', text: '給我投票', time: '17:55' },
      { sender: '小謙', text: '😡', time: '17:56' },
    ],
  },
  {
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '手機立刻震動得像壞掉一樣——「給我投票」群組瞬間進入一級吃瓜警戒狀態！',
    sfx: 'line',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'shining', speaking: false },
    },
    lineMsgs: [
      { sender: '黃品禎', text: '浪漫！！這是女友視角嗎？我挑手拿葉片的那張！金黃色的你✨', time: '17:56' },
      { sender: '楷恩', text: '真浪漫，這就是 @小峮 眼裡的以謙嗎？好帥', time: '17:56' },
      { sender: '小峮', text: '我要吐了🤮 黃色小謙，他自豪他ㄋㄟㄋㄟ很大', time: '17:57' },
      { sender: '黃品禎', text: '🎵 幫你挑好配樂了《金黃色的》：\n「你的愛是金黃色的～如果有人撞開那扇校門就能看見，像飛舞的銀杏～」', time: '17:58' },
      { sender: '楷恩', text: '在這邊打情罵俏的🙄', time: '18:04' },
    ],
  },
  {
    speaker: '小謙',
    speakerCls: 'sp-qian',
    text: '（看著螢幕頭痛）品禎還直接幫我改歌詞配樂……\n等等！手機又叮咚了一聲，是人在大阪寫論文的「元寶」冒泡了！',
    sfx: 'alert',
    portraits: { center: { key: 'chun', speaking: false } },
    lineMsgs: [
      { sender: '元寶', text: '我們家小謙怎麼還是這麼優秀😍', time: '18:15' },
      { sender: '時寧', text: '我好醜撞牆（已讀亂回）', time: '18:16' },
      { sender: '湯曜遠', text: '以謙完全沒挑欸，兩邊感情都很好，請繼續👏', time: '18:17' },
    ],
  },
  {
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '就在這時，你的私訊突然跳出一則來自【元寶】的訊息：\n「小謙～我看群組你們玩得好開心喔…我大阪這邊明天剛好可以翹掉論文一天，搭新幹線去找你們玩好不好？(///▽///)」',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'yuanbao', speaking: true, anim: 'bounce' },
    },
  },
  {
    id: 'choice_day1',
    speaker: '小謙',
    speakerCls: 'sp-qian',
    text: '（糟了！小峮就在我旁邊盯著我笑得不懷好意，元寶又傳訊說要從大阪殺過來！）\n我該怎麼回應這個局面？',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'yuanbao', speaking: false },
    },
    choicePrompt: 'Day 1 抉擇：面對小峮的女友視角照＆元寶的突襲預告',
    choices: [
      {
        text: '對群組嘴硬喊「各玩各的、我們沒有合照！」，私下火速跟元寶說「快來東京找我！」',
        tag: '💙 偏元寶 / 🔥 略升',
        delta: { chun: -5, yuanbao: 18, danger: 15 },
        lineMsgs: [
          { sender: '小謙', text: '各玩各的，各拍各的，我們可是沒有合照的👍🏻', time: '18:20' },
          { sender: '小峮', text: '你不要再製造誤會？？？', time: '18:21' },
          { sender: '楷恩', text: '笑死，越描越黑', time: '18:21' },
        ],
        next: 'day1_after_yuanbao',
      },
      {
        text: '一把拉過小峮說「要拍就拍張真的合照啊，老說要吐還拍這麼多張」',
        tag: '💛 偏小峮',
        delta: { chun: 20, yuanbao: -5, danger: 10 },
        lineMsgs: [
          { sender: '小峮', text: '張以謙已被踢出群組（威脅）', time: '18:20' },
          { sender: '黃品禎', text: '喔哇！！被感動哭，戀愛的理由！！', time: '18:21' },
          { sender: '元寶', text: '……好喔，那我明天還是搭最早班新幹線過去看看好了☺️', time: '18:22' },
        ],
        next: 'day1_after_chun',
      },
      {
        text: '直接把元寶私訊截圖大喊「明天四個人去吃霸道火鍋！時寧我怕妳寂寞！」',
        tag: '⚖️ 雙邊端水 / 🍲 時寧開心',
        delta: { chun: 8, yuanbao: 10, danger: 5, shining: 1 },
        lineMsgs: [
          { sender: '時寧', text: '耶！！終於有人在乎我了！！我想霸道地吃火鍋！！', time: '18:20' },
          { sender: '元寶', text: '太棒了！新幹線車票我訂好囉🚄', time: '18:21' },
          { sender: '宜均', text: '以謙你重訓的腰力準備好了嗎，一次應付這麼多人ㄏㄏ', time: '18:22' },
        ],
        next: 'day1_after_balance',
      },
    ],
  },
  {
    id: 'day1_after_yuanbao',
    speaker: '小峮',
    speakerCls: 'sp-chun',
    text: '呵，還敢說沒合照？看你滑手機笑那麼開心，明天元寶要從大阪殺來了對吧？\n自私負心漢，明天去東京大神宮看神明怎麼處置你！',
    portraits: { center: { key: 'chun', speaking: true } },
    jump: 'scene2_start',
  },
  {
    id: 'day1_after_chun',
    speaker: '小峮',
    speakerCls: 'sp-chun',
    text: '吵死了不要靠那麼近啦！（嘴上罵人，但嘴角卻偷偷揚起來）\n不過元寶剛剛在群組說他明天還是要殺來東京……明天可有好戲看了。',
    portraits: { center: { key: 'chun', speaking: true, anim: 'bounce' } },
    jump: 'scene2_start',
  },
  {
    id: 'day1_after_balance',
    speaker: '時寧',
    speakerCls: 'sp-shining',
    text: '太讚了吧！明天上午先去東京大神宮拜戀愛神社，下午迎接從大阪殺來的元寶！\n感覺我的東京地頭蛇血統正在燃燒！！',
    portraits: { center: { key: 'shining', speaking: true, anim: 'bounce' } },
    jump: 'scene2_start',
  },

  // ==================== SCENE 2: 東京大神宮神籤事件 ====================
  {
    id: 'scene2_start',
    chapter: 'Day 2 ‧ 東京大神宮',
    bg: 'shrine',
    fx: 'none',
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '隔天上午，東京最強結緣神社——「東京大神宮」。\n元寶的新幹線中午才會到東京車站，小謙先跟小峮、時寧來抽戀愛籤。',
    portraits: {},
  },
  {
    speaker: '小峮',
    speakerCls: 'sp-chun',
    speakerSub: '拿著剛抽到的籤瞪你',
    text: '各位觀眾，你看這張籤！\n「神說我劈腿會造成人生毀滅」——張以謙，我們還是各走各的吧！',
    portraits: { center: { key: 'chun', speaking: true, anim: 'bounce' } },
    lineMsgs: [
      { sender: '小峮', type: 'photo', text: '📸 [照片：東京大神宮戀愛籤]', time: '11:35' },
      { sender: '小峮', text: '神說我劈腿會造成人生毀滅，我們還是各走各的吧 @小謙', time: '11:35' },
    ],
  },
  {
    speaker: '小謙',
    speakerCls: 'sp-qian',
    text: '喂！我從來不奢望妳踏上我這條船，感覺會被踩死好嗎！',
    portraits: { center: { key: 'chun', speaking: false } },
    lineMsgs: [
      { sender: '小謙', text: '我從來不奢望你踏上我這條船，感覺會被踩死', time: '11:35' },
      { sender: '小峮', text: '@元寶 他叫我陪他來東京大神宮，他一次想求兩個！！其中一個是元寶！！', time: '11:38' },
    ],
  },
  {
    speaker: '時寧',
    speakerCls: 'sp-shining',
    text: '欸欸小謙你也抽了一支對不對！上面日文寫什麼？快丟群組叫日文超強的品禎翻譯！',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'shining', speaking: true },
    },
  },
  {
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '你把籤詩拍照上傳到「給我投票」群組。\n三秒後，整個群組爆發史上最大規模地震——',
    sfx: 'shake',
    shake: true,
    portraits: { center: { key: 'kaien', speaking: true, anim: 'bounce' } },
    lineMsgs: [
      { sender: '小謙', type: 'photo', text: '📸 [照片：小謙的東京大神宮戀愛籤]', time: '11:41' },
      { sender: '黃品禎', text: '我幫你翻好了！神明指示對象條件：\n「姐弟戀、大兩歲、天秤座、B型、避開屬鼠、要去海邊（後天橫濱！）」', time: '11:42' },
      { sender: '楷恩', text: '天秤座、大兩歲……？？你他媽，我還 B 型，我屬豬！！！', time: '11:42' },
      { sender: '黃品禎', text: '楷恩！！！！合理了！！！', time: '11:43' },
      { sender: '小峮', text: '愛了❤️ 賀成交🤝 原地ㄍㄟˋ婚！！！', time: '11:43' },
      { sender: '楷恩', text: '還好我沒跟你們去日本，出大事！！\n@小峮 妳能不能處理一下，私下匯款 500 收，看是把籤還是把以謙燒了都可以🔥', time: '11:45' },
    ],
  },
  {
    speaker: '小峮',
    speakerCls: 'sp-chun',
    speakerSub: '笑到快站不穩',
    text: '哈哈哈哈哈 500 收成交！楷恩叫我把你跟籤一起燒了，你還一臉淫穢的表情看鏡頭，小心被當成日本癡漢！\n痴漢は犯罪です！',
    portraits: { center: { key: 'chun', speaking: true, anim: 'bounce' } },
    lineMsgs: [
      { sender: '小峮', text: '500收！痴漢は犯罪です @小謙', time: '11:56' },
      { sender: '楷恩', text: '再吵我就把你剛剛那張醜照拿去捷運上 AirDrop 喔', time: '12:03' },
      { sender: 'Haley', text: '新竹社畜上班看到這段差點笑死，強制執行你們兩個結婚啦', time: '12:04' },
    ],
  },
  {
    id: 'choice_day2_shrine',
    speaker: '小謙',
    speakerCls: 'sp-qian',
    text: '（看著手上這張神準命中楷恩的東京大神宮戀愛籤……我現在要怎麼辦？）',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'kaien', speaking: false },
    },
    choicePrompt: 'Day 2 抉擇：如何處置命中「楷恩」的天選之籤？',
    choices: [
      {
        text: '小心翼翼把籤折好收進貼身口袋：「神明的話還是要聽……就是你了，楷恩……」',
        tag: '💘 隱藏楷恩線旗標！',
        delta: { chun: -5, yuanbao: -5, danger: 5, kaienFlag: 2 },
        lineMsgs: [
          { sender: '小謙', text: '就是你了….. @楷恩', time: '12:05' },
          { sender: '楷恩', text: '滾開啦！！！我 Office 365 家庭號才不想跟你共用！！！', time: '12:06' },
          { sender: '黃品禎', text: '結婚現在太早，再等三年，品禎祝福你們🫶', time: '12:06' },
        ],
        next: 'day2_after_shrine',
      },
      {
        text: '當場綁在神社籤架上，轉頭對小峮說：「別鬧了，陪我來海邊的是妳又不是楷恩。」',
        tag: '💛 小峮心跳加速',
        delta: { chun: 18, yuanbao: 0, danger: 8 },
        lineMsgs: [
          { sender: '小峮', text: '（已讀不回，但在現場耳朵紅了一點）', time: '12:05' },
          { sender: '湯曜遠', text: '喔喔喔喔喔現場有進展了嗎？？', time: '12:06' },
        ],
        next: 'day2_after_shrine',
      },
      {
        text: '傳訊給剛下新幹線的元寶：「神明亂配對啦，我只在等你到東京車站！」',
        tag: '💙 元寶好感大漲',
        delta: { chun: -4, yuanbao: 20, danger: 12 },
        lineMsgs: [
          { sender: '元寶', text: '好險！！我剛剛在車上差點嚇死，以為我要輸給楷恩了😂 我到東京車站囉！', time: '12:05' },
          { sender: '黃竣顯', text: '看完群組都要戀愛了～決定來寫個《純友誼》小遊戲給你們 PK 一下', time: '12:07' },
        ],
        next: 'day2_after_shrine',
      },
    ],
  },
  {
    id: 'day2_after_shrine',
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '中午一過，從大阪搭新幹線一路殺上來的「元寶」終於正式合流！\n原本微妙的三人行，瞬間升級為——四人東京修羅場！',
    portraits: {
      left: { key: 'chun', speaking: false },
      center: { key: 'yuanbao', speaking: true, anim: 'bounce' },
      right: { key: 'shining', speaking: false },
    },
  },
  {
    speaker: '元寶',
    speakerCls: 'sp-yuanbao',
    speakerSub: '手裡還拿著新幹線車票，滿臉笑容',
    text: '嗨嗨大家！！小謙～我終於見到你了！\n大阪那邊論文寫到快瘋掉，一看到你銀杏照我就忍不住衝來東京找你們了！',
    portraits: {
      left: { key: 'chun', speaking: false },
      center: { key: 'yuanbao', speaking: true },
      right: { key: 'shining', speaking: false },
    },
  },
  {
    speaker: '小峮',
    speakerCls: 'sp-chun',
    speakerSub: '微笑（但眼神像雷射）',
    text: '歡迎可愛弟弟從大阪遠道而來～\n走吧，下午帶你們去逛「色色谷（涉谷）」！',
    portraits: {
      left: { key: 'chun', speaking: true },
      center: { key: 'yuanbao', speaking: false },
      right: { key: 'shining', speaking: false },
    },
    lineMsgs: [
      { sender: '小峮', text: '@小謙 來到色色谷', time: '13:52' },
    ],
  },

  // ==================== SCENE 3: 色色谷＆神祕咖啡廳（唯一惡搞小遊戲！） ====================
  {
    id: 'scene3_start',
    chapter: 'Day 2 傍晚 ‧ 色色谷神祕「咖啡廳」',
    bg: 'cafe',
    fx: 'none',
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '逛完色色谷（涉谷）後，時寧突然說要先去幫大家搶晚餐火鍋的位子（嘴裡碎念著「我感覺半個身體在棺材裡了，需要霸道地吃火鍋」）。\n於是，小謙、小峮與元寶三人，走進了一間燈光昏暗、水氣氤氳的「台灣人開的咖啡廳」……',
    portraits: {},
  },
  {
    speaker: '小謙',
    speakerCls: 'sp-qian',
    text: '乾，這間咖啡廳居然是台灣人開的，而且裝潢超像日式溫泉湯屋，還飄著淡淡的蒸氣……\n我隨手拍了張照片丟進群組。',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'yuanbao', speaking: false },
    },
    lineMsgs: [
      { sender: '小謙', text: '乾 這間咖啡店 台灣人開的', time: '14:02' },
      { sender: '小謙', type: 'photo', text: '📸 [照片：充滿神秘蒸氣與暖簾的「咖啡廳」]', time: '14:03' },
    ],
  },
  {
    speaker: '元寶',
    speakerCls: 'sp-yuanbao',
    speakerSub: '盯著你跟小峮剛剛先去拍的照片，微微嘟嘴',
    text: '欸等等小謙！你老實說，你跟小峮在我來之前，是不是偷偷去泡溫泉還假裝是去「咖啡廳」啊！？\n你們在群組講的新行話我可是看得很清楚喔！',
    sfx: 'alert',
    shake: true,
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'yuanbao', speaking: true, anim: 'bounce' },
    },
    lineMsgs: [
      { sender: '元寶', text: '這是咖啡廳？？你們不要偷偷去泡溫泉還假裝是去咖啡廳耶😠', time: '14:05' },
      { sender: '黃品禎', text: '新的行話！！「去咖啡廳」＝約泡！？', time: '14:06' },
      { sender: '楷恩', text: '笑死，害我也想做個《小謙約泡小遊戲》', time: '14:07' },
      { sender: '湯曜遠', text: '@元寶 你讓以謙難過了（遞爆米花）', time: '14:08' },
    ],
  },
  {
    speaker: '小峮',
    speakerCls: 'sp-chun',
    speakerSub: '雙手抱胸看戲',
    text: '哎唷～我可沒逼他來「喝咖啡」喔。張以謙，人家元寶特地從大阪坐新幹線來，你打算怎麼交代？',
    portraits: {
      left: { key: 'chun', speaking: true },
      right: { key: 'yuanbao', speaking: false },
    },
  },
  {
    id: 'trigger_minigame',
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '【緊急警報🔥】\n左邊是嘴硬看戲的小峮、右邊是委屈吃醋的元寶、手機裡是 10 個瘋狂起鬨的損友！\n小謙史上最艱難的「雙邊進行・端水防翻車大作戰」——現在開打！！',
    sfx: 'alarm',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'yuanbao', speaking: false },
    },
    startMinigame: true,
  },

  // ==================== SCENE 4: 橫濱海邊最終抉擇 ====================
  {
    id: 'scene4_start',
    chapter: 'Day 3 黃昏 ‧ 橫濱海邊摩天輪',
    bg: 'yokohama',
    fx: 'none',
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '經過昨晚驚心動魄的咖啡廳修羅場與時寧的「霸道火鍋夜」（時寧回家後還準時在群組喊了「到家了！希望有人在乎我到家！」），\n旅程來到了最後一天——應驗東京大神宮籤詩「要去海邊」的**橫濱港**！',
    portraits: {},
    lineMsgs: [
      { sender: '時寧', text: '昨晚到家了！希望有人在乎我到家！晚安❤️（隔天補發）', time: '09:10' },
      { sender: '湯', text: '橫濱海邊感覺超讚，祝小謙端水順利', time: '16:20' },
      { sender: 'Nancy', text: '（倫敦跨時區上線）欸我跟你們說，@小峮 之前常來倫敦的時候，其實常常提起小謙喔👀 戀愛的女人最美麗～', time: '16:40' },
    ],
  },
  {
    speaker: '時寧',
    speakerCls: 'sp-shining',
    speakerSub: '很識相地揮揮手',
    text: '好啦！我這個東京地頭蛇就先去旁邊買個熱可可順便當電燈泡避雷針～\n摩天輪快點燈了，小謙，剩下的戰場就交給你啦！加油不要被踢出群組喔！',
    portraits: { center: { key: 'shining', speaking: true, anim: 'bounce' } },
  },
  {
    speaker: '旁白',
    speakerCls: 'sp-narrator',
    text: '夕陽沉入橫濱港，摩天輪亮起繽紛的燈光。\n明天，小峮就要飛回國外繼續念書，元寶也要搭新幹線回大阪趕碩士論文，而你也要飛回台灣搶早鳥高鐵。',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'yuanbao', speaking: false },
    },
  },
  {
    speaker: '小峮',
    speakerCls: 'sp-chun',
    speakerSub: '靠在海邊欄杆，難得沒有吐槽你',
    text: '……餵，張以謙。這幾天嘴上一直罵你自私負心漢、說我們各玩各的。\n但明天我就要飛回去念書了。你老實說，這趟東京之旅對你來說，真的只是純友誼嗎？',
    portraits: {
      left: { key: 'chun', speaking: true },
      right: { key: 'yuanbao', speaking: false },
    },
  },
  {
    speaker: '元寶',
    speakerCls: 'sp-yuanbao',
    speakerSub: '輕輕拉住你的衣角，眼神真誠',
    text: '小謙，你之前說「原本可以跟你一起泡的」，害我真的超難過又超心動……\n我從大阪跑來東京，不是只想當群組裡的「配合演出」而已喔。你心裡真正的答案是什麼？',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'yuanbao', speaking: true },
    },
    lineMsgs: [
      { sender: '黃竣顯', text: '📢 群組最終投票開跑！@小謙 橫濱海邊到了，快給我交代！', time: '17:58' },
      { sender: '黃品禎', text: '好緊張！！到底誰會勝出！！', time: '17:58' },
      { sender: '楷恩', text: '反正不要選我就好（抖）', time: '17:59' },
    ],
  },
  {
    id: 'final_choice',
    speaker: '小謙',
    speakerCls: 'sp-qian',
    text: '海風吹過，手機螢幕亮著「給我投票」群組的 99+ 未讀訊息。\n站在橫濱摩天輪下，我深吸一口氣，說出了最終的選擇——',
    portraits: {
      left: { key: 'chun', speaking: false },
      right: { key: 'yuanbao', speaking: false },
    },
    choicePrompt: '最終抉擇：在橫濱海邊，小謙的真心走向何方？',
    choices: [
      {
        text: '💛 走向小峮：「別再說沒合照了，過來跟我拍第一張合照吧！」',
        tag: '告白小峮',
        delta: { chun: 15, finalPick: 'chun' },
        resolveEnding: true,
      },
      {
        text: '💙 走向元寶：「明年真的去泡『私人的那種』溫泉吧，這次不是配合演出。」',
        tag: '告白元寶',
        delta: { yuanbao: 15, finalPick: 'yuanbao' },
        resolveEnding: true,
      },
      {
        text: '🌈 雙手一攤：「小孩才做選擇！下次回台灣我包棟 Airbnb，我們繼續雙邊進行！」',
        tag: '極限端水挑戰',
        delta: { chun: 5, yuanbao: 5, danger: 12, finalPick: 'both' },
        resolveEnding: true,
      },
      {
        text: '💘 掏出東京大神宮神籤：「對不起各位……天秤座、B型、大兩歲，我必須服從神明的旨意！」',
        tag: '神秘籤詩路線',
        delta: { kaienFlag: 3, finalPick: 'kaien' },
        resolveEnding: true,
      },
    ],
  },
];

// ==================== 唯一惡搞小遊戲：3 回合咖啡廳端水大作戰 ====================
const MINIGAME_ROUNDS = [
  {
    live: '💙 元寶委屈巴巴盯著你：「小謙，你剛才說『原本可以跟你一起泡的』，是真的嗎？還是你只是在敷衍我？」',
    group: '💬 黃品禎：「@元寶 你讓以謙難過ㄌ！」 ‧ 湯曜遠：「真的，請繼續看戲🍿」',
    options: [
      {
        text: '溫柔安撫元寶：「當然是真的！明年我們去泡私人的那種！」（同時桌下偷遞小峮愛吃的甜點）',
        balDelta: 12,
        delta: { chun: 8, yuanbao: 15, danger: 5 },
        feedback: '✨ 漂亮的雙線微操！元寶瞬間笑開花，小峮冷哼一聲但默默吃掉甜點！',
        lineMsg: { sender: '元寶', text: '好啦，我們明年一起去泡私人的那種(///▽///)' },
      },
      {
        text: '嘴硬撇清：「我說的是『泡』咖啡啦！深度交流是指喝拉麵看電影！」',
        balDelta: -14,
        delta: { chun: 10, yuanbao: -8, danger: 12 },
        feedback: '😅 小峮笑到噴茶：「超爛藉口！」但元寶眼神暗了下來…',
        lineMsg: { sender: '元寶', text: '..好可怕，叫你配合演出沒有要你敷衍我小謙' },
      },
      {
        text: '📱【手滑陷阱】想私訊哄元寶，結果沒切視窗直接發進「給我投票」大群組：「寶貝等等回房間單獨聊❤️」',
        isTrap: true,
        balDelta: 0,
        delta: { chun: -10, yuanbao: -5, danger: 35 },
        feedback: '💥 雙邊進行切錯視窗！！全群組 10 個人瞬間截圖暴動！！修羅場狂飆 +35%！',
        lineMsg: { sender: '楷恩', text: '？？？？？？截圖了！！大家快來看張以謙雙邊進行翻車！！' },
      },
    ],
  },
  {
    live: '💛 小峮突然把手機螢幕轉過來：「喂！楷恩剛剛私訊問我 500 塊匯過去了沒，要不要現在把你跟東京大神宮的籤一起燒了？」',
    group: '💬 楷恩：「500 已準備好，燒籤還是燒以謙都可以🔥」 ‧ 黃竣顯：「公部門關心您，請勿縱火」',
    options: [
      {
        text: '深情看著小峮：「500 塊太便宜我了吧？要收我至少要陪我去橫濱海邊。」',
        balDelta: -18,
        delta: { chun: 18, yuanbao: -6, danger: 8 },
        feedback: '💛 小峮翻了個大白眼但耳根微紅：「誰要收你，痴漢は犯罪です！」（元寶在對面咬吸管）',
        lineMsg: { sender: '小峮', text: '嘔嘔嘔嘔這個人好自戀🤮' },
      },
      {
        text: '一本正經對著群組喊：「不要燒籤！天秤 B 型大兩歲可是神明的旨意！」',
        balDelta: 0,
        delta: { chun: -5, yuanbao: -5, danger: 5, kaienFlag: 2 },
        feedback: '💘 楷恩在遠端崩潰尖叫！隱藏神籤路線能量正在累積…',
        lineMsg: { sender: '楷恩', text: '救命啊誰來把張以謙的護照撕了不要讓他回台灣！！！' },
      },
      {
        text: '趕緊轉移話題：「欸時寧剛剛傳訊說火鍋店有位置了！而且不會掉衛生紙進去！」',
        balDelta: 4,
        delta: { chun: 5, yuanbao: 8, danger: -5, shining: 1 },
        feedback: '🍲 成功把鍋甩給東京地頭蛇時寧！修羅場溫度稍微降下來了！',
        lineMsg: { sender: '時寧', text: '誰在說衛生紙餛飩！！快來吃啦我好餓！！' },
      },
    ],
  },
  {
    live: '🔥 終極修羅場！小峮跟元寶同時伸手幫你擦嘴角奶泡：「「……別動。」」兩人四目相交，空氣瞬間凝結！',
    group: '💬 Haley：「兩個日本人去打架啦！」 ‧ 宜均：「以謙你的重訓腰力撐得住嗎😍」',
    options: [
      {
        text: '雙子座極限端水！左手接小峮紙巾、右手握元寶手腕：「都別動，這杯咖啡我請客！」',
        balDelta: 0,
        delta: { chun: 10, yuanbao: 10, danger: 10 },
        feedback: '⚖️ 傳說級的端水身法！兩人雖然同時吐槽你很油，但居然沒當場翻桌！',
        lineMsg: { sender: '黃竣顯', text: '太猛了，我們繳的稅不是拿來看這種神操作，但我看得很爽' },
      },
      {
        text: '只看著元寶說：「謝謝元寶，你從大阪來辛苦了。」',
        balDelta: 22,
        delta: { chun: -8, yuanbao: 18, danger: 8 },
        feedback: '💙 元寶臉頰瞬間爆紅！小峮冷笑一聲拿起包包：「行，那我先回飯店放行李烙跑囉。」',
        lineMsg: { sender: '湯曜遠', text: '喔喔喔喔元寶大逆轉！！' },
      },
      {
        text: '📱【終極作死陷阱】掏出手機開直播進群組喊：「大家快『給我投票』，我該讓誰擦嘴？」',
        isTrap: true,
        balDelta: 0,
        delta: { chun: -15, yuanbao: -15, danger: 45 },
        feedback: '💀 完了芭比Q了！！小峮與元寶難得達成共識，一人一邊把你的咖啡直接喝光走人！！',
        lineMsg: { sender: '黃品禎', text: '張以謙你真的是活膩了哈哈哈哈哈哈哈' },
      },
    ],
  },
];

// ==================== 六大結局資料 ====================
const ENDINGS = {
  chun: {
    id: 'chun',
    badge: '💛 TRUE END A ‧ 小峮線',
    title: '《金黃色的第一張合照》',
    bg: 'yokohama',
    portrait: 'assets/char_chun.jpg',
    epilogue:
      '橫濱的摩天輪倒映在海面上。小峮嘴上還碎念著「神說劈腿會人生毀滅」、「你相機拿這麼近我很醜」，卻難得沒有推開你的手。\n\n「喀嚓！」這趟旅程的第一張正式雙人合照，終於存進了兩人的手機裡。\n\n隔天登機前，她把登機證晃了晃：「下次換你飛來國外找我，敢爽約我就收楷恩 500 塊把你燒了喔，負心漢。」',
    groupReaction:
      '💬 【給我投票】群組實況：\n黃品禎：「🎵 你的愛是金黃色的～恭喜賀成交！！😭💛」\nNancy：「我就說吧！戀愛的女人最美麗！」\n楷恩：「謝天謝地我逃過一劫了🙏」',
    shareText: '💛 我在《給我投票！東京修羅場》解鎖了【小峮線：金黃色的第一張合照】！終於拍到合照不再各玩各的啦！',
    hint: '條件：重視小峮的傲嬌真心，在橫濱海邊選擇走向小峮。',
  },
  yuanbao: {
    id: 'yuanbao',
    badge: '💙 TRUE END B ‧ 元寶線',
    title: '《明年私人溫泉之約》',
    bg: 'yokohama',
    portrait: 'assets/char_yuanbao.jpg',
    epilogue:
      '在橫濱海風裡，你認真看著元寶的眼睛，不再拿「吃拉麵看電影」當藉口。\n\n元寶愣了兩秒，耳根一路紅到脖子，小聲卻堅定地笑著說：\n「……好可怕，叫你配合演出，結果這次真的假戲真做了喔，小謙。」\n\n隔天送他上回大阪的新幹線前，他回頭比了個約定手勢：「明年三月回台灣前，別忘了我們『私人的那種』溫泉約定！」',
    groupReaction:
      '💬 【給我投票】群組實況：\n湯曜遠：「真浪漫！！再也不用偷偷去『咖啡廳』了👏」\n黃品禎：「可愛弟弟跨越大半個日本追愛成功💙」\n楷恩：「恭喜小謙約泡成功（？）我終於安全下莊！」',
    shareText: '💙 我在《給我投票！東京修羅場》解鎖了【元寶線：明年私人溫泉之約】！從配合演出正式變假戲真做！',
    hint: '條件：用心安撫從大阪殺來的元寶，在橫濱海邊選擇走向元寶。',
  },
  harem: {
    id: 'harem',
    badge: '🌈 CHAOS END C ‧ 修羅場傳奇',
    title: '《雙邊進行の端水之王》',
    bg: 'cafe',
    portrait: 'assets/char_yuanbao.jpg',
    epilogue:
      '奇蹟發生了！憑藉著雙子座的極限端水技術（以及重訓練出的超強腰力），小謙竟然在修羅場爆表前穩住了兩位主角！\n\n小峮翻了個白眼：「算了，反正下次回台灣還要包棟民宿喝到掛，到時候再算帳。」\n元寶也笑著點頭：「那下一次換我開投票決定約會順序喔！」\n\n這場東京修羅場沒有輸家——只有永遠吃瓜吃不完的「給我投票」群組。',
    groupReaction:
      '💬 【給我投票】群組實況：\n黃竣顯：「這就是頂級端水大師嗎…我的《純友誼》小遊戲徹底輸了」\n宜均：「重訓沒白練，腰力過關😍」\nHaley：「強制執行！回台灣全部去西門包棟續攤！」',
    shareText: '🌈 我在《給我投票！東京修羅場》解鎖了超難【修羅場傳奇：雙邊進行の端水之王】！兩邊都沒翻車太神啦！',
    hint: '條件：小峮與元寶好感皆高，且在橫濱大膽選擇「我全都要」且修羅場未爆表！',
  },
  kaien: {
    id: 'kaien',
    badge: '💘 SECRET END D ‧ 東京大神宮隱藏線',
    title: '《神明說的就是你：天秤B型大兩歲》',
    bg: 'shrine',
    portrait: 'assets/char_kaien.jpg',
    epilogue:
      '因為你對東京大神宮的神籤太過執著，小峮和元寶雙雙無言放生了你。\n\n回到台灣那天，你孤單地滑著手機，突然跳出天秤座、大兩歲、B型、屬豬（完美避開鼠）的【楷恩】私訊：\n\n「……算了，看你這麼可憐，神明又點名我。我 Office 365 家庭號還缺一個名額，一年 240，要跟我組一輩子的家庭方案嗎？」\n\n你含淚按下「加入家庭群組」。神明誠不欺我。',
    groupReaction:
      '💬 【給我投票】群組實況：\n黃品禎：「我就說吧！！東京大神宮超準！！賀成交🤝 原地ㄍㄟˋ婚！！」\n小峮：「500 塊省下來當紅包了，祝你們百年好合🐮b」\n湯曜遠：「一年 240 的浪漫，太划算了」',
    shareText: '💘 笑死！！我在《給我投票！東京修羅場》解鎖了隱藏彩蛋【楷恩線：天秤B型大兩歲】！一年240加入Office 365家庭號！',
    hint: '條件：在東京大神宮與橫濱一路堅定相信命中楷恩的神籤！',
  },
  shining: {
    id: 'shining',
    badge: '🍲 NORMAL END E ‧ 時寧搞笑線',
    title: '《霸道火鍋與純友誼》',
    bg: 'todai',
    portrait: 'assets/char_shining.jpg',
    epilogue:
      '你的曖昧雷達全程沒對上頻率——小峮搖頭說「我們還是當純友誼吧」，元寶也笑著回大阪繼續跟論文奮鬥。\n\n最後一晚，陪在你身邊的是東京地頭蛇「時寧」！你們在新宿點了超豪華的霸道火鍋，時寧一邊夾貢丸一邊感動大喊：\n「小謙！你終於在乎我有沒有平安到家了！雖然我還是覺得照片好醜想撞牆，但你是我永遠的好朋友！」\n\n隔天，你默默刷卡買了回台南的早鳥高鐵票。',
    groupReaction:
      '💬 【給我投票】群組實況：\n時寧：「到家了！今天跟小謙吃霸道火鍋超開心，沒有掉衛生紙進去✨」\n黃竣顯：「恭喜通過《純友誼》最終認證！👍」\n楷恩：「平安就是福啦哈哈哈哈」',
    shareText: '🍲 我在《給我投票！東京修羅場》解鎖了【時寧搞笑線：霸道火鍋與純友誼】！最後只有時寧陪我吃火鍋嗚嗚！',
    hint: '條件：兩邊好感皆未達標、也沒翻車或走神籤線時觸發。',
  },
  bad: {
    id: 'bad',
    badge: '💀 BAD END F ‧ 徹底翻車',
    title: '《張以謙已被踢出群組》',
    bg: 'cafe',
    portrait: 'assets/char_kaien.jpg',
    epilogue:
      '修羅場警報突破 100%！！\n\n你在東京的「雙邊進行」操作徹底翻車——不只現場讓小峮與元寶雙雙黑臉，你手滑傳錯視窗的黑歷史還被楷恩截圖拿去台北捷運上 AirDrop！\n\n小峮正式收下楷恩的 500 元，連同東京大神宮的籤詩一起對你宣告死刑。隔天早上你打開手機，只看到冰冷的一行系統訊息：\n\n「小峮已將張以謙踢出『給我投票』群組。」',
    groupReaction:
      '💬 【給我投票】群組實況（你已經看不到了）：\n楷恩：「500 已匯款，末五碼請查收，這波血賺」\n黃竣顯：「公部門提醒您：雙邊進行有風險，端水前應詳閱公開說明書」\n湯曜遠：「那下次唱歌還找他嗎（貼圖）」',
    shareText: '💀 慘爆！！我在《給我投票！東京修羅場》修羅場100%大翻車，解鎖【張以謙已被踢出群組】！大家快來玩！',
    hint: '條件：修羅場警報達到 100%（例如在小遊戲踩到雙邊進行自爆陷阱！）。',
  },
};
