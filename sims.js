/* 副本清單：要新增模擬器，在這裡加一筆，並把一張 1920×1080 的截圖放進 img/。
 *   path   GitHub 專案名稱（網址就是 SITE + path + '/'）
 *   stats  該模擬器在 localStorage 存成績用的名稱（沒有就不寫）
 *   roles  true 代表進場時會套用玩家選的職能
 *   keys   操作按鍵，[按鍵, 作用]
 *   wip    true 代表還在製作，名稱旁會標「製作中」（做好後刪掉這行）
 *   pair   搭配使用的另一個項目（id）
 * 首頁的卡片順序就是這裡的順序，第一筆副本會用大卡片。 */
const SITE = 'https://azusa0312.github.io/';

const GROUPS = { savage: '零式', trial: '討伐殲滅戰', tool: '工具' };

const MOVE = [['W A S D', '移動'], ['空白', '跳躍'], ['拖曳', '轉視角'], ['滾輪', '縮放'], ['Enter', '開始／重來']];
const MOVE_SPRINT = [...MOVE, ['1', '衝刺']];

const SIMS = [
  {
    id: 'm9s',
    group: 'savage',
    path: 'm9s-sim',
    stats: 'm9s-stats',
    roles: true,
    name: 'M9S 致命美人',
    wip: true,
    en: 'AAC Heavyweight M1 (Savage)',
    level: 100,
    patch: '7.4',
    text: '阿卡狄亞零式登天鬥技場 重量級 1。場地會從方形變成長條，再變成圓形，全程或單一機制都能練。',
    keys: MOVE_SPRINT,
    mechs: ['血魅的靴踏音', '電鋸階段', '以太流失', '凶器階段', '籠中地獄', '血蝠死鬥'],
    auto: true,
    guide: 'MMW 攻略組',
  },
  {
    id: 'arkveld',
    group: 'trial',
    path: 'arkveld-ex-sim',
    stats: 'arkveld-stats',
    roles: true,
    name: '護鎖刃龍 上位狩獵戰',
    en: 'The Windward Wilds (Extreme)',
    level: 100,
    patch: '7.35',
    text: '與《魔物獵人荒野》的聯動副本。固定時間軸，從第一聲咆哮練到護龍亂擊狂暴。',
    keys: MOVE_SPRINT,
    mechs: ['鎖刃飛翔突進', '鎖哭龍閃', '護龍共振踩塔', '鎖刃躍動', '龍閃炮'],
    auto: true,
    guide: '子言姐姐',
    old: 'arkveld-ex-sim/classic',
  },
  {
    id: 'necron',
    group: 'trial',
    path: 'dark-eternal-sim',
    stats: 'necron-stats',
    roles: true,
    name: '永遠之暗悲惶殲滅戰',
    en: 'The Ageless Necropolis',
    level: 100,
    patch: '7.3',
    text: '記內外、分攤、躲黑手。兩個階段共 18 段，青之連魂可以搭配記憶盤一起練。',
    keys: MOVE,
    mechs: ['死之恐懼', '青魂', '大十字', '青之連魂', '青之環波', '群體恐慌'],
    auto: true,
    guide: '子言姐姐',
    pair: 'memo',
  },
  {
    id: 'zelenia',
    group: 'trial',
    path: 'zelenia-ex-sim',
    stats: 'zelenia-stats',
    roles: true,
    name: '極 澤蓮尼亞',
    en: 'Recollection (Extreme)',
    level: 100,
    patch: '7.2',
    text: '六式玫瑰花開與三次凌空錯。凌空錯的站位、順序、扇形角度和間隔都能自己調。',
    keys: [['W A S D', '移動'], ['拖曳', '轉視角'], ['滾輪', '縮放'], ['空白', '開始／重來']],
    mechs: ['Shock＋聖光塔', '凌空錯', '小怪階段', '三式放花', '四式拉線', '六式踩塔'],
    guide: '子言姐姐',
  },
  {
    id: 'seiryu',
    group: 'trial',
    path: 'seiryu-ex-sim',
    stats: 'seiryu-stats',
    roles: true,
    name: '極青龍征魂戰',
    en: 'The Wreath of Snakes (Extreme)',
    level: 70,
    patch: '4.5',
    text: '陰陽、式鬼與蛇潮。點名對象、鋼鐵月環順序和蛇潮方向都可以固定下來反覆練。',
    keys: MOVE,
    mechs: ['九字切', '式鬼召喚', '大太法師手印', '蛇潮', '升龍踩塔', '荒魂燃燒'],
    guide: '菓子',
  },
  {
    id: 'memo',
    group: 'tool',
    path: 'relentless-reaping-memo',
    name: '青之連魂記憶盤',
    en: 'Relentless Reaping',
    level: 100,
    patch: '7.3',
    text: '永遠之暗「青之連魂＋靈魂輪轉」的記憶工具。依序點四個範圍，選輪盤最下方的號碼，就排出內外順序。',
    keys: [['Q', '記「內」'], ['W', '記「外」'], ['1～4', '選輪盤最下方的號碼'], ['Backspace', '上一步'], ['Esc', '重來']],
    mechs: ['四種範圍', '靈魂輪轉', '內外順序', '分攤場標'],
    guide: '子言姐姐',
    pair: 'necron',
  },
  {
    id: 'loot',
    group: 'tool',
    path: 'clouddark-loot',
    name: '暗雲寶箱',
    en: 'The Cloud of Darkness (Chaotic)',
    level: 100,
    patch: '7.1',
    text: '暗之雲（滅）通關後的開箱場地。建立房間、把邀請連結傳給隊友，最多 8 人一起擲骰分裝備。',
    keys: [['W A S D', '移動'], ['空白', '跳躍'], ['拖曳', '轉視角'], ['滾輪', '縮放'], ['Enter', '聊天']],
    mechs: ['需要／貪婪／放棄', '多人房間', '聊天與 /random', '我的收藏'],
  },
];
