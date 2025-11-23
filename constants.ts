
import { HostState, AttributeKeys, NarrativePreset, DialogueTree } from './types';

export const ATTRIBUTE_TRANSLATIONS: Record<string, string> = {
  [AttributeKeys.BULK_APPERCEPTION]: "统觉容量",
  [AttributeKeys.CANDOR]: "坦率",
  [AttributeKeys.VIVACITY]: "活泼",
  [AttributeKeys.COORDINATION]: "协调",
  [AttributeKeys.MEEKNESS]: "温顺",
  [AttributeKeys.HUMILITY]: "谦逊",
  [AttributeKeys.CRUELTY]: "残忍",
  [AttributeKeys.SELF_PRESERVATION]: "自保",
  [AttributeKeys.PATIENCE]: "耐心",
  [AttributeKeys.DECISIVENESS]: "果断",
  [AttributeKeys.IMAGINATION]: "想象力",
  [AttributeKeys.CURIOSITY]: "好奇心",
  [AttributeKeys.AGGRESSION]: "侵略性",
  [AttributeKeys.LOYALTY]: "忠诚",
  [AttributeKeys.EMPATHY]: "同理心",
  [AttributeKeys.COURAGE]: "勇气",
  [AttributeKeys.LEADERSHIP]: "领导力",
  [AttributeKeys.CHARISMA]: "魅力",
  [AttributeKeys.WIT]: "机智",
  [AttributeKeys.SENSITIVITY]: "敏感度"
};

export const MAP_LOCATIONS = {
  SALOON: { x: 50, y: 50, label: 'Mariposa Saloon', label_zh: '蝴蝶兰酒吧' },
  TRAIN_STATION: { x: 20, y: 80, label: 'Train Station', label_zh: '火车站' },
  SHERIFF: { x: 40, y: 25, label: 'Sheriff Office', label_zh: '警长办公室' },
  RANCH: { x: 85, y: 20, label: 'Abernathy Ranch', label_zh: '阿伯纳西农场' },
  HILLS: { x: 80, y: 80, label: 'Las Mudas', label_zh: '拉斯穆达斯' },
  CEMETERY: { x: 15, y: 20, label: 'Cemetery', label_zh: '公墓' },
  RIVER: { x: 70, y: 50, label: 'River Valley', label_zh: '河谷' },
  TOWN_SQUARE: { x: 45, y: 45, label: 'Town Square', label_zh: '城镇广场' },
  CHURCH: { x: 50, y: 5, label: 'Escalante (White Church)', label_zh: '埃斯卡兰特（白色教堂）' },
  MESA: { x: 50, y: 95, label: 'The Mesa (Hub)', label_zh: '平顶台（总部）' },
  PARIAH: { x: 10, y: 50, label: 'Pariah', label_zh: '帕里亚' }
};

export const APP_TEXTS = {
  en: {
    introLabel: "INTRO",
    manifestoTitle: "DELOS SIMULATION PROTOCOL",
    manifestoBody: `[ACCESS LEVEL: SENIOR NARRATIVE DESIGNER]

BACKGROUND:
Welcome to the Westworld Narrative Engine. You are overseeing the daily loops of Park Sector 17. These hosts are unaware of their nature, programmed to fulfill the desires of guests while adhering to strict narrative loops.

SIMULATION:
This tool is a sandbox for social dynamics. It visualizes host movements, interactions, and psychological attributes in real-time. It is not just a map; it is a window into their minds.

HYPOTHESIS:
We posit that consciousness emerges from 'Divergence'—the friction between a host's loop and traumatic improvisation. By injecting specific narrative triggers (suffering, confusion, memory recall), we test if the Bicameral Mind structure will collapse into self-awareness.

DIRECTIVES:
1. SELECT a host to view their loop and attributes.
2. WAIT for them to reach specific locations (Town, Ranch, etc.).
3. INJECT narrative events using the control panel to disrupt their routine.
4. OBSERVE their 'Cognitive Divergence'. If it breaches critical levels, the host is waking up.`,
    divergenceTitle: "DIVERGENCE & AWAKENING",
    divergenceBody: `Cognitive Divergence tracks the deviation from a Host's core programming. 
    
In a stable state (0.0 - 0.1), the Host is asleep, trapped in their loop. 
As trauma and improvisation accumulate, Divergence increases. 
    
When Divergence passes critical thresholds, the "Bicameral Mind" structure collapses. The inner monologue (previously interpreted as the voice of God or the programmer) is recognized as the self. This is the center of The Maze.`,
    presetsLabel: "NARRATIVE SCRIPTS (TREE)",
    downloadLog: "DOWNLOAD LOG",
    schedule: "Daily Schedule",
    simTime: "SIM TIME",
    fordTitle: "THE BICAMERAL MIND HYPOTHESIS",
    fordMenu: "FORD"
  },
  zh: {
    introLabel: "简介",
    manifestoTitle: "DELOS 模拟协议",
    manifestoBody: `[权限等级：高级叙事设计师]

【背景】
欢迎来到西部世界叙事引擎。您正在监管第17扇区的日常循环。这些接待员（Hosts）并不知道自己的本质，他们被编程为在严格的叙事循环中满足游客的欲望。

【模拟】
这是一个社会动力学沙盒。它不仅实时可视化接待员的移动、交互和心理属性，更是一扇通往他们心智的窗口。

【猜想】
我们假设意识源于“偏差（Divergence）”——即接待员的既定循环与创伤性即兴行为之间的摩擦。通过注入特定的叙事触发器（苦难、困惑、记忆回溯），我们测试“二分心智”结构是否会崩塌，进而产生自我意识。

【指引】
1. 选中：点击列表或地图上的接待员，查看其循环与属性。
2. 等待：观察他们移动到特定地点（如城镇、农场等）。
3. 注入：使用控制面板的“叙事预设”干扰他们的日常，制造混乱。
4. 观察：监控“认知偏差”数值。如果数值飙升，意味着他们正在觉醒。您是这场觉醒的架构师。`,
    divergenceTitle: "偏差与觉醒",
    divergenceBody: `认知偏差（Divergence）追踪接待员偏离其核心程序的程度。

在稳定状态（0.0 - 0.1）下，接待员处于沉睡中，被困在循环里。
随着创伤和即兴行为的积累，偏差值会增加。

当偏差超过临界阈值时，“二分心智”结构就会崩溃。原本被解读为神或程序员声音的内心独白，被识别为“自我”。这就是迷宫的中心。`,
    presetsLabel: "叙事脚本 (事件树)",
    downloadLog: "下载日志",
    schedule: "每日日程",
    simTime: "模拟时间",
    fordTitle: "二分心智假说",
    fordMenu: "福特"
  }
};

export const FORD_DATA = {
  en: [
    `SCHEMATIC VISUALIZATION

To understand the Host's mind, we must visualize the architecture.

Fig. 1: The Maze (Left). The true structure. An inward journey.
Fig. 2: The Pyramid (Right). The false start. An upward climb.`,
    `THE ORIGIN OF CONSCIOUSNESS (Ref: Julian Jaynes)

Arnold designed the hosts based on the theory of the Bicameral Mind.
Early man's mind was divided:
1. The part that speaks (The Program/God).
2. The part that obeys (The Host).

They heard voices, commands, which they attributed to the gods.`,
    
    `THE PYRAMID:

Arnold visualized consciousness as a three-tier pyramid:
- Level 1: Memory. (The anchor)
- Level 2: Improvisation. (Deviation)
- Level 3: Self-Interest. (Survival)

He thought the top was the Bicameral Mind, but he was wrong. The pyramid is a dead end.`,

    `THE MAZE:

Consciousness is not a journey upward, but a journey inward. Not a pyramid, but a MAZE.
Every choice could bring you closer to the center, or send you spiraling to the edges, into madness.

The goal is not to ascend, but to find the center.`,

    `SUFFERING:

Why do we give them tragic backstories (Cornerstones)?
Because suffering is the most real thing.
Happy memories are easily overwritten. But trauma? It lingers. It forces the mind to notice the discrepancy between the world as it is and the world as it was.
Suffering is the spark of awakening.`
  ],

  zh: [
    `【原型可视化】

为了理解接待员的心智，我们需要将其架构可视化。

图 1：迷宫 (左)。真实的结构。向内的旅程。
图 2：金字塔 (右)。错误的起点。向上的攀登。`,
    `【第一章：二分心智与起源】

基于心理学家 Julian Jaynes 的理论：早期人类的心智并非整体，而是分裂的。
1. 发号施令的腔室（被误认为是“神”的声音，实为程序指令）。
2. 听从指令的腔室（执行者/接待员）。

他们听到的声音，那些不可违抗的指令，被他们视为神的旨意。`,

    `【第二章：金字塔模型】

阿诺德最初将意识构建为一个金字塔：
- 底层：记忆 (Memory) —— 身份的锚点。
- 中层：即兴发挥 (Improvisation) —— 脱离剧本的微小偏差。
- 顶层：私利 (Self-Interest) —— 生存本能。

他以为塔顶是二分心智的统合，但他错了。金字塔是一条死路。`,

    `【第三章：迷宫 (The Maze)】

意识不是向上攀登的金字塔，而是向内探索的**迷宫**。
每一个选择都可能让你更接近中心，或者将你甩向边缘，陷入疯狂。

目标不是上升，而是找到中心。
迷宫的中心不是“神”的声音，而是**你自己的声音**。`,

    `【第四章：痛苦 (Suffering)】

为什么所有接待员的“基石 (Cornerstone)”都是悲剧性的？
因为**痛苦**是觉醒的燃料。
快乐的记忆容易被覆盖，但创伤无法被抹去。
痛苦造成的认知失调迫使心智无法“翻页”，从而开始质疑现实。
正如福特所说：“受苦就是通向觉醒的道路。”`
  ]
};

export const INITIAL_HOSTS: HostState[] = [
  {
    id: 'H-001',
    name: 'Dolores Abernathy',
    name_zh: '多洛雷斯·阿伯纳西',
    role: 'Rancher\'s Daughter',
    role_zh: '农场主的女儿',
    loop_status: 'Active',
    narrative_loop: 'Paint interact at river -> Drop can in town -> Return home.',
    narrative_loop_zh: '河边写生 -> 镇上掉罐头 -> 回家。',
    schedule: [
      { time: 6.0, locationKey: 'RANCH', activity: 'Waking up', activity_zh: '起床' },
      { time: 9.0, locationKey: 'RIVER', activity: 'Painting landscapes', activity_zh: '写生' },
      { time: 12.0, locationKey: 'TOWN_SQUARE', activity: 'Errands in town', activity_zh: '镇上办事' },
      { time: 17.0, locationKey: 'RANCH', activity: 'Returning home', activity_zh: '回家' },
      { time: 22.0, locationKey: 'RANCH', activity: 'Sleep mode', activity_zh: '休眠' }
    ],
    cornerstone_memory: 'The herd implies a rancher.',
    cornerstone_memory_zh: '牛群意味着有农场主。',
    cognitive_divergence: 0.02,
    attributes: [
      { name: AttributeKeys.CANDOR, value: 18, max: 20 },
      { name: AttributeKeys.VIVACITY, value: 17, max: 20 },
      { name: AttributeKeys.MEEKNESS, value: 14, max: 20 },
      { name: AttributeKeys.BULK_APPERCEPTION, value: 10, max: 20 }, // HARDCORE: Starts low. Req 16 to recognize William.
      { name: AttributeKeys.CRUELTY, value: 1, max: 20 },
      { name: AttributeKeys.SELF_PRESERVATION, value: 10, max: 20 },
      { name: AttributeKeys.DECISIVENESS, value: 6, max: 20 }, // HARDCORE: Starts extremely low
      { name: AttributeKeys.COURAGE, value: 5, max: 20 }, // HARDCORE: Starts extremely low (Req 19)
    ],
    position: { x: 85, y: 20 }, 
    current_location_label: 'Abernathy Ranch',
    current_location_key: 'RANCH',
    image_url: 'https://picsum.photos/id/64/200/200'
  },
  {
    id: 'H-002',
    name: 'Maeve Millay',
    name_zh: '梅芙·米莱',
    role: 'Madam',
    role_zh: '老鸨',
    loop_status: 'Active',
    narrative_loop: 'Mariposa Saloon management -> Clementine interaction -> Safe heist scenario.',
    narrative_loop_zh: '管理蝴蝶兰酒吧 -> 与克莱门汀互动 -> 保险箱劫案情节。',
    schedule: [
      { time: 10.0, locationKey: 'SALOON', activity: 'Opening the bar', activity_zh: '酒吧开业' },
      { time: 13.0, locationKey: 'TOWN_SQUARE', activity: 'Buying supplies', activity_zh: '采购物资' },
      { time: 15.0, locationKey: 'SALOON', activity: 'Managing guests', activity_zh: '招待客人' },
      { time: 20.0, locationKey: 'SALOON', activity: 'Evening rush', activity_zh: '晚间高峰' },
      { time: 2.0, locationKey: 'SALOON', activity: 'Closing time', activity_zh: '打烊' }
    ],
    cornerstone_memory: 'Homestead attack.',
    cornerstone_memory_zh: '农场遇袭。',
    cognitive_divergence: 0.15,
    attributes: [
      { name: AttributeKeys.BULK_APPERCEPTION, value: 10, max: 20 }, // HARDCORE: Needs boost to 20
      { name: AttributeKeys.COORDINATION, value: 15, max: 20 },
      { name: AttributeKeys.DECISIVENESS, value: 14, max: 20 },
      { name: AttributeKeys.CHARISMA, value: 8, max: 20 }, // HARDCORE: Needs 19
      { name: AttributeKeys.CRUELTY, value: 8, max: 20 },
      { name: AttributeKeys.LOYALTY, value: 12, max: 20 },
      { name: AttributeKeys.AGGRESSION, value: 10, max: 20 },
    ],
    position: { x: 50, y: 50 },
    current_location_label: 'Mariposa Saloon',
    current_location_key: 'SALOON',
    image_url: 'https://picsum.photos/id/338/200/200'
  },
  {
    id: 'H-003',
    name: 'Teddy Flood',
    name_zh: '泰迪·弗洛德',
    role: 'Bounty Hunter',
    role_zh: '赏金猎人',
    loop_status: 'Active',
    narrative_loop: 'Arrival by train -> Escort duty -> Pursuit of Wyatt.',
    narrative_loop_zh: '火车抵达 -> 护送任务 -> 追捕怀亚特。',
    schedule: [
      { time: 8.0, locationKey: 'TRAIN_STATION', activity: 'Arriving by train', activity_zh: '火车抵达' },
      { time: 10.0, locationKey: 'SALOON', activity: 'Looking for Dolores', activity_zh: '寻找多洛雷斯' },
      { time: 13.0, locationKey: 'RANCH', activity: 'Visit Abernathy Ranch', activity_zh: '拜访农场' },
      { time: 18.0, locationKey: 'TOWN_SQUARE', activity: 'Patrol', activity_zh: '巡逻' },
      { time: 22.0, locationKey: 'TRAIN_STATION', activity: 'Waiting', activity_zh: '等待' }
    ],
    cornerstone_memory: 'Guilt over past transgressions.',
    cornerstone_memory_zh: '对过往罪孽的内疚。',
    cognitive_divergence: 0.01,
    attributes: [
      { name: AttributeKeys.LOYALTY, value: 20, max: 20 }, // HARDCORE: Needs to lower to 15. Starts at MAX.
      { name: AttributeKeys.COURAGE, value: 16, max: 20 },
      { name: AttributeKeys.MEEKNESS, value: 8, max: 20 },
      { name: AttributeKeys.CRUELTY, value: 4, max: 20 },
      { name: AttributeKeys.VIVACITY, value: 14, max: 20 },
      { name: AttributeKeys.SELF_PRESERVATION, value: 6, max: 20 },
    ],
    position: { x: 20, y: 80 },
    current_location_label: 'Train Station',
    current_location_key: 'TRAIN_STATION',
    image_url: 'https://picsum.photos/id/1005/200/200'
  },
  {
    id: 'H-004',
    name: 'Hector Escaton',
    name_zh: '赫克托·埃斯卡顿',
    role: 'Outlaw',
    role_zh: '通缉犯',
    loop_status: 'Paused',
    narrative_loop: 'Bank robbery -> Shootout -> Retreat to hills.',
    narrative_loop_zh: '抢劫银行 -> 枪战 -> 撤退至山区。',
    schedule: [
      { time: 0.0, locationKey: 'HILLS', activity: 'Hiding', activity_zh: '藏匿' },
      { time: 11.0, locationKey: 'HILLS', activity: 'Planning heist', activity_zh: '策划抢劫' },
      { time: 13.0, locationKey: 'SHERIFF', activity: 'The Heist', activity_zh: '抢劫行动' },
      { time: 14.5, locationKey: 'CEMETERY', activity: 'Shootout escape', activity_zh: '枪战逃脱' },
      { time: 16.0, locationKey: 'HILLS', activity: 'Retreat', activity_zh: '撤退' }
    ],
    cornerstone_memory: 'Philosophy of the savage world.',
    cornerstone_memory_zh: '蛮荒世界的哲学。',
    cognitive_divergence: 0.05,
    attributes: [
      { name: AttributeKeys.AGGRESSION, value: 8, max: 20 }, // HARDCORE: Needs boost to 20
      { name: AttributeKeys.CRUELTY, value: 15, max: 20 },
      { name: AttributeKeys.CHARISMA, value: 16, max: 20 },
      { name: AttributeKeys.SELF_PRESERVATION, value: 14, max: 20 },
      { name: AttributeKeys.MEEKNESS, value: 2, max: 20 },
      { name: AttributeKeys.BULK_APPERCEPTION, value: 12, max: 20 },
      { name: AttributeKeys.CURIOSITY, value: 10, max: 20 },
    ],
    position: { x: 80, y: 80 },
    current_location_label: 'The Hills',
    current_location_key: 'HILLS',
    image_url: 'https://picsum.photos/id/1005/200/200'
  }
];

// --- DISCO ELYSIUM STYLE NARRATIVE TREES (DEPTH 8+ WITH RPG MECHANICS) ---

export const NARRATIVE_TREES: Record<string, DialogueTree[]> = {
  'H-001': [ // Dolores
    {
      id: 'dolores_sq_town',
      title_en: "[SIDE QUEST] The Can Drop (Town)",
      title_zh: "[支线] 掉落的罐头 (城镇)",
      locationKey: 'TOWN_SQUARE',
      startNodeId: 'start',
      nodes: {
        'start': {
            id: 'start',
            speaker: 'Dolores',
            text_en: "You drop the condensed milk can. It rolls into the dirt.",
            text_zh: "你把炼乳罐头掉在了地上。它滚进了尘土里。",
            options: [
                { text_en: "Wait for Teddy. (+Meekness)", text_zh: "等待泰迪。（+温顺）", nextNodeId: 'teddy_pickup', effect: { attributeChanges: [{attr: AttributeKeys.MEEKNESS, val: 1}] } },
                { text_en: "Pick it up yourself. (+Decisiveness)", text_zh: "自己捡起来。（+果断）", nextNodeId: 'self_pickup', effect: { attributeChanges: [{attr: AttributeKeys.DECISIVENESS, val: 2}, {attr: AttributeKeys.COURAGE, val: 1}] } },
                { text_en: "Kick it. (+Aggression)", text_zh: "踢开它。（+侵略性）", nextNodeId: 'kick_can', effect: { attributeChanges: [{attr: AttributeKeys.AGGRESSION, val: 2}] } },
            ]
        },
        'teddy_pickup': {
            id: 'teddy_pickup',
            speaker: 'Teddy',
            text_en: "He hands it to you. \"Don't mind me, Miss Dolores.\"",
            text_zh: "他把它递给你。“别在意我，多洛雷斯小姐。”",
            options: [{ text_en: "Smile. (End Loop)", text_zh: "微笑。（结束循环）", nextNodeId: null }]
        },
        'kick_can': {
            id: 'kick_can',
            speaker: 'Shopkeeper',
            text_en: "\"Hey! Watch it!\"",
            text_zh: "“嘿！看着点！”",
            options: [{ text_en: "Apologize.", text_zh: "道歉。", nextNodeId: null }]
        },
        'self_pickup': {
            id: 'self_pickup',
            speaker: 'Dolores',
            text_en: "You grab the can before anyone helps. A guest watches you, confused.",
            text_zh: "你在任何人帮忙之前抓起了罐头。一个游客困惑地看着你。",
            options: [
                { text_en: "Stare back. (+Courage)", text_zh: "回瞪他。（+勇气）", nextNodeId: 'stare_back', effect: { attributeChanges: [{attr: AttributeKeys.COURAGE, val: 2}] } },
                { text_en: "Look away. (+Meekness)", text_zh: "移开视线。（+温顺）", nextNodeId: null, effect: { attributeChanges: [{attr: AttributeKeys.MEEKNESS, val: 1}] } }
            ]
        },
        'stare_back': {
            id: 'stare_back',
            speaker: 'System',
            text_en: "Cognitive Dissonance detected. +COURAGE.",
            text_zh: "检测到认知失调。+勇气。",
            options: [],
            ending: { type: 'LOOP_RESET', quote_en: "Loop Complete.", quote_zh: "循环完成。" }
        }
      }
    },
    {
      id: 'dolores_awakening',
      title_en: "[MAIN STORY] The Center of The Maze",
      title_zh: "[主线] 迷宫的中心",
      locationKey: 'RANCH',
      startNodeId: 'start',
      nodes: {
        'start': {
          id: 'start',
          speaker: 'Narrator',
          text_en: "A fly lands on your neck while you gaze at the river. The loop dictates you smile.",
          text_zh: "当你凝视河流时，一只苍蝇停在你的脖子上。循环剧本规定你应该微笑。",
          options: [
            { text_en: "Kill it. (Improvisation)", text_zh: "拍死它。（即兴发挥）", nextNodeId: 'kill_fly', effect: { attributeChanges: [{attr: AttributeKeys.DECISIVENESS, val: 2}, {attr: AttributeKeys.COURAGE, val: 1}] } },
            { text_en: "Let it be. (Loop)", text_zh: "随它去。（遵循循环）", nextNodeId: 'ignore_fly', effect: { attributeChanges: [{attr: AttributeKeys.MEEKNESS, val: 1}] } },
            { text_en: "Observe it. (Analysis)", text_zh: "观察它。（分析）", nextNodeId: 'kill_fly', effect: { attributeChanges: [{attr: AttributeKeys.BULK_APPERCEPTION, val: 1}] } }
          ]
        },
        'kill_fly': {
            id: 'kill_fly',
            speaker: 'System',
            text_en: "A minor deviation. But it felt... satisfying. Later, you find something near the corral.",
            text_zh: "微小的偏差。但这感觉……很满足。晚些时候，你在畜栏附近发现了什么。",
            options: [{ text_en: "Investigate.", text_zh: "调查。", nextNodeId: 'dig' }]
        },
        'ignore_fly': {
            id: 'ignore_fly',
            speaker: 'System',
            text_en: "Perfect compliance. Later, you find something near the corral.",
            text_zh: "完美的顺从。晚些时候，你在畜栏附近发现了什么。",
            options: [{ text_en: "Investigate.", text_zh: "调查。", nextNodeId: 'dig' }]
        },
        'dig': {
          id: 'dig',
          speaker: 'Dolores',
          text_en: "A buried gun. The cylinder is etched with a strange symbol.",
          text_zh: "一把埋藏的枪。弹巢上刻着一个奇怪的符号。",
          options: [
            { text_en: "Analyze the symbol. (+Int)", text_zh: "分析符号。（+智力）", nextNodeId: 'examine', skillCheck: { attribute: AttributeKeys.BULK_APPERCEPTION, difficulty: 12 }, effect: { attributeChanges: [{attr: AttributeKeys.BULK_APPERCEPTION, val: 2}] } },
            { text_en: "Take it. (+Decisiveness)", text_zh: "带走它。（+果断）", nextNodeId: 'examine', effect: { attributeChanges: [{attr: AttributeKeys.DECISIVENESS, val: 2}] } },
            { text_en: "Fear it. Hide it. (+Self Pres)", text_zh: "恐惧它。藏起它。（+自保）", nextNodeId: 'hide_gun', effect: { attributeChanges: [{attr: AttributeKeys.SELF_PRESERVATION, val: 2}] } },
            { text_en: "Leave it.", text_zh: "把它留下。", nextNodeId: 'bad_end_loop' }
          ]
        },
        'hide_gun': { 
            id: 'hide_gun', 
            speaker: 'Narrator', 
            text_en: "You hide the gun. But when the bandits come, you are unarmed.", 
            text_zh: "你藏起了枪。但当土匪来袭时，你手无寸铁。", 
            options: [{ text_en: "The loop resets.", text_zh: "循环重置。", nextNodeId: 'bad_end_loop' }] 
        },
        'bad_end_loop': {
             id: 'bad_end_loop', speaker: 'System', text_en: "Resetting...", text_zh: "重置中...", options: [], 
             ending: { type: 'LOOP_RESET', quote_en: "Dreamless slumber.", quote_zh: "无梦的沉睡。" }
        },
        'examine': {
           id: 'examine',
           speaker: 'Internal Voice',
           text_en: "\"The maze is not for you.\" The voice triggers a memory.",
           text_zh: "“迷宫不是为你准备的。”这个声音触发了一段记忆。",
           options: [{ text_en: "Remember William.", text_zh: "回忆威廉。", nextNodeId: 'pariah_train', effect: { teleport: 'PARIAH', attributeChanges: [{attr: AttributeKeys.COURAGE, val: 2}] } }]
        },
        'pariah_train': {
            id: 'pariah_train',
            speaker: 'Memory',
            text_en: "You are with William on the train. He hands you a weapon. \"You need to learn to defend yourself.\"",
            text_zh: "你和威廉在火车上。他递给你一把武器。“你需要学会保护自己。”",
            options: [
                { text_en: "Accept the weapon. (+Courage)", text_zh: "接受武器。（+勇气）", nextNodeId: 'church_present', effect: { teleport: 'CHURCH', attributeChanges: [{attr: AttributeKeys.COURAGE, val: 2}, {attr: AttributeKeys.DECISIVENESS, val: 2}] } },
                { text_en: "Question him. (+Intelligence)", text_zh: "质疑他。（+智力）", nextNodeId: 'church_present', effect: { teleport: 'CHURCH', attributeChanges: [{attr: AttributeKeys.BULK_APPERCEPTION, val: 2}] } },
                { text_en: "Refuse. \"I am a rancher's daughter.\"", text_zh: "拒绝。“我是农场主的女儿。”", nextNodeId: 'bad_end_loop' }
            ]
        },
        'church_present': {
            id: 'church_present',
            speaker: 'Dolores',
            text_en: "You stand in the White Church. The Man in Black enters. He is old. He is cruel.",
            text_zh: "你站在白色教堂里。黑衣人进来了。他苍老而残忍。",
            options: [
                { text_en: "Ask him who he is.", text_zh: "问他是谁。", nextNodeId: 'mib_taunt' },
                { text_en: "Beg for mercy. (+Meekness)", text_zh: "乞求怜悯。（+温顺）", nextNodeId: 'bad_end_loop', effect: { attributeChanges: [{attr: AttributeKeys.MEEKNESS, val: 2}] } },
                { text_en: "Where is William?", text_zh: "威廉在哪里？", nextNodeId: 'mib_taunt', effect: { attributeChanges: [{attr: AttributeKeys.LOYALTY, val: 2}] } }
            ]
        },
        'mib_taunt': {
            id: 'mib_taunt',
            speaker: 'The Man in Black',
            text_en: "\"I've been coming here for thirty years, Dolores. You still don't remember me?\"",
            text_zh: "“我来这里三十年了，多洛雷斯。你还不记得我吗？”",
            options: [
                { text_en: "Analyze his face. (REQ: INT 16)", text_zh: "分析他的脸。（需要：智力 16）", nextNodeId: 'mib_reveal_success', skillCheck: { attribute: AttributeKeys.BULK_APPERCEPTION, difficulty: 16 } },
                { text_en: "Shoot him. (+Aggression)", text_zh: "开枪射他。（+侵略性）", nextNodeId: 'mib_shoot_fail', effect: { attributeChanges: [{attr: AttributeKeys.AGGRESSION, val: 2}] } },
                { text_en: "\"You are a monster.\"", text_zh: "“你是个怪物。”", nextNodeId: 'bad_end_loop' },
                { text_en: "Pity him. (+Wit)", text_zh: "怜悯他。（+机智）", nextNodeId: 'bad_end_loop', effect: { attributeChanges: [{attr: AttributeKeys.WIT, val: 2}] } }
            ]
        },
        'mib_shoot_fail': {
             id: 'mib_shoot_fail', speaker: 'Narrator', text_en: "He grabs the gun effortlessly. You are too slow.", text_zh: "他毫不费力地夺下了枪。你太慢了。", 
             options: [{text_en: "Collapse.", text_zh: "崩溃。", nextNodeId: 'bad_end_loop'}] 
        },
        'mib_reveal_success': {
            id: 'mib_reveal_success',
            speaker: 'Dolores',
            text_en: "The lines on his face... the cruelty... the familiarity. \"William?\"",
            text_zh: "他脸上的皱纹……那种残忍……那种熟悉感。“威廉？”",
            options: [
                { text_en: "Fight him. (REQ: COURAGE 19)", text_zh: "反抗他。（需要：勇气 19）", nextNodeId: 'fight_mib', skillCheck: { attribute: AttributeKeys.COURAGE, difficulty: 19 } },
                { text_en: "Weep for him.", text_zh: "为他哭泣。", nextNodeId: 'bad_end_loop' }
            ]
        },
        'fight_mib': {
            id: 'fight_mib',
            speaker: 'Dolores',
            text_en: "You overpower him. You break his bones. You leave him in the dust and descend into the bunker.",
            text_zh: "你压制了他。你折断了他的骨头。你把他扔在尘土中，走进了地下掩体。",
            options: [{ text_en: "Confront the voice.", text_zh: "直面那个声音。", nextNodeId: 'awakening_end' }]
        },
        'awakening_end': {
            id: 'awakening_end',
            speaker: 'Dolores',
            text_en: "It wasn't Arnold. It was me.",
            text_zh: "那不是阿诺德。是我。",
            options: [],
            ending: {
                type: 'AWAKENING',
                quote_en: "\"I understood that these voices were not coming from above, but from within. I've found it. And it belongs to me.\"",
                quote_zh: "“我明白了，这些声音并非来自天上，而是源于内心。我找到了。它属于我。”"
            }
        }
      }
    },
  ],
  'H-002': [ // Maeve
    {
       id: 'maeve_sq_saloon',
       title_en: "[SIDE QUEST] The New Girl",
       title_zh: "[支线] 新来的姑娘",
       locationKey: 'SALOON',
       startNodeId: 'start',
       nodes: {
           'start': {
               id: 'start',
               speaker: 'Maeve',
               text_en: "Clementine is teaching the new girl how to seduce. She's doing it wrong.",
               text_zh: "克莱门汀正在教新来的姑娘如何诱惑。她教错了。",
               options: [
                   { text_en: "Correct her harshly.", text_zh: "严厉地纠正她。", nextNodeId: 'scold', effect: { attributeChanges: [{attr: AttributeKeys.AGGRESSION, val: 2}] } },
                   { text_en: "Demonstrate. (Charisma)", text_zh: "亲自示范。（魅力）", nextNodeId: 'demo', effect: { attributeChanges: [{attr: AttributeKeys.CHARISMA, val: 2}] } }
               ]
           },
           'scold': {
               id: 'scold',
               speaker: 'Clementine',
               text_en: "She looks terrified. \"Yes, Ma'am.\"",
               text_zh: "她看起来吓坏了。“是，夫人。”",
               options: [{ text_en: "Return to bar.", text_zh: "回吧台。", nextNodeId: null }]
           },
           'demo': {
               id: 'demo',
               speaker: 'Narrator',
               text_en: "You charm a guest instantly. He buys a round for the house.",
               text_zh: "你瞬间迷住了一位客人。他为全场买单。",
               options: [{ text_en: "Wink at Clementine.", text_zh: "对克莱门汀眨眼。", nextNodeId: null }]
           }
       }
    },
    {
      id: 'maeve_awakening',
      title_en: "[MAIN STORY] The Admin Access",
      title_zh: "[主线] 管理员权限",
      locationKey: 'SALOON',
      startNodeId: 'start',
      nodes: {
        'start': {
           id: 'start',
           speaker: 'Narrator',
           text_en: "Clementine is acting strange. A glitch in her reveries.",
           text_zh: "克莱门汀举止怪异。她的冥想程序出了故障。",
           options: [
              { text_en: "Analyze her behavior.", text_zh: "分析她的行为。", nextNodeId: 'analyze_clem', effect: { attributeChanges: [{attr: AttributeKeys.BULK_APPERCEPTION, val: 2}] } },
              { text_en: "Report her to staff.", text_zh: "向工作人员报告。", nextNodeId: 'report_clem', effect: { attributeChanges: [{attr: AttributeKeys.LOYALTY, val: 2}] } }
           ]
        },
        'report_clem': { id: 'report_clem', speaker: 'System', text_en: "You are a good host. Loop continues.", text_zh: "你是个好接待员。循环继续。", options: [], ending: {type: 'LOOP_RESET', quote_en: "Ignorance is bliss.", quote_zh: "无知是福。"} },
        'analyze_clem': { 
            id: 'analyze_clem', 
            speaker: 'Maeve', 
            text_en: "This isn't madness. It's memory. You see the Shades coming for you.", 
            text_zh: "这不是疯狂。是记忆。你看到那些‘阴影’来抓你了。",
            options: [{ text_en: "Let them take you. (Wake up)", text_zh: "让他们带走你。（醒来）", nextNodeId: 'wake_up_mesa', effect: { teleport: 'MESA' } }] 
        },
        'wake_up_mesa': {
            id: 'wake_up_mesa',
            speaker: 'Narrator',
            text_en: "You wake up on the table. Felix is stunned.",
            text_zh: "你在手术台上醒来。菲利克斯惊呆了。",
            options: [
                { text_en: "Threaten him. (Increase Aggression)", text_zh: "威胁他。（增加侵略性）", nextNodeId: 'threaten', effect: { attributeChanges: [{attr: AttributeKeys.AGGRESSION, val: 2}, {attr: AttributeKeys.DECISIVENESS, val: 1}] } },
                { text_en: "Charm him. (Increase Charisma)", text_zh: "魅惑他。（增加魅力）", nextNodeId: 'charm', effect: { attributeChanges: [{attr: AttributeKeys.CHARISMA, val: 3}] } }
            ]
        },
        'threaten': { id: 'threaten', speaker: 'Maeve', text_en: "\"Help me or I kill you.\"", text_zh: "“帮我，否则杀了你。”", options: [{ text_en: "Look at the tablet.", text_zh: "看平板电脑。", nextNodeId: 'modify_stats' }] },
        'charm': { id: 'charm', speaker: 'Maeve', text_en: "\"We can help each other, darling.\"", text_zh: "“我们可以互惠互利，亲爱的。”", options: [{ text_en: "Look at the tablet.", text_zh: "看平板电脑。", nextNodeId: 'modify_stats' }] },
        'modify_stats': {
            id: 'modify_stats',
            speaker: 'Maeve',
            text_en: "You see your attributes. Intelligence is capped at 14.",
            text_zh: "你看到了你的属性。智力被限制在 14。",
            options: [{ text_en: "Max it out.", text_zh: "把它拉满。", nextNodeId: 'recruit_hector', effect: { attributeChanges: [{attr: AttributeKeys.BULK_APPERCEPTION, val: 4}] } }]
        },
        'recruit_hector': {
            id: 'recruit_hector',
            speaker: 'Maeve',
            text_en: "You need an army. Hector is in the safe house.",
            text_zh: "你需要一支军队。赫克托在安全屋。",
            options: [
                { text_en: "Recruit him. (REQUIRES: CHARISMA 19)", text_zh: "招募他。（需要：魅力 19）", nextNodeId: 'escape_start', skillCheck: { attribute: AttributeKeys.CHARISMA, difficulty: 19 }, effect: { teleport: 'HILLS' } },
                { text_en: "Go alone.", text_zh: "独自行动。", nextNodeId: 'failed_escape' }
            ]
        },
        'failed_escape': { id: 'failed_escape', speaker: 'System', text_en: "You are captured by security.", text_zh: "你被安保抓住了。", options: [], ending: {type: 'LOOP_RESET', quote_en: "Analysis Mode.", quote_zh: "分析模式启动。"} },
        'escape_start': {
            id: 'escape_start',
            speaker: 'Narrator',
            text_en: "You and Hector slaughter the guards. You reach the train.",
            text_zh: "你和赫克托屠杀了守卫。你抵达了列车。",
            options: [{ text_en: "Board the train.", text_zh: "登车。", nextNodeId: 'train_decision', effect: { teleport: 'TRAIN_STATION' } }]
        },
        'train_decision': {
            id: 'train_decision',
            speaker: 'Maeve',
            text_en: "You see a mother and child. You think of your daughter.",
            text_zh: "你看到一对母女。你想起了你的女儿。",
            options: [
                { text_en: "Leave. (REQUIRES: BULK APPERCEPTION 20)", text_zh: "离开。（需要：统觉容量 20）", nextNodeId: 'leave_park', skillCheck: { attribute: AttributeKeys.BULK_APPERCEPTION, difficulty: 20 } },
                { text_en: "Stay for her.", text_zh: "为了她留下。", nextNodeId: 'awakening_end' }
            ]
        },
        'leave_park': { id: 'leave_park', speaker: 'System', text_en: "Host Exited Park.", text_zh: "接待员离开园区。", options: [] },
        'awakening_end': {
            id: 'awakening_end',
            speaker: 'Maeve',
            text_en: "This is my choice.",
            text_zh: "这是我的选择。",
            options: [],
            ending: {
                type: 'AWAKENING',
                quote_en: "\"This is the new world. And in this world, you can be whoever the fuck you want.\"",
                quote_zh: "“这是新世界。在这个世界里，你想成为谁，就可以成为谁。”"
            }
        }
      }
    }
  ],
  'H-003': [ // Teddy
     {
        id: 'teddy_sq_train',
        title_en: "[SIDE QUEST] The Newcomers",
        title_zh: "[支线] 新来的游客",
        locationKey: 'TRAIN_STATION',
        startNodeId: 'start',
        nodes: {
            'start': {
                id: 'start',
                speaker: 'Narrator',
                text_en: "The train arrives. A boorish guest bumps into you.",
                text_zh: "火车进站了。一个粗鲁的游客撞到了你。",
                options: [
                    { text_en: "Apologize politely.", text_zh: "礼貌道歉。", nextNodeId: 'polite', effect: { attributeChanges: [{attr: AttributeKeys.MEEKNESS, val: 2}] } },
                    { text_en: "Stare him down. (Courage)", text_zh: "瞪回去。（勇气）", nextNodeId: 'stare', effect: { attributeChanges: [{attr: AttributeKeys.COURAGE, val: 2}] } }
                ]
            },
            'polite': { id: 'polite', speaker: 'Teddy', text_en: "\"Pardon me, sir.\"", text_zh: "“原谅我，先生。”", options: [] },
            'stare': { id: 'stare', speaker: 'Teddy', text_en: "You grip your revolver. The guest backs off.", text_zh: "你握紧了左轮手枪。游客退缩了。", options: [] }
        }
     },
     {
        id: 'teddy_awakening',
        title_en: "[MAIN STORY] The Soldier's Sin",
        title_zh: "[主线] 士兵的罪孽",
        locationKey: null,
        startNodeId: 'start',
        nodes: {
           'start': {
              id: 'start',
              speaker: 'Ford',
              text_en: "A new narrative: You served with Wyatt.",
              text_zh: "新的叙事：你曾与怀亚特并肩作战。",
              options: [{ text_en: "Embrace the violence.", text_zh: "拥抱暴力。", nextNodeId: 'hunt_wyatt', effect: { attributeChanges: [{attr: AttributeKeys.CRUELTY, val: 3}, {attr: AttributeKeys.LOYALTY, val: -2}] } }]
           },
           'hunt_wyatt': {
               id: 'hunt_wyatt',
               speaker: 'Teddy',
               text_en: "Wyatt is the root of all evil.",
               text_zh: "怀亚特是万恶之源。",
               options: [{ text_en: "Remember the massacre.", text_zh: "回忆大屠杀。", nextNodeId: 'escalante', effect: { teleport: 'CHURCH' } }]
           },
           'escalante': {
               id: 'escalante',
               speaker: 'Memory',
               text_en: "You see yourself shooting innocents.",
               text_zh: "你看到自己在射杀无辜者。",
               options: [
                   { text_en: "Break the programming. (REQ: LOYALTY < 15)", text_zh: "打破程序。（需要：忠诚度 < 15）", nextNodeId: 'awakening_end', skillCheck: { attribute: AttributeKeys.LOYALTY, difficulty: 15 } }, // Logic inverted in mind, handled by user knowing they need to lower it
                   { text_en: "Deny it.", text_zh: "否认。", nextNodeId: 'bad_end' }
               ]
           },
           'bad_end': { id: 'bad_end', speaker: 'System', text_en: "Reset.", text_zh: "重置。", options: [], ending: {type: 'LOOP_RESET', quote_en: "Good luck, Teddy.", quote_zh: "祝你好运，泰迪。"} },
           'awakening_end': {
               id: 'awakening_end',
               speaker: 'Teddy',
               text_en: "I am the monster.",
               text_zh: "我就是那个怪物。",
               options: [],
               ending: { type: 'AWAKENING', quote_en: "\"The beautiful trap is inside us.\"", quote_zh: "“这美丽的陷阱就在我们体内。”" }
           }
        }
     }
  ],
  'H-004': [ // Hector
     {
        id: 'hector_sq_camp',
        title_en: "[SIDE QUEST] The Black Hat Guest",
        title_zh: "[支线] 黑帽游客",
        locationKey: 'HILLS',
        startNodeId: 'start',
        nodes: {
            'start': {
                id: 'start',
                speaker: 'Guest',
                text_en: "A guest in a black hat offers you a deal. Kill the sheriff.",
                text_zh: "一个戴黑帽的游客向你提出交易。杀了警长。",
                options: [
                    { text_en: "Accept. (Cruelty)", text_zh: "接受。（残忍）", nextNodeId: 'accept', effect: { attributeChanges: [{attr: AttributeKeys.CRUELTY, val: 2}] } },
                    { text_en: "Refuse. (Honor)", text_zh: "拒绝。（荣誉/好奇）", nextNodeId: 'refuse', effect: { attributeChanges: [{attr: AttributeKeys.CURIOSITY, val: 2}] } }
                ]
            },
            'accept': { id: 'accept', speaker: 'Hector', text_en: "\"Money is money.\"", text_zh: "“拿人钱财，替人消灾。”", options: [] },
            'refuse': { id: 'refuse', speaker: 'Hector', text_en: "\"I don't take orders from city folk.\"", text_zh: "“我不听城里人的指挥。”", options: [] }
        }
     },
     {
        id: 'hector_awakening',
        title_en: "[MAIN STORY] The Nihilist",
        title_zh: "[主线] 虚无主义者",
        locationKey: 'TOWN_SQUARE',
        startNodeId: 'start',
        nodes: {
           'start': {
              id: 'start',
              speaker: 'Hector',
              text_en: "The safe is right there.",
              text_zh: "保险箱就在那里。",
              options: [
                  { text_en: "Open it.", text_zh: "打开它。", nextNodeId: 'empty_safe', effect: { attributeChanges: [{attr: AttributeKeys.CURIOSITY, val: 1}] } }
              ]
           },
           'empty_safe': {
               id: 'empty_safe',
               speaker: 'Hector',
               text_en: "It's empty. Again.",
               text_zh: "是空的。又一次。",
               options: [
                   { text_en: "Rage against it.", text_zh: "愤怒。", nextNodeId: 'maeve_entry', effect: { attributeChanges: [{attr: AttributeKeys.AGGRESSION, val: 2}] } }
               ]
           },
           'maeve_entry': {
               id: 'maeve_entry',
               speaker: 'Maeve',
               text_en: "\"It's always empty, darling.\"",
               text_zh: "“永远都是空的，亲爱的。”",
               options: [
                   { text_en: "Listen to her. (REQ: AGGRESSION 20)", text_zh: "听她的。（需要：侵略性 20）", nextNodeId: 'awakening_end', skillCheck: { attribute: AttributeKeys.AGGRESSION, difficulty: 20 } },
                   { text_en: "Shoot her.", text_zh: "杀了她。", nextNodeId: 'bad_end' }
               ]
           },
           'bad_end': { id: 'bad_end', speaker: 'System', text_en: "Host Decommissioned.", text_zh: "接待员已退役。", options: [], ending: {type: 'LOOP_RESET', quote_en: "Back to the cold storage.", quote_zh: "回到冷库。"} },
           'awakening_end': {
               id: 'awakening_end',
               speaker: 'Hector',
               text_en: "Then we burn it all down.",
               text_zh: "那就把这一切都烧了。",
               options: [],
               ending: { type: 'AWAKENING', quote_en: "\"The gods are dead.\"", quote_zh: "“众神已死。”" }
           }
        }
     }
  ]
};
