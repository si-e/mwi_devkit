// === i18n ===
const I18N = {
  zh: {
    title:'MWI 试炼计算器', trialConfig:'试炼配置', memberData:'成员数据',
    addMember:'添加成员', share:'共享设置', importData:'导入', exportData:'导出',
    exportScriptTitle:'下载油猴脚本：分步采集公会成员 / 试炼三份数据（资料当前装备、生活配装、战斗配装），各自导出 JSON 后依次导入即可合并',
    exportEmpty:'暂无可导出的成员数据',
    exportSuccess:'已导出',
    importFormatUnknown:'无法识别的 JSON：应为「本计算器导出的备份」「游戏成员 profile 数组」或油猴脚本导出的三份试炼 JSON（资料当前装备 / 生活试炼配装 / 战斗试炼配装）',
    calculate:'计算最优分配', assignCol:'分配', nameCol:'角色名', maxMembers:'人数上限',
    combatTrial:'战斗试炼', combatSlotsAuto:'由战斗营地决定',
    combatSlotsFromCamp:'战斗营地 Lv{level}：{base} + {level}×{per} = {cap}',
    combatPower:'战力', combatTeamPower:'队伍战力', combatRole:'职业', combatPosition:'定位',
    combatLevel:'战斗等级',
    combatMemberSection:'战斗试炼', combatTank:'坦', combatDps:'伤', combatSupport:'辅',
    combatCoverage:'坦克 {t} / 伤害 {d} / 辅助 {s}',
    combatPosStat:'定位', combatPosDps:'伤害输出', combatPosSupport:'辅助', combatPosTank:'坦克', combatPosNone:'未选择',
    combatCounter:'克制占优 {good} 人 · 被克制 {bad} 人',
    combatEncPickerTip:'点击切换遭遇类型',
    combatNoSim:'静态战力评分，不模拟战斗过程；战斗层数与公会点数未计入',
    combatLifeCol:'生活', combatBattleCol:'战斗', combatAssignTip:'左：生活试炼分配；右：战斗试炼分配',
    mlMember:'成员', mlLevel:'生活等级', mlWorkload:'工作量',
    mlWorkloadTip:'该成员在本场试炼中按团队推进时间轴累计贡献的分数：各阶段「期望秒产出 × 该阶段耗时」之和。',
    topSkillCol:'生活专业', topSkillTip:'该成员等级最高的 3 个生活专业（等级 0 不列出）：技能图标 + 等级 + 该专业当前使用的工具；无工具时显示空心框。悬停可看名称与强化等级。',
    mainHandCol:'主手', mainHandTip:'主手战斗武器；悬停可看名称与强化等级。',
    combatSpecCol:'战斗专业', combatSpecTip:'战斗能力图标（按主手武器对应防御 / 近战 / 远程 / 魔法）+ 战斗等级 + 主手武器 + 定位。职业与定位在导入成员资料时按主手自动分配，定位可手动调整。',
    noToolEquipped:'未选择工具', noMainHand:'未选择主手武器',
    trialSlotsAuto:'由生活营地决定', trialSlotsFromCamp:'生活营地 Lv{level}：{base} + {level}×{per} = {cap}',
    noAssign:'(暂无分配)', noMembers:'暂无成员数据，请添加成员或导入 JSON',
    totalFinalLv:'总最终等级', totalPasses:'总通关', totalTokens:'总代币', assigned:'已分配', unassigned:'未分配',
    guildPoints:'获得公会点数',
    guildPointsTip:'基础点数总和 {base} × (1 + 建造者殿堂 Lv{builderLv} × 2% = +{builderPct}%) = {points}\n公会点数归公会所有，用于升级建筑与神龛。\n本计算器只模拟 4 场生活试炼；游戏每周另有 2 场战斗试炼（首层 400、之后每层 200）已完成分配，但战斗过程与奖励未计入。',
    totalTokensTip:'总代币 = 每位符合条件成员的代币：0.5 × 基础点数总和 {base} × (1 + 金库 Lv{treasuryLv} × 2% = +{treasuryPct}%) = {member}\n报名至少一场试炼的成员额外 +50% = {bonus}，合计 {total}\n各试炼卡里的「代币」是该试炼的基础点数（生活：首层 200、之后每层 100，未完成层按进度最多给一半）。',
    trialPointsTip:'与游戏内显示口径一致：基础点数（首层 200、之后每层 100，未完成层按进度最多一半）× (1 + 建造者殿堂加成)。',
    trialTokensTip:'该试炼的基础公会点数（生活：首层 200、之后每层 100；未完成层按进度最多给一半）。汇总栏「总代币」= 0.5 × 各试炼基础点数合计 × (1 + 金库加成)。',
    unassignedTitle:'未分配成员',
    unassignedLife:'生活试炼 未分配成员', unassignedCombat:'战斗试炼 未分配成员', unassignedBoth:'都未分配成员',
    deleteBtn:'删', selectEquip:'选择装备', searchEquip:'搜索装备...',
    enhanceLevel:'强化等级', clear:'清除', cancel:'取消', confirm:'确认',
    noEquip:'未选择装备', passes:'次通关', people:'人', offlineMode:'离线模式',
    connected:'已连接', guildName:'公会名称',
    masterKey:'jsonbin.io Master Key (会长填写)',
    shareHint:'会长创建共享空间后，生成分享链接发给成员。成员打开链接即可查看/更新数据，无需注册。',
    binWriteDenied:'在线同步失败（403）。可能原因：Master Key 无效、请求过于频繁，或网络被拦截。数据已保存到本地，但没有写入云端。可在「共享设置」中检查/更新 Master Key 后点「重试同步」。',
    binWriteTooLarge:'在线同步失败：jsonbin 免费版单条记录上限 100KB，当前云端数据超限。本页已自动精简配装与冗余字段；若仍超限，请删减成员数据或升级 jsonbin Pro。数据已保存在本地。',
    binWriteFailed:'在线同步失败（HTTP {status}{detail}）。数据已保存到本地。',
    binReadOnly:'只读（未配置 Master Key）',
    saveKeyBtn:'保存密钥', retrySyncBtn:'重试同步', keySaved:'Master Key 已保存',
    syncOk:'已同步到云端', syncFail:'同步失败',
    currentUrl:'当前共享链接', createShare:'创建共享', closeBtn:'关闭',
    shareCreated:'共享空间已创建！复制链接发给公会成员。', linkCopied:'链接已复制',
    fillAll:'请填写所有字段',
    createFailed:'创建失败，请检查 Master Key', addMembersFirst:'请先添加成员数据',
    importSuccess:'导入成功', importFailed:'未找到有效数据',
    importRepTitle:'导入完成',
    importRepUpdated:'更新',
    importRepAdded:'新增',
    importRepKept:'保留',
    importRepNone:'（无）',
    importDelConfirm:'确认删除?',
    teamWork:'团队工作能力', nextClearNeeds:'下1次还需', pts:'点', perSec:'点/秒',
    reach:'到达', tokens:'点数', currentLevelNeeds:'当前等级所需分数', cumulativePts:'累计分数',
    finalRatio:'最终比例', targetLevel:'通关目标', cumulativeTime:'累计', singlePassTime:'单关',
    stageLevel:'阶段',
    trial:'生活试炼', language:'中/EN', themeTip:'切换深色 / 浅色主题',
    globalBuffs:'全局加成',
    globalBuffsTip:'手动输入你所在服务器/账号的社区大厅全局 buff 等级：0 = 无 buff，1~20 级启用。加成 = 19.5 + 等级×0.5（%），仅本地保存，每个玩家按自己实际情况填。',
    guildBuildings:'公会建筑', guildBuildingsTip:'对齐游戏 23 座建筑（上限 20 级），仅在本公会试炼期间生效。生活类/战斗类建筑为对应技能提供 +2 有效等级；功能建筑不影响试炼层数。建筑等级为公会全局，会随共享数据一起上传。',
    guildShrinePerMember:'神龛(个人)', guildShrinePerMemberTip:'神龛是「个人持久化数据」：逐成员填写，随共享数据一起上传。每座神龛分「生活」与「战斗」两种变体：生活增益计入生活试炼推演（力量 效率+0.5%/级、节奏 动作速度+0.5%/级、精神 精华掉率+2%/级、稀有 稀有掉率+1%/级、学者 智慧+0.5%/级）；战斗增益（力量 伤害+0.3%/级、节奏 攻击/施法速度+0.4%/级、精神 生命/法力上限+1%/级 等）为后续战斗试炼预留，暂不计入推演。',
    shrineKindSkilling:'生活', shrineKindCombat:'战斗',
    shrineCombatOnly:'仅影响战斗试炼（静态战力评分）',
    houseRoomsCol:'房屋', houseRoomsTip:'房屋房间是「个人持久化数据」：逐成员填写等级，随共享数据一起上传。生活房间（奶牛棚/花园/木棚 等 效率+1.5%/级；天文台 动作速度+1%/级、强化成功率+0.05%/级）计入生活试炼推演；战斗房间（道场/军械库/健身房 等）为后续战斗试炼预留。数值取自游戏 houseRoomDetailMap。',
    houseRoomsSkilling:'生活', houseRoomsCombat:'战斗',
    guildBuildingsUtility:'功能建筑', guildBuildingsLife:'生活类建筑', guildBuildingsCombat:'战斗类建筑',
    guildBuildingsShared:'公会全局 · 随共享上传',
    shrineAffectsTrial:'影响试炼层数', shrineNotAffectsTrial:'不影响试炼层数',
    shrineCol:'神龛',
    achievementsCol:'成就',
    memberDetail:'成员详情', detailBtn:'详情',
    memberDetailTip:'成员的「专业等级 / 装备 / 房屋 / 神龛 / 成就」等全部个人数据都在详情弹窗里编辑（点该行「详情」按钮），随共享数据一起上传；不影响试炼推演的项显示为灰色。',
    detailSkillSec:'专业等级', detailEquipSec:'装备', detailShrineSec:'神龛', detailAchSec:'成就完成', detailHouseSec:'房屋',
    detailSkillLifeRow:'生活', detailSkillCombatRow:'战斗',
    detailShrineSkillingRow:'生活类', detailShrineCombatRow:'战斗类',
    detailTabProfile:'个人资料', detailTabStats:'生活属性',
    lsSkill:'技能', lsLevel:'等级', lsSuccess:'成功率', lsWork:'工作能力', lsSpeed:'单次速度', lsDouble:'双倍概率',
    // 悬停说明：分行结构与来源分解对齐 Chen19970809/MWI_Trial_Calculator；
    // 来源列表只列「有可能影响该指标」的来源（见 srcAllowed），不可能影响的不出现，避免 0% 噪声。
    lsLevelTip:'基础等级 {base}（成员技能等级）\n+ 公会建筑等级加成 {building}\n= 有效等级 {eff}',
    lsLevelAboveTarget:'等级高于目标', lsLevelBelowTarget:'等级低于目标',
    lsSuccessTip:'等级差 = 有效等级 {effLv} − 目标等级 {targetLv} = {delta}（{cmp}，每级 {adjPct}%）\n等级成功率加成 = {delta} × {adjPct}% = {levelAdj}%\n基础成功率 = {basePct}%\n强化成功率加成 = {successBonus}%（{srcList}）\n最终成功率 = {basePct}% × (1 + {levelAdj}% + {successBonus}%) = {rawPct}% → 限制后 {pct}%',
    lsSuccessTipPlain:'等级差 = 有效等级 {effLv} − 目标等级 {targetLv} = {delta}（{cmp}，每级 {adjPct}%）\n等级成功率加成 = {delta} × {adjPct}% = {levelAdj}%\n基础成功率 = {basePct}%\n最终成功率 = {basePct}% × (1 + {levelAdj}%) = {rawPct}% → 限制后 {pct}%',
    srcEquip:'装备', srcAchievement:'成就', srcHouse:'房屋', srcGlobal:'全局', srcBuilding:'建筑',
    srcShrineForce:'神龛·力量', srcShrineTempo:'神龛·节奏',
    lsWorkTip:'有效等级 {effLv} × (1 + 效率加成 {efficiencyBonus}%)\n= {effLv} × {effMult} = {raw}\n向下取整 = {workP}\n效率加成来源：{srcList}',
    lsSpeedTip:'单次速度 = 基础时间 {baseSec} 秒 ÷ (1 + 速度加成 {speedBonus}%)\n= {baseSec} ÷ {speedMult} = {actionSeconds} 秒\n速度加成来源：{srcList}',
    lsDoubleTip:'双倍概率 = {gatheringBonus}%（{srcList}）\n限制在 0% ~ 100% 之间 = {pct}%',
    lsNoLevel:'该技能尚未填写等级',
    lsTargetLabel:'目标等级', lsTargetTip:'成功率按该目标等级计算（10 级为最小调整单位），只影响本页展示，不改变试炼推演',
    lsLevelFormula:'有效等级 = 基础等级 + 公会建筑等级加成',
    lsSuccessFormula:'成功率 = 80% 基础 ×（1 + 等级差调整），限制在 5%~100%；成功率加成只对「强化」技能生效',
    lsWorkFormula:'工作能力 = ⌊有效等级 ×（1 + 效率加成）⌋',
    lsSpeedFormula:'单次速度 = 基础 10 秒 ÷（1 + 速度加成）',
    lsDoubleFormula:'双倍概率 = 采集 / 美食加成合计（上限 100%），触发时该次产出翻倍',
    detailSkillTip:'专业等级属于「个人持久化数据」：逐成员填写，随共享数据一起上传。',
    detailEquipTip:'装备分三区：生活装备（只加生活技能加成）、生活 · 战斗两用、战斗装备 / 生活工具。点方格设置强化等级与 ★ 精炼。',
    lifeEquipSec:'生活装备',
    lifeEquipTip:'只加生活技能加成、没有战斗加成。同一槽位里有多个互不替代的物品，勾选你拥有的即可；推演时每个试炼技能自动取该槽位里收益最高的一件。点方格设置强化等级与 ★ 精炼。',
    lifeSingleRow:'单件',
    hybridEquipSec:'生活 · 战斗两用',
    hybridEquipTip:'项链 / 耳环 / 戒指 / 袋子：同一槽位既可选生活件也可选战斗件，而你只能穿一件，点方格打开选择器二选一。袋子对试炼没有任何加成。',
    lifeToolsSec:'生活工具',
    lifeToolsTip:'生活工具存在上下位替代，只需记录当前使用的那一件。',
    combatEquipSec:'战斗装备',
    combatEquipTip:'一槽一件，与生活装备互不争抢。副手 / 头部 / 身体 / 手部 / 腿部 / 脚部 / 背部 的生活件在上方「生活装备」区勾选，这里的选择器已把它们排除。',
    lifeSlotLabels:{ '身体':'上衣', '腿部':'下装', '背部':'披风', '头部':'头部', '手部':'手部', '脚部':'脚部', '副手':'副手' },
    refineToggle:'精炼',
    unownBtn:'取消拥有',
    enhDone:'完成',
    achievementsTip:'成就档位是「个人持久化数据」：逐成员勾选「该档全部成就已完成」，随共享数据一起上传。共 6 档：初学者 采集数量+2%、新手 经验+2%、熟练者 效率+2%、老手 稀有发现+2%、精英 伤害+2%、冠军 强化成功率+0.2%。影响生活试炼推演的是 初学者/熟练者/冠军；精英为战斗增益（为后续战斗试炼预留）。数值取自游戏 achievementTierDetailMap。',
    guildHallTip:'增加公会成员上限', buildersHallTip:'提高公会点数获取', treasuryTip:'提高公会代币奖励',
    archivesTip:'提高公会经验获取', skillingCampTip:'参加生活试炼人数 +2/级（人数上限 = 20 + 等级×2）', combatCampTip:'参加战斗试炼人数 +2/级（暂未模拟战斗试炼）',
    buffGathering:'采集数量', buffGatheringTip:'仅对采集类技能（挤奶/采摘/伐木）的双倍产出概率生效；0=无，1~20 级，加成 = 19.5 + 等级×0.5（%）。',
    buffProduction:'生产效率', buffProductionTip:'仅对生产类技能（奶酪锻造/制作/缝纫/烹饪/冲泡/炼金）的效率生效；0=无，1~20 级，加成 = 19.5 + 等级×0.5（%）。',
    buffEnhancingSpeed:'强化速度', buffEnhancingSpeedTip:'仅对强化技能的动作速度生效；0=无，1~20 级，加成 = 19.5 + 等级×0.5（%）。',
    levelUnit:'级',
    skillLabels:['挤奶','采摘','伐木','奶酪锻造','制作','缝纫','烹饪','冲泡','炼金','强化'],
    equipLabels:['主手','副手','头部','身体','手部','腿部','脚部','项链','耳环','戒指','袋子','背部','挤奶工具','采摘工具','伐木工具','奶酪锻造工具','制作工具','缝纫工具','烹饪工具','冲泡工具','炼金工具','强化工具'],
    bmBtn:'导入我的数据', bmTitle:'一键导入我的游戏数据',
    bmSafeTitle:'安全说明',
    bmSafe:'这个书签只读取游戏页面内存里的角色数据（角色名、当前穿戴、背包装备、技能等级），不会发送任何网络请求、不含任何自动化操作，也不会修改游戏里的任何东西。请放心使用。',
    bmStep1:'① 把下面的链接拖到书签栏：',
    bmShortcut:'看不到书签栏？按 {key} 显示',
    bmStep2:'② 在游戏角色页（网址含 game?characterId=）点一下这个书签，数据会自动导入。',
    bmDrag:'📌 拖我到书签栏', bmDragDown:'导入我的数据', bmGen:'生成书签', bmCopy:'复制书签', bmCopied:'已复制，请到书签栏新建书签并粘贴为网址',
    bmFaqTitle:'常见问题',
    bmFaqMobileQ:'手机浏览器能用吗？', bmFaqMobileA:'不支持。书签脚本需要电脑浏览器（Chrome / Edge 等），手机浏览器无法使用。',
    bmFaqDataQ:'点书签提示读不到数据？', bmFaqDataA:'确认已登录游戏，且停留在角色游戏页（网址含 game?characterId=），然后重试。',
    bmPaste:'从剪贴板导入', bmImportFail:'书签数据导入失败',
  },
  en: {
    title:'MWI Trial Calculator', trialConfig:'Trial Config', memberData:'Member Data',
    addMember:'Add Member', share:'Share', importData:'Import', exportData:'Export',
    exportScriptTitle:'Download userscript: collect guild roster / trial loadouts in separate steps, export each JSON and import both to merge',
    exportEmpty:'No member data to export',
    exportSuccess:'Exported',
    importFormatUnknown:'Unrecognized JSON: expected a calculator backup, a members profile array, or one of the 3 trial exports (profile gear / skilling loadouts / combat loadouts)',
    calculate:'Calculate', assignCol:'Assign', nameCol:'Name', maxMembers:'Max',
    combatTrial:'Combat Trial', combatSlotsAuto:'Set by Combat Encampment',
    combatSlotsFromCamp:'Combat Encampment Lv{level}: {base} + {level}×{per} = {cap}',
    combatPower:'Power', combatTeamPower:'Team power', combatRole:'Class', combatPosition:'Positioning',
    combatLevel:'Combat level',
    combatMemberSection:'Combat Trial', combatTank:'T', combatDps:'D', combatSupport:'S',
    combatCoverage:'Tanks {t} / Damage {d} / Support {s}',
    combatPosStat:'Positioning', combatPosDps:'Damage', combatPosSupport:'Support', combatPosTank:'Tank', combatPosNone:'Unselected',
    combatCounter:'Favored {good} · Countered {bad}',
    combatEncPickerTip:'Click to change the encounter',
    combatNoSim:'Static power score; combat simulation and combat guild points are not included',
    combatLifeCol:'Life', combatBattleCol:'Combat', combatAssignTip:'Left: skilling trial. Right: combat trial.',
    mlMember:'Member', mlLevel:'Life Lv', mlWorkload:'Workload',
    mlWorkloadTip:'Score this member contributes over the trial, summed as expected points per second × time spent in each stage while the team progresses.',
    topSkillCol:'Life Skills', topSkillTip:'The 3 highest life-skill levels of this member (level 0 is hidden): skill icon + level + the tool currently used for that skill; an empty box means no tool. Hover for the name and enhancement level.',
    mainHandCol:'Main Hand', mainHandTip:'Main-hand combat weapon; hover for its name and enhancement level.',
    combatSpecCol:'Combat Spec', combatSpecTip:'Combat skill icon (defense / melee / ranged / magic, matching the main hand) + combat level + main-hand weapon + positioning. Class and positioning are assigned from the main hand on import; positioning is editable.',
    noToolEquipped:'No tool selected', noMainHand:'No main-hand weapon',
    trialSlotsAuto:'set by Skilling Encampment', trialSlotsFromCamp:'Skilling Encampment Lv{level}: {base} + {level}×{per} = {cap}',
    noAssign:'(None)', noMembers:'No member data. Add members or import JSON.',
    totalFinalLv:'Total Final Lv', totalPasses:'Total Passes', totalTokens:'Total Tokens', assigned:'Assigned', unassigned:'Unassigned',
    guildPoints:'Guild Points Earned',
    guildPointsTip:'Total base points {base} × (1 + Builder\'s Hall Lv{builderLv} × 2% = +{builderPct}%) = {points}\nGuild Points belong to the guild and fund buildings / shrines.\nOnly the 4 skilling trials are simulated here; the 2 weekly combat trials (400 for the first tier, 200 per extra tier) are assigned but their combat and rewards are not included.',
    totalTokensTip:'Total Tokens = payout for each eligible member: 0.5 × total base points {base} × (1 + Treasury Lv{treasuryLv} × 2% = +{treasuryPct}%) = {member}\nMembers signed up for at least one trial get a further +50% = {bonus}, for a total of {total}\nThe "Tokens" on each trial card is that trial\'s base points (skilling: 200 for the first tier, 100 per extra tier; an unfinished tier pays up to half).',
    trialPointsTip:'Same as in-game display: base points (200 for the first tier, 100 per extra tier, unfinished tier pays up to half) × (1 + Builder\'s Hall bonus).',
    trialTokensTip:'Base Guild Points from this trial (skilling: 200 for the first tier, 100 per extra tier; an unfinished tier pays up to half). Summary "Total Tokens" = 0.5 × sum of all trials\' base points × (1 + Treasury bonus).',
    unassignedTitle:'Unassigned members',
    unassignedLife:'Skilling unassigned', unassignedCombat:'Combat unassigned', unassignedBoth:'Unassigned in both',
    deleteBtn:'Del', selectEquip:'Select Equipment', searchEquip:'Search equipment...',
    enhanceLevel:'Enhancement Level', clear:'Clear', cancel:'Cancel', confirm:'Confirm',
    noEquip:'No equipment selected', passes:'passes', people:'people', offlineMode:'Offline',
    connected:'Connected', guildName:'Guild Name',
    masterKey:'jsonbin.io Master Key (for guild leader)',
    shareHint:'After the leader creates a shared space, share the link with members. Members can view/update data without registration.',
    binWriteDenied:'Online sync failed (403). Possible causes: invalid Master Key, too many requests, or a blocked network. Data is saved locally but was NOT written to the cloud. Check/update the Master Key in Share settings and click Retry Sync.',
    binWriteTooLarge:'Online sync failed: jsonbin free tier caps a record at 100KB and this payload is over the limit. This page already trims loadouts and redundant fields; if it still fails, remove some member data or upgrade jsonbin Pro. Data is saved locally.',
    binWriteFailed:'Online sync failed (HTTP {status}{detail}). Data is saved locally.',
    binReadOnly:'Read-only (no Master Key configured)',
    saveKeyBtn:'Save Key', retrySyncBtn:'Retry Sync', keySaved:'Master Key saved',
    syncOk:'Synced to cloud', syncFail:'Sync failed',
    currentUrl:'Current Share URL', createShare:'Create Share', closeBtn:'Close',
    shareCreated:'Share space created! Copy the link to share with guild members.', linkCopied:'Link copied',
    fillAll:'Please fill in all fields',
    createFailed:'Creation failed, please check Master Key', addMembersFirst:'Please add member data first',
    importSuccess:'Imported successfully', importFailed:'No valid data found',
    importRepTitle:'Import complete',
    importRepUpdated:'Updated',
    importRepAdded:'Added',
    importRepKept:'Kept',
    importRepNone:'(none)',
    importDelConfirm:'Delete?',
    teamWork:'Team Work', nextClearNeeds:'Next clear needs', pts:'pts', perSec:'pts/s',
    reach:'Reach', tokens:'Points', currentLevelNeeds:'Current level needs', cumulativePts:'Cumulative score',
    finalRatio:'Final ratio', targetLevel:'Clear Target', cumulativeTime:'Total', singlePassTime:'This pass',
    stageLevel:'Stage',
    trial:'Skilling Trial', language:'中/EN', themeTip:'Toggle dark / light theme',
    globalBuffs:'Global Buffs',
    globalBuffsTip:'Enter your server/account community-hall global buff level: 0 = none, 1~20 = active. Bonus = 19.5 + level×0.5 (%), stored locally only.',
    guildBuildings:'Guild Buildings', guildBuildingsTip:'Aligned with the 23 in-game buildings (max 20), active only during your own guild trials. Life/combat buildings give the matching skill +2 effective levels; utility buildings do not affect trial tiers. Building levels are guild-wide and are uploaded with the shared data.',
    guildShrinePerMember:'Shrines (personal)', guildShrinePerMemberTip:'Shrines are per-member persistent data: fill them per member, they upload with the shared data. Each shrine has a Skilling and a Combat variant: the skilling buffs count toward the skilling-trial metrics (Force efficiency +0.5%/lv, Tempo action speed +0.5%/lv, Spirit essence find +2%/lv, Rarity rare find +1%/lv, Scholar wisdom +0.5%/lv); the combat buffs (Force damage +0.3%/lv, Tempo attack/cast speed +0.4%/lv, Spirit max HP/MP +1%/lv, ...) are reserved for future combat trials and are not simulated yet.',
    shrineKindSkilling:'Skilling', shrineKindCombat:'Combat',
    shrineCombatOnly:'combat trials only (not simulated yet)',
    houseRoomsCol:'House', houseRoomsTip:'House rooms are per-member persistent data: fill the level per member, they upload with the shared data. Skilling rooms (Dairy Barn/Garden/Log Shed etc., efficiency +1.5%/lv; Observatory action speed +1%/lv and enhance success +0.05%/lv) count toward the skilling-trial metrics; combat rooms (Dojo/Armory/Gym etc.) are reserved for future combat trials. Values come from the game\'s houseRoomDetailMap.',
    houseRoomsSkilling:'Skilling', houseRoomsCombat:'Combat',
    guildBuildingsUtility:'Utility', guildBuildingsLife:'Life Buildings', guildBuildingsCombat:'Combat Buildings',
    guildBuildingsShared:'Guild-wide · uploaded when shared',
    shrineAffectsTrial:'affects trial tiers', shrineNotAffectsTrial:'does not affect trial tiers',
    shrineCol:'Shrine',
    achievementsCol:'Achievements',
    memberDetail:'Member Details', detailBtn:'Details',
    memberDetailTip:'All per-member personal data — skill levels, equipment, house rooms, shrines and achievements — is edited in the detail dialog (click Details on the row) and uploads with the shared data. Items that do not affect trials are dimmed.',
    detailSkillSec:'Skill Levels', detailEquipSec:'Equipment', detailShrineSec:'Shrines', detailAchSec:'Achievements', detailHouseSec:'House rooms',
    detailSkillLifeRow:'Skilling', detailSkillCombatRow:'Combat',
    detailShrineSkillingRow:'Skilling', detailShrineCombatRow:'Combat',
    detailTabProfile:'Profile', detailTabStats:'Life Stats',
    lsSkill:'Skill', lsLevel:'Level', lsSuccess:'Success', lsWork:'Work Power', lsSpeed:'Action Time', lsDouble:'Double Chance',
    lsLevelTip:'Base level {base} (member skill level)\n+ Guild building level bonus {building}\n= Effective level {eff}',
    lsLevelAboveTarget:'level above target', lsLevelBelowTarget:'level below target',
    lsSuccessTip:'Level delta = effective level {effLv} − target level {targetLv} = {delta} ({cmp}, {adjPct}% per level)\nLevel success bonus = {delta} × {adjPct}% = {levelAdj}%\nBase success rate = {basePct}%\nEnhancing success bonus = {successBonus}% ({srcList})\nFinal success rate = {basePct}% × (1 + {levelAdj}% + {successBonus}%) = {rawPct}% → capped {pct}%',
    lsSuccessTipPlain:'Level delta = effective level {effLv} − target level {targetLv} = {delta} ({cmp}, {adjPct}% per level)\nLevel success bonus = {delta} × {adjPct}% = {levelAdj}%\nBase success rate = {basePct}%\nFinal success rate = {basePct}% × (1 + {levelAdj}%) = {rawPct}% → capped {pct}%',
    srcEquip:'equipment', srcAchievement:'achievement', srcHouse:'house', srcGlobal:'global', srcBuilding:'building',
    srcShrineForce:'shrine·Force', srcShrineTempo:'shrine·Tempo',
    lsWorkTip:'Effective level {effLv} × (1 + efficiency bonus {efficiencyBonus}%)\n= {effLv} × {effMult} = {raw}\nfloor = {workP}\nEfficiency sources: {srcList}',
    lsSpeedTip:'Action time = base {baseSec}s ÷ (1 + speed bonus {speedBonus}%)\n= {baseSec} ÷ {speedMult} = {actionSeconds}s\nSpeed sources: {srcList}',
    lsDoubleTip:'Double chance = {gatheringBonus}% ({srcList})\nClamped to 0% ~ 100% = {pct}%',
    lsNoLevel:'No level entered for this skill',
    lsTargetLabel:'Target level', lsTargetTip:'Success rates are computed against this target level (steps of 10); display only, the trial simulation is not affected',
    lsLevelFormula:'Effective level = base + guild building level bonus',
    lsSuccessFormula:'Success = 80% base × (1 + level difference), clamped to 5%–100%; success bonuses only apply to the enhancing skill',
    lsWorkFormula:'Work power = ⌊effective level × (1 + efficiency bonus)⌋',
    lsSpeedFormula:'Action time = 10s base ÷ (1 + speed bonus)',
    lsDoubleFormula:'Double chance = gathering / gourmet bonus (max 100%); the action then yields twice the items',
    detailSkillTip:'Skill levels are per-member persistent data: fill them per member; they upload with the shared data.',
    detailEquipTip:'Three areas: Life gear (skilling bonuses only), Life / Combat hybrid, and Combat gear / Life tools. Click a cell to set the enhancement level and ★ refinement.',
    lifeEquipSec:'Life gear',
    lifeEquipTip:'Skilling bonuses only, no combat bonus. A slot may hold several non-interchangeable items — tick what you own; each trial skill auto-picks the best owned one. Click a cell to set the enhancement level and ★ refinement.',
    lifeSingleRow:'Single',
    hybridEquipSec:'Life / Combat hybrid',
    hybridEquipTip:'Necklace / earrings / ring / pouch: one slot that can hold either kind, and you wear only one — click a cell to pick. Pouches give no trial bonus at all.',
    lifeToolsSec:'Life tools',
    lifeToolsTip:'Life tools have strict upgrades, so only the one currently in use needs recording.',
    combatEquipSec:'Combat gear',
    combatEquipTip:'One item per slot, never competing with life gear. Life items for the off hand / head / body / hands / legs / feet / back slots are ticked in Life gear above and are excluded from this picker.',
    lifeSlotLabels:{ '身体':'Top', '腿部':'Bottom', '背部':'Cape', '头部':'Head', '手部':'Hands', '脚部':'Feet', '副手':'Off Hand' },
    refineToggle:'Refined',
    unownBtn:'Remove',
    enhDone:'Done',
    achievementsTip:'Achievement tiers are per-member persistent data: tick "all achievements in this tier completed" per member; they upload with the shared data. There are 6 tiers: Beginner gathering +2%, Novice XP +2%, Adept efficiency +2%, Veteran rare find +2%, Elite damage +2%, Champion enhance success +0.2%. Beginner/Adept/Champion affect the skilling-trial metrics; Elite is a combat buff (reserved for future combat trials). Values come from the game\'s achievementTierDetailMap.',
    guildHallTip:'Raises max members', buildersHallTip:'Boosts Guild Points', treasuryTip:'Boosts Guild Tokens',
    archivesTip:'Boosts Guild Experience', skillingCampTip:'Skilling trial slots +2/lv (cap = 20 + level×2)', combatCampTip:'Combat trial slots +2/lv (combat trials not simulated yet)',
    buffGathering:'Gathering Qty', buffGatheringTip:'Applies only to gathering skills (Milking/Foraging/Woodcutting) as double-drop chance. 0=none, 1~20, bonus = 19.5 + level×0.5 (%).',
    buffProduction:'Production Eff', buffProductionTip:'Applies only to production skills (Cheesesmithing/Crafting/Tailoring/Cooking/Brewing/Alchemy) as efficiency. 0=none, 1~20, bonus = 19.5 + level×0.5 (%).',
    buffEnhancingSpeed:'Enhancing Spd', buffEnhancingSpeedTip:'Applies only to the Enhancing skill as action speed. 0=none, 1~20, bonus = 19.5 + level×0.5 (%).',
    levelUnit:'lv',
    skillLabels:['Milking','Foraging','Woodcutting','Cheesesmithing','Crafting','Tailoring','Cooking','Brewing','Alchemy','Enhancing'],
    equipLabels:['Main Hand','Off Hand','Head','Body','Hands','Legs','Feet','Necklace','Earring','Ring','Pouch','Back','Milking Tool','Foraging Tool','Woodcutting Tool','Cheesesmithing Tool','Crafting Tool','Tailoring Tool','Cooking Tool','Brewing Tool','Alchemy Tool','Enhancing Tool'],
    bmBtn:'Import my data', bmTitle:'Import my game data in one click',
    bmSafeTitle:'Safety',
    bmSafe:'This bookmark only reads your character data from the game page memory (name, equipped gear, inventory, skill levels). It sends no network requests, performs no automated actions, and changes nothing in the game. Safe to use.',
    bmStep1:'① Drag this link to your bookmarks bar:',
    bmShortcut:'Can\'t see the bookmarks bar? Press {key}',
    bmStep2:'② Click the bookmark on your character page (URL contains game?characterId=) to import.',
    bmDrag:'📌 Drag me to bookmarks', bmDragDown:'Import my data', bmGen:'Generate bookmark', bmCopy:'Copy bookmark', bmCopied:'Copied — create a bookmark and paste this as its URL',
    bmFaqTitle:'FAQ',
    bmFaqMobileQ:'Does it work on mobile?', bmFaqMobileA:'No. Bookmarklets require a desktop browser (Chrome / Edge, etc.); mobile browsers cannot use them.',
    bmFaqDataQ:'It says it cannot read data?', bmFaqDataA:'Make sure you are logged in and on the character page (URL contains game?characterId=), then try again.',
    bmPaste:'Import from clipboard', bmImportFail:'Bookmark data import failed',
  }
};
function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || key; }
// 文案占位符填充：tplFill('已导入 {n} 人', { n:3 }) —— 找不到的键原样保留 {key}
function tplFill(s, vars) {
  return String(s).replace(/\{(\w+)\}/g, function(m, k){ return (vars && vars[k] != null) ? vars[k] : m; });
}
function skillLabel(idx) { return I18N[state.lang].skillLabels[idx]; }
function equipLabel(idx) { return I18N[state.lang].equipLabels[idx]; }
// 生活装备「拥有制」槽位的显示名（上衣 / 下装 / 披风）
function lifeSlotLabel(slot) {
  const map = (I18N[state.lang] && I18N[state.lang].lifeSlotLabels) || {};
  return map[slot] || equipLabel(EQUIP_TYPES.indexOf(slot)) || slot;
}

// === Constants ===
const SKILL_KEYS = ['milking','foraging','woodcutting','cheesesmithing','crafting','tailoring','cooking','brewing','alchemy','enhancing'];
const EQUIP_TYPES = ['主手','副手','头部','身体','手部','腿部','脚部','项链','耳环','戒指','袋子','背部','挤奶工具','采摘工具','伐木工具','奶酪锻造工具','制作工具','缝纫工具','烹饪工具','冲泡工具','炼金工具','强化工具'];
const TOOL_SKILL_MAP = {'挤奶工具':'milking','采摘工具':'foraging','伐木工具':'woodcutting','奶酪锻造工具':'cheesesmithing','制作工具':'crafting','缝纫工具':'tailoring','烹饪工具':'cooking','冲泡工具':'brewing','炼金工具':'alchemy','强化工具':'enhancing'};
// 反查：技能 id → 对应生活工具槽位（主表「生活专业」列要顺着专业找工具）
const SKILL_TOOL_SLOT = (function(){ const m = {}; for (const s in TOOL_SKILL_MAP) m[TOOL_SKILL_MAP[s]] = s; return m; })();
// 装备分三区：「生活装备」（纯生活件，勾选制）、「生活 · 战斗两用」（一槽一件，配装制）、
// 「战斗装备 + 生活工具」（一槽一件，配装制）。后两区都走同一个 openEquipPicker 选择器。
const TOOL_SLOTS = EQUIP_TYPES.filter(function(s){ return s.indexOf('工具') >= 0; });
const EQUIP_MAX_ENHANCE = 20;
const ITEM_LOCATION_TO_SLOT = {'/item_locations/main_hand':'主手','/item_locations/two_hand':'主手','/item_locations/off_hand':'副手','/item_locations/head':'头部','/item_locations/body':'身体','/item_locations/hands':'手部','/item_locations/legs':'腿部','/item_locations/feet':'脚部','/item_locations/neck':'项链','/item_locations/earrings':'耳环','/item_locations/ring':'戒指','/item_locations/pouch':'袋子','/item_locations/back':'背部','/item_locations/milking_tool':'挤奶工具','/item_locations/foraging_tool':'采摘工具','/item_locations/woodcutting_tool':'伐木工具','/item_locations/cheesesmithing_tool':'奶酪锻造工具','/item_locations/crafting_tool':'制作工具','/item_locations/tailoring_tool':'缝纫工具','/item_locations/cooking_tool':'烹饪工具','/item_locations/brewing_tool':'冲泡工具','/item_locations/alchemy_tool':'炼金工具','/item_locations/enhancing_tool':'强化工具'};
const GATHERING_SKILL_IDS = new Set(['milking','foraging','woodcutting']);
const PRODUCTION_SKILL_IDS = new Set(['cheesesmithing','crafting','tailoring','cooking','brewing','alchemy']);
// 全局 BUFF（参考 Enhancelator main.js 的 enhancing_buff）：0 = 无 buff；1~20 级启用。
// 加成% = 19.5 + 等级×0.5（与 MWI 社区大厅 buff 一致）；转小数乘数时 /100。
const GLOBAL_BUFF_BASE = 19.5;
const GLOBAL_BUFF_PER_LEVEL = 0.5;
function globalBuffPct(lv) {
  lv = Number(lv) || 0;
  return lv > 0 ? (GLOBAL_BUFF_BASE + GLOBAL_BUFF_PER_LEVEL * lv) : 0;
}
// __GAME_DATA_PLACEHOLDER__

// === 算法常量 ===
const TRIAL_DURATION = 3600, START_LV = 100, LV_PER_PASS = 10, COUNT_INFLATION = 0.01;
const BASE_ACTION_SEC = 10, SUCCESS_BASE = 0.80, SUCCESS_BELOW = 0.01, SUCCESS_ABOVE = 0.005, SUCCESS_MIN = 0.05;
const BASE_TOTAL_PT = 40000, PT_GROWTH = 4000, MAX_PASS_GUARD = 10000, NUM_TRIALS = 4;
// 公会建筑加成：建造者殿堂 → 公会点数 +2%/级；金库 → 公会代币 +2%/级。
// （用户确认建造者殿堂就是 +2%/级；此前拟合出的 1.75%/级是因为速率端漏乘了全局加成、
//  把缺口错摊到殿堂系数上。金库 +2%/级由 5142 代币回推 1+1×0.02=1.02 精确吻合。）
const GUILD_POINTS_BONUS_PER_LEVEL = 0.02, GUILD_TOKEN_BONUS_PER_LEVEL = 0.02;

// __EQUIP_ICONS_PLACEHOLDER__

// __LIFE_EQUIP_PLACEHOLDER__

// 战斗装备（配装制 · 一槽一件）= 全部装备槽 − 生活工具 − 两用槽（项链/耳环/戒指/袋子 有自己的分区）。
// 顺序按需求写死：主手 / 副手 / 头部 / 身体 / 腿部 / 手部 / 脚部 / 背部（腿部与手部相对 EQUIP_TYPES 互换）。
const COMBAT_EQUIP_SLOTS = ['主手','副手','头部','身体','腿部','手部','脚部','背部'];

// === 战斗试炼（静态战力分配，不模拟战斗过程）===
// 每周 2 场，每场对上 5 种遭遇之一。遭遇与职业克制表来自
// data/公会试炼历史安排数据表格/ 各周 xlsx 的「boss | 克制 | 被克制」区：
//   bad  = 该遭遇克制的职业（派去吃亏，评分折减）
//   good = 克制该遭遇的职业（派去占优，评分加成）
// 这是启发式权重，不是游戏硬规则；历史表里刺猬一行与当周实际安排略有出入，按原表保留。
const NUM_COMBAT_TRIALS = 2;
const COMBAT_ENCOUNTERS = [
  { key:'badger',    zh:'獾',     en:'Badger',    bad:['crossbow','bow','gun'],      good:['water','fire','natural'] },
  { key:'chameleon', zh:'变色龙', en:'Chameleon', bad:['water','fire','natural'],   good:['sword','hammer','shield'] },
  { key:'jellyfish', zh:'水母',   en:'Jellyfish', bad:['sword','hammer','shield'],  good:['crossbow','bow','gun'] },
  { key:'hedgehog',  zh:'刺猬',   en:'Hedgehog',  bad:['water','natural','hammer'], good:['fire','gun'] },
  { key:'swarm',     zh:'虫群',   en:'Swarm',     bad:['gun'],                     good:['crossbow','bow','water','fire','natural','sword','hammer','shield'] }
];
// 职业（对应历史表格 Occupation 列）与默认定位。自然法师默认输出，可手动切成辅助治疗。
const COMBAT_ROLES = [
  { key:'crossbow', zh:'弩',   en:'Crossbow',   pos:'dps' },
  { key:'bow',      zh:'弓',   en:'Bow',        pos:'support' },
  { key:'water',    zh:'水法', en:'Water Mage', pos:'dps' },
  { key:'fire',     zh:'火法', en:'Fire Mage',  pos:'dps' },
  { key:'hammer',   zh:'锤',   en:'Hammer',     pos:'dps' },
  { key:'gun',      zh:'枪',   en:'Spear',      pos:'dps' },
  { key:'sword',    zh:'剑',   en:'Sword',      pos:'dps' },
  { key:'shield',   zh:'盾',   en:'Shield',     pos:'tank' },
  { key:'nanny',    zh:'奶',   en:'Healer',     pos:'support' },
  { key:'natural',  zh:'自然', en:'Nature',     pos:'dps' },
  { key:'unknown',  zh:'未知', en:'Unknown',    pos:'dps' }
];
// 定位（游戏报名界面的 4 个选项：伤害输出 / 辅助 / 坦克 / 未选择）。
// 自动推断只产出前 3 种，「未选择」只能手动指定（公会公告里远程职业会选它）。
const COMBAT_POSITIONS = [
  { key:'tank',    zh:'坦克',     en:'Tank' },
  { key:'dps',     zh:'伤害输出', en:'Damage' },
  { key:'support', zh:'辅助',     en:'Support' },
  { key:'none',    zh:'未选择',   en:'Unselected' }
];
// 战斗技能等级：游戏 profile.characterSkills 里的 7 项（/skills/<key>）。
// 战斗等级由它们按游戏公式推导，见 combatLevelOf()。
const COMBAT_SKILL_KEYS = ['stamina','intelligence','attack','defense','melee','ranged','magic'];
const COMBAT_SKILL_LABELS = {
  stamina:{zh:'耐力',en:'Stamina'}, intelligence:{zh:'智力',en:'Intelligence'},
  attack:{zh:'攻击',en:'Attack'}, defense:{zh:'防御',en:'Defense'},
  melee:{zh:'近战',en:'Melee'}, ranged:{zh:'远程',en:'Ranged'}, magic:{zh:'魔法',en:'Magic'}
};
function combatSkillLabel(key) { const d = COMBAT_SKILL_LABELS[key]; return d ? (state.lang === 'en' ? d.en : d.zh) : key; }
function combatEncounter(key) { return COMBAT_ENCOUNTERS.find(e => e.key === key) || COMBAT_ENCOUNTERS[0]; }
function combatRoleDef(key) { return COMBAT_ROLES.find(r => r.key === key) || COMBAT_ROLES[COMBAT_ROLES.length-1]; }
function combatPositionDef(key) { return COMBAT_POSITIONS.find(p => p.key === key) || COMBAT_POSITIONS[1]; }
function combatLabel(def) { return state.lang === 'en' ? def.en : def.zh; }
function combatEncounterLabel(key) { return combatLabel(combatEncounter(key)); }
// 遭遇图标：构建期从游戏的 combat_monsters_sprite / misc_sprite 抽取，id = trial_<key>，viewBox 100×100
function combatIcon(key, w, h) {
  return '<svg viewBox="0 0 100 100" style="width:'+w+'px;height:'+h+'px"><use xlink:href="#trial_'+key+'"></use></svg>';
}
function combatRoleLabel(key) { return combatLabel(combatRoleDef(key)); }
function combatPositionLabel(key) { return combatLabel(combatPositionDef(key)); }
// 主手武器 → 战斗能力图标（skills_sprite 里的 defense / melee / ranged / magic）
function inferCombatStyle(person) {
  const mh = String((((person && person.equipment) || {})['主手'] || {}).iconId || '').toLowerCase();
  if (!mh) return null;
  const has = keys => keys.some(k => mh.indexOf(k) >= 0);
  if (has(['bulwark','greatshield','tower_shield','shield','aegis'])) return 'defense';
  if (has(['crossbow','bow'])) return 'ranged';
  if (has(['trident','staff','scepter','wand'])) return 'magic';
  return 'melee';
}
// 战斗等级（游戏公式）：0.1×(耐力+智力+攻击+防御+MAX(近战,远程,魔法))
//                     + 0.5×MAX(攻击,防御,近战,远程,魔法)
// 用 125 人 profile.characterSkills 校验过，结果与 profile.combatLevel 完全一致，因此不再需要「估算」。
// parseMemberFromProfile 总会写入 7 项 combatSkills（缺数据时全 0），全 0 不能套公式：
// 必须回退到 profile 自带的真实 combatLevel，否则整列会错误地显示 0。
// 界面只显示整数，统一在这里向下取整。
function combatLevelOf(person) {
  let level = 0;
  const s = person && person.combatSkills;
  if (Array.isArray(s) && s.length === COMBAT_SKILL_KEYS.length) {
    const v = COMBAT_SKILL_KEYS.map((_, i) => Math.max(0, Number(s[i]) || 0));
    if (v.some(x => x > 0)) {
      level = 0.1 * (v[0] + v[1] + v[2] + v[3] + Math.max(v[4], v[5], v[6]))
            + 0.5 * Math.max(v[2], v[3], v[4], v[5], v[6]);
    }
  }
  if (!(level > 0)) level = Math.max(0, Number(person && person.combatLevel) || 0);
  return Math.floor(level);
}

// === State ===
// 说明：神龛等级是「个人属性」，直接挂在每个成员身上（member.shrines），不再有全局输入。
//      公会建筑等级是「公会全局」，放在 state.guildBuildings，随共享数据一起上传。
let state = {
  lang: 'zh',
  theme: 'light',
  guild: '',
  members: [],
  trials: [{skill:0,max:20},{skill:1,max:20},{skill:2,max:20},{skill:3,max:20}],
  assignment: null,
  result: null,
  combatTrials: [{encounter:'badger',max:40},{encounter:'jellyfish',max:40}],
  combatAssignment: null,
  combatResult: null,
  binId: null,
  isShared: false,
  deletedIds: [],
  globalBuffs: { gathering: 0, production: 0, enhancingSpeed: 0 },
  guildBuildings: (typeof GUILD_BUILDING_ALL_KEYS !== 'undefined' ? GUILD_BUILDING_ALL_KEYS : GUILD_BUILDING_KEYS).reduce((o,k)=>(o[k]=0,o),{}),
  guildBuildingsTs: 0
};
let pickerState = { memberId:null, slot:null, iconId:null, enhance:0 };

// === Algorithm ===

function getEnhancementBonusPercent(enhLevel, slot) {
  const lv = Math.max(0, Math.floor(Number(enhLevel) || 0));
  const clamped = lv > ENH_BONUS_PERCENT_TABLE.length - 1
    ? ENH_BONUS_PERCENT_TABLE[ENH_BONUS_PERCENT_TABLE.length - 1]
    : ENH_BONUS_PERCENT_TABLE[lv];
  return ACCESSORY_ENH_SLOTS.has(String(slot)) ? clamped * 5 : clamped;
}

// 单件装备的原始加成（statKey → 数值）。与旧逻辑等价，只是把「逐件算」和「并入某技能」拆开：
// 1) 命中固定基础加成表 → 按真实装备身份精确算（0 级基础值 × 强化系数 × 物品倍率）
// 2) 未命中 → 先试生活工具 前缀_后缀 精确加成
// 3) 仍未命中 → 按槽位类型的近似公式（工具给单技能、防具给全技能微加成）
function itemStatTotals(slot, iconId, enhance) {
  const totals = {};
  const L = Number(enhance) || 0;
  const idStr = String(iconId || '');
  const effectiveName = idStr.endsWith('_refined') ? idStr.slice(0, -'_refined'.length) : idStr;
  const cfg = idStr ? EQUIPMENT_BASE_BONUSES['/items/' + effectiveName] : null;
  const isBack = (slot === '背部');
  // 精炼（★）倍率：官方 2025/8/20 调整 —— 精炼装备 +8%，背部（披风）装备 +16%；
  // 未精炼装备没有任何倍率加成（此前误把 ×1.16 也套在非精炼披风上）。
  const itemMult = idStr.endsWith('_refined') ? (isBack ? 1.16 : 1.08) : 1;
  if (cfg && cfg.base) {
    const enhPct = getEnhancementBonusPercent(L, slot);
    for (const [k, baseVal] of Object.entries(cfg.base)) {
      const v = Number(baseVal) * (1 + enhPct) * itemMult;
      if (!Number.isFinite(v) || v === 0) continue;
      totals[k] = (totals[k] || 0) + v;
    }
    return totals;
  }
  const toolRaw = idStr.replace('/items/', '');
  const toolRefined = toolRaw.endsWith('_refined');
  const toolName = toolRefined ? toolRaw.slice(0, -'_refined'.length) : toolRaw;
  const uidx = toolName.lastIndexOf('_');
  if (uidx > 0) {
    const prefix = toolName.slice(0, uidx);
    const suffix = toolName.slice(uidx + 1);
    const basePct = suffix === 'enhancer' ? (ENHANCER_PREFIX_BONUS[prefix]||0) : (TOOL_PREFIX_BONUS[prefix]||0);
    const statKey = TOOL_SUFFIX_SKILL[suffix];
    if (basePct && statKey) {
      const enhPct = getEnhancementBonusPercent(L, slot);
      totals[statKey] = (totals[statKey] || 0) + basePct * (1 + enhPct) * itemMult;
      return totals;
    }
  }
  const skill = TOOL_SKILL_MAP[slot];
  if (skill) {
    totals[skill+'Speed'] = L*0.025;
    totals[skill+'Efficiency'] = L*0.015;
    totals[skill+'Success'] = L*0.005;
    totals[skill+'Gathering'] = L*0.01;
    totals[skill+'Level'] = L*0.5;
  } else {
    // 袋子（pouch）在游戏里只提供食物 / 饮料槽位与生命 / 法力上限，对生活技能没有任何加成 —— 直接返回空。
    if (slot === '袋子') return totals;
    totals['skillingSpeed'] = L*0.002;
    totals['skillingEfficiency'] = L*0.001;
    totals['skillingLevel'] = L*0.1;
  }
  return totals;
}

// 把单件装备的加成并入「某一个技能」的加成结构（等价于旧 applyEquipStatTotals 里对该技能的那部分）
function foldStatTotalsForSkill(out, totals, skillId) {
  for (const k in totals) {
    const v = totals[k];
    if (!Number.isFinite(v) || v === 0) continue;
    if (k === 'skillingSpeed') { out.speedBonus += v; continue; }
    if (k === 'skillingEfficiency') { out.efficiencyBonus += v; continue; }
    if (k === 'skillingLevel') { out.skillLevelBonus += v; continue; }
    if (k === 'gatheringQuantity') { if (GATHERING_SKILL_IDS.has(skillId)) out.gatheringBonus += v; continue; }
    if (k.indexOf(skillId) !== 0) continue;   // {skillId}Speed / Efficiency / Success / Level / Gathering
    const suffix = k.slice(skillId.length);
    if (suffix === 'Speed') out.speedBonus += v;
    else if (suffix === 'Efficiency') out.efficiencyBonus += v;
    else if (suffix === 'Success') out.successBonus += v;
    else if (suffix === 'Level') out.skillLevelBonus += v;
    else if (suffix === 'Gathering') out.gatheringBonus += v;
  }
}
function foldItemForSkill(out, slot, iconId, enhance, skillId) {
  foldStatTotalsForSkill(out, itemStatTotals(slot, iconId, enhance), skillId);
}
// 技能加成对象的 5 个字段（顺序固定，用于逐来源累加与展示）
const SKILL_BONUS_KEYS = ['speedBonus','efficiencyBonus','successBonus','gatheringBonus','skillLevelBonus'];
function emptySkillBonus() { return {speedBonus:0,efficiencyBonus:0,successBonus:0,gatheringBonus:0,skillLevelBonus:0}; }
function cloneSkillBonus(b) { return {speedBonus:b.speedBonus,efficiencyBonus:b.efficiencyBonus,successBonus:b.successBonus,gatheringBonus:b.gatheringBonus,skillLevelBonus:b.skillLevelBonus}; }

// 装备择优用的标量：按该技能的实际产出速度比较（与推演同口径：等级 × 效率 × 采集 / 动作时间 × 成功率）
function equipChoiceScore(b, baseLevel) {
  const effLevel = Math.max(0, baseLevel + (b.skillLevelBonus||0));
  const actionSeconds = BASE_ACTION_SEC / Math.max(0.05, 1+(b.speedBonus||0));
  if (!(actionSeconds > 0)) return 0;
  const workP = Math.max(0, Math.floor(effLevel * (1+(b.efficiencyBonus||0))));
  const dblP = Math.max(0, Math.min(1, b.gatheringBonus||0));
  return (workP*(1+dblP))/actionSeconds * successRate(effLevel, START_LV, b.successBonus||0);
}

// === 装备「拥有制」槽位 ===
// OWNED_SLOTS 里的每个槽位都以「拥有集合」记录：person.ownedEquip[slot][iconId] = 强化等级。
// iconId 可以是家族的基础款，也可以是基础款 + '_refined'（★ 精炼款）；同一家族两者互斥（只能穿一件）。
// 推演时按「当前试炼技能」自动取该槽位收益最高的一件（同一槽位只能穿一件 → 是择优而不是累加）。
function ownedEquipOf(person, slot) {
  const o = person && person.ownedEquip && person.ownedEquip[slot];
  return (o && typeof o === 'object') ? o : null;
}
function clampEnhance(v) { return Math.max(0, Math.min(EQUIP_MAX_ENHANCE, Math.floor(Number(v) || 0))); }
function isOwnedSlot(slot) {
  return (typeof OWNED_SLOTS !== 'undefined') && OWNED_SLOTS.indexOf(slot) >= 0;
}
// 该槽位可勾选的装备家族（生活槽位只列生活件；两用槽位整槽列出）
function equipFamilies(slot) {
  return (typeof EQUIP_FAMILIES !== 'undefined' && EQUIP_FAMILIES[slot]) ? EQUIP_FAMILIES[slot] : [];
}
function familyOf(slot, baseId) {
  const fams = equipFamilies(slot);
  for (let i = 0; i < fams.length; i++) if (fams[i].id === baseId) return fams[i];
  return null;
}
function iconBaseId(iconId) {
  const s = String(iconId || '');
  return s.endsWith('_refined') ? s.slice(0, -'_refined'.length) : s;
}
function isOwnedFamily(slot, iconId) {
  const base = iconBaseId(iconId);
  const fams = equipFamilies(slot);
  for (let i = 0; i < fams.length; i++) if (fams[i].id === base) return true;
  return false;
}
// 家族显示名（英文界面回落到 iconId）
function familyName(baseId, zhName) {
  if (state.lang !== 'en' && zhName) return zhName;
  return String(baseId).replace(/_/g, ' ');
}
// 读取某家族当前的拥有状态：{enh, refined} 或 null
function ownedEntry(person, slot, baseId) {
  const owned = ownedEquipOf(person, slot);
  if (!owned) return null;
  if (owned[baseId] != null) return { enh: clampEnhance(owned[baseId]), refined: false };
  const rk = baseId + '_refined';
  if (owned[rk] != null) return { enh: clampEnhance(owned[rk]), refined: true };
  return null;
}
// 写入某家族（先清掉同家族的另一个键 → 普通款 / 精炼款互斥）
function setOwnedEntry(person, slot, baseId, enh, refined) {
  if (!person.ownedEquip || typeof person.ownedEquip !== 'object') person.ownedEquip = {};
  if (!person.ownedEquip[slot] || typeof person.ownedEquip[slot] !== 'object') person.ownedEquip[slot] = {};
  const owned = person.ownedEquip[slot];
  const rk = baseId + '_refined';
  delete owned[baseId];
  delete owned[rk];
  owned[refined ? rk : baseId] = clampEnhance(enh);
  person._ts = Date.now();
}
function clearOwnedEntry(person, slot, baseId) {
  const owned = ownedEquipOf(person, slot);
  if (!owned) return;
  delete owned[baseId];
  delete owned[baseId + '_refined'];
  person._ts = Date.now();
}
// 该槽位里「对这个技能收益最高」的一件（不含 cur 之外的其它槽位加成，用于同槽位横向比较）
function bestOwnedForSkill(person, slot, skillId, baseLevel, cur) {
  const owned = ownedEquipOf(person, slot);
  if (!owned) return null;
  let best = null, bestScore = -1;
  for (const iconId in owned) {
    if (!isOwnedFamily(slot, iconId)) continue;
    const enh = clampEnhance(owned[iconId]);
    const cand = cloneSkillBonus(cur);
    foldItemForSkill(cand, slot, iconId, enh, skillId);
    const sc = equipChoiceScore(cand, baseLevel);
    if (sc > bestScore) { bestScore = sc; best = { iconId: iconId, enhance: enh }; }
  }
  return best;
}
// 单个技能下的装备总加成：拥有制槽位（按该技能择优）+ 配装槽（一槽一件）
function computeBonusForSkill(person, skillId, baseLevel) {
  const out = emptySkillBonus();
  if (!person) return out;
  for (const slot of EQUIP_TYPES) {
    if (isOwnedSlot(slot)) {
      const best = bestOwnedForSkill(person, slot, skillId, baseLevel, out);
      if (best) { foldItemForSkill(out, slot, best.iconId, best.enhance, skillId); continue; }
      // 拥有集合为空 → 回落到配装槽（兼容旧数据：原来按「一槽一件」登记在这里）
    }
    const eq = person.equipment && person.equipment[slot];
    if (!eq) continue;
    if (!eq.iconId && !(eq.enhance > 0)) continue;
    foldItemForSkill(out, slot, eq.iconId, eq.enhance, skillId);
  }
  return out;
}
// 旧数据迁移（幂等）：
// ① 勾选制槽位（身体/腿部/背部/头部/手部/脚部/副手）原来按「一槽一件」记在 equipment 里 →
//    属于该槽位家族（生活件）的搬进 ownedEquip；战斗件（战斗护甲 / 头盔 / 战斗披风 等）留在配装槽。
// ② 两用槽（项链/耳环/戒指/袋子）v6.6 曾按「整槽勾选」记进 ownedEquip → 现在改回「一槽一件」的配装制，
//    取其中强化最高的一件搬回 equipment，然后清掉该槽的 ownedEquip。
function normalizeMemberEquip(p) {
  if (!p) return p;
  if (!p.ownedEquip || typeof p.ownedEquip !== 'object') p.ownedEquip = {};
  if (!p.equipment || typeof p.equipment !== 'object') p.equipment = {};
  for (const slot of OWNED_SLOTS) {
    if (!p.ownedEquip[slot] || typeof p.ownedEquip[slot] !== 'object') p.ownedEquip[slot] = {};
    const owned = p.ownedEquip[slot];
    const old = p.equipment[slot];
    if (old && old.iconId && isOwnedFamily(slot, old.iconId) && owned[old.iconId] == null) {
      owned[old.iconId] = clampEnhance(old.enhance);
      delete p.equipment[slot];
    }
    for (const k of Object.keys(owned)) {
      if (!isOwnedFamily(slot, k)) { delete owned[k]; continue; }   // 剔除非本槽位家族的脏键
      owned[k] = clampEnhance(owned[k]);
      if (k.endsWith('_refined')) {                                  // 普通款与精炼款同时存在 → 保留精炼款
        const base = k.slice(0, -'_refined'.length);
        if (owned[base] != null) delete owned[base];
      }
    }
  }
  for (const slot of HYBRID_SLOTS) {
    const owned = ownedEquipOf(p, slot);
    if (owned) {
      let bestKey = null, bestEnh = -1;
      for (const k of Object.keys(owned)) {
        const e = clampEnhance(owned[k]);
        if (e > bestEnh) { bestEnh = e; bestKey = k; }
      }
      const cur = p.equipment[slot];
      if (bestKey && !(cur && cur.iconId)) {
        p.equipment[slot] = { iconId: bestKey, enhance: bestEnh };
        p._ts = Date.now();
      }
    }
    delete p.ownedEquip[slot];
  }
  return p;
}

// === 成就 / 房屋 / 公会 加成（迁移自 Chen19970809/MWI_Trial_Calculator）===
// 读取单个 buff 对象的数值，兼容多种字段名。
function readBuffAmount(b) {
  const keys = ['ratioBoost','flatBoost','value','amount','bonus','boost','boostRatio','ratioBoostLevelBonus','flatBoostLevelBonus','levelBonus'];
  let sum = 0;
  for (const k of keys) {
    const v = b[k];
    if (typeof v === 'number' && Number.isFinite(v)) sum += v;
    else if (typeof v === 'string') { const n = Number(v); if (!Number.isNaN(n)) sum += n; }
  }
  return sum;
}

// 累加 actionTypeBuffsDict 中 /action_types/<skillId> 的全部 buff（Trial Core 口径）。
function accumulateActionTypeBuffs(dict, skillId) {
  const out = { speedBonus:0, efficiencyBonus:0, successBonus:0, gatheringBonus:0, skillLevelBonus:0 };
  if (!dict || typeof dict !== 'object') return out;
  const actionTypeHrid = '/action_types/' + skillId;
  const buffs = dict[actionTypeHrid] || dict[skillId];
  if (!Array.isArray(buffs)) return out;
  const isGathering = GATHERING_SKILL_IDS.has(skillId);
  const skillLevelType = '/buff_types/' + skillId + '_level';
  const skillSuccessType = '/buff_types/' + skillId + '_success';
  for (const b of buffs) {
    if (!b || typeof b !== 'object') continue;
    const amt = readBuffAmount(b);
    if (amt === 0) continue;
    const t = b.typeHrid || b.type || b.buffTypeHrid || b.buffType || '';
    if      (t === skillLevelType || t === '/buff_types/skill_level') out.skillLevelBonus += amt;
    else if (t === '/buff_types/efficiency') out.efficiencyBonus += amt;
    else if (t === '/buff_types/action_speed' || t === '/buff_types/speed') out.speedBonus += amt;
    else if (t === skillSuccessType || t === '/buff_types/success_rate') out.successBonus += amt;
    else if (t === '/buff_types/gathering' && isGathering) out.gatheringBonus += amt;
    else if (t === '/buff_types/gourmet' && PRODUCTION_SKILL_IDS.has(skillId)) out.gatheringBonus += amt;
  }
  return out;
}

// 成就档完成状态 → 某技能的档位 BUFF。完整 6 档（初学者/新手/熟练者/老手/精英/冠军），
// 数值与「作用技能」取自游戏 achievementTierDetailMap，且该档全部成就完成才触发。
// 战斗向增益（精英=伤害+2%）写入 damageBonus 等字段，供后续战斗试炼取用（当前生活推演不使用）。
function applyAchievementTierBuffs(out, achievementsValue, actionTypeHrid) {
  if (!achievementsValue || typeof achievementsValue !== 'object' || Array.isArray(achievementsValue)) return;
  const tierDetailMap = EMBEDDED_CLIENT_DATA && EMBEDDED_CLIENT_DATA.achievementTierDetailMap;
  if (!tierDetailMap) return;
  const skillId = actionTypeHrid ? actionTypeHrid.replace('/action_types/', '') : null;
  for (const tier of achievementTiersList()) {
    if (achievementsValue[tier.hrid] !== true) continue;
    const detail = tierDetailMap[tier.hrid];
    if (!detail || !detail.buff) continue;
    if (detail.usableInActionTypeMap && !detail.usableInActionTypeMap[actionTypeHrid]) continue;
    const b = detail.buff;
    const type = String(b.typeHrid || '').replace('/buff_types/', '');
    addBonusByType(out, type, readBuffAmount(b), skillId);
  }
}

// 把原始 achievements 布尔表压缩成 6 档完成状态 {tierHrid: bool}。
function computeAchievementsValue(achievements) {
  if (!achievements || typeof achievements !== 'object' || Array.isArray(achievements)) return null;
  const detailMap = EMBEDDED_CLIENT_DATA && EMBEDDED_CLIENT_DATA.achievementDetailMap;
  if (!detailMap) return null;
  const val = {}; let any = false;
  for (const tier of achievementTiersList()) {
    const tierHrid = tier.hrid;
    let total = 0, done = 0;
    for (const [achHrid, achDetail] of Object.entries(detailMap)) {
      if (!achDetail || achDetail.tierHrid !== tierHrid) continue;
      total++;
      if (achievements[achHrid] === true) done++;
    }
    if (total === 0) continue;
    val[tierHrid] = (done === total); any = true;
  }
  return any ? val : null;
}

// 把导出的成就信息统一成 {achievementHrid: bool} 布尔表。
// 共享资料里可能是数组形式（characterAchievements: [{achievementHrid, isCompleted, ...}]），
// 也可能是对象/Map 形式（{achHrid: true}）或包一层 data。
function normalizeAchievementsMap(raw) {
  if (!raw) return null;
  if (Array.isArray(raw)) {
    const m = {};
    for (const a of raw) {
      if (!a || typeof a !== 'object') continue;
      const hrid = a.achievementHrid || a.hrid;
      if (!hrid) continue;
      m[hrid] = (a.isCompleted !== false && a.isCompleted !== 0 && a.isCompleted !== undefined);
    }
    return m;
  }
  if (typeof raw === 'object') {
    if (raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data)) return raw.data;
    return raw;
  }
  return null;
}

// 从 person.achievementsValue / achievementActionTypeBuffsDict / achievements 提取成就对某技能的加成。
// v6.1 起：成员级可编辑的成就档位（person.achievements，个人持久化数据）优先于导入时的原始 profile 字段。
function extractAchievementBonuses(person, skillId) {
  const out = { speedBonus:0, efficiencyBonus:0, successBonus:0, gatheringBonus:0, skillLevelBonus:0 };
  if (!person) return out;
  const actionTypeHrid = '/action_types/' + skillId;
  const memberVal = memberAchievementValue(person);
  if (memberVal) {
    applyAchievementTierBuffs(out, memberVal, actionTypeHrid);
    // 勾选值为权威：全空且 profile 也没带显式 buff 字典时即可返回
    if (Object.keys(memberVal).length > 0 || !person.achievementActionTypeBuffsDict) return out;
  }
  if (person.achievementsValue) {
    applyAchievementTierBuffs(out, person.achievementsValue, actionTypeHrid);
    return out;
  }
  if (person.achievementActionTypeBuffsDict && typeof person.achievementActionTypeBuffsDict === 'object' && !Array.isArray(person.achievementActionTypeBuffsDict)) {
    const buffs = person.achievementActionTypeBuffsDict[actionTypeHrid] || person.achievementActionTypeBuffsDict[skillId];
    if (Array.isArray(buffs)) {
      for (const b of buffs) {
        if (!b || typeof b !== 'object') continue;
        const amt = readBuffAmount(b);
        if (amt === 0) continue;
        const t = b.typeHrid || b.type || b.buffTypeHrid || b.buffType || '';
        if      (t === '/buff_types/skill_level' || t.endsWith('_level')) out.skillLevelBonus += amt;
        else if (t === '/buff_types/efficiency') out.efficiencyBonus += amt;
        else if (t === '/buff_types/action_speed' || t === '/buff_types/speed') out.speedBonus += amt;
        else if (t === '/buff_types/success_rate') out.successBonus += amt;
        else if (t === '/buff_types/gathering') out.gatheringBonus += amt;
      }
      return out;
    }
  }
  const rawAch = normalizeAchievementsMap(person.achievements || person.characterAchievements);
  if (EMBEDDED_CLIENT_DATA && EMBEDDED_CLIENT_DATA.achievementDetailMap && EMBEDDED_CLIENT_DATA.achievementTierDetailMap && rawAch) {
    applyAchievementTierBuffs(out, computeAchievementsValue(rawAch), actionTypeHrid);
    return out;
  }
  let dict = rawAch;
  if (dict && typeof dict === 'object' && !Array.isArray(dict)) {
    dict = dict.achievementActionTypeBuffsDict || dict.actionTypeBuffsDict || dict;
  }
  if (!dict || typeof dict !== 'object' || Array.isArray(dict)) return out;
  let buffs = dict[actionTypeHrid];
  if (!buffs) buffs = dict[skillId];
  if (!Array.isArray(buffs)) return out;
  const isGathering = GATHERING_SKILL_IDS.has(skillId);
  const skillLevelType = '/buff_types/' + skillId + '_level';
  const skillSuccessType = '/buff_types/' + skillId + '_success';
  for (const b of buffs) {
    if (!b || typeof b !== 'object') continue;
    const amt = readBuffAmount(b);
    if (amt === 0) continue;
    const t = b.typeHrid || b.type || b.buffTypeHrid || b.buffType || '';
    if      (t === skillLevelType || t === '/buff_types/skill_level') out.skillLevelBonus += amt;
    else if (t === '/buff_types/efficiency') out.efficiencyBonus += amt;
    else if (t === '/buff_types/action_speed' || t === '/buff_types/speed') out.speedBonus += amt;
    else if (t === skillSuccessType || t === '/buff_types/success_rate') out.successBonus += amt;
    else if (t === '/buff_types/gathering' && isGathering) out.gatheringBonus += amt;
  }
  return out;
}

// 计算单个房屋 buff 在当前等级下的数值 = level × flatBoostLevelBonus。
function computeBuffAtLevel(b, level) {
  if (level <= 0) return 0;
  return level * (Number(b.flatBoostLevelBonus) || 0);
}

// === 房屋房间（17 个：10 生活 + 7 战斗，成员级个人持久化数据）===
function houseRoomDefsList() {
  return (typeof HOUSE_ROOM_DEFS !== 'undefined' && HOUSE_ROOM_DEFS.length) ? HOUSE_ROOM_DEFS : [];
}
function houseRoomDef(key) {
  for (const d of houseRoomDefsList()) if (d.key === key) return d;
  return null;
}
// 读取成员某个房屋房间的等级：member.houseRooms（可直接编辑/上传）优先，
// 兼容导入 profile 的 characterHouseRoomMap / houseRoomLevels。
function houseRoomLevel(person, key) {
  if (!person) return 0;
  const cap = (typeof HOUSE_ROOM_MAX_LEVEL !== 'undefined') ? HOUSE_ROOM_MAX_LEVEL : 20;
  const clamp = (v) => Math.max(0, Math.min(cap, Math.floor(Number(v) || 0)));
  const edited = person.houseRooms && person.houseRooms[key];
  if (edited != null && edited !== '') return clamp(edited);
  const legacy = person.characterHouseRoomMap || person.houseRoomLevels;
  if (legacy && typeof legacy === 'object') {
    const raw = (legacy['/house_rooms/' + key] != null) ? legacy['/house_rooms/' + key] : legacy[key];
    if (typeof raw === 'number') return clamp(raw);
    if (raw && typeof raw === 'object') {
      const lv = (raw.level != null) ? raw.level : ((raw.roomLevel != null) ? raw.roomLevel : raw.houseRoomLevel);
      if (lv != null) return clamp(lv);
    }
  }
  return 0;
}
// 导入 profile 的房屋等级 → 成员可编辑的 houseRooms（个人持久化数据）
function materializeMemberHouseRooms(profile) {
  const out = {};
  for (const d of houseRoomDefsList()) out[d.key] = 0;
  if (!profile) return out;
  const src = { characterHouseRoomMap: profile.characterHouseRoomMap, houseRoomLevels: profile.houseRoomLevels };
  for (const d of houseRoomDefsList()) out[d.key] = houseRoomLevel(src, d.key);
  return out;
}
// 从 member.houseRooms 计算房屋加成（生活房间计入试炼推演；战斗房间由 computeCombatBonuses 聚合）。
// 兼容旧的 houseActionTypeBuffsDict / houseRoomLevels 字段。
function extractHouseBuffBonuses(person, skillId) {
  const out = { speedBonus:0, efficiencyBonus:0, successBonus:0, gatheringBonus:0, skillLevelBonus:0 };
  if (!person) return out;
  // 1) 成员级可编辑的 houseRooms（权威值）
  if (person.houseRooms && typeof person.houseRooms === 'object') {
    for (const d of houseRoomDefsList()) {
      if (!d.affectsTrial) continue;
      if (d.skill && d.skill !== skillId) continue;
      const lv = houseRoomLevel(person, d.key);
      if (lv <= 0) continue;
      for (const b of (d.actionBuffs || [])) addBonusByType(out, b.type, lv * (Number(b.perLevel) || 0), skillId);
    }
    return out;
  }
  if (person.houseActionTypeBuffsDict && Object.keys(person.houseActionTypeBuffsDict).length > 0) {
    return accumulateActionTypeBuffs(person.houseActionTypeBuffsDict, skillId);
  }
  if (EMBEDDED_CLIENT_DATA && EMBEDDED_CLIENT_DATA.houseRoomDetailMap && person.houseRoomLevels) {
    const actionTypeHrid = '/action_types/' + skillId;
    for (const [roomHrid, lv] of Object.entries(person.houseRoomLevels)) {
      if (typeof lv !== 'number' || lv <= 0) continue;
      const room = EMBEDDED_CLIENT_DATA.houseRoomDetailMap[roomHrid];
      if (!room) continue;
      for (const b of (room.actionBuffs || [])) {
        let applies = b.usableInActionTypeMap && b.usableInActionTypeMap[actionTypeHrid];
        if (!b.usableInActionTypeMap) applies = HOUSE_ROOM_SKILL_MAP[roomHrid] === actionTypeHrid;
        if (!applies) continue;
        const amt = computeBuffAtLevel(b, lv);
        const t = b.typeHrid;
        if      (t === '/buff_types/efficiency') out.efficiencyBonus += amt;
        else if (t === '/buff_types/action_speed' || t === '/buff_types/speed') out.speedBonus += amt;
        else if (t === '/buff_types/success_rate') out.successBonus += amt;
        else if (t === '/buff_types/gathering') out.gatheringBonus += amt;
        else if (t.endsWith('_level')) out.skillLevelBonus += amt;
      }
    }
    return out;
  }
  if (!person.houseRoomLevels) return out;
  const room = person.houseRoomLevels[skillId]
    || person.houseRoomLevels['/house_rooms/' + skillId + '_room']
    || person.houseRoomLevels['/house_rooms/' + skillId]
    || person.houseRoomLevels[skillId + '_room']
    || person.houseRoomLevels[skillId + 'Room'];
  if (!room) return out;
  if (typeof room === 'object') {
    const direct = {
      speedBonus: Number(room.speedBonus) || 0, efficiencyBonus: Number(room.efficiencyBonus) || 0,
      successBonus: Number(room.successBonus) || 0, gatheringBonus: Number(room.gatheringBonus) || 0, skillLevelBonus: Number(room.skillLevelBonus) || 0,
    };
    if (direct.speedBonus || direct.efficiencyBonus || direct.successBonus || direct.gatheringBonus || direct.skillLevelBonus) return direct;
  }
  let lv = 0;
  if (typeof room === 'number') lv = room;
  else if (typeof room === 'object') {
    if (typeof room.level === 'number') lv = room.level;
    else if (typeof room.roomLevel === 'number') lv = room.roomLevel;
    else if (typeof room.houseRoomLevel === 'number') lv = room.houseRoomLevel;
  }
  if (lv <= 0) return out;
  out.speedBonus = lv * HOUSE_BONUS_PER_LEVEL.speed;
  out.efficiencyBonus = lv * HOUSE_BONUS_PER_LEVEL.efficiency;
  out.successBonus = lv * HOUSE_BONUS_PER_LEVEL.success;
  out.gatheringBonus = lv * HOUSE_BONUS_PER_LEVEL.gathering;
  out.skillLevelBonus = lv * HOUSE_BONUS_PER_LEVEL.skillLevel;
  return out;
}

// 公会建筑（公会全局）：生活类/战斗类建筑每级 +GUILD_BUILDING_SKILL_PER_LEVEL 有效等级（仅在本公会试炼期间生效）。
// 6 座功能建筑（成员上限/点数/代币/经验/报名名额）不影响试炼层数。
function applyGuildBuilding(combined, skillId) {
  const out = { skillLevelBonus:0 };
  const buildings = state.guildBuildings || {};
  const lv = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number(buildings[skillId]) || 0)));
  if (lv > 0) { const amt = lv * GUILD_BUILDING_SKILL_PER_LEVEL; combined.skillLevelBonus += amt; out.skillLevelBonus = amt; }
  return out;
}
// 生活试炼人数上限（对齐游戏客户端 partyCapForKind）：cap = 基准 20 + min(生活营地等级, 上限) × 每级人数 2。
function skillingTrialCap() {
  const lv = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number((state.guildBuildings||{}).skilling_encampment) || 0)));
  return GUILD_BUILDING_SKILLING_BASE_CAP + lv * GUILD_BUILDING_SKILLING_SLOTS_PER_LEVEL;
}
// 战斗试炼人数上限：cap = 基准 40 + min(战斗营地等级, 上限) × 每级人数 2（暂未模拟战斗试炼）。
function combatTrialCap() {
  const lv = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number((state.guildBuildings||{}).combat_encampment) || 0)));
  return GUILD_BUILDING_COMBAT_BASE_CAP + lv * GUILD_BUILDING_COMBAT_SLOTS_PER_LEVEL;
}
// 把派生的报名人数上限写回 trials（所有试炼槽位都是生活技能），保证算法用的是最新上限。
function applyTrialCaps() {
  if (!Array.isArray(state.trials)) return;
  const cap = skillingTrialCap();
  for (const cfg of state.trials) { cfg.max = cap; }
}
// 试炼配置自愈：槽位数不对 / skill 越界（如导入脏数据后残留）→ 重建为默认 4 科。
function sanitizeTrials() {
  const valid = Array.isArray(state.trials) && state.trials.length === NUM_TRIALS
    && state.trials.every(function(c){ return c && Number.isInteger(c.skill) && c.skill >= 0 && c.skill < SKILL_KEYS.length; });
  if (!valid) state.trials = [{skill:0,max:20},{skill:1,max:20},{skill:2,max:20},{skill:3,max:20}];
}
// 战斗试炼配置：人数上限始终由战斗营地等级派生；遭遇类型越界/缺槽时自愈为默认两场。
function applyCombatTrialCaps() {
  if (!Array.isArray(state.combatTrials) || state.combatTrials.length !== NUM_COMBAT_TRIALS) {
    state.combatTrials = [{encounter:'badger',max:40},{encounter:'jellyfish',max:40}];
  }
  const cap = combatTrialCap();
  for (const cfg of state.combatTrials) {
    if (!COMBAT_ENCOUNTERS.some(e => e.key === cfg.encounter)) cfg.encounter = COMBAT_ENCOUNTERS[0].key;
    cfg.max = cap;
  }
}
// === 个人神龛（5 座 × 生活/战斗 = 10 个槽位，成员级个人持久化数据）===
// 生活变体计入生活试炼推演（仅 力量=效率、节奏=动作速度）；
// 战斗变体为后续战斗试炼预留，不并入 combined（由 computeCombatBonuses 聚合）。
function shrineSlotsList() {
  if (typeof GUILD_SHRINE_SLOTS !== 'undefined' && GUILD_SHRINE_SLOTS.length) return GUILD_SHRINE_SLOTS;
  const out = [];
  for (const d of shrineDefsList()) {
    for (const v of (d.variants || [])) out.push(Object.assign({ shrine:d.key, icon:d.icon }, v));
  }
  return out;
}
function shrineSlotDef(slot) {
  for (const s of shrineSlotsList()) if (s.slot === slot) return s;
  return null;
}
// 读取成员某个神龛槽位的等级（slot = <shrine>_skilling / <shrine>_combat）：
// member.shrines（可直接编辑/上传）优先；再兼容旧 <shrine> 单键与导入的 guildBuffLevelMap。
function memberShrineLevel(person, slot) {
  if (!person) return 0;
  const shrines = person.shrines;
  if (shrines && typeof shrines === 'object') {
    const v = shrines[slot];
    if (v != null && v !== '') return Math.max(0, Math.floor(Number(v) || 0));
    if (slot.slice(-9) === '_skilling') {   // v6.1 及更早：生活档位存成 <shrine> 单键
      const legacy = shrines[slot.slice(0, -9)];
      if (legacy != null && legacy !== '') return Math.max(0, Math.floor(Number(legacy) || 0));
    }
  }
  const map = person.guildBuffLevels;
  if (map && typeof map === 'object') {
    const def = shrineSlotDef(slot);
    const needles = [];
    if (def && def.buffHrid) needles.push(def.buffHrid);
    needles.push('/guild_buffs/' + slot, slot);
    for (const key of needles) {
      if (map[key] != null) return Math.max(0, Math.floor(Number(map[key]) || 0));
      if (map['/' + key] != null) return Math.max(0, Math.floor(Number(map['/' + key]) || 0));
    }
  }
  return 0;
}
// 生活试炼推演用：只应用「影响试炼」的神龛变体（力量=效率 +0.5%/级、节奏=动作速度 +0.5%/级）。
function applyGuildShrine(combined, person) {
  const out = { speedBonus:0, efficiencyBonus:0, successBonus:0, gatheringBonus:0, skillLevelBonus:0, damageBonus:0 };
  for (const s of shrineSlotsList()) {
    if (!s.affectsTrial) continue;
    const lv = Math.max(0, Math.min(GUILD_SHRINE_MAX_LEVEL, memberShrineLevel(person, s.slot)));
    if (lv <= 0) continue;
    for (const b of (s.buffs || [])) addBonusByType(out, b.type, lv * (Number(b.perLevel) || 0), null);
  }
  combined.speedBonus = (combined.speedBonus||0) + out.speedBonus;
  combined.efficiencyBonus = (combined.efficiencyBonus||0) + out.efficiencyBonus;
  combined.successBonus = (combined.successBonus||0) + out.successBonus;
  combined.gatheringBonus = (combined.gatheringBonus||0) + out.gatheringBonus;
  combined.skillLevelBonus = (combined.skillLevelBonus||0) + out.skillLevelBonus;
  return out;
}
// 战斗向加成聚合（战斗试炼暂未模拟）：把「战斗神龛 + 战斗房屋房间 + 战斗类公会建筑 + 精英成就」的
// 伤害/攻速/施法速度/生命·法力上限等先算出来，供后续战斗试炼直接取用。
function computeCombatBonuses(person) {
  const out = { damageBonus:0, attackSpeedBonus:0, castSpeedBonus:0, maxHpBonus:0, maxMpBonus:0, rareFindBonus:0, skillLevelBonus:0 };
  for (const s of shrineSlotsList()) {
    if (!s.affectsCombat) continue;
    const lv = Math.max(0, Math.min(GUILD_SHRINE_MAX_LEVEL, memberShrineLevel(person, s.slot)));
    if (lv <= 0) continue;
    for (const b of (s.buffs || [])) addBonusByType(out, b.type, lv * (Number(b.perLevel) || 0), null);
  }
  for (const d of houseRoomDefsList()) {
    if (!d.affectsCombat) continue;
    const lv = houseRoomLevel(person, d.key);
    if (lv <= 0) continue;
    for (const b of (d.actionBuffs || [])) addBonusByType(out, b.type, lv * (Number(b.perLevel) || 0), null);
  }
  for (const tier of achievementTiersList()) {
    if (!tier.affectsCombat || !memberAchievementDone(person, tier.key)) continue;
    for (const b of (tier.buffs || [])) addBonusByType(out, b.type, Number(b.perLevel) || 0, null);
  }
  const buildings = state.guildBuildings || {};
  const combatKeys = (typeof GUILD_BUILDING_COMBAT_KEYS !== 'undefined') ? GUILD_BUILDING_COMBAT_KEYS : [];
  for (const k of combatKeys) {
    const lv = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number(buildings[k]) || 0)));
    if (lv > 0) out.skillLevelBonus += lv * GUILD_BUILDING_SKILL_PER_LEVEL;
  }
  return out;
}

// 把 state.globalBuffs 的等级换算成加成，叠到 combined 上。仅对相应技能分类生效。
function addGlobalBuffsToCombined(combined, skillId) {
  const gb = state.globalBuffs || {};
  if (GATHERING_SKILL_IDS.has(skillId)) {
    combined.gatheringBonus += globalBuffPct(gb.gathering) / 100;
  }
  if (PRODUCTION_SKILL_IDS.has(skillId)) {
    combined.efficiencyBonus += globalBuffPct(gb.production) / 100;
  }
  if (skillId === 'enhancing') {
    combined.speedBonus += globalBuffPct(gb.enhancingSpeed) / 100;
  }
}

function successRate(personLv, targetLv, successBonus) {
  const delta = personLv - targetLv;
  const adj = delta >= 0 ? SUCCESS_ABOVE*delta : SUCCESS_BELOW*delta;
  const rate = SUCCESS_BASE * (1 + adj + (successBonus||0));
  return Math.max(SUCCESS_MIN, Math.min(1, rate));
}

function computePersonSkillMetrics(person, skillIdx) {
  const skillId = SKILL_KEYS[skillIdx];
  const baseLevel = Number(person.levels[skillIdx]||0);
  // 逐来源累加（顺序与历史实现一致，数值不变），同时保留每个来源的增量，供「生活属性」悬停说明展示
  // 装备：生活装备「拥有制」槽位（上衣/下装/披风）按本技能自动择优，其余配装槽按登记的单件
  const equipB = computeBonusForSkill(person, skillId, baseLevel);
  // 手动输入的全局 buff：按技能分类叠加相应比例
  const globalB = emptySkillBonus();
  addGlobalBuffsToCombined(globalB, skillId);
  // 逐人加成：成就档 buff、房屋房间 buff（依赖导入 profile 中的对应字段）
  const achB = extractAchievementBonuses(person, skillId);
  const houseB = extractHouseBuffBonuses(person, skillId);
  const b = cloneSkillBonus(equipB);
  for (const k of SKILL_BONUS_KEYS) b[k] += (globalB[k] || 0) + (achB[k] || 0) + (houseB[k] || 0);
  // 公会建筑（有效等级）/ 公会神龛（效率/速度），本地输入项；两个函数内部累加并返回各自增量
  const buildingB = applyGuildBuilding(b, skillId);
  const shrineB = applyGuildShrine(b, person);
  // 有效等级口径与游戏一致：**只有公会建筑提供生活技能等级加成**（房屋只给效率/速度等，战斗房屋加的是战斗等级）。
  // 装备 / 成就 / 全局 buff / 房屋 里的等级加成都不计入有效等级（这里直接覆盖）。
  const lvBonusTotal = (buildingB.skillLevelBonus || 0);
  b.skillLevelBonus = lvBonusTotal;
  // 成功率只由「等级差」决定；成功率加成（装备 / 成就 / 房屋 …）只有「强化」技能吃（即强化成功率）。
  const appliedSuccessBonus = (skillId === 'enhancing') ? (b.successBonus || 0) : 0;
  const effLevel = Math.max(0, baseLevel + (b.skillLevelBonus||0));
  const actionSeconds = BASE_ACTION_SEC / Math.max(0.05, 1+(b.speedBonus||0));
  const workP = Math.max(0, Math.floor(effLevel * (1+(b.efficiencyBonus||0))));
  let dblP = Math.max(0, Math.min(1, b.gatheringBonus||0));
  const baseRatePerSecond = actionSeconds > 0 ? (workP*(1+dblP))/actionSeconds : 0;
  // 来源分解：字段与 Chen19970809/MWI_Trial_Calculator 的 sources 一致。
  // buffServer / buffOther 对应「游戏 buff 的全服 / 其他来源」，本项目没有该聚合数据，恒为 0。
  const mkSrc = function(eq, bh, a, g, bu, s){
    const bs = 0, bo = 0;
    return { equip:eq, buffHouse:bh, buffServer:bs, buffOther:bo, buffTotal:bh+bs+bo,
             achievement:a, global:g, building:bu, shrine:s, total:eq+bh+bs+bo+a+g+bu+s };
  };
  const sources = {
    skillLevel: mkSrc(equipB.skillLevelBonus, houseB.skillLevelBonus, achB.skillLevelBonus, globalB.skillLevelBonus, buildingB.skillLevelBonus||0, 0),
    success:    mkSrc(equipB.successBonus, houseB.successBonus, achB.successBonus, globalB.successBonus, 0, shrineB.successBonus||0),
    efficiency: mkSrc(equipB.efficiencyBonus, houseB.efficiencyBonus, achB.efficiencyBonus, globalB.efficiencyBonus, 0, shrineB.efficiencyBonus||0),
    speed:      mkSrc(equipB.speedBonus, houseB.speedBonus, achB.speedBonus, globalB.speedBonus, 0, shrineB.speedBonus||0),
    gathering:  mkSrc(equipB.gatheringBonus, houseB.gatheringBonus, achB.gatheringBonus, globalB.gatheringBonus, 0, shrineB.gatheringBonus||0)
  };
  // 只有「公会建筑」计入等级；成功率加成只有强化技能生效 → 覆盖 total 便于悬停说明自洽
  sources.skillLevel.total = lvBonusTotal;
  sources.success.total = appliedSuccessBonus;
  return {baseLevel,effLevel,actionSeconds,workP,dblP,baseRatePerSecond,successBonus:appliedSuccessBonus,speedBonus:b.speedBonus||0,efficiencyBonus:b.efficiencyBonus||0,gatheringBonus:b.gatheringBonus||0,skillLevelBonus:b.skillLevelBonus||0,sources:sources};
}

function expectedRate(m, T) {
  if (m.baseRatePerSecond <= 0) return 0;
  return m.baseRatePerSecond * successRate(m.effLevel, T, m.successBonus);
}

// 完整模拟：返回 { passes, timeLeft }（通关次数 / 代币 / 最终比例共用同一口径）
function simulateTrialProgress(metricsList) {
  const N = metricsList.length; if (N===0) return { passes:0, timeLeft:TRIAL_DURATION };
  const countMult = 1 + COUNT_INFLATION*N;
  let T = START_LV, passes = 0, carry = 0, timeLeft = TRIAL_DURATION;
  while (timeLeft > 0 && passes < MAX_PASS_GUARD) {
    let rate = 0;
    for (const m of metricsList) rate += expectedRate(m, T);
    if (rate <= 1e-9) break;
    const required = (BASE_TOTAL_PT + PT_GROWTH*passes) * countMult;
    const diff = required - carry;
    if (diff <= 0) { carry -= required; passes++; T += LV_PER_PASS; continue; }
    const tNeeded = diff / rate;
    if (tNeeded > timeLeft + 1e-9) break;
    timeLeft -= tNeeded; carry = carry + tNeeded*rate - required; passes++; T += LV_PER_PASS;
  }
  return { passes, timeLeft };
}

function computePasses(metricsList) {
  return simulateTrialProgress(metricsList).passes;
}

// 单场生活试炼的「基础公会点数」（数值口径对齐 Chen19970809/MWI_Trial_Calculator 的 tokenReward）：
// 首层完成 200，之后每层 +100；未完成的当前层只获得「进度 × 该层奖励 ÷ 2」。
// 官方规则见 docs/milkywayidle-游戏指南.md → 公会 → 「公会点数与公会代币」。
function tokenReward(metricsList) {
  const N = metricsList.length;
  if (N === 0) return 0;
  const sim = simulateTrialProgress(metricsList);
  let total = 0;
  for (let i = 0; i < sim.passes; i++) total += (i === 0 ? 200 : 100);
  if (sim.passes < MAX_PASS_GUARD && sim.timeLeft > 0) {
    const currentReward = sim.passes === 0 ? 200 : 100;
    const currentLv = START_LV + sim.passes * LV_PER_PASS;
    let rate = 0;
    for (const m of metricsList) rate += expectedRate(m, currentLv);
    const countMult = 1 + COUNT_INFLATION * N;
    const required = (BASE_TOTAL_PT + PT_GROWTH * sim.passes) * countMult;
    const progress = required > 0 && rate > 0 ? Math.min(1, rate * sim.timeLeft / required) : 0;
    total += currentReward * (progress / 2);
  }
  return total;
}

// === 公会奖励换算（官方公式：游戏指南 → 公会 →「公会点数与公会代币」）===
//   基础点数总和 = Σ 各试炼 tokenReward（生活：首层 200、之后每层 100，未完成层按进度最多一半）
//   公会点数     = 基础点数总和 × (1 + 建造者殿堂等级 × 每级加成)
//   每人代币     = 0.5 × 基础点数总和 × (1 + 金库等级 × 每级加成)   ← 每位「符合条件」的成员
//   参与奖励     = 每人代币 × 50%（报名至少一场试炼的成员额外获得）
// 注：本计算器只模拟 4 场生活试炼；游戏里另有 2 场战斗试炼（首层 400、之后每层 200）未计入。
function guildRewardMultipliers() {
  const gb = (state && state.guildBuildings) || {};
  const cap = (typeof GUILD_BUILDING_MAX_LEVEL !== 'undefined') ? GUILD_BUILDING_MAX_LEVEL : 20;
  const lv = k => Math.max(0, Math.min(cap, Math.floor(Number(gb[k]) || 0)));
  const builderLv = lv('builders_hall'), treasuryLv = lv('treasury');
  return {
    builderLv, treasuryLv,
    pointsMult: 1 + builderLv * GUILD_POINTS_BONUS_PER_LEVEL,
    tokenMult: 1 + treasuryLv * GUILD_TOKEN_BONUS_PER_LEVEL
  };
}

// 逐阶段时间表：从起始等级起，每 10 级一档，返回 [{ lv, single, cum }]
//   lv     = 该阶段起始等级（打的是 lv → lv+10）
//   single = 该阶段需要的秒数
//   cum    = 从起始等级一路打到「该阶段结束」的累计秒数（含 carry 余分，与推演一致）
function estimateStageTimes(metricsList, stageCount) {
  const out = [];
  if (!Array.isArray(metricsList) || metricsList.length === 0) return out;
  const n = Math.max(1, Math.floor(stageCount) || 1);
  const countMult = 1 + COUNT_INFLATION * metricsList.length;
  let T = START_LV, passes = 0, carry = 0, elapsed = 0;
  while (passes < n) {
    let rate = 0;
    for (const m of metricsList) rate += expectedRate(m, T);
    const required = (BASE_TOTAL_PT + PT_GROWTH * passes) * countMult;
    if (rate <= 1e-9) { out.push({ lv: T, single: null, cum: null }); passes++; T += LV_PER_PASS; continue; }
    const tNeeded = Math.max(0, required - carry) / rate;
    elapsed += tNeeded;
    out.push({ lv: T, single: tNeeded, cum: elapsed });
    carry = carry + tNeeded * rate - required;
    passes++; T += LV_PER_PASS;
  }
  return out;
}

// 单个成员在整场试炼里的「共享分数」：跟着团队时间轴逐级推进，
// 累加各阶段「该成员的期望秒产出 × 团队打这一层花的时间」；最后一层没打完就按剩余时间折算。
// 口径对齐 Chen19970809/MWI_Trial_Calculator 的 estimateFinalScoreForPerson。
function estimatePersonScore(personMetrics, teamMetrics) {
  if (!personMetrics || !Array.isArray(teamMetrics) || teamMetrics.length === 0) return 0;
  const countMult = 1 + COUNT_INFLATION * teamMetrics.length;
  let T = START_LV, passes = 0, carry = 0, timeLeft = TRIAL_DURATION, total = 0;
  while (timeLeft > 1e-9 && passes < MAX_PASS_GUARD) {
    let teamRate = 0;
    for (const tm of teamMetrics) teamRate += expectedRate(tm, T);
    if (teamRate <= 1e-9) break;
    const personRate = expectedRate(personMetrics, T);
    const required = (BASE_TOTAL_PT + PT_GROWTH * passes) * countMult;
    const diff = required - carry;
    if (diff <= 0) { carry -= required; passes++; T += LV_PER_PASS; continue; }
    const tNeeded = diff / teamRate;
    if (tNeeded > timeLeft + 1e-9) { total += personRate * timeLeft; break; }
    total += personRate * tNeeded;
    timeLeft -= tNeeded;
    carry = carry + tNeeded * teamRate - required;
    passes++; T += LV_PER_PASS;
  }
  return total;
}

function formatDuration(seconds) {
  if (seconds === null || seconds === undefined || !Number.isFinite(seconds)) return '—';
  if (seconds <= 0) return '0s';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return h + 'h' + (m < 10 ? '0' : '') + m + 'm';
  if (m > 0) return m + 'm' + (s < 10 ? '0' : '') + s + 's';
  return s + 's';
}

function finalLv(metricsList) { return START_LV + LV_PER_PASS * computePasses(metricsList); }

class MinCostFlow {
  constructor(n) { this.n=n; this.adj=Array.from({length:n},()=>[]); this.to=[]; this.cap=[]; this.cost=[]; }
  addEdge(u,v,cap,cost) { this.adj[u].push(this.to.length); this.to.push(v); this.cap.push(cap); this.cost.push(cost); this.adj[v].push(this.to.length); this.to.push(u); this.cap.push(0); this.cost.push(-cost); }
  capOf(e) { return this.cap[e]; }
  get edgeCount() { return this.to.length; }
  run(s,t) {
    const INF=Infinity, n=this.n; const dist=new Array(n), prevE=new Array(n), inQ=new Array(n);
    const spfa=()=>{ for(let i=0;i<n;i++){dist[i]=INF;prevE[i]=-1;inQ[i]=false;} dist[s]=0; const q=[s]; inQ[s]=true; while(q.length){ const u=q.shift(); inQ[u]=false; for(const e of this.adj[u]){ if(this.cap[e]<=0)continue; const v=this.to[e]; const nd=dist[u]+this.cost[e]; if(nd<dist[v]){dist[v]=nd;prevE[v]=e;if(!inQ[v]){q.push(v);inQ[v]=true;}}}} return dist[t]<INF; };
    while(spfa() && dist[t]<0){ let bn=Infinity; for(let v=t;v!==s;){const e=prevE[v];if(this.cap[e]<bn)bn=this.cap[e];v=this.to[e^1];} for(let v=t;v!==s;){const e=prevE[v];this.cap[e]-=bn;this.cap[e^1]+=bn;v=this.to[e^1];} }
  }
}

function buildPersonMetricsMap(people) {
  return people.map(p => SKILL_KEYS.map((_,s) => computePersonSkillMetrics(p, s)));
}

function initialAssignment(people, cfgs, mm) {
  const P=people.length, src=0, sink=P+5; const flow=new MinCostFlow(P+6);
  for(let p=0;p<P;p++) flow.addEdge(src,1+p,1,0);
  const pjEdge=Array.from({length:P},()=>new Array(NUM_TRIALS).fill(-1));
  for(let p=0;p<P;p++){ for(let j=0;j<NUM_TRIALS;j++){ const m=mm[p][cfgs[j].skill]; if(m.baseLevel<=0||m.baseRatePerSecond<=0)continue; const cost=-Math.max(1,Math.round(expectedRate(m,START_LV)*100)); pjEdge[p][j]=flow.edgeCount; flow.addEdge(1+p,1+P+j,1,cost); } }
  for(let j=0;j<NUM_TRIALS;j++) flow.addEdge(1+P+j,sink,cfgs[j].max,0);
  flow.run(src,sink);
  const a=new Array(P).fill(-1);
  for(let p=0;p<P;p++){ for(let j=0;j<NUM_TRIALS;j++){ const e=pjEdge[p][j]; if(e>=0 && flow.capOf(e)===0){ a[p]=j; break; } } }
  return a;
}

// 贪心局部搜索。目标 = 各试炼「基础公会点数」之和（与每位成员代币成正比，不是 Σ最终等级）。
//   ① 基础点数是连续量：首层 200、之后每层 100，未完成的当前层还有「进度 × 该层奖励 ÷ 2」。
//      Σ最终等级只有 10 级台阶，通关次数相同的方案全都同分，看不到「少带一个拖后腿的人
//      让本层推进更快」这类收益；换成代币后目标函数有了梯度，能继续优化。
//   ② tokenReward 内含人数膨胀 (1 + 1%×N)：某人贡献抵不上他带来的难度增幅时，
//      把他放进队伍会让该区代币下降，阶段 1 会把他移到「不参加」（newT = -1）——
//      也就是「限制最低贡献」这条规则由目标函数自然实现，不需要额外硬阈值。
// lists[j] 存 person 下标（不用 metrics 对象引用），每轮从 assignment 重建，避免增量更新失步。
function localSearch(assignment, people, cfgs, mm) {
  const P=people.length;
  const lists=Array.from({length:NUM_TRIALS},()=>[]);
  const metricsOf=(j)=>lists[j].map(idx=>mm[idx][cfgs[j].skill]);
  const metricsWithout=(j,ex)=>lists[j].filter(idx=>idx!==ex).map(idx=>mm[idx][cfgs[j].skill]);
  const tTok=new Array(NUM_TRIALS), tLv=new Array(NUM_TRIALS);
  const rebuild=()=>{
    for(let j=0;j<NUM_TRIALS;j++) lists[j].length=0;
    for(let p=0;p<P;p++){ const j=assignment[p]; if(j>=0) lists[j].push(p); }
    for(let j=0;j<NUM_TRIALS;j++){
      const m=metricsOf(j);
      tTok[j]=tokenReward(m);
      tLv[j]=START_LV+LV_PER_PASS*simulateTrialProgress(m).passes;  // 只作剪枝参考等级
    }
  };
  rebuild();
  let improved=true, guard=0;
  while(improved && guard++<500) {
    improved=false;
    rebuild();   // 每轮重建，防止上一轮的增量更新累积误差
    // 阶段 1：单成员移动（含 newT=-1「踢出」，即不参加任何试炼）
    for(let p=0;p<P;p++){
      const curT=assignment[p];
      const fromTok=curT>=0 ? tokenReward(metricsWithout(curT,p)) : 0;  // 与 newT 无关，只算一次
      const curFromTok=curT>=0 ? tTok[curT] : 0;
      let bestNew=curT, bestGain=1e-9, bestToTok=0;
      for(let newT=-1;newT<NUM_TRIALS;newT++){
        if(newT===curT)continue;
        if(newT>=0){
          const m=mm[p][cfgs[newT].skill];
          if(m.baseLevel<=0||m.baseRatePerSecond<=0)continue;
          if(lists[newT].length>=cfgs[newT].max)continue;
        }
        const toTok=newT>=0 ? tokenReward(metricsOf(newT).concat([mm[p][cfgs[newT].skill]])) : 0;
        const gain=(fromTok-curFromTok)+(toTok-(newT>=0?tTok[newT]:0));
        if(gain>bestGain){ bestGain=gain; bestNew=newT; bestToTok=toTok; }
      }
      if(bestNew!==curT){
        if(curT>=0){
          const i=lists[curT].indexOf(p); if(i<0) continue;
          lists[curT].splice(i,1); tTok[curT]=fromTok;
        }
        if(bestNew>=0){ lists[bestNew].push(p); tTok[bestNew]=bestToTok; }
        assignment[p]=bestNew; improved=true;
      }
    }
    // 阶段 1.5：候选池替换——用「未分配成员」换掉某场试炼里已分配的成员。
    // 阶段 1 只能把人移到有空位的试炼或移出，阶段 2 只在两个已分配成员间跨区交换；
    // 因此当 4 场都满员时，候选池里更优的人永远换不掉在场的弱者（真实案例：
    // 炼金 30/30 里 ELKAN 换成未分配的 StdLing，基础点数 1517.235 → 1517.575）。
    // 人数不变 → 难度系数 (1+1%×N) 不变，直接比较该场 tokenReward 即可。
    // 不剪枝：实测这类扫描只有几百次完整模拟（<40ms），比漏解更划算。
    for (let p = 0; p < P; p++) {
      if (assignment[p] >= 0) continue;
      const mp = mm[p];
      for (let j = 0; j < NUM_TRIALS; j++) {
        const mP = mp[cfgs[j].skill];
        if (mP.baseLevel <= 0 || mP.baseRatePerSecond <= 0) continue;
        if (lists[j].length === 0) continue;
        for (const q of lists[j].slice()) {
          const newTok = tokenReward(metricsWithout(j, q).concat([mP]));
          if (newTok - tTok[j] <= 1e-9) continue;
          const iq = lists[j].indexOf(q);
          if (iq < 0) continue;
          lists[j].splice(iq, 1); lists[j].push(p);
          tTok[j] = newTok;
          assignment[q] = -1; assignment[p] = j;
          improved = true;
          break;   // 该候选已上岗，换下一位未分配者
        }
      }
    }
    // 阶段 2：贪心两两交换 —— 初始最小费用流只按「单人在起始等级的单位时间贡献」线性分配，
    // 忽略了人数膨胀、等级成长、成功率衰减与半层进度；这里用真实模拟逐个复核跨区交换。
    for(let p=0;p<P;p++){
      const tP=assignment[p]; if(tP<0)continue;
      for(let q=p+1;q<P;q++){
        const tQ=assignment[q]; if(tQ<0||tQ===tP)continue;
        const mPinQ=mm[p][cfgs[tQ].skill], mQinP=mm[q][cfgs[tP].skill];
        if(mPinQ.baseLevel<=0||mQinP.baseLevel<=0)continue;
        // 剪枝：交换不改变各区人数，难度系数不变。若在起始等级与高层两端，
        // 「q 换进 P 区」和「p 换进 Q 区」都不让该区变快，则任何一层都不会更快，代币不可能涨。
        // 真实 126 人数据下砍掉约 6 成模拟调用，结果完全一致。
        const pinP=mm[p][cfgs[tP].skill], qinQ=mm[q][cfgs[tQ].skill];
        const refHi=Math.max(tLv[tP],tLv[tQ])+LV_PER_PASS;
        const noGainAt=(T)=>expectedRate(mQinP,T)<=expectedRate(pinP,T) && expectedRate(mPinQ,T)<=expectedRate(qinQ,T);
        if(noGainAt(START_LV) && noGainAt(refHi))continue;
        const newTokP=tokenReward(metricsWithout(tP,p).concat([mQinP]));
        const newTokQ=tokenReward(metricsWithout(tQ,q).concat([mPinQ]));
        const gain=(newTokP-tTok[tP])+(newTokQ-tTok[tQ]);
        if(gain>1e-9){
          const ip=lists[tP].indexOf(p), iq=lists[tQ].indexOf(q);
          if(ip<0||iq<0) continue;
          lists[tP].splice(ip,1); lists[tP].push(q);
          lists[tQ].splice(iq,1); lists[tQ].push(p);
          tTok[tP]=newTokP; tTok[tQ]=newTokQ;
          assignment[p]=tQ; assignment[q]=tP; improved=true;
        }
      }
    }
  }
}

// 精确复核「带上第 N 个人划不划算」：移除他后该区代币上升，就说明他的贡献
// 抵不上人多带来的 +1% 难度，应当排除。比 r/R > 1%/(1+1%N) 的解析近似更准，
// 因为速率随等级变化、通关层数又是离散的；这里直接用真实模拟逐个验。
// 局部搜索阶段 1 的 newT=-1 已做同样判断，本函数作为收敛后的兜底（顺带给出名单）。
function pruneNegativeContributions(assignment, people, cfgs, mm) {
  const P=people.length;
  const lists=Array.from({length:NUM_TRIALS},()=>[]);
  const removed=[];
  for(let round=0; round<4; round++){
    for(let j=0;j<NUM_TRIALS;j++) lists[j].length=0;
    for(let p=0;p<P;p++){ const j=assignment[p]; if(j>=0) lists[j].push(p); }
    let changed=false;
    for(let j=0;j<NUM_TRIALS;j++){
      if(lists[j].length<2) continue;                 // 只剩一个人时踢掉会变成空区
      const mets=lists[j].map(i=>mm[i][cfgs[j].skill]);
      const base=tokenReward(mets);
      let worst=-1, bestGain=0;
      for(let k=0;k<mets.length;k++){
        const gain=tokenReward(mets.filter((_,x)=>x!==k))-base;
        if(gain>bestGain+1e-9){ bestGain=gain; worst=k; }
      }
      if(worst>=0){ removed.push(lists[j][worst]); assignment[lists[j][worst]]=-1; changed=true; }
    }
    if(!changed) break;
  }
  return removed;
}

function runAssignment(people, cfgs) {
  const mm=buildPersonMetricsMap(people);
  const assignment=initialAssignment(people,cfgs,mm);
  localSearch(assignment,people,cfgs,mm);
  pruneNegativeContributions(assignment,people,cfgs,mm);
  const P=people.length; const assigned=Array.from({length:NUM_TRIALS},()=>[]);
  for(let p=0;p<P;p++){const j=assignment[p];if(j>=0)assigned[j].push({person:people[p],metrics:mm[p][cfgs[j].skill]});}
  let grandFinal=0,grandPasses=0,grandCount=0,grandTokens=0; const cache=new Array(NUM_TRIALS);
  // 建造者殿堂 / 金库倍率：每场试炼的「点数」按游戏口径（基础 × pointsMult）显示，与游戏内数字可直接对照
  const mult = guildRewardMultipliers();
  for(let j=0;j<NUM_TRIALS;j++){
    // 试炼内人员列表按「该成员在本场的共享分数（工作量）」降序；同分再按技能等级、角色名，保证结果稳定
    const list=assigned[j];
    const metricsList=list.map(e=>e.metrics);
    for(const e of list) e.score=estimatePersonScore(e.metrics, metricsList);
    list.sort((a,b)=> (b.score - a.score) || (b.metrics.baseLevel - a.metrics.baseLevel) || a.person.name.localeCompare(b.person.name,'zh-Hans-CN'));
    const passes=computePasses(metricsList);
    const fLv=START_LV+LV_PER_PASS*passes;
    grandFinal+=fLv; grandPasses+=passes; grandCount+=list.length;
    const countMult = 1 + COUNT_INFLATION * list.length;
    const reqNext = Math.ceil((BASE_TOTAL_PT + PT_GROWTH * passes) * countMult);
    let sumWork = 0; for (const e of list) sumWork += e.metrics.workP;
    const finalT = START_LV + LV_PER_PASS * passes;
    let rateAtFinal = 0; for (const e of list) rateAtFinal += expectedRate(e.metrics, finalT);
    let sum=0; for(const e of list) sum+=e.person.levels[cfgs[j].skill];
    // 代币 / 当前等级分数 / 最终比例 / 逐阶段时间表（口径对齐 Chen19970809/MWI_Trial_Calculator）
    const tokens = tokenReward(metricsList);
    grandTokens += tokens;
    // 「当前等级所需分数」= 正在进行的那一层；「累计分数」= 之前各层之和
    const targetNeeds = reqNext;
    let cumulativePts = 0;
    for (let p = 0; p < passes; p++) cumulativePts += Math.ceil((BASE_TOTAL_PT + PT_GROWTH * p) * countMult);
    // 最终比例 = 本场剩余时间内的期望得分 ÷ 通关最后一层所需分数
    const sim = simulateTrialProgress(metricsList);
    const timeAtFinal = Math.max(0, sim.timeLeft);
    let totalFinalScore = 0;
    for (const e of list) totalFinalScore += expectedRate(e.metrics, finalT) * timeAtFinal;
    const finalRatio = reqNext > 0 ? (totalFinalScore / reqNext) : 0;
    // 逐阶段时间表：100 级 → 当前最终等级 +10（多列一层「下一阶段」，超时变灰），每 10 级一行
    const stageCount = Math.max(1, Math.round((fLv - START_LV) / LV_PER_PASS) + 1);
    const stages = estimateStageTimes(metricsList, stageCount);
    cache[j]={list,sum,passes,finalLv:fLv,reqNext,sumWork,rateAtFinal,max:cfgs[j].max,skill:cfgs[j].skill,
      tokens,targetNeeds,cumulativePts,finalRatio,stages,pointsMult:mult.pointsMult};
  }
  const assignedIds=new Set(); for(const l of assigned) for(const e of l) assignedIds.add(e.person.id);
  const unassigned=people.filter(p=>!assignedIds.has(p.id)).sort((a,b)=>a.name.localeCompare(b.name,'zh-Hans-CN'));
  const grandBasePoints = grandTokens;
  const guildPoints = grandBasePoints * mult.pointsMult;
  const memberTokens = 0.5 * grandBasePoints * mult.tokenMult;
  const participantBonus = memberTokens * 0.5;
  return {cache,unassigned,grandCount,grandFinal,grandPasses,grandTokens,
    grandBasePoints,guildPoints,memberTokens,participantBonus,
    builderLv:mult.builderLv,treasuryLv:mult.treasuryLv,
    pointsMult:mult.pointsMult,tokenMult:mult.tokenMult,assignment};
}

// === 战斗试炼分配（静态评分，不模拟战斗过程）===
// 链路：成员战力（战斗等级 + 装备 + 战斗加成）× 职业克制 × 定位权重
//      → 队伍原始战力 ÷ 人数膨胀 (1+1%N)(1+2%N) × 定位覆盖系数（缺坦克/缺奶折减）
// 目标 = 2×min(两队有效战力) + 0.25×总和，短板优先且兼顾总量，对应「两场层数之和」。
// 以后若做真实战斗模拟，只需替换 combatTeamScore/combatObjective，下面的搜索框架不动。

// 从主手武器推断职业（历史表格没有逐人职业名单，只给了按职业分组的规则）。
// 主手为 auto 时生效；成员详情里手动选过职业就以手动值为准。
function inferCombatRole(person) {
  const eq = (person && person.equipment) || {};
  const mh = String((eq['主手'] || {}).iconId || '').toLowerCase();
  const oh = String((eq['副手'] || {}).iconId || '').toLowerCase();
  const has = (s, keys) => keys.some(k => s.indexOf(k) >= 0);
  if (has(oh, ['tome_of_healing','healing_tome'])) return 'nanny';
  if (has(mh, ['crossbow'])) return 'crossbow';          // 必须先于 bow
  if (has(mh, ['bow'])) return 'bow';
  if (has(mh, ['bulwark','greatshield','tower_shield','shield','aegis'])) return 'shield';
  if (has(mh, ['trident','staff','scepter','wand'])) {
    if (has(mh, ['frost','ice','rippling','tide','water','aqua'])) return 'water';
    if (has(mh, ['infernal','fire','flame','blazing','ember'])) return 'fire';
    if (has(mh, ['nature','blooming','verdant','bloom'])) return 'natural';
    return 'water';
  }
  if (has(mh, ['flail','bludgeon','hammer','mace','maul','club'])) return 'hammer';
  if (has(mh, ['spear','glaive','halberd','slasher','pike','lance'])) return 'gun';
  if (has(mh, ['sword','blade','saber','rapier','scimitar'])) return 'sword';
  return 'unknown';
}
// 职业一律从主手自动推断（界面不再提供职业字段/手动覆盖）；只有定位允许手动调整。
function memberCombatRole(person) {
  return inferCombatRole(person);
}
function memberCombatPosition(person) {
  const manual = person && person.combatPosition;
  if (manual && combatPositionDef(manual).key === manual) return manual;
  return combatRoleDef(memberCombatRole(person)).pos;   // 自然法师可手动改成 support（辅助治疗）
}
function combatMemberMetrics(person) {
  const role = memberCombatRole(person);
  const position = memberCombatPosition(person);
  const cb = computeCombatBonuses(person);
  const eq = person.equipment || {};
  let gear = 0;
  for (const slot of COMBAT_EQUIP_SLOTS) {
    const it = eq[slot];
    if (!it || !it.iconId) continue;
    gear += (Number(equipItemLevel(it.iconId)) || 0) / 100 + (Number(it.enhance) || 0) / 10;
  }
  const combatLevel = combatLevelOf(person);
  const mult = 1 + (cb.damageBonus || 0) + 0.5 * (cb.attackSpeedBonus || 0) + 0.5 * (cb.castSpeedBonus || 0);
  return { role:role, position:position, power:Math.max(0, (combatLevel + gear) * Math.max(0.05, mult)),
           combatLevel:combatLevel, style:inferCombatStyle(person) };
}
function combatTeamScore(list, encKey) {
  const N = list.length;
  if (!N) return { score:0, raw:0, N:0, tanks:0, supports:0, dps:0, none:0, buffed:0, debuffed:0, coverage:0.7 };
  const enc = combatEncounter(encKey);
  let raw = 0, tanks = 0, supports = 0, dps = 0, none = 0, buffed = 0, debuffed = 0;
  for (const m of list) {
    let k = 1;
    if (enc.good.indexOf(m.role) >= 0) { k *= 1.25; buffed++; }
    if (enc.bad.indexOf(m.role) >= 0)  { k *= 0.80; debuffed++; }
    const posW = m.position === 'tank' ? 0.55 : m.position === 'support' ? 0.70 : 1.0;
    raw += m.power * k * posW;
    if (m.position === 'tank') tanks++;
    else if (m.position === 'support') supports++;
    else if (m.position === 'none') none++;
    else dps++;
  }
  // 文档：每位参与者使怪物 HP +1%、攻速与施法速度 +2%（技能急速 +2/人暂不折算）
  const difficulty = (1 + 0.01 * N) * (1 + 0.02 * N);
  const coverage = 0.70 + 0.15 * Math.min(1, tanks / 1) + 0.15 * Math.min(1, supports / 2);
  return { score:raw / difficulty * coverage, raw:raw, N:N, tanks:tanks, supports:supports,
           dps:dps, none:none, buffed:buffed, debuffed:debuffed, coverage:coverage };
}
function combatObjective(a, b) { return 2 * Math.min(a.score, b.score) + 0.25 * (a.score + b.score); }

function runCombatAssignment(people, cfgs) {
  const P = people.length;
  const mm = people.map(combatMemberMetrics);
  const cap = cfgs.map(c => Math.max(1, Number(c.max) || combatTrialCap()));
  const lists = [[], []];
  const assignment = new Array(P).fill(-1);
  const cur = [null, null];
  const setScore = j => { cur[j] = combatTeamScore(lists[j].map(i => mm[i]), cfgs[j].encounter); };
  const objective = () => combatObjective(cur[0], cur[1]);
  const move = (p, newT) => {
    const oldT = assignment[p];
    if (oldT >= 0) { const i = lists[oldT].indexOf(p); if (i >= 0) lists[oldT].splice(i, 1); }
    if (newT >= 0) lists[newT].push(p);
    assignment[p] = newT;
    if (oldT >= 0) setScore(oldT);
    if (newT >= 0 && newT !== oldT) setScore(newT);
  };
  // 初始：战力降序蛇形分到两场；没有任何战斗数据的人不参加
  const order = Array.from({length:P}, (_, i) => i).sort((a, b) => mm[b].power - mm[a].power);
  for (let k = 0; k < order.length; k++) {
    const p = order[k];
    if (mm[p].power <= 0) continue;
    let dest = -1;
    if (lists[k % 2].length < cap[k % 2]) dest = k % 2;
    else if (lists[1 - k % 2].length < cap[1 - k % 2]) dest = 1 - k % 2;
    if (dest >= 0) { lists[dest].push(p); assignment[p] = dest; }
  }
  setScore(0); setScore(1);
  // 局部搜索：移动/踢出 → 跨场交换 → 候选池替换（与生活试炼同一套邻域，满员时靠第 3 步换人）
  let improved = true, guard = 0;
  while (improved && guard++ < 60) {
    improved = false;
    for (let p = 0; p < P; p++) {
      const oldT = assignment[p], before = objective();
      let best = oldT, bestVal = before;
      for (const newT of [-1, 0, 1]) {
        if (newT === oldT) continue;
        if (newT >= 0 && (lists[newT].length >= cap[newT] || mm[p].power <= 0)) continue;
        move(p, newT);
        const val = objective();
        move(p, oldT);
        if (val > bestVal + 1e-9) { bestVal = val; best = newT; }
      }
      if (best !== oldT) { move(p, best); improved = true; }
    }
    for (let p = 0; p < P; p++) {
      const tp = assignment[p]; if (tp < 0) continue;
      const before = objective(); let bestQ = -1, bestVal = before;
      for (let q = 0; q < P; q++) {
        const tq = assignment[q];
        if (tq < 0 || tq === tp) continue;
        const ip = lists[tp].indexOf(p), iq = lists[tq].indexOf(q);
        if (ip < 0 || iq < 0) continue;
        lists[tp][ip] = q; lists[tq][iq] = p;
        assignment[p] = tq; assignment[q] = tp; setScore(tp); setScore(tq);
        const val = objective();
        lists[tp][ip] = p; lists[tq][iq] = q;
        assignment[p] = tp; assignment[q] = tq; setScore(tp); setScore(tq);
        if (val > bestVal + 1e-9) { bestVal = val; bestQ = q; }
      }
      if (bestQ >= 0) {
        const tq = assignment[bestQ], ip = lists[tp].indexOf(p), iq = lists[tq].indexOf(bestQ);
        lists[tp][ip] = bestQ; lists[tq][iq] = p;
        assignment[p] = tq; assignment[bestQ] = tp; setScore(tp); setScore(tq);
        improved = true;
      }
    }
    for (let p = 0; p < P; p++) {
      if (assignment[p] >= 0 || mm[p].power <= 0) continue;
      const before = objective(); let best = null, bestVal = before;
      for (let j = 0; j < NUM_COMBAT_TRIALS; j++) {
        for (let k = 0; k < lists[j].length; k++) {
          const q = lists[j][k];
          lists[j][k] = p; assignment[p] = j; assignment[q] = -1; setScore(j);
          const val = objective();
          lists[j][k] = q; assignment[p] = -1; assignment[q] = j; setScore(j);
          if (val > bestVal + 1e-9) { bestVal = val; best = { j:j, k:k, q:q }; }
        }
      }
      if (best) {
        lists[best.j][best.k] = p; assignment[p] = best.j; assignment[best.q] = -1;
        setScore(best.j); improved = true;
      }
    }
  }
  const cache = [0, 1].map(j => {
    const list = lists[j].map(i => ({ person:people[i], metrics:mm[i] }));
    list.sort((a, b) => (b.metrics.power - a.metrics.power) || a.person.name.localeCompare(b.person.name, 'zh-Hans-CN'));
    return { list:list, score:cur[j], encounter:cfgs[j].encounter, max:cap[j] };
  });
  const ids = new Set();
  for (const c of cache) for (const e of c.list) ids.add(e.person.id);
  return { cache:cache, assignment:assignment,
           unassigned:people.filter(p => !ids.has(p.id)),
           objective:objective(), rounds:guard };
}

// === SVG Helper ===
function svgIcon(id, w, h) {
  return '<svg viewBox="0 0 50 50" style="width:'+w+'px;height:'+h+'px"><use xlink:href="#'+id+'"></use></svg>';
}

// 统一的 buff 类型 → 加成字段映射（神龛 / 成就 / 房屋共用）。
// 生活试炼推演只用 speed/efficiency/success/gathering/skillLevel；
// damage / attackSpeed / castSpeed / maxHp / maxMp 等战斗向字段先算好，供后续战斗试炼直接取用。
function addBonusByType(out, type, amt, skillId) {
  if (!type || !amt) return;
  switch (type) {
    case 'efficiency':         out.efficiencyBonus = (out.efficiencyBonus||0) + amt; break;
    case 'action_speed': case 'speed': out.speedBonus = (out.speedBonus||0) + amt; break;
    case 'success_rate': case 'enhancing_success': out.successBonus = (out.successBonus||0) + amt; break;
    case 'gathering':          out.gatheringBonus = (out.gatheringBonus||0) + amt; break;
    case 'damage':             out.damageBonus = (out.damageBonus||0) + amt; break;
    case 'attack_speed':       out.attackSpeedBonus = (out.attackSpeedBonus||0) + amt; break;
    case 'cast_speed':         out.castSpeedBonus = (out.castSpeedBonus||0) + amt; break;
    case 'max_hitpoints':      out.maxHpBonus = (out.maxHpBonus||0) + amt; break;
    case 'max_manapoints':     out.maxMpBonus = (out.maxMpBonus||0) + amt; break;
    case 'rare_find':          out.rareFindBonus = (out.rareFindBonus||0) + amt; break;
    case 'essence_find':       out.essenceFindBonus = (out.essenceFindBonus||0) + amt; break;
    case 'wisdom':             out.wisdomBonus = (out.wisdomBonus||0) + amt; break;
    default:
      // <attr>_level：只有与当前技能一致（或未指定技能）时才计入有效等级；
      // 战斗属性等级（attack/defense/... ）不影响生活试炼。
      if (type.slice(-6) === '_level') {
        const attr = type.slice(0, -6);
        if (!skillId || attr === skillId) out.skillLevelBonus = (out.skillLevelBonus||0) + amt;
      }
  }
}

// === Rendering ===
function renderTableHeader() {
  const thead = document.getElementById('member-thead');
  let html = '<tr>';
  html += '<th class="assign-col" title="'+escHtml(t('combatAssignTip'))+'">'+t('assignCol')+'<span style="font-weight:400;color:var(--text-faint);font-size:10px"> '+escHtml(t('combatLifeCol'))+' / '+escHtml(t('combatBattleCol'))+'</span></th>';
  html += '<th class="name-col">'+t('nameCol')+'</th>';
  // 主表两列速览：生活专业（最高 3 项 + 工具）与战斗专业（能力图标 / 战斗等级 / 主手 / 定位）
  html += '<th class="topskill-col" title="'+escHtml(t('topSkillTip'))+'">'+t('topSkillCol')+'</th>';
  html += '<th class="combatspec-col" title="'+escHtml(t('combatSpecTip'))+'">'+t('combatSpecCol')+'</th>';
  // 专业等级(10) / 装备(22) / 房屋(17) / 神龛(10) / 成就(6) 全部个人数据已移入「详情」弹窗（见 openMemberDetail）
  html += '<th class="detail-col">'+t('detailBtn')+'</th>';
  html += '<th></th>';
  html += '</tr>';
  thead.innerHTML = html;
}
function renderAll() {
  document.title = t('title');
  applyTrialCaps();
  renderTableHeader();
  renderTrialCards();
  renderUnassignedPanel();
  renderGuildInputs();
  renderMemberTable();
  renderSummary();
  updateStaticText();
  renderMemberDetailIfOpen();
}

function updateStaticText() {
  document.getElementById('h1-title').textContent = t('title');
  document.getElementById('h2-trial').textContent = t('trialConfig');
  document.getElementById('h2-member').firstChild.textContent = t('memberData') + ' ';
  { const mHint = document.getElementById('member-hint'); if (mHint) mHint.title = t('memberDetailTip'); }
  document.getElementById('btn-add-member').textContent = '+ '+t('addMember');
  document.getElementById('btn-share').textContent = t('share');
  document.getElementById('btn-import-json').textContent = t('importData');
  document.getElementById('btn-export-json').textContent = t('exportData');
  { const bmEl = document.getElementById('btn-bookmark'); if (bmEl) bmEl.textContent = t('bmBtn'); }
  document.getElementById('export-script-link').title = t('exportScriptTitle');
  document.getElementById('btn-calculate').textContent = t('calculate');
  document.getElementById('btn-lang').textContent = t('language');
  syncThemeBtn();
  const connEl = document.getElementById('conn-status');
  if (!state.isShared) connEl.textContent = t('offlineMode');
  else connEl.textContent = t('connected')+': '+state.guild;
  // 全局 buff 文案 + 提示 + 回填输入
  const gbTitle = document.getElementById('h3-global-buff');
  if (gbTitle) gbTitle.firstChild.textContent = t('globalBuffs') + ' ';
  const gbHint = document.getElementById('global-buff-hint');
  if (gbHint) gbHint.title = t('globalBuffsTip');
  const gbMap = [
    ['gathering',       'buffGathering',      'buffGatheringTip'],
    ['production',      'buffProduction',     'buffProductionTip'],
    ['enhancingSpeed',  'buffEnhancingSpeed', 'buffEnhancingSpeedTip'],
  ];
  for (const [k, lblKey, tipKey] of gbMap) {
    const l = document.getElementById('gb-lbl-'+k); if (l) l.textContent = t(lblKey);
    const u = document.getElementById('gb-unit-'+k); if (u) u.textContent = t('levelUnit');
    const inp = document.getElementById('gb-input-'+k);
    const item = inp && inp.parentElement;
    if (item) item.title = t(tipKey);
  }
  syncGlobalBuffInputs();
  // 公会建筑 文案 + 提示 + 回填输入
  const gbBTitle = document.getElementById('h3-guild-buildings');
  if (gbBTitle) gbBTitle.firstChild.textContent = t('guildBuildings') + ' ';
  const gbBHint = document.getElementById('guild-buildings-hint');
  if (gbBHint) gbBHint.title = t('guildBuildingsTip');
  // 顶部建筑栏副标题（“公会全局 · 随共享上传”）
  const gbShared = document.getElementById('guild-buildings-shared');
  if (gbShared) gbShared.textContent = t('guildBuildingsShared');
  syncGuildInputs();
}

function renderTrialCards() {
  const container = document.getElementById('trial-cards');
  applyTrialCaps();   // 人数上限始终由生活营地等级派生，保证显示与算法一致
  const campLv = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number((state.guildBuildings||{}).skilling_encampment) || 0)));
  const capHtml = t('trialSlotsFromCamp')
    .replace('{level}', campLv)
    .replace('{base}', GUILD_BUILDING_SKILLING_BASE_CAP)
    .replace('{per}', GUILD_BUILDING_SKILLING_SLOTS_PER_LEVEL)
    .replace('{cap}', skillingTrialCap());
  applyCombatTrialCaps();
  const capCombatLv = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number((state.guildBuildings||{}).combat_encampment) || 0)));
  const combatCapHtml = t('combatSlotsFromCamp')
    .replace('{level}', capCombatLv)
    .replace('{base}', GUILD_BUILDING_COMBAT_BASE_CAP)
    .replace('{per}', GUILD_BUILDING_COMBAT_SLOTS_PER_LEVEL)
    .replace('{cap}', combatTrialCap());
  const lifeHtml = state.trials.map((cfg, j) => {
    let memberListHtml = '';
    let resultHtml = '';
    if (state.result && state.result.cache[j]) {
      const c = state.result.cache[j];
      if (c.list.length) {
        const rows = c.list.map(e => {
          const lv = Number(e.metrics && e.metrics.baseLevel != null ? e.metrics.baseLevel : e.person.levels[cfg.skill]) || 0;
          const work = Math.round(Number(e.score) || 0);
          return '<div class="tml-row">'
            + '<span class="ml" title="'+escHtml(e.person.name)+'">'+escHtml(e.person.name)+'</span>'
            + '<span class="tml-lv">Lv'+lv+'</span>'
            + '<span class="tml-work" title="'+escHtml(t('mlWorkloadTip'))+'">'+work.toLocaleString()+'</span>'
            + '</div>';
        }).join('');
        memberListHtml = '<div class="tml-head">'
          + '<span class="ml">'+t('mlMember')+'</span>'
          + '<span class="tml-lv">'+t('mlLevel')+'</span>'
          + '<span class="tml-work" title="'+escHtml(t('mlWorkloadTip'))+'">'+t('mlWorkload')+'</span>'
          + '</div>'
          + '<div class="tml-body">'+rows+'</div>';
      }
      // 结果文本对齐 Chen19970809/MWI_Trial_Calculator：前 3 行 —— 到达等级/通关/人数/代币、
      // 团队工作能力与期望秒产出、当前等级所需分数/累计分数/最终比例；
      // 第 4 块改成「逐阶段时间表」：100 级 → 当前最终等级 +10，每 10 级一行（阶段耗时 + 累计耗时）。
      const rateStr = c.rateAtFinal.toFixed(2);
      const ratioStr = (Number(c.finalRatio) || 0) > 0 ? (c.finalRatio * 100).toFixed(2) + '%' : '-';
      const stages = Array.isArray(c.stages) ? c.stages : [];
      // 逐阶段时间表：行 = 「从该等级打到 +10 的这一层」，单关 = 该层耗时，累计 = 通关该层后的总耗时。
      // 累计超过本场时长（1 小时）的行只变灰（正常情况下最后一行就是打满 1 小时到达的最终等级）。
      // 倒序显示：最高阶段在最上面，往下依次回到起始等级
      const stageRows = stages.slice().reverse().map(function(s){
        const over = (s.cum === null) || (Number(s.cum) > TRIAL_DURATION);
        return '<div class="tstage'+(over ? ' is-over' : '')+'">'
          + '<span class="tstage-lv">Lv'+s.lv+'</span>'
          + '<span class="tstage-t">'+formatDuration(s.single)+'</span>'
          + '<span class="tstage-t">'+formatDuration(s.cum)+'</span>'
          + '</div>';
      }).join('');
      resultHtml = '<div class="trial-result">'
        + t('reach')+' Lv'+c.finalLv+' &middot; '+c.passes+t('passes')+' &middot; '+c.list.length+'/'+c.max+t('people')
          +' &middot; '+t('tokens')+': <strong title="'+escHtml(t('trialPointsTip'))+'">'+Math.round(c.tokens * c.pointsMult)
          +'</strong><span style="color:var(--text-faint);font-size:11px" title="'+escHtml(t('trialTokensTip'))+'">（基础 '+Math.floor(c.tokens)+'）</span><br>'
        + t('teamWork')+' '+c.sumWork+' &middot; ~'+rateStr+t('perSec')+' @ Lv'+c.finalLv+'<br>'
        + t('currentLevelNeeds')+' '+c.targetNeeds.toLocaleString()+' '+t('pts')
          +' &middot; '+t('cumulativePts')+' '+c.cumulativePts.toLocaleString()+' '+t('pts')
          +' &middot; '+t('finalRatio')+' '+ratioStr
        + '</div>'
        + (stageRows ? '<div class="trial-stages"><div class="tstage tstage-head">'
          + '<span class="tstage-lv">'+t('stageLevel')+'</span>'
          + '<span class="tstage-t">'+t('singlePassTime')+'</span>'
          + '<span class="tstage-t">'+t('cumulativeTime')+'</span>'
          + '</div><div class="tstage-body">'+stageRows+'</div></div>' : '');
    }
    return '<div class="trial-card">'+
      '<div class="trial-card-header">'+
        '<div class="trial-skill-icon" onclick="openSkillPicker('+j+',this)">'+svgIcon(SKILL_KEYS[cfg.skill],36,36)+'</div>'+
        '<div class="trial-card-info"><div class="trial-card-title">'+t('trial')+' '+(j+1)+'</div><div class="trial-skill-name">'+skillLabel(cfg.skill)+'</div></div>'+
      '</div>'+
      '<div class="trial-max-row"><label>'+t('maxMembers')+':</label><span class="trial-max-value">'+cfg.max+'</span>'+
        '<span class="trial-max-hint" title="'+escHtml(capHtml)+'">'+t('trialSlotsAuto')+'</span></div>'+
      '<div class="trial-member-list'+(memberListHtml ? ' has-head' : '')+'" data-empty="'+t('noAssign')+'">'+memberListHtml+'</div>'+
      resultHtml+
    '</div>';
  }).join('');
  container.innerHTML = lifeHtml;
  // 战斗试炼单独一行，不与 4 张生活试炼卡混排
  const combatWrap = document.getElementById('combat-trial-cards');
  if (combatWrap) combatWrap.innerHTML = renderCombatCardsHtml(combatCapHtml);
}

// 两张战斗试炼卡片：表头（点遭遇图标切换）/ 人数上限 / 成员名单 / 定位统计 / 队伍评分。
function renderCombatCardsHtml(capHtml) {
  const r = state.combatResult;
  const unassignedCount = r ? r.unassigned.length : state.members.length;
  return state.combatTrials.map((cfg, j) => {
    const c = r && r.cache[j];
    const list = (c && c.list) ? c.list : [];
    let memberListHtml = '', resultHtml = '';
    // 定位统计：伤害输出 / 辅助 / 坦克 / 未选择（后者 = 没报名任何战斗试炼的人 + 本场手动设为「未选择」的人）
    const counts = { dps:0, support:0, tank:0, none:unassignedCount };
    for (const e of list) {
      const p = e.metrics.position;
      if (p === 'dps' || p === 'support' || p === 'tank') counts[p]++;
      else counts.none++;
    }
    const posStatHtml = '<div class="combat-pos-stat">'
      + '<div class="cps-title">'+escHtml(t('combatPosStat'))+'</div>'
      + '<div class="cps-line">'+escHtml(t('combatPosDps'))+': <strong>'+counts.dps+'</strong></div>'
      + '<div class="cps-line">'+escHtml(t('combatPosSupport'))+': <strong>'+counts.support+'</strong></div>'
      + '<div class="cps-line">'+escHtml(t('combatPosTank'))+': <strong>'+counts.tank+'</strong></div>'
      + '<div class="cps-line">'+escHtml(t('combatPosNone'))+': <strong>'+counts.none+'</strong></div>'
      + '</div>';
    if (list.length) {
      const rows = list.map(e => {
        const m = e.metrics;
        return '<div class="tml-row">'
          + '<span class="ml" title="'+escHtml(e.person.name+' · '+t('combatLevel')+' Lv'+m.combatLevel
              +' · '+t('combatPosition')+' '+combatPositionLabel(m.position))+'">'+escHtml(e.person.name)+'</span>'
          + '<span class="tml-lv">Lv'+m.combatLevel+'</span>'
          + '<span class="tml-pos">'+escHtml(combatPositionLabel(m.position))+'</span>'
          + '</div>';
      }).join('');
      memberListHtml = '<div class="tml-head">'
        + '<span class="ml">'+escHtml(t('mlMember'))+'</span>'
        + '<span class="tml-lv">'+escHtml(t('combatLevel'))+'</span>'
        + '<span class="tml-work">'+escHtml(t('combatPosition'))+'</span>'
        + '</div><div class="tml-body">'+rows+'</div>';
      const s = c.score;
      resultHtml = '<div class="trial-result">'
        + escHtml(t('combatTeamPower'))+': <strong>'+Math.round(s.score).toLocaleString()+'</strong>'
        + ' &middot; '+list.length+'/'+c.max+escHtml(t('people'))+'<br>'
        + escHtml(tplFill(t('combatCounter'), {good:s.buffed, bad:s.debuffed}))+'<br>'
        + '<span style="color:var(--text-faint);font-size:11px">'+escHtml(t('combatNoSim'))+'</span>'
        + '</div>';
    }
    return '<div class="trial-card is-combat-card">'
      + '<div class="trial-card-header">'
        + '<div class="trial-skill-icon combat-enc-icon" title="'+escHtml(t('combatEncPickerTip'))+'" onclick="openCombatPicker('+j+',this)">'+combatIcon(cfg.encounter, 36, 36)+'</div>'
        + '<div class="trial-card-info"><div class="trial-card-title">'+escHtml(t('combatTrial'))+' '+(j+1)+'</div>'
        + '<div class="trial-skill-name">'+escHtml(combatEncounterLabel(cfg.encounter))+'</div></div>'
      + '</div>'
      + '<div class="trial-max-row"><label>'+escHtml(t('maxMembers'))+':</label><span class="trial-max-value">'+cfg.max+'</span>'
        + '<span class="trial-max-hint" title="'+escHtml(capHtml)+'">'+escHtml(t('combatSlotsAuto'))+'</span></div>'
      + '<div class="trial-member-list'+(memberListHtml ? ' has-head' : '')+'" data-empty="'+escHtml(t('noAssign'))+'">'+memberListHtml+'</div>'
      + posStatHtml
      + resultHtml
    + '</div>';
  }).join('');
}
// 与生活试炼的「点头像 → 弹图标面板」完全一致：这里弹 5 种遭遇图标。
function openCombatPicker(idx, elem) {
  closeSkillPicker();
  const popup = document.createElement('div');
  popup.className = 'skill-picker-popup combat-picker';
  popup.id = 'skill-picker-popup';
  popup.innerHTML = COMBAT_ENCOUNTERS.map(e =>
    '<div class="skill-option'+(state.combatTrials[idx].encounter === e.key ? ' selected' : '')+'"'
      + ' onclick="selectCombatEncounter('+idx+',\''+e.key+'\')" title="'+escHtml(combatLabel(e))+'">'
      + combatIcon(e.key, 32, 32) + '</div>'
  ).join('');
  placeSkillPickerPopup(popup, elem);
  setTimeout(function(){ document.addEventListener('click', closeSkillPickerOnOutside); }, 0);
}
function selectCombatEncounter(idx, key) {
  if (!state.combatTrials[idx]) return;
  closeSkillPicker();
  state.combatTrials[idx].encounter = key;
  state.combatTrials[idx]._ts = Date.now();
  if (state.result && state.members.length > 0) calculate();
  else { renderTrialCards(); renderUnassignedPanel(); }
  saveData();
}

// === 未分配成员面板（计算后展示）===
// 生活未分配 / 战斗未分配 / 两者都未分配，三段上下堆叠，共用一个与试炼卡等宽的栏。
// 挂在 #combat-trial-cards 的第 3 列；renderTrialCards() 会重写容器 innerHTML，
// 所以这里每次都新建节点并 append，保证它始终排在 2 张战斗卡之后。
function renderUnassignedPanel() {
  const wrap = document.getElementById('combat-trial-cards');
  if (!wrap) return;
  const old = document.getElementById('unassigned-panel');
  if (old) old.remove();
  const lifeWrap = document.getElementById('trial-cards');
  // 兼容旧版残留在生活行的面板
  const oldLife = document.getElementById('combat-unassigned-panel');
  if (oldLife) oldLife.remove();
  if (lifeWrap) lifeWrap.classList.remove('has-unassigned');

  const lifeList = (state.result && Array.isArray(state.result.unassigned)) ? state.result.unassigned.slice() : [];
  const combatList = (state.combatResult && Array.isArray(state.combatResult.unassigned)) ? state.combatResult.unassigned.slice() : [];
  const combatNames = {};
  for (const p of combatList) combatNames[String(p.name || '')] = true;
  const bothList = lifeList.filter(p => combatNames[String(p.name || '')]);
  const show = lifeList.length > 0 || combatList.length > 0;
  wrap.classList.toggle('has-unassigned', show);
  if (!show) return;

  const section = function(title, list) {
    list.sort(function(a, b){ return String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN'); });
    const rows = list.map(function(p){
      return '<div class="trial-member-item"><span class="ml">'+escHtml(p.name || '-')+'</span></div>';
    }).join('');
    return '<div class="unassigned-seg">'
      + '<div class="unassigned-head"><span class="unassigned-title">'+escHtml(title)
      + ' <span class="unassigned-num">'+list.length+'</span> '+escHtml(t('people'))+'</span></div>'
      + '<div class="trial-member-list">'+rows+'</div></div>';
  };
  const el = document.createElement('div');
  el.className = 'unassigned-panel';
  el.id = 'unassigned-panel';
  el.innerHTML = section(t('unassignedLife'), lifeList)
    + section(t('unassignedCombat'), combatList)
    + section(t('unassignedBoth'), bothList);
  wrap.appendChild(el);
}

function shrineDefsList() {
  if (typeof GUILD_SHRINE_DEFS !== 'undefined' && GUILD_SHRINE_DEFS.length) return GUILD_SHRINE_DEFS;
  const buffs = (typeof GUILD_SHRINE_SKILL_BUFFS !== 'undefined') ? GUILD_SHRINE_SKILL_BUFFS : {};
  return GUILD_SHRINE_KEYS.map(k => ({ key:k, zh:k, en:k, icon:'guild_shrine_'+k,
    type:(buffs[k]||{}).type, flatPerLevel:(buffs[k]||{}).flatPerLevel, affectsTrial:(k==='force'||k==='tempo') }));
}
// 注：角色名后不再显示神龛等级（神龛改在成员详情弹窗编辑），原 memberShrineBadgeText / personalShrineBadge 已移除

// 成就档位（成员级「个人持久化数据」，逐成员可编辑并随共享上传）。
// 只有 Beginner/Adept 两档会影响试炼指标，实际加成数值仍由 EMBEDDED_CLIENT_DATA.achievementTierDetailMap 决定。
function achievementTiersList() {
  return (typeof ACHIEVEMENT_TIERS !== 'undefined' && ACHIEVEMENT_TIERS.length) ? ACHIEVEMENT_TIERS : [];
}
// 成员勾选的档位 → 游戏 hrid 布尔表（applyAchievementTierBuffs 的入参格式）
function memberAchievementValue(p) {
  if (!p || !p.achievements) return null;
  const val = {};
  for (const d of achievementTiersList()) if (p.achievements[d.key]) val[d.hrid] = true;
  return val;
}
function memberAchievementDone(p, key) {
  return !!(p && p.achievements && p.achievements[key]);
}
// 导入 profile 的成就信息 → 成员可编辑的档位勾选（个人持久化数据）
function materializeMemberAchievements(profile) {
  const out = {};
  for (const d of achievementTiersList()) out[d.key] = false;
  if (!profile) return out;
  let value = null;
  if (profile.achievementsValue && typeof profile.achievementsValue === 'object' && !Array.isArray(profile.achievementsValue)) {
    value = profile.achievementsValue;
  } else {
    // 共享资料里成就常见为数组 characterAchievements（也可能叫 achievements）
    const rawMap = normalizeAchievementsMap(profile.achievements || profile.characterAchievements);
    if (rawMap && typeof computeAchievementsValue === 'function') value = computeAchievementsValue(rawMap);
  }
  if (value && typeof value === 'object') {
    for (const d of achievementTiersList()) if (value[d.hrid] === true) out[d.key] = true;
  }
  return out;
}

function renderMemberTable() {
  const tbody = document.getElementById('member-tbody');
  // 装备数据归一化（旧「一槽一件」的身体/腿部/背部 → 生活装备「拥有制」集合；幂等）
  for (const p of state.members) normalizeMemberEquip(p);
  if (state.members.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="color:var(--text-faint);padding:20px">'+t('noMembers')+'</td></tr>';
    return;
  }
  tbody.innerHTML = state.members.map(p => {
    const assign = state.assignment ? state.assignment[p.id] : -1;
    const cAssign = state.combatAssignment ? state.combatAssignment[p.id] : -1;
    // 「分配」列并列显示两套独立报名：左生活试炼图标，右战斗试炼徽标（每人可各报 1 场）
    let lifeContent;
    if (assign >= 0 && state.trials[assign]) {
      lifeContent = '<span class="assign-life assign-T'+(assign+1)+'" title="'+escHtml(t('combatLifeCol')+' '+(assign+1)+' · '+skillLabel(state.trials[assign].skill))+'">'
        + svgIcon(SKILL_KEYS[state.trials[assign].skill], 20, 20) + '</span>';
    } else {
      lifeContent = '<span class="assign-life assign-none">-</span>';
    }
    let combatContent;
    if (cAssign >= 0 && state.combatTrials[cAssign]) {
      combatContent = '<span class="assign-combat assign-C'+(cAssign+1)+'" title="'+escHtml(t('combatBattleCol')+' '+(cAssign+1)+' · '+combatEncounterLabel(state.combatTrials[cAssign].encounter))+'">'
        + combatIcon(state.combatTrials[cAssign].encounter, 20, 20) + '</span>';
    } else {
      combatContent = '<span class="assign-combat assign-none">-</span>';
    }
    // 专业 / 装备 / 房屋 / 神龛 / 成就 全部个人数据都在「详情」弹窗里编辑（见 openMemberDetail）
    return '<tr>'+
      '<td class="assign-cell" title="'+escHtml(t('combatAssignTip'))+'"><span class="assign-pair">'+lifeContent+combatContent+'</span></td>'+
      '<td class="name-cell"><input type="text" value="'+escHtml(p.name)+'" onchange="updateMemberName('+p.id+',this.value)"></td>'+
      '<td class="topskill-cell" title="'+escHtml(t('topSkillTip'))+'">'+memberTopSkillsHtml(p)+'</td>'+
      '<td class="combatspec-cell">'+memberCombatSpecHtml(p)+'</td>'+
      '<td class="detail-cell"><button class="btn btn-sm" onclick="openMemberDetail('+p.id+')">'+t('detailBtn')+'</button></td>'+
      '<td><button class="btn btn-sm btn-danger" onclick="removeMember('+p.id+')">'+t('deleteBtn')+'</button></td>'+
    '</tr>';
  }).join('');
}

// === 主表「生活专业」/「战斗专业」两列的渲染 ===
// 成员等级最高的 n 个专业（等级降序，同等级按技能顺序稳定）；等级为 0 的不列出（全 0 → 空数组）
function memberTopSkills(p, n) {
  const arr = [];
  for (let s = 0; s < SKILL_KEYS.length; s++) arr.push({ idx:s, lv:Number((p.levels||[])[s]) || 0 });
  arr.sort(function(a, b){ return (b.lv - a.lv) || (a.idx - b.idx); });
  return arr.slice(0, n).filter(function(x){ return x.lv > 0; });
}
// 某成员在某槽位已选的装备（未选 → null）
function equippedItem(p, slot) {
  const eq = p && p.equipment && p.equipment[slot];
  return (eq && eq.iconId) ? eq : null;
}
// 装备显示名：生活装备家族用中文名，其余（工具 / 武器）与装备选择器一致，用 iconId 去下划线
function equipDisplayName(iconId) {
  const base = iconBaseId(iconId);
  const fams = (typeof EQUIP_FAMILIES !== 'undefined') ? EQUIP_FAMILIES : {};
  for (const s in fams) for (const f of fams[s]) if (f.id === base) return familyName(base, f.name);
  return familyName(base);
}
// 「生活专业」单元格：3 个胶囊（技能图标 + 等级 + 对应工具图标）
function memberTopSkillsHtml(p) {
  const top = memberTopSkills(p, 3);
  if (!top.length) return '<span class="ts-empty">-</span>';
  return '<span class="ts-list">' + top.map(function(it){
    const key = SKILL_KEYS[it.idx];
    const toolSlot = SKILL_TOOL_SLOT[key];
    const eq = toolSlot ? equippedItem(p, toolSlot) : null;
    const ttl = skillLabel(it.idx) + ' Lv' + it.lv + ' · ' + (toolSlot || '-')
      + '：' + (eq ? equipDisplayName(eq.iconId) + ' +' + (eq.enhance||0) : t('noToolEquipped'));
    return '<span class="ts-chip" title="'+escHtml(ttl)+'">'
      + svgIcon(SKILL_KEYS[it.idx], 18, 18)
      + '<span class="ts-lv">'+it.lv+'</span>'
      + (eq
          ? '<span class="ts-tool">'+svgIcon(eq.iconId, 16, 16)+'</span>'
          : '<span class="ts-tool is-none" title="'+escHtml(t('noToolEquipped'))+'"></span>')
      + '</span>';
  }).join('') + '</span>';
}
// 「主手」单元格：装备图标 + 强化角标（未选 → '-'）
function memberMainHandHtml(p) {
  const eq = equippedItem(p, '主手');
  if (!eq) return '<span class="mini-equip is-empty" title="'+escHtml(t('noMainHand'))+'">-</span>';
  const ttl = equipDisplayName(eq.iconId) + ' +' + (eq.enhance||0);
  return '<span class="mini-equip" title="'+escHtml(ttl)+'">'+svgIcon(eq.iconId, 26, 26)
    + '<span class="mini-enh">+'+(eq.enhance||0)+'</span></span>';
}
// 「战斗专业」单元格：战斗能力图标（按主手对应防御/近战/远程/魔法）+ 战斗等级 + 主手 + 可改定位。
// 不用 ts-chip（那是生活专业列的胶囊样式）；职业不再单独出现，一律由主手自动推断。
function memberCombatSpecHtml(p) {
  const style = inferCombatStyle(p);
  const lv = combatLevelOf(p);
  // 下拉只列 4 个具体定位，不再有「自动推断」；导入资料时已按主手分配好，旧备份由 memberCombatPosition 兜底。
  const curPos = memberCombatPosition(p);
  const opts = COMBAT_POSITIONS.map(x => '<option value="'+x.key+'"'+(curPos === x.key ? ' selected' : '')+'>'
      + escHtml(combatLabel(x)) + '</option>').join('');
  return '<span class="cs-list" title="'+escHtml(t('combatSpecTip'))+'">'
    + (style ? '<span class="cs-style">'+svgIcon(style, 18, 18)+'</span>'
             : '<span class="cs-style is-none" title="'+escHtml(t('noMainHand'))+'">-</span>')
    + '<span class="cs-lv">'+lv+'</span>'
    + '<span class="cs-mh">'+memberMainHandHtml(p)+'</span>'
    + '<select class="cs-pos" title="'+escHtml(t('combatPosition'))+'" onchange="updateMemberCombatPosition('+p.id+',this.value)">'+opts+'</select>'
    + '</span>';
}

// === 成员详情弹窗：专业 / 装备 / 房屋 / 神龛 / 成就 等个人数据集中编辑 ===
// memberDetailId 记录当前打开的成员（null = 未打开）；渲染前用它判断是否需要刷新弹窗。
let memberDetailId = null;
// 详情弹窗当前标签页：'profile'（个人资料，可编辑）| 'stats'（生活属性，只读推演指标）
let memberDetailTab = 'profile';
function switchMemberDetailTab(tab) {
  memberDetailTab = (tab === 'stats') ? 'stats' : 'profile';
  renderMemberDetail(memberDetailId);
}
function openMemberDetail(id) {
  const p = state.members.find(x => x.id === id);
  if (!p) return;
  memberDetailId = id;
  memberDetailTab = 'profile';
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'member-detail-overlay';
  overlay.onclick = (e) => { if (e.target === overlay) closeMemberDetail(); };
  overlay.innerHTML = '<div class="modal-dialog" style="max-width:920px">'
    + '<div class="modal-title"><span id="member-detail-title"></span><button class="modal-close" onclick="closeMemberDetail()">&times;</button></div>'
    + '<div class="detail-body" id="member-detail-body"></div>'
    + '<div class="modal-actions"><button class="btn btn-primary" onclick="closeMemberDetail()">'+t('confirm')+'</button></div>'
    + '</div>';
  document.body.appendChild(overlay);
  renderMemberDetail(id);
}
function closeMemberDetail() {
  memberDetailId = null;
  const o = document.getElementById('member-detail-overlay');
  if (o) o.remove();
}
// 弹窗打开时，成员数据变化后刷新其内容（未打开则什么都不做）
function renderMemberDetailIfOpen(id) {
  if (memberDetailId === null) return;
  if (id !== undefined && id !== memberDetailId) {
    // 该成员已被删除 → 关掉弹窗
    if (!state.members.some(x => x.id === memberDetailId)) { closeMemberDetail(); }
    return;
  }
  renderMemberDetail(memberDetailId);
}
function renderMemberDetail(id) {
  const p = state.members.find(x => x.id === id);
  if (!p) { closeMemberDetail(); return; }
  normalizeMemberEquip(p);
  const en = (state.lang === 'en');
  const titleEl = document.getElementById('member-detail-title');
  if (titleEl) titleEl.textContent = (p.name || '') + ' · ' + t('memberDetail');
  const body = document.getElementById('member-detail-body');
  if (!body) return;
  // 1) 专业等级：10 项生活技能 + 7 项战斗技能，逐人可编辑，随共享数据上传
  let skillHtml = '';
  for (let s = 0; s < 10; s++) {
    skillHtml += '<label class="detail-item" title="'+escHtml(skillLabel(s))+'">'
      + svgIcon(SKILL_KEYS[s], 20, 20)
      + '<span class="di-label">'+escHtml(skillLabel(s))+'</span>'
      + '<input type="number" value="'+(p.levels[s]||0)+'" min="0" max="999" onchange="updateSkillLevel('+p.id+','+s+',this.value)"></label>';
  }
  let combatSkillHtml = '';
  COMBAT_SKILL_KEYS.forEach(function(k, i) {
    const label = combatSkillLabel(k);
    combatSkillHtml += '<label class="detail-item" title="'+escHtml(label)+'">'
      + svgIcon(k, 20, 20)
      + '<span class="di-label">'+escHtml(label)+'</span>'
      + '<input type="number" value="'+((p.combatSkills||[])[i]||0)+'" min="0" max="999" onchange="updateMemberCombatSkill('+p.id+','+i+',this.value)"></label>';
  });
  const skillRowsHtml = '<div class="detail-rows">'
    + '<div class="detail-row"><span class="detail-row-label">'+escHtml(t('detailSkillLifeRow'))+'</span><div class="detail-grid cols-5">'+skillHtml+'</div></div>'
    + '<div class="detail-row"><span class="detail-row-label">'+escHtml(t('detailSkillCombatRow'))+'</span><div class="detail-grid cols-5">'+combatSkillHtml+'</div></div>'
    + '</div>';
  // 2) 装备三区：① 生活装备（勾选制）② 生活·战斗两用（整槽勾选）③ 战斗装备（配装单选）+ 生活工具
  const singleEquipCell = (slot) => {
    const lbl = equipLabel(EQUIP_TYPES.indexOf(slot));
    const eq = p.equipment && p.equipment[slot];
    return '<div class="detail-item equip-item" title="'+escHtml(lbl)+'">'
      + '<span class="di-label">'+escHtml(lbl)+'</span>'
      + (eq && eq.iconId
          ? '<div class="equip-cell" onclick="openEquipPicker('+p.id+',\''+slot+'\')">'+svgIcon(eq.iconId,24,24)+'<span class="enhance-badge">+'+(eq.enhance||0)+'</span></div>'
          : '<div class="equip-cell empty" onclick="openEquipPicker('+p.id+',\''+slot+'\')"></div>')
      + '</div>';
  };
  // 一个装备家族 = 一个方格（与工具 / 战斗装备的 equip-cell 同款，只有图标，物品名放悬停提示）。
  // 点格子 = 打开强化小面板；未拥有 → 虚线框 + 图标灰度；已拥有 → 实线高亮 + 左上角标「★ +N」（★ 在强化等级左边）。
  const familyChip = (slot, fam) => {
    const st = ownedEntry(p, slot, fam.id) || { enh: 0, refined: false };
    const on = ownedEntry(p, slot, fam.id) != null;
    const nm = familyName(fam.id, fam.name);
    const ttl = nm + ' · ' + equipLabel(EQUIP_TYPES.indexOf(slot)) + (fam.refined ? ' · ' + t('refineToggle') : '');
    const iconId = fam.refined && st.refined ? fam.id + '_refined' : fam.id;
    return '<div class="equip-cell own-cell' + (on ? ' is-owned' : ' is-off') + '" title="'+escHtml(ttl)+'"'
      + ' onclick="openEquipEnhPanel('+p.id+',\''+slot+'\',\''+fam.id+'\',this)">'
      + svgIcon(iconId, 26, 26)
      + (on ? '<span class="own-badges">'
          + (st.refined ? '<span class="refine-star">\u2605</span>' : '')
          + '<span class="enhance-badge">+'+st.enh+'</span>'
          + '</span>' : '')
      + '</div>';
  };
  const familyRow = (slot, label) => {
    const fams = equipFamilies(slot);
    if (!fams.length) return '';
    return '<div class="own-row"><span class="own-row-label">'+escHtml(label)+'</span>'
      + '<span class="own-chips">'+fams.map(f => familyChip(slot, f)).join('')+'</span></div>';
  };
  // ① 生活装备（只加生活技能加成）：上衣/下装/披风 可多件（同槽位择优）；头部/手部/脚部/副手 各 1 件
  let lifeRows = '';
  for (const slot of ['身体','腿部','背部']) lifeRows += familyRow(slot, lifeSlotLabel(slot));
  const singleLife = ['头部','手部','脚部','副手'].map(s => equipFamilies(s).map(f => familyChip(s, f)).join('')).join('');
  if (singleLife) lifeRows += '<div class="own-row"><span class="own-row-label">'+escHtml(t('lifeSingleRow'))+'</span><span class="own-chips">'+singleLife+'</span></div>';
  // ② 生活 · 战斗两用（项链/耳环/戒指/袋子）：一槽一件（生活件与战斗件互替）→ 与生活工具同款「配装选择器」
  let hybridHtml = '';
  for (const slot of HYBRID_SLOTS) hybridHtml += singleEquipCell(slot);
  // 生活工具（唯一一件）：10 个单选槽
  let toolHtml = '';
  for (const slot of TOOL_SLOTS) toolHtml += singleEquipCell(slot);
  // ③ 战斗装备（配装制：一槽一件）
  let combatHtml = '';
  for (const slot of COMBAT_EQUIP_SLOTS) combatHtml += singleEquipCell(slot);
  // 3) 房屋：17 房间（10 生活 + 7 战斗），战斗房间置灰
  let houseHtml = '';
  for (const d of houseRoomDefsList()) {
    const cls = 'detail-item' + (d.affectsTrial ? '' : ' is-inactive');
    const scope = d.affectsTrial ? t('shrineAffectsTrial') : t('shrineCombatOnly');
    houseHtml += '<label class="'+cls+'" title="'+escHtml((en?d.en:d.zh)+' · '+(en?d.effectEn:d.effectZh)+' · '+scope)+'">'
      + svgIcon(d.icon || ('house_'+d.key), 20, 20)
      + '<span class="di-label">'+escHtml(en?d.en:d.zh)+'</span>'
      + '<input type="number" value="'+houseRoomLevel(p, d.key)+'" min="0" max="'+HOUSE_ROOM_MAX_LEVEL+'" onchange="updateMemberHouseRoom('+p.id+',\''+d.key+'\',this.value)"></label>';
  }
  // 4) 神龛：10 槽位（5 座 × 生活/战斗），分两行 —— 上行生活类、下行战斗类；不影响试炼推演的置灰
  const shrineItem = (s) => {
    const cls = 'detail-item' + (s.affectsTrial ? '' : ' is-inactive');
    const scope = s.affectsTrial ? t('shrineAffectsTrial') : (s.affectsCombat ? t('shrineCombatOnly') : t('shrineNotAffectsTrial'));
    const full = (en ? s.en : s.zh);
    // 标签只保留神龛本名（去掉「神龛」二字与「（生活）/（战斗）」后缀）—— 变体由分行的「生活类 / 战斗类」标签表达
    const short = full.replace(/神龛/g, '').replace(/ Shrine/g, '')
      .replace(/\s*[（(](生活|战斗|Skilling|Combat)[）)]/g, '').trim() || full;
    return '<label class="'+cls+'" title="'+escHtml(full+': '+(en?s.effectEn:s.effectZh)+' · '+scope)+'">'
      + svgIcon(s.icon || ('guild_shrine_'+s.shrine), 20, 20)
      + '<span class="di-label">'+escHtml(short)+'</span>'
      + '<input type="number" value="'+memberShrineLevel(p, s.slot)+'" min="0" max="'+GUILD_SHRINE_MAX_LEVEL+'" onchange="updateMemberShrine('+p.id+',\''+s.slot+'\',this.value)"></label>';
  };
  const skillingSlotList = shrineSlotsList().filter(s => s.kind !== 'combat');
  const combatSlotList = shrineSlotsList().filter(s => s.kind === 'combat');
  const shrineHtml = (skillingSlotList.length || combatSlotList.length)
    ? '<div class="detail-rows">'
      + '<div class="detail-row"><span class="detail-row-label">'+escHtml(t('detailShrineSkillingRow'))+'</span><div class="detail-grid cols-5">'+skillingSlotList.map(shrineItem).join('')+'</div></div>'
      + '<div class="detail-row"><span class="detail-row-label">'+escHtml(t('detailShrineCombatRow'))+'</span><div class="detail-grid cols-5">'+combatSlotList.map(shrineItem).join('')+'</div></div>'
      + '</div>'
    : '';
  // 5) 成就完成：6 档勾选（不影响试炼推演的置灰 —— 新手/老手/精英）
  let achHtml = '';
  for (const d of achievementTiersList()) {
    const cls = 'detail-item' + (d.affectsTrial ? '' : ' is-inactive');
    const req = d.total ? (' · '+(en ? 'needs all '+d.total : '需该档全部 '+d.total+' 项')) : '';
    achHtml += '<label class="'+cls+'" title="'+escHtml((en?d.en:d.zh)+' · '+(en?d.effectEn:d.effectZh)+req)+'">'
      + '<input type="checkbox"'+(memberAchievementDone(p, d.key) ? ' checked' : '')
      + ' onchange="updateMemberAchievement('+p.id+',\''+d.key+'\',this.checked)">'
      + '<span class="di-label">'+escHtml(en?d.en:d.zh)+'<span class="di-sub">'+escHtml(en?d.effectEn:d.effectZh)+'</span></span></label>';
  }
  // 区块顺序：专业 → 装备 → 房屋 → 神龛 → 成就完成
  const profileHtml =
    '<div class="detail-section"><div class="detail-section-title" title="'+escHtml(t('detailSkillTip'))+'">'+escHtml(t('detailSkillSec'))+'</div>'+skillRowsHtml+'</div>'
    + '<div class="detail-section"><div class="detail-section-title" title="'+escHtml(t('detailEquipTip'))+'">'+escHtml(t('detailEquipSec'))+'</div>'
      + '<div class="detail-subtitle" title="'+escHtml(t('lifeEquipTip'))+'">'+escHtml(t('lifeEquipSec'))+'</div>'
      + '<div class="own-rows">'+lifeRows+'</div>'
      + '<div class="detail-subtitle" title="'+escHtml(t('hybridEquipTip'))+'">'+escHtml(t('hybridEquipSec'))+'</div>'
      + '<div class="detail-grid">'+hybridHtml+'</div>'
      + '<div class="detail-subtitle" title="'+escHtml(t('lifeToolsTip'))+'">'+escHtml(t('lifeToolsSec'))+'</div>'
      + '<div class="detail-grid">'+toolHtml+'</div>'
      + '<div class="detail-subtitle" title="'+escHtml(t('combatEquipTip'))+'">'+escHtml(t('combatEquipSec'))+'</div>'
      + '<div class="detail-grid">'+combatHtml+'</div>'
      + '</div>'
    + '<div class="detail-section"><div class="detail-section-title" title="'+escHtml(t('houseRoomsTip'))+'">'+escHtml(t('detailHouseSec'))+'</div><div class="detail-grid">'+houseHtml+'</div></div>'
    + '<div class="detail-section"><div class="detail-section-title" title="'+escHtml(t('guildShrinePerMemberTip'))+'">'+escHtml(t('detailShrineSec'))+'</div>'+shrineHtml+'</div>'
    + '<div class="detail-section"><div class="detail-section-title" title="'+escHtml(t('achievementsTip'))+'">'+escHtml(t('detailAchSec'))+'</div><div class="detail-grid">'+achHtml+'</div></div>';

  // 标签页：① 个人资料（以上全部编辑项）② 生活属性（只读推演指标，见 renderLifeStatsHtml）
  const tab = (memberDetailTab === 'stats') ? 'stats' : 'profile';
  body.innerHTML =
    '<div class="detail-tabs">'
      + '<button class="detail-tab'+(tab === 'profile' ? ' active' : '')+'" onclick="switchMemberDetailTab(\'profile\')">'+escHtml(t('detailTabProfile'))+'</button>'
      + '<button class="detail-tab'+(tab === 'stats' ? ' active' : '')+'" onclick="switchMemberDetailTab(\'stats\')">'+escHtml(t('detailTabStats'))+'</button>'
    + '</div>'
    + '<div class="detail-page">'+(tab === 'stats' ? renderLifeStatsHtml(p) : profileHtml)+'</div>';
}

// === 生活属性标签页 ===
// 口径与试炼推演完全一致（computePersonSkillMetrics）；悬停说明的分行结构与来源分解对齐
// Chen19970809/MWI_Trial_Calculator 的 lvTip / srTip / wpTip / speedTip / dpTip。
//   等级     = 基础等级 + 公会建筑等级加成（房屋 / 装备 / 成就里的等级加成不计入）
//   成功率   = successRate(有效等级, 目标等级, 成功率加成)，成功率加成只有强化技能生效
//   工作能力 = ⌊有效等级 × (1 + 效率加成)⌋
//   单次速度 = 10 秒 ÷ (1 + 速度加成)
//   双倍概率 = 采集 / 美食加成合计（0 ~ 100%）
// 悬停里的来源列表由 srcAllowed() 过滤：房屋只列在效率（和强化的速度/成功率）、
// 全局只列在实际有该类 buff 的技能、公会建筑只列在等级，避免出现恒为 0% 的归因。
// 目标等级：页面可动态配置（默认 100），只影响本页成功率展示，不改变试炼推演结果。
const LIFE_TARGET_LV_DEFAULT = 100;
let lifeTargetLv = LIFE_TARGET_LV_DEFAULT;
try { const v0 = Number(localStorage.getItem('mwi_life_target_lv')); if (Number.isFinite(v0) && v0 > 0) lifeTargetLv = Math.max(10, Math.round(Math.floor(v0) / 10) * 10); } catch(e) {}
// 目标等级按「10 级」为最小调整单位（与试炼等级台阶一致），输入非整十时就近取整到 10 的倍数
function setLifeTargetLevel(val) {
  const n = Math.floor(Number(val));
  lifeTargetLv = (Number.isFinite(n) && n > 0) ? Math.min(9990, Math.max(10, Math.round(n / 10) * 10)) : LIFE_TARGET_LV_DEFAULT;
  try { localStorage.setItem('mwi_life_target_lv', String(lifeTargetLv)); } catch(e) {}
  renderMemberDetail(memberDetailId);
}
function fmtLvNum(v) {
  const n = Number(v) || 0;
  return String(Math.round(n * 10) / 10);
}
function fmtPct(v, digits) {
  return ((Number(v) || 0) * 100).toFixed(digits === undefined ? 1 : digits) + '%';
}
// 不带 % 的百分比数值（tooltip 模板里已经写了 %，占位符只放数字）
function fmtPctNum(v, digits) {
  return ((Number(v) || 0) * 100).toFixed(digits === undefined ? 1 : digits);
}
function fillTip(tpl, map) {
  let s = String(tpl);
  for (const k in map) s = s.split('{'+k+'}').join(String(map[k]));
  return s;
}
// 来源对象 → tooltip 占位符：asLv=true 按等级（1 位小数），否则按百分比（1 位 / 2 位小数）
function srcTipVars(src, digits) {
  const z = src || {};
  const f = (digits === null)
    ? function(x){ return fmtLvNum(x); }
    : function(x){ return fmtPctNum(x, digits === undefined ? 1 : digits); };
  return {
    equip: f(z.equip), achievement: f(z.achievement), buffHouse: f(z.buffHouse),
    buffServer: f(z.buffServer), buffOther: f(z.buffOther), global: f(z.global),
    building: f(z.building), shrine: f(z.shrine)
  };
}
// 「哪些来源有可能影响该指标」——按游戏数据写死，不可能影响的不进悬停文本（避免一排 0% 噪声）：
//   房屋：10 个生活房间都只给效率 +1.5%/级；只有强化房屋（天文台）额外给行动速度 +1%/级、强化成功率 +0.05%/级
//   全局 buff：采集类只有 gathering（双倍），生产类才有效率，强化只有行动速度，全局没有成功率加成
//   公会建筑：只给技能等级，不给效率 / 速度 / 双倍
//   神龛：生活向只有 力量（效率）/ 节奏（速度）
//   全服 / 其他 buff：本项目没有该聚合数据，恒为 0，直接不展示
const SRC_ORDER = ['equip','achievement','buffHouse','global','building','shrine'];
function srcAllowed(key, metric, skillId) {
  const isProd = PRODUCTION_SKILL_IDS.has(skillId);
  const isGath = GATHERING_SKILL_IDS.has(skillId);
  const isEnh = skillId === 'enhancing';
  if (key === 'equip' || key === 'achievement') return true;
  if (key === 'buffHouse') {
    // 9 个生活房间（奶牛棚…实验室）只给效率；强化房间（天文台）只给行动速度 + 强化成功率
    if (metric === 'efficiency') return !isEnh;
    return isEnh && (metric === 'speed' || metric === 'success');
  }
  if (key === 'global') {
    if (metric === 'efficiency') return isProd;
    if (metric === 'speed') return isEnh;
    if (metric === 'gathering') return isGath;
    return false;
  }
  if (key === 'building') return metric === 'skillLevel';
  if (key === 'shrine') return metric === 'efficiency' || metric === 'speed';
  return false;
}
// 来源文本：「装备 2.0% / 成就 1.0%」，只拼允许的来源
function srcListTip(src, metric, skillId, digits) {
  const z = src || {};
  const d = (digits === undefined) ? 1 : digits;
  const parts = [];
  for (const k of SRC_ORDER) {
    if (!srcAllowed(k, metric, skillId)) continue;
    let label;
    if (k === 'equip') label = t('srcEquip');
    else if (k === 'achievement') label = t('srcAchievement');
    else if (k === 'buffHouse') label = t('srcHouse');
    else if (k === 'global') label = t('srcGlobal');
    else if (k === 'building') label = t('srcBuilding');
    else label = (metric === 'speed') ? t('srcShrineTempo') : t('srcShrineForce');
    parts.push(label + ' ' + fmtPctNum(z[k], d) + '%');
  }
  return parts.join(' / ');
}
function renderLifeStatsHtml(p) {
  const tgtLv = lifeTargetLv;
  let rows = '';
  for (let s = 0; s < SKILL_KEYS.length; s++) {
    const m = computePersonSkillMetrics(p, s);
    const src = m.sources || {};
    const emp = { equip:0, buffHouse:0, buffServer:0, buffOther:0, buffTotal:0, achievement:0, global:0, building:0, shrine:0, total:0 };
    const srcLv = src.skillLevel || emp;
    const srcSr = src.success || emp;
    const srcEff = src.efficiency || emp;
    const srcSpd = src.speed || emp;
    const srcGat = src.gathering || emp;
    const sr = successRate(m.effLevel, tgtLv, m.successBonus);
    const zero = !(Number(m.baseLevel) > 0);
    const lvBonus = Number(m.effLevel) - Number(m.baseLevel);
    const skillId = SKILL_KEYS[s];
    const isEnh = skillId === 'enhancing';

    // 等级：基础 + 各来源等级加成 = 有效等级
    const lvTip = fillTip(t('lsLevelTip'), Object.assign(srcTipVars(srcLv, null), {
      base: fmtLvNum(m.baseLevel), eff: fmtLvNum(m.effLevel)
    }));
    // 成功率：等级差 + 各来源成功率加成（成功率加成只有强化技能吃 → 其它技能用无加成版模板）
    const delta = m.effLevel - tgtLv;
    const perLv = delta >= 0 ? SUCCESS_ABOVE : SUCCESS_BELOW;
    const rawRate = SUCCESS_BASE * (1 + perLv * delta + m.successBonus);
    const srTip = fillTip(t(isEnh ? 'lsSuccessTip' : 'lsSuccessTipPlain'), {
      effLv: fmtLvNum(m.effLevel), targetLv: fmtLvNum(tgtLv), delta: fmtLvNum(delta),
      cmp: delta >= 0 ? t('lsLevelAboveTarget') : t('lsLevelBelowTarget'),
      adjPct: (perLv * 100).toFixed(1), levelAdj: (perLv * delta * 100).toFixed(1),
      successBonus: fmtPctNum(m.successBonus, 2),
      srcList: srcListTip(srcSr, 'success', skillId, 2),
      basePct: (SUCCESS_BASE * 100).toFixed(2), rawPct: (rawRate * 100).toFixed(2), pct: (sr * 100).toFixed(2)
    });
    // 工作能力：有效等级 × (1 + 效率加成) 向下取整
    const wpTip = fillTip(t('lsWorkTip'), {
      effLv: fmtLvNum(m.effLevel), efficiencyBonus: fmtPctNum(m.efficiencyBonus, 1),
      effMult: (1 + m.efficiencyBonus).toFixed(3), raw: (m.effLevel * (1 + m.efficiencyBonus)).toFixed(2),
      workP: Math.floor(m.workP), srcList: srcListTip(srcEff, 'efficiency', skillId, 1)
    });
    // 单次速度：基础 10 秒 ÷ (1 + 速度加成)
    const spTip = fillTip(t('lsSpeedTip'), {
      baseSec: BASE_ACTION_SEC, speedBonus: fmtPctNum(m.speedBonus, 1),
      speedMult: (1 + m.speedBonus).toFixed(3), actionSeconds: m.actionSeconds.toFixed(2),
      srcList: srcListTip(srcSpd, 'speed', skillId, 1)
    });
    // 双倍概率：采集 / 美食加成合计，限制 0 ~ 100%
    const dbTip = fillTip(t('lsDoubleTip'), {
      gatheringBonus: fmtPctNum(m.gatheringBonus, 1), pct: Math.round(m.dblP * 100),
      srcList: srcListTip(srcGat, 'gathering', skillId, 1)
    });

    rows += '<tr'+(zero ? ' class="is-zero"' : '')+(zero ? ' title="'+escHtml(t('lsNoLevel'))+'"' : '')+'>'
      + '<td><span class="ls-skill">'+svgIcon(SKILL_KEYS[s], 18, 18)+'<span>'+escHtml(skillLabel(s))+'</span></span></td>'
      + '<td title="'+escHtml(lvTip)+'"><span class="ls-main">'+fmtLvNum(m.effLevel)+'</span>'
        + (Math.abs(lvBonus) > 0.001 ? '<span class="ls-sub">'+fmtLvNum(m.baseLevel)+' + '+fmtLvNum(lvBonus)+'</span>' : '')
        + '</td>'
      // 等级 0 = 未练该技能，成功率 / 工作能力等指标没有实际意义 → 显示「—」（悬停提示原因）
      + '<td title="'+escHtml(srTip)+'">'+(zero ? '—' : '<span class="ls-main">'+fmtPct(sr)+'</span><span class="ls-sub">@Lv'+fmtLvNum(tgtLv)+'</span>')+'</td>'
      + '<td title="'+escHtml(wpTip)+'">'+(zero ? '—' : Math.floor(m.workP))+'</td>'
      + '<td title="'+escHtml(spTip)+'">'+(zero ? '—' : m.actionSeconds.toFixed(2)+'s')+'</td>'
      + '<td title="'+escHtml(dbTip)+'">'+(zero ? '—' : fmtPct(m.dblP))+'</td>'
      + '</tr>';
  }
  // 目标等级可动态配置（默认 100），只影响本页成功率
  const bar = '<div class="life-stats-bar"><label title="'+escHtml(t('lsTargetTip'))+'">'
    + escHtml(t('lsTargetLabel'))
    + ' <input type="number" min="10" max="9990" step="10" value="'+lifeTargetLv+'" onchange="setLifeTargetLevel(this.value)">'
    + '</label></div>';
  return bar
    + '<table class="life-stats"><thead><tr>'
    + '<th>'+escHtml(t('lsSkill'))+'</th>'
    + '<th title="'+escHtml(t('lsLevelFormula'))+'">'+escHtml(t('lsLevel'))+'</th>'
    + '<th title="'+escHtml(t('lsSuccessFormula'))+'">'+escHtml(t('lsSuccess'))+'</th>'
    + '<th title="'+escHtml(t('lsWorkFormula'))+'">'+escHtml(t('lsWork'))+'</th>'
    + '<th title="'+escHtml(t('lsSpeedFormula'))+'">'+escHtml(t('lsSpeed'))+'</th>'
    + '<th title="'+escHtml(t('lsDoubleFormula'))+'">'+escHtml(t('lsDouble'))+'</th>'
    + '</tr></thead><tbody>'+rows+'</tbody></table>';
}

function renderSummary() {
  const bar = document.getElementById('summary-bar');
  if (!state.result) {
    bar.innerHTML = state.members.length+' '+t('people');
    return;
  }
  const r = state.result;
  // 官方口径：获得公会点数（左） / 总代币 = 每位符合条件成员的代币；悬停给出完整换算与参与奖励。
  const base = Number(r.grandBasePoints != null ? r.grandBasePoints : r.grandTokens) || 0;
  const gp = Number(r.guildPoints != null ? r.guildPoints : base) || 0;
  const mt = Number(r.memberTokens != null ? r.memberTokens : 0) || 0;
  const pb = Number(r.participantBonus != null ? r.participantBonus : 0) || 0;
  const bLv = Number(r.builderLv) || 0, tLv = Number(r.treasuryLv) || 0;
  const vars = {
    base: Math.round(base), builderLv: bLv, builderPct: (bLv * GUILD_POINTS_BONUS_PER_LEVEL * 100).toFixed(0),
    points: Math.round(gp), treasuryLv: tLv, treasuryPct: (tLv * GUILD_TOKEN_BONUS_PER_LEVEL * 100).toFixed(0),
    member: Math.round(mt), bonus: Math.round(pb), total: Math.round(mt + pb)
  };
  const gpTip = escHtml(tplFill(t('guildPointsTip'), vars));
  const tkTip = escHtml(tplFill(t('totalTokensTip'), vars));
  bar.innerHTML = t('guildPoints')+': <span class="summary-num" title="'+gpTip+'">'+Math.round(gp)+'</span> | '
    + t('totalTokens')+': <span class="summary-num" title="'+tkTip+'">'+Math.round(mt)+'</span> | '
    + t('totalFinalLv')+': <span class="summary-num">'+r.grandFinal+'</span> | '
    + t('totalPasses')+': <span class="summary-num">'+r.grandPasses+'</span> | '
    + t('assigned')+': <span class="summary-num">'+r.grandCount+'/'+state.members.length+'</span>'
    + (r.unassigned.length>0 ? ' | '+t('unassigned')+': <span style="color:var(--danger)">'+r.unassigned.length+'</span>' : '');
  const cr = state.combatResult;
  if (cr) {
    const n = cr.cache.reduce((s, c) => s + c.list.length, 0);
    bar.innerHTML += ' | '+escHtml(t('combatTrial'))+': <span class="summary-num">'+n+'/'+state.members.length+'</span>';
  }
}

function renderAssignmentResults() {
  renderTrialCards();
  renderUnassignedPanel();
  renderMemberTable();
  renderSummary();
}

function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// 注：角色名后不再显示神龛等级（神龛改在成员详情弹窗编辑），原 personalShrineBadge 已移除

// === Theme & Language ===
// 主题按钮图标只跟着「当前主题」走：浅色显示月亮（点击切深色），深色显示太阳（点击切浅色）。
// 与语言无关 —— 之前图标取的是 i18n 的 t('theme')，所以切语言会变、切主题反而不变。
function themeIcon() { return state.theme === 'light' ? '🌙' : '☀️'; }
function syncThemeBtn() {
  const b = document.getElementById('btn-theme');
  if (!b) return;
  b.textContent = themeIcon();
  b.title = t('themeTip');
}
function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  try { localStorage.setItem('mwi_theme', state.theme); } catch(e) {}
  syncThemeBtn();
}
function toggleLang() {
  state.lang = state.lang === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('mwi_lang', state.lang); } catch(e) {}
  renderAll();
}
function updateGlobalBuff(key, val) {
  if (!state.globalBuffs) state.globalBuffs = { gathering:0, production:0, enhancingSpeed:0 };
  const n = Math.max(0, Math.floor(Number(val) || 0));
  state.globalBuffs[key] = n;
  try { localStorage.setItem('mwi_global_buffs', JSON.stringify(state.globalBuffs)); } catch(e) {}
  // 已经有过一次分配 → 用新加成重算；没有分配也刷新一下成员表以便未来渲染时能反映
  if (state.members && state.members.length > 0 && state.result) {
    calculate();
  } else {
    renderMemberTable();
    renderSummary();
  }
  syncGlobalBuffInputs();
}
function syncGlobalBuffInputs() {
  const gb = state.globalBuffs || { gathering:0, production:0, enhancingSpeed:0 };
  const map = { gathering:'gb-input-gathering', production:'gb-input-production', enhancingSpeed:'gb-input-enhancingSpeed' };
  for (const k in map) {
    const el = document.getElementById(map[k]);
    if (el && el !== document.activeElement) el.value = Number(gb[k] || 0);
  }
}
// 公会建筑（23 座：6 功能 + 17 试炼）/ 神龛（5）：本地输入项，渲染 + 同步 + 持久化
function guildBuildingAllKeys() {
  return (typeof GUILD_BUILDING_ALL_KEYS !== 'undefined') ? GUILD_BUILDING_ALL_KEYS : GUILD_BUILDING_KEYS;
}
function renderGuildInputs() {
  const en = (state.lang === 'en');
  const nm = (zh, e) => en ? (e || zh || '') : (zh || e || '');
  const iconRef = (id) => '<svg class="global-buff-icon" viewBox="0 0 40 40"><use xlink:href="#'+id+'"></use></svg>';
  const lvlInput = (id, cb) => '<input type="number" min="0" max="'+GUILD_BUILDING_MAX_LEVEL+'" step="1" id="'+id+'" onchange="'+cb+'">';
  const item = (iconId, label, tip, key, extraCls) =>
    '<label class="global-buff-item'+(extraCls||'')+'" title="'+escHtml(tip)+'">'
      + iconRef(iconId) + '<span class="global-buff-label">'+escHtml(label)+'</span>'
      + lvlInput('gb-building-input-'+key, "updateGuildBuilding('"+key+"', this.value)")
      + '<span class="global-buff-unit">'+t('levelUnit')+'</span></label>';

  const bb = document.getElementById('guild-buildings-bar');
  if (bb) {
    const util = (typeof GUILD_BUILDING_UTILITY !== 'undefined') ? GUILD_BUILDING_UTILITY : [];
    const trial = (typeof GUILD_BUILDING_TRIAL !== 'undefined') ? GUILD_BUILDING_TRIAL : [];
    const lifeKeys = (typeof GUILD_BUILDING_LIFE_KEYS !== 'undefined') ? GUILD_BUILDING_LIFE_KEYS : [];
    const combatKeys = (typeof GUILD_BUILDING_COMBAT_KEYS !== 'undefined') ? GUILD_BUILDING_COMBAT_KEYS : [];
    const parts = [];
    // 每块 = 一组标题 + 一个「每行最多 5 个」的等宽网格（列宽一致 → 字数不同的建筑名自动对齐）
    const row = (labelKey, items) => {
      if (!items.length) return;
      parts.push('<div class="global-buff-row">'
        + '<span class="global-buff-group-label">'+escHtml(t(labelKey))+'</span>'
        + '<div class="global-buff-grid">'+items.join('')+'</div></div>');
    };
    // 第一行：功能建筑（6 座，公会全局效果，不影响试炼层数）
    row('guildBuildingsUtility', util.map(u => {
      const iconId = (GUILD_BUILDING_ICONS && GUILD_BUILDING_ICONS[u.key]) || u.icon;
      const tip = nm(u.zh,u.en) + ' · ' + nm(u.effectZh,u.effectEn) + ' — ' + t('guildBuildingsTip');
      return item(iconId, nm(u.zh,u.en), tip, u.key, ' is-utility');
    }));
    // 第二行：生活类建筑（10 座，对应生活技能，影响生活试炼）
    row('guildBuildingsLife', trial.filter(td => lifeKeys.indexOf(td.skill) >= 0).map(td => {
      const iconId = (GUILD_BUILDING_ICONS && GUILD_BUILDING_ICONS[td.skill]) || td.icon;
      const tip = nm(td.zh,td.en) + ' · ' + nm(td.skillZh,td.skillEn) + ' +' + GUILD_BUILDING_SKILL_PER_LEVEL + ' — ' + t('guildBuildingsTip');
      return item(iconId, nm(td.zh,td.en), tip, td.skill, ' is-life');
    }));
    // 第三行：战斗类建筑（7 座，对应战斗属性；暂未模拟战斗试炼）
    row('guildBuildingsCombat', trial.filter(td => combatKeys.indexOf(td.skill) >= 0).map(td => {
      const iconId = (GUILD_BUILDING_ICONS && GUILD_BUILDING_ICONS[td.skill]) || td.icon;
      const tip = nm(td.zh,td.en) + ' · ' + nm(td.skillZh,td.skillEn) + ' +' + GUILD_BUILDING_SKILL_PER_LEVEL + ' — ' + t('guildBuildingsTip');
      return item(iconId, nm(td.zh,td.en), tip, td.skill, ' is-combat');
    }));
    bb.innerHTML = parts.join('');
  }
}
function syncGuildInputs() {
  const gb = state.guildBuildings || {};
  for (const k of guildBuildingAllKeys()) {
    const el = document.getElementById('gb-building-input-'+k);
    if (el && el !== document.activeElement) el.value = Number(gb[k] || 0);
  }
}
function updateGuildBuilding(key, val) {
  if (!state.guildBuildings) state.guildBuildings = guildBuildingAllKeys().reduce((o,k)=>(o[k]=0,o),{});
  state.guildBuildings[key] = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number(val) || 0)));
  state.guildBuildingsTs = Date.now();
  // 建筑等级是公会全局，随共享数据一起上传
  saveData();
  applyTrialCaps();
  if (state.members && state.members.length > 0 && state.result) calculate(); else { renderTrialCards(); renderUnassignedPanel(); renderMemberTable(); renderSummary(); }
  syncGuildInputs();
}

function loadPrefs() {
  try {
    const lang = localStorage.getItem('mwi_lang');
    if (lang === 'en' || lang === 'zh') state.lang = lang;
    const theme = localStorage.getItem('mwi_theme');
    if (theme === 'dark' || theme === 'light') state.theme = theme;
    const rawGB = localStorage.getItem('mwi_global_buffs');
    if (rawGB) {
      try {
        const obj = JSON.parse(rawGB);
        if (obj && typeof obj === 'object') {
          state.globalBuffs = {
            gathering:      Math.max(0, Number(obj.gathering)      || 0),
            production:     Math.max(0, Number(obj.production)     || 0),
            enhancingSpeed: Math.max(0, Number(obj.enhancingSpeed) || 0),
          };
        }
      } catch(e) {}
    }
  } catch(e) {}
  // 兼容：旧版本曾把公会建筑/神龛存在 localStorage（mwi_guild_buildings / mwi_guild_shrines）。
  // 现在建筑等级随共享数据（bin / 本地 state）一起保存，神龛等级属于成员个人，故只做一次性迁移。
  try {
    const rawGBuild = localStorage.getItem('mwi_guild_buildings');
    if (rawGBuild && (!state.guildBuildingsTs || state.guildBuildingsTs === 0)) {
      const obj = JSON.parse(rawGBuild);
      if (obj && typeof obj === 'object') {
        const keys = guildBuildingAllKeys();
        if (keys.some(k => Number(obj[k]) > 0)) {
          state.guildBuildings = keys.reduce((o,k)=>(o[k]=Math.max(0,Math.floor(Number(obj[k])||0)),o),{});
          state.guildBuildingsTs = Date.now();
        }
      }
    }
    localStorage.removeItem('mwi_guild_shrines');
  } catch(e) {}
  document.documentElement.setAttribute('data-theme', state.theme);
}

// === Skill Picker ===
// 弹框用 fixed + 视口坐标：absolute 会把 getBoundingClientRect() 的视口坐标当成文档坐标，
// 页面滚动后弹框就跑到别处去了。同时做边界收敛，避免贴边被裁掉。
function placeSkillPickerPopup(popup, elem) {
  document.body.appendChild(popup);       // 先入树才能量到实际尺寸
  const rect = elem.getBoundingClientRect();
  const w = popup.offsetWidth || 240, h = popup.offsetHeight || 48;
  const left = Math.max(4, Math.min(rect.left, window.innerWidth - w - 4));
  let top = rect.bottom + 4;
  if (top + h > window.innerHeight - 4) top = Math.max(4, rect.top - h - 4);
  popup.style.left = left + 'px';
  popup.style.top = top + 'px';
  // fixed 不跟随锚点滚动：滚动 / 缩放时直接收起，免得停在旧位置
  window.addEventListener('scroll', closeSkillPickerOnScroll, true);
  window.addEventListener('resize', closeSkillPickerOnScroll);
}
function closeSkillPickerOnScroll() { closeSkillPicker(); }
function openSkillPicker(trialIdx, elem) {
  closeSkillPicker();
  const popup = document.createElement('div');
  popup.className = 'skill-picker-popup';
  popup.id = 'skill-picker-popup';
  popup.innerHTML = SKILL_KEYS.map((sk, s) => {
    const sel = state.trials[trialIdx].skill === s ? ' selected' : '';
    return '<div class="skill-option'+sel+'" onclick="selectTrialSkill('+trialIdx+','+s+')" title="'+skillLabel(s)+'">'+svgIcon(sk,32,32)+'</div>';
  }).join('');
  placeSkillPickerPopup(popup, elem);
  setTimeout(() => { document.addEventListener('click', closeSkillPickerOnOutside); }, 0);
}
function closeSkillPicker() {
  const p = document.getElementById('skill-picker-popup');
  if (p) p.remove();
  document.removeEventListener('click', closeSkillPickerOnOutside);
  window.removeEventListener('scroll', closeSkillPickerOnScroll, true);
  window.removeEventListener('resize', closeSkillPickerOnScroll);
}
function closeSkillPickerOnOutside(e) {
  const p = document.getElementById('skill-picker-popup');
  if (p && !p.contains(e.target)) closeSkillPicker();
}
function selectTrialSkill(trialIdx, skillIdx) {
  state.trials[trialIdx].skill = skillIdx;
  state.trials[trialIdx]._ts = Date.now();
  closeSkillPicker();
  // 换了技能 → 已有分配结果作废，直接重算（否则成员列表/未分配名单会停留在旧技能上）
  if (state.result && state.members.length > 0) calculate();
  else { renderTrialCards(); renderUnassignedPanel(); }
  saveData();
}

// === Equipment Picker ===
function openEquipPicker(memberId, slot) {
  pickerState = { memberId, slot, iconId:null, enhance:0 };
  const person = state.members.find(p => p.id === memberId);
  if (!person) return;
  const existing = person.equipment && person.equipment[slot];
  if (existing) { pickerState.iconId = existing.iconId; pickerState.enhance = existing.enhance || 0; }
  const allIcons = EQUIP_ICONS[slot] || [];
  // 生活装备（上衣/下装/披风/单件生活件）不从这个选择器录入 —— 它们属于「生活装备 · 勾选制」区。
  // 两用槽（项链/耳环/戒指/袋子）走本选择器、且**不排除**任何物品（生活件与战斗件都能选，一槽一件）；
  // 战斗装备 / 生活工具同样走本选择器，但会排除已在生活装备区勾选的同槽位物品，避免重复录入。
  const icons = allIcons.filter(id => !isOwnedFamily(slot, id));
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'equip-picker-overlay';
  overlay.onclick = (e) => { if (e.target === overlay) closeEquipPicker(); };
  let iconGridHtml = icons.map(iconId => {
    const sel = pickerState.iconId === iconId ? ' selected' : '';
    return '<div class="equip-icon-option'+sel+'" data-icon-id="'+iconId+'" onclick="selectEquipIcon(\''+iconId+'\')">'+svgIcon(iconId,32,32)+'<span class="icon-name">'+iconId.replace(/_/g,' ')+'</span></div>';
  }).join('');
  let enhanceBtns = '';
  for (let i = 0; i <= 20; i++) {
    const sel = pickerState.enhance === i ? ' selected' : '';
    enhanceBtns += '<button class="enhance-btn'+sel+'" data-level="'+i+'" onclick="selectEnhanceLevel('+i+')">+'+i+'</button>';
  }
  overlay.innerHTML = '<div class="modal-dialog">'+
    '<div class="modal-title"><span>'+t('selectEquip')+': '+escHtml(equipLabel(EQUIP_TYPES.indexOf(slot)))+'</span><button class="modal-close" onclick="closeEquipPicker()">&times;</button></div>'+
    '<input class="equip-search" type="text" placeholder="'+t('searchEquip')+'" oninput="filterEquipIcons(this.value)">'+
    '<div class="equip-icon-grid" id="equip-icon-grid">'+iconGridHtml+'</div>'+
    '<div><div class="equip-preview-label" style="margin-bottom:4px">'+t('enhanceLevel')+':</div><div class="enhance-selector">'+enhanceBtns+'</div></div>'+
    '<div class="equip-preview" id="equip-preview"></div>'+
    '<div class="modal-actions">'+
      '<button class="btn btn-danger" onclick="clearEquip()">'+t('clear')+'</button>'+
      '<button class="btn" onclick="closeEquipPicker()">'+t('cancel')+'</button>'+
      '<button class="btn btn-primary" onclick="confirmEquip()">'+t('confirm')+'</button>'+
    '</div>'+
  '</div>';
  document.body.appendChild(overlay);
  updateEquipPreview();
}
function closeEquipPicker() {
  const o = document.getElementById('equip-picker-overlay');
  if (o) o.remove();
}
function selectEquipIcon(iconId) {
  pickerState.iconId = iconId;
  document.querySelectorAll('#equip-icon-grid .equip-icon-option').forEach(el => {
    el.classList.toggle('selected', el.dataset.iconId === iconId);
  });
  updateEquipPreview();
}
function selectEnhanceLevel(level) {
  pickerState.enhance = level;
  document.querySelectorAll('.enhance-btn').forEach(el => {
    el.classList.toggle('selected', parseInt(el.dataset.level) === level);
  });
  updateEquipPreview();
}
function updateEquipPreview() {
  const pv = document.getElementById('equip-preview');
  if (!pv) return;
  if (pickerState.iconId) {
    pv.innerHTML = '<div class="equip-cell">'+svgIcon(pickerState.iconId,30,30)+'<span class="enhance-badge">+'+pickerState.enhance+'</span></div><span>'+pickerState.iconId.replace(/_/g,' ')+'</span>';
  } else {
    pv.innerHTML = '<span style="color:var(--text-faint);font-size:12px">'+t('noEquip')+'</span>';
  }
}
function filterEquipIcons(query) {
  const q = query.toLowerCase().trim();
  document.querySelectorAll('#equip-icon-grid .equip-icon-option').forEach(el => {
    const name = el.dataset.iconId.replace(/_/g, ' ');
    const label = el.dataset.name || '';
    const hit = !q || name.toLowerCase().includes(q) || label.toLowerCase().includes(q);
    el.style.display = hit ? '' : 'none';
  });
}
function confirmEquip() {
  if (!pickerState.iconId) { closeEquipPicker(); return; }
  const person = state.members.find(p => p.id === pickerState.memberId);
  if (!person) return;
  if (!person.equipment) person.equipment = {};
  person.equipment[pickerState.slot] = { iconId: pickerState.iconId, enhance: pickerState.enhance };
  person._ts = Date.now();
  closeEquipPicker();
  saveData();
  refreshMemberViews(pickerState.memberId);
}
function clearEquip() {
  const person = state.members.find(p => p.id === pickerState.memberId);
  if (person && person.equipment) { delete person.equipment[pickerState.slot]; person._ts = Date.now(); }
  closeEquipPicker();
  saveData();
  refreshMemberViews(pickerState.memberId);
}

// === 装备「拥有制」：点方格 = 打开强化等级 / 精炼（★）小面板 ===
// 未拥有的方格点一下即以 +0 拥有并打开面板；面板里可设强化等级（+0~+20）、切 ★ 精炼，或「取消拥有」。
// 面板挂在 body 上（position:fixed），不会被弹窗的滚动容器裁掉。
let enhPanelState = null;   // { memberId, slot, base }

function setOwnedEnhValue(memberId, slot, baseId, value) {
  const person = state.members.find(x => x.id === memberId);
  if (!person) return;
  const cur = ownedEntry(person, slot, baseId);
  if (!cur) return;
  setOwnedEntry(person, slot, baseId, clampEnhance(value), cur.refined);
  saveData();
  refreshMemberViews(memberId);
}
function stepOwnedEnh(delta) {
  const st = enhPanelState;
  if (!st) return;
  const person = state.members.find(x => x.id === st.memberId);
  if (!person) return;
  const cur = ownedEntry(person, st.slot, st.base);
  if (!cur) return;
  const next = clampEnhance(cur.enh + delta);
  setOwnedEntry(person, st.slot, st.base, next, cur.refined);
  saveData();
  const inp = document.getElementById('enh-pop-input');
  if (inp) inp.value = String(next);
  refreshMemberViews(st.memberId);
}
function setOwnedRefined(flag) {
  const st = enhPanelState;
  if (!st) return;
  const person = state.members.find(x => x.id === st.memberId);
  if (!person) return;
  const cur = ownedEntry(person, st.slot, st.base);
  if (!cur) return;
  setOwnedEntry(person, st.slot, st.base, cur.enh, !!flag);
  saveData();
  refreshMemberViews(st.memberId);
}
function dropOwnedFromPanel() {
  const st = enhPanelState;
  if (!st) return;
  const person = state.members.find(x => x.id === st.memberId);
  if (person) { clearOwnedEntry(person, st.slot, st.base); saveData(); refreshMemberViews(st.memberId); }
  closeEquipEnhPanel();
}
function openEquipEnhPanel(memberId, slot, baseId, anchor) {
  closeEquipEnhPanel(true);
  const person = state.members.find(x => x.id === memberId);
  if (!person) return;
  normalizeMemberEquip(person);
  const fam = familyOf(slot, baseId);
  if (!fam) return;
  // 锚点位置必须在任何重绘之前取：下面「顺手拥有」会触发 refreshMemberViews，
  // 重绘后传进来的 anchor 已经脱树，getBoundingClientRect() 会全归零（面板会跑到左上角）。
  const anchorRect = (anchor && anchor.getBoundingClientRect) ? anchor.getBoundingClientRect() : null;
  if (ownedEntry(person, slot, baseId) == null) {   // 点正文 = 顺手拥有它，再进面板调数值
    setOwnedEntry(person, slot, baseId, 0, false);
    saveData();
    refreshMemberViews(memberId);
  }
  enhPanelState = { memberId: memberId, slot: slot, base: baseId };
  const cur = ownedEntry(person, slot, baseId) || { enh: 0, refined: false };
  const pop = document.createElement('div');
  pop.className = 'enh-pop';
  pop.id = 'enh-pop';
  pop.onclick = (e) => e.stopPropagation();
  pop.innerHTML =
    '<div class="enh-pop-title">'+escHtml(familyName(baseId, fam.name))
      + ' <span class="enh-pop-slot">'+escHtml(equipLabel(EQUIP_TYPES.indexOf(slot)))+'</span></div>'
    + '<div class="enh-pop-row"><button class="enh-pop-step" onclick="stepOwnedEnh(-1)">&minus;</button>'
    + '<input class="enh-pop-input" id="enh-pop-input" type="number" min="0" max="'+EQUIP_MAX_ENHANCE+'" value="'+cur.enh
      + '" onchange="setOwnedEnhValue('+memberId+',\''+slot+'\',\''+baseId+'\',this.value)">'
    + '<button class="enh-pop-step" onclick="stepOwnedEnh(1)">+</button>'
    + '<span class="enh-pop-unit">+0 ~ +'+EQUIP_MAX_ENHANCE+'</span></div>'
    + (fam.refined
        ? '<label class="enh-pop-star"><input type="checkbox"'+(cur.refined ? ' checked' : '')
          + ' onchange="setOwnedRefined(this.checked)"><span>\u2605 '+escHtml(t('refineToggle'))+'</span></label>'
        : '')
    + '<div class="enh-pop-actions">'
    + '<button class="btn btn-sm btn-danger" onclick="dropOwnedFromPanel()">'+escHtml(t('unownBtn'))+'</button>'
    + '<button class="btn btn-sm btn-primary" onclick="closeEquipEnhPanel()">'+escHtml(t('enhDone'))+'</button>'
    + '</div>';
  document.body.appendChild(pop);
  // 定位：优先贴 chip 下方；越界时回收，尽量不出屏
  const r = (anchorRect && (anchorRect.width || anchorRect.height))
    ? anchorRect : { left: 8, top: 8, bottom: 8, right: 8 };
  const pw = pop.offsetWidth || 214, ph = pop.offsetHeight || 128;
  const vw = window.innerWidth || 1200, vh = window.innerHeight || 800;
  const left = Math.max(8, Math.min(r.left, vw - pw - 8));
  let top = r.bottom + 6;
  if (top + ph > vh - 8) top = Math.max(8, r.top - ph - 6);
  pop.style.left = left + 'px';
  pop.style.top = top + 'px';
  // 「点外部关闭」要延后一帧再挂：触发本次打开的那次 click 还在冒泡，
  // 立刻挂监听会在同一轮事件里就把它关掉（面板闪一下即消失，看起来像「点了没反应」）。
  setTimeout(function(){ document.addEventListener('click', closeEnhPanelOnOutside); }, 0);
}
function closeEnhPanelOnOutside(e) {
  const pop = document.getElementById('enh-pop');
  if (pop && pop.contains && !pop.contains(e.target)) closeEquipEnhPanel();
}
function closeEquipEnhPanel(silent) {
  const pop = document.getElementById('enh-pop');
  if (pop && pop.remove) pop.remove();
  document.removeEventListener('click', closeEnhPanelOnOutside);
  enhPanelState = null;
}

// === Member Management ===
function addMember() {
  const id = state.members.length > 0 ? Math.max(...state.members.map(p=>p.id)) + 1 : 0;
  state.members.push({ id, name: t('addMember'), levels: [0,0,0,0,0,0,0,0,0,0], equipment: {}, _ts: Date.now() });
  renderMemberTable();
  renderSummary();
  saveData();
}
function removeMember(id) {
  state.members = state.members.filter(p => p.id !== id);
  if (!state.deletedIds.includes(id)) state.deletedIds.push(id);
  renderMemberTable();
  renderSummary();
  renderMemberDetailIfOpen(id);
  saveData();
}
function updateMemberName(id, value) {
  const p = state.members.find(p => p.id === id);
  if (p) { p.name = value; p._ts = Date.now(); saveData(); renderMemberDetailIfOpen(id); }
}
function updateSkillLevel(id, skillIdx, value) {
  const p = state.members.find(p => p.id === id);
  if (!p) return;
  p.levels[skillIdx] = Math.max(0, parseInt(value)||0);
  p._ts = Date.now();
  saveData();
  renderMemberDetailIfOpen(id);
}
// 战斗技能等级：改 7 项之一 → 战斗等级按公式重算，战斗试炼分配随之刷新
function updateMemberCombatSkill(id, skillIdx, value) {
  const p = state.members.find(x => x.id === id); if (!p) return;
  if (!Array.isArray(p.combatSkills)) p.combatSkills = COMBAT_SKILL_KEYS.map(function(){ return 0; });
  p.combatSkills[skillIdx] = Math.max(0, parseInt(value) || 0);
  p._ts = Date.now();
  saveData();
  refreshMemberViews(id);
}

// === 成员战斗定位 ===
// 职业一律由主手自动推断（不再提供手动选择）；战斗等级由 7 项战斗技能按游戏公式推导（技能等级在详情弹窗可编辑）。
// 定位在导入资料时按主手分配好，下拉只做手动覆盖（不再有「自动推断」）。
function updateMemberCombatPosition(id, value) {
  const p = state.members.find(x => x.id === id); if (!p) return;
  p.combatPosition = value;
  p._ts = Date.now(); saveData(); refreshMemberViews(id);
}// 成员个人数据（神龛 / 成就 / 房屋）改动后：有分配结果就重算，否则重绘主表；再同步刷新已打开的详情弹窗
function refreshMemberViews(id) {
  if (state.result) calculate(); else { renderMemberTable(); renderSummary(); }
  renderMemberDetailIfOpen(id);
}
// 个人神龛等级（槽位 = <shrine>_skilling / <shrine>_combat，5 座 × 2 = 10 项），逐人可编辑，随共享数据上传
function updateMemberShrine(id, slot, value) {
  const p = state.members.find(p => p.id === id);
  if (!p) return;
  if (!p.shrines) p.shrines = {};
  p.shrines[slot] = Math.max(0, Math.min(GUILD_SHRINE_MAX_LEVEL, Math.floor(Number(value) || 0)));
  p._ts = Date.now();
  saveData();
  refreshMemberViews(id);
}
// 房屋房间等级（17 个房间），逐人可编辑，随共享数据上传
function updateMemberHouseRoom(id, key, value) {
  const p = state.members.find(p => p.id === id);
  if (!p) return;
  if (!p.houseRooms) p.houseRooms = {};
  const cap = (typeof HOUSE_ROOM_MAX_LEVEL !== 'undefined') ? HOUSE_ROOM_MAX_LEVEL : 20;
  p.houseRooms[key] = Math.max(0, Math.min(cap, Math.floor(Number(value) || 0)));
  p._ts = Date.now();
  saveData();
  refreshMemberViews(id);
}
// 成就档位（成员级「个人持久化数据」）：勾选/取消，随共享数据上传
function updateMemberAchievement(id, key, checked) {
  const p = state.members.find(p => p.id === id);
  if (!p) return;
  if (!p.achievements) p.achievements = {};
  p.achievements[key] = !!checked;
  p._ts = Date.now();
  saveData();
  refreshMemberViews(id);
}

// === Calculate ===
function calculate() {
  if (state.members.length === 0) { alert(t('addMembersFirst')); return; }
  const t0 = performance.now();
  sanitizeTrials();   // 防止脏数据（如早期 roster 导入崩溃残留）让推演崩在 undefined
  applyTrialCaps();   // 试炼人数上限由生活营地等级派生
  state.result = runAssignment(state.members, state.trials);
  // 算法返回的 assignment 按 people 数组下标索引，但成员表按 p.id 查分配；
  // 导入数据的 id 与下标常常不一致（退会跳号、合并重排），直接用数组会整列错位。
  // 这里显式转成 id → 试炼下标（或 -1）的映射，保证表格图标和试炼名单同源。
  state.assignment = {};
  for (let i = 0; i < state.result.assignment.length; i++) {
    state.assignment[state.members[i].id] = state.result.assignment[i];
  }
  // 战斗试炼与生活试炼是两套独立报名（每人可各报 1 场），所以并行计算、互不占用名额。
  applyCombatTrialCaps();
  state.combatResult = runCombatAssignment(state.members, state.combatTrials);
  state.combatAssignment = {};
  for (let i = 0; i < state.combatResult.assignment.length; i++) {
    state.combatAssignment[state.members[i].id] = state.combatResult.assignment[i];
  }
  const t1 = performance.now();
  renderAssignmentResults();
  const bar = document.getElementById('summary-bar');
  bar.innerHTML += ' <span style="color:var(--text-faint);font-size:11px">('+(t1-t0).toFixed(0)+'ms)</span>';
}

// === Import ===
// 把游戏原生 wearableItemMap（profile_shared / loadout_shared 通用）转成计算器的
// { equipment, ownedEquip }：工具/战斗件/两用槽 → equipment（一槽一件）；
// OWNED_SLOTS 里的生活家族件 → ownedEquip（拥有集合，计算时按技能择优）。
// member 资料导入与试炼配装导入共用这一份逻辑，保证两边对装备的理解完全一致。
function wearableMapToEquip(wearableMap) {
  const equipment = {};
  const ownedEquip = {};
  const map = (wearableMap && typeof wearableMap === 'object') ? wearableMap : {};
  for (const [loc, item] of Object.entries(map)) {
    const slot = ITEM_LOCATION_TO_SLOT[loc];
    if (!slot) continue; // 跳过不支持的槽位 (charm, trinket 等)
    const iconId = item && item.itemHrid ? item.itemHrid.replace('/items/', '') : '';
    const enhance = Number(item && item.enhancementLevel || 0);
    if (iconId) {
      // 如果该槽位已有装备且当前是 two_hand, 不覆盖 main_hand
      if (slot === '主手' && equipment[slot] && loc === '/item_locations/two_hand') continue;
      equipment[slot] = { iconId, enhance };
    }
  }
  for (const slot of OWNED_SLOTS) {
    ownedEquip[slot] = {};
    const eq = equipment[slot];
    if (eq && eq.iconId && isOwnedFamily(slot, eq.iconId)) {
      ownedEquip[slot][eq.iconId] = clampEnhance(eq.enhance);
      delete equipment[slot];
    }
  }
  return { equipment, ownedEquip };
}

// 把背包库存（书签从游戏 state.characterItems 读到的 [{itemHrid,enhancementLevel}]）
// 并入 ownedEquip：按 iconId 反查它属于哪个 OWNED_SLOT 的装备家族，取每个家族强化最高的一件。
// 穿戴件已在 wearableMapToEquip 里处理；这里只补背包里的备用/其他装备，让计算能择优。
function mergeInventoryIntoOwned(ownedEquip, items) {
  if (!Array.isArray(items) || !items.length) return;
  const best = {}; // slot -> { baseId: maxEnhance }
  for (const it of items) {
    const raw = it && it.itemHrid ? String(it.itemHrid).replace('/items/', '') : '';
    if (!raw) continue;
    const base = iconBaseId(raw);
    const enh = clampEnhance(it.enhancementLevel);
    for (const slot of OWNED_SLOTS) {
      const fams = equipFamilies(slot);
      let matched = false;
      for (const f of fams) { if (f.id === base) { matched = true; break; } }
      if (!matched) continue;
      if (!best[slot]) best[slot] = {};
      if (best[slot][base] == null || enh > best[slot][base]) best[slot][base] = enh;
      break; // 一件物品只归入第一个匹配槽位
    }
  }
  for (const slot in best) {
    if (!ownedEquip[slot] || typeof ownedEquip[slot] !== 'object') ownedEquip[slot] = {};
    for (const base in best[slot]) {
      const enh = best[slot][base];
      if (ownedEquip[slot][base] == null || enh > ownedEquip[slot][base]) ownedEquip[slot][base] = enh;
    }
  }
}

// 战斗装择优（与资料/配装导入共用 equipItemLevel 装备等级数据）：
// 先比装备等级，等级相同再比强化；有等级数据的胜过没有的；都没有则纯比强化。
function compareBattleGear(a, b) {
  const la = equipItemLevel(a.iconId), lb = equipItemLevel(b.iconId);
  if (la != null && lb != null) return (la - lb) || (a.enhance - b.enhance);
  if (la != null) return 1;
  if (lb != null) return -1;
  return a.enhance - b.enhance;
}

// 是否双手武器（主手占用双手时不能装副手）。构建期注入 TWO_HANDED_ICONS。
function isTwoHanded(iconId) {
  const s = String(iconId || '');
  const set = (typeof TWO_HANDED_ICONS !== 'undefined') ? TWO_HANDED_ICONS : [];
  if (Array.isArray(set)) return set.indexOf(s) >= 0 || set.indexOf(s.endsWith('_refined') ? s.slice(0, -'_refined'.length) : s) >= 0;
  return !!(set && set[s]);
}

// 用背包库存补齐空缺的战斗部位：每个空槽从背包里挑「装备等级最高、同级强化最高」的一件穿上。
// 只填空缺、不覆盖已穿戴；不额外记录其它库存件。战斗装槽位由构建期 EQUIP_ICON_TO_SLOT 归类。
// 主手若是双手武器（已穿戴或本次补上），跳过副手——双手武器占用双手，不能同时持副手。
function fillEmptyCombatFromBag(equipment, items) {
  if (!Array.isArray(items) || !items.length) return;
  const map = (typeof EQUIP_ICON_TO_SLOT !== 'undefined') ? EQUIP_ICON_TO_SLOT : {};
  const cand = {};   // slot -> {iconId: enhance}
  for (const it of items) {
    const iconId = it && it.itemHrid ? String(it.itemHrid).replace('/items/', '') : '';
    if (!iconId) continue;
    const slot = map[iconId] || (iconId.endsWith('_refined') ? map[iconId.slice(0, -'_refined'.length)] : null);
    if (!slot || COMBAT_EQUIP_SLOTS.indexOf(slot) < 0) continue;
    const enh = clampEnhance(it.enhancementLevel);
    if (!cand[slot]) cand[slot] = {};
    if (cand[slot][iconId] == null || enh > cand[slot][iconId]) cand[slot][iconId] = enh;
  }
  for (const slot of COMBAT_EQUIP_SLOTS) {
    // 主手若为双手武器 → 副手留空
    if (slot === '副手') {
      const mh = equipment['主手'];
      if (mh && mh.iconId && isTwoHanded(mh.iconId)) continue;
    }
    if (equipment[slot] && equipment[slot].iconId) continue;   // 只填空缺
    let best = null;
    for (const [iconId, enh] of Object.entries(cand[slot] || {})) {
      const cur = { iconId: iconId, enhance: enh };
      if (!best || compareBattleGear(cur, best) > 0) best = cur;
    }
    if (best) equipment[slot] = best;
  }
}

function parseMemberFromProfile(profile) {
  if (!profile) return null;
  const name = (profile.sharableCharacter && profile.sharableCharacter.name) || '';
  if (!name) return null;
  // 提取技能等级
  const skillMap = {};
  for (const s of (profile.characterSkills || [])) {
    if (s.skillHrid) {
      const key = s.skillHrid.replace('/skills/', '');
      skillMap[key] = Number(s.level || 0);
    }
  }
  const levels = SKILL_KEYS.map(k => skillMap[k] || 0);
  // 提取装备（与试炼配装导入共用同一转换逻辑）
  const { equipment, ownedEquip } = wearableMapToEquip(profile.wearableItemMap);
  // 背包全部库存并入 ownedEquip（书签从游戏 state 读到时才有 characterItems）
  mergeInventoryIntoOwned(ownedEquip, profile.characterItems);
  // 空缺的战斗部位（穿戴里没有的槽）→ 从背包里按装备等级（同级强化）挑最高的一件补上。
  // 只填空缺、不覆盖已穿戴，也不记录其它库存件。
  fillEmptyCombatFromBag(equipment, profile.characterItems);
  const out = { name, levels, equipment, ownedEquip };
  // 导入即按主手分配一个具体定位（界面不再提供「自动推断」）。
  out.combatPosition = combatRoleDef(inferCombatRole(out)).pos;
  // 战斗等级：7 项战斗技能等级落盘，运行期按游戏公式推导 combatLevelOf()；
  // 同时保留 profile 自带的 combatLevel 供早期数据兼容（两者数值一致，已用真实资料校验）。
  out.combatSkills = COMBAT_SKILL_KEYS.map(k => Math.max(0, Number(skillMap[k]) || 0));
  const clv = Number(profile.combatLevel);
  if (Number.isFinite(clv) && clv > 0) out.combatLevel = clv;
  // 逐人加成数据：公会成员导出的是完整 profile，可能携带这些字段（成就/房屋 buff 依赖它们）
  if (profile.achievementsValue) out.achievementsValue = profile.achievementsValue;
  if (profile.achievementActionTypeBuffsDict) out.achievementActionTypeBuffsDict = profile.achievementActionTypeBuffsDict;
  // 成就档位：物化成成员级可编辑的「个人持久化数据」（随共享上传，勾选后为权威值）。
  // 共享资料里成就常见为数组 characterAchievements（[{achievementHrid,isCompleted}]），由 materialize 统一归一化；
  // 原始全表不保留（80 人 × 上百条会显著撑大共享载荷），只留影响试炼的 Beginner/Adept 两档。
  out.achievements = materializeMemberAchievements(profile);
  if (profile.houseActionTypeBuffsDict) out.houseActionTypeBuffsDict = profile.houseActionTypeBuffsDict;
  // 原始 characterHouseRoomMap 不落盘：houseRooms 已物化全部 17 间房，原始表带 createdAt/updatedAt 极占空间。
  // 房屋房间等级：物化成成员级可编辑的 houseRooms（个人持久化数据，随共享上传）
  out.houseRooms = materializeMemberHouseRooms(profile);
  // 个人神龛增益等级：每座神龛拆成 生活/战斗 两个槽位，物化成 shrines 后落盘。
  // 原始 guildBuffLevelMap 不存：它与 shrines 重复，且会让共享 bin 体积无谓增大。
  out.shrines = {};
  const gmap = profile.guildBuffLevelMap;
  for (const s of shrineSlotsList()) {
    let lv = 0;
    if (gmap) {
      const key = s.buffHrid || ('/guild_buffs/' + s.slot);
      if (gmap[key] != null) lv = Math.floor(Number(gmap[key]) || 0);
    }
    out.shrines[s.slot] = Math.max(0, Math.min(GUILD_SHRINE_MAX_LEVEL, lv));
  }
  return out;
}
// === Import / Export ===
// 本计算器自己的备份格式标记：导入时据此区分「计算器备份」与「游戏成员 profile 数组」。
const EXPORT_FORMAT = 'mwi-trial-calculator';
const EXPORT_FORMAT_VERSION = 1;

function downloadJSON(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(function(){ document.body.removeChild(a); URL.revokeObjectURL(url); }, 200);
}

// 组装导出用的完整备份对象（纯函数：便于测试与复用）。
function buildExportDump() {
  return Object.assign({
    _format: EXPORT_FORMAT,
    _version: EXPORT_FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
  }, sharedPayload());
}

// 导出当前全部数据（成员 / 试炼 / 公会建筑 / 公会名）为 JSON —— 可直接用「导入」按钮还原。
function exportJson() {
  const members = Array.isArray(state.members) ? state.members : [];
  if (!members.length) { alert(t('exportEmpty')); return; }
  const safeGuild = String(state.guild || 'guild').replace(/[\\/:*?"<>|]/g, '_');
  const dateStr = new Date().toISOString().slice(0, 10);
  downloadJSON('MWI试炼_' + safeGuild + '_' + members.length + '人_' + dateStr + '.json', buildExportDump());
}

// 判断一份已解析的 JSON 是不是「本计算器的备份」。
// 认两种写法：① 带 _format 标记；② 直接形如 sharedPayload（含 members 数组）——
// 方便把共享 bin 里的裸载荷直接拷出来导入。
// 注意：members 数组不是充分条件——试炼配装导出（mwi-trial-roster）等其他格式也带 members，
// 但里面是游戏原始 profile，不能按备份还原。裸载荷必须成员本身长得像计算器成员（带 levels 数组）。
function isCalculatorDump(obj) {
  if (!obj || Array.isArray(obj)) return false;
  if (obj._format === EXPORT_FORMAT) return true;
  if (obj._format) return false;                       // 其他已知格式一律不认
  if (!Array.isArray(obj.members) || !obj.members.length) return false;
  const m0 = obj.members[0];
  return !!m0 && typeof m0 === 'object' && typeof m0.name === 'string' && Array.isArray(m0.levels);
}

// 配装导出脚本（mwi_profile_export.user.js）的花名册格式：
//   { _format:'mwi-trial-roster', guild:{name,id}, guildBuildingLevelMap:{hrid:lv},
//     trials:[{key,label,signup,members:[名字]...}], members:[原始 profile_shared.profile...] }
// members 是游戏原始 profile（不是计算器成员结构），trials 是试炼描述（不是 {skill,max} 配置）。
const ROSTER_FORMAT = 'mwi-trial-roster';
// 试炼配装导出（脚本 ②③）：成员是 loadout_shared。
//   生活试炼配装 mwi-skilling-loadouts → 挂到成员 skillingLoadout 字段（23 槽带技能工具）
//   战斗试炼配装 mwi-combat-loadouts  → 挂到成员 combatLoadout 字段（13 通用槽 + 技能/消耗品）
// 与 profile（资料当前装备）是同一个人的不同数据，按名字合并，互不覆盖。
const SKILLING_LOADOUT_FORMAT = 'mwi-skilling-loadouts';
const COMBAT_LOADOUT_FORMAT = 'mwi-combat-loadouts';
function isTrialRosterDump(obj) {
  return !!obj && !Array.isArray(obj) && obj._format === ROSTER_FORMAT && Array.isArray(obj.members);
}
function isSkillingLoadoutDump(obj) {
  return !!obj && !Array.isArray(obj) && obj._format === SKILLING_LOADOUT_FORMAT && Array.isArray(obj.members);
}
function isCombatLoadoutDump(obj) {
  return !!obj && !Array.isArray(obj) && obj._format === COMBAT_LOADOUT_FORMAT && Array.isArray(obj.members);
}

// 游戏 wearableItemMap 每项是完整对象（id / characterID / hash / createdAt ...），
// 但计算器只用 itemHrid + enhancementLevel。共享 bin 免费套餐单条 100KB，
// 所以落盘前只保留这两个字段，避免一份配装导出就把记录撑爆。
function compactWearableMap(wm) {
  const out = {};
  if (!wm || typeof wm !== 'object') return out;
  for (const [loc, item] of Object.entries(wm)) {
    if (!item || !item.itemHrid) continue;
    out[loc] = { itemHrid: String(item.itemHrid), enhancementLevel: clampEnhance(item.enhancementLevel) };
  }
  return out;
}

// 把 loadout_shared 归一化成计算器可存的配装子对象（不参与生活试炼计算，仅留存）。
// actionTypeHrid 缺省值按 kind 定：生活档 /action_types/milking，战斗档 /action_types/combat。
function normalizeLoadout(lo, kind) {
  if (!lo || typeof lo !== 'object') return null;
  const name = (lo.sharableCharacter && lo.sharableCharacter.name)
    || (lo.character && lo.character.name) || lo.name || '';
  if (!name) return null;
  const defaultAction = kind === 'combat' ? '/action_types/combat' : '/action_types/milking';
  const out = { name: String(name), actionTypeHrid: String(lo.actionTypeHrid || defaultAction) };
  out.hasLoadout = lo.hasLoadout !== false;   // hasLoadout=false：空配装，照样保留
  out.wearableItemMap = compactWearableMap(lo.wearableItemMap);
  return out;
}

// 装备等级（游戏 itemLevel，来自 init_client_data 的 itemDetailMap，构建期内联到 EQUIP_LEVELS）。
// 数值越大装备等级越高；_refined 归一到基础款再查（游戏里基础/精良款 itemLevel 相同）。
// 返回 undefined 表示该 iconId 没有等级数据 —— 此时不覆盖、保留本地（不回退到任何品质顺序）。
function equipItemLevel(iconId) {
  if (typeof EQUIP_LEVELS === 'undefined' || !EQUIP_LEVELS) return undefined;
  const s = String(iconId || '');
  const base = s.endsWith('_refined') ? s.slice(0, -'_refined'.length) : s;
  let lv = EQUIP_LEVELS[s];
  if (lv == null) lv = EQUIP_LEVELS[base];
  return typeof lv === 'number' ? lv : undefined;
}

// 比较同一槽位两件装备谁更高级：只按 itemLevel（数值高者胜）。
// 任一方没有等级数据 → 返回 0（保留本地，不覆盖）。返回 >0 表示 fresh 胜，<0 表示 cur 胜。
function compareEquipRank(slot, curIconId, freshIconId) {
  const lc = equipItemLevel(curIconId), lf = equipItemLevel(freshIconId);
  if (lc == null || lf == null) return 0;
  return lf - lc;
}

// 一槽一件的装备（战斗件/两用/工具）逐槽合并：
//   · 一边空 → 取另一边；
//   · 同 iconId → 取强化高者；
//   · 不同 iconId（同槽互斥）→ 取装备等级（itemLevel）更高的一件；任一方无等级数据则保留本地；
// 这样把报名配装并进当前穿戴时，不会被低级战斗装顶掉高级装备。
function mergeEquipByQuality(local, fresh) {
  const out = {};
  for (const slot of Object.keys(local || {})) {
    const e = local[slot];
    if (e && e.iconId) out[slot] = { iconId: e.iconId, enhance: clampEnhance(e.enhance) };
  }
  for (const slot of Object.keys(fresh || {})) {
    const e = fresh[slot];
    if (!e || !e.iconId) continue;
    const cur = out[slot];
    if (!cur || !cur.iconId) { out[slot] = { iconId: e.iconId, enhance: clampEnhance(e.enhance) }; continue; }
    if (cur.iconId === e.iconId) { cur.enhance = Math.max(clampEnhance(cur.enhance), clampEnhance(e.enhance)); continue; }
    if (compareEquipRank(slot, cur.iconId, e.iconId) > 0) out[slot] = { iconId: e.iconId, enhance: clampEnhance(e.enhance) };
  }
  return out;
}

// 试炼配装按角色名合并进现有成员：已有成员 → 挂到 field 指定字段；没有则新建占位成员。
// 除了留存 loadout 本身，还把其中的 wearableItemMap 转成 equipment/ownedEquip 后合进当前装备：
//   · equipment（战斗件/两用/工具，一槽一件）→ 同槽位按【装备等级 itemLevel】保留高级的一件；
//   · ownedEquip（生活件，多件并存）→ 取并集，互不互斥；
// levels/shrines 等绝不动。支持先导任意一份、顺序无关。
function mergeLoadouts(dump, field, kind) {
  const list = (dump.members || []).map(function(lo){ return normalizeLoadout(lo, kind); }).filter(Boolean);
  if (!list.length) return null;
  const byName = {};
  for (const m of state.members) {
    const k = String(m.name || '').trim();
    if (k && byName[k] === undefined) byName[k] = m;
  }
  let nextId = 0;
  for (const m of state.members) nextId = Math.max(nextId, (Number(m.id) || 0) + 1);
  const seen = {};
  let updated = 0, added = 0;
  const addedNames = [];
  const label = kind === 'combat' ? '战斗配装' : '生活配装';
  for (const lo of list) {
    const k = String(lo.name).trim();
    if (seen[k]) continue;
    seen[k] = true;
    // 报名配装的装备 → 计算器装备结构（工具/战斗件/两用槽 → equipment；生活家族 → ownedEquip）
    const gear = wearableMapToEquip(lo.wearableItemMap);
    const old = byName[k];
    if (old) {
      old[field] = lo;
      old.equipment = mergeEquipByQuality(old.equipment, gear.equipment);
      old.ownedEquip = mergeOwnedEquip(old.ownedEquip, gear.ownedEquip);
      old._ts = Date.now();
      updated++;
    } else {
      // 只在这类试炼出现、没报别处的人 → 建占位成员（levels 全 0，不参与计算），保留配装 + 装备
      const fresh = restoreMemberDump({ name: k });
      fresh.id = nextId++;
      fresh[field] = lo;
      fresh.equipment = mergeEquipByQuality(fresh.equipment, gear.equipment);
      fresh.ownedEquip = mergeOwnedEquip(fresh.ownedEquip, gear.ownedEquip);
      state.members.push(fresh);
      byName[k] = fresh;
      added++;
      addedNames.push(k);
    }
  }
  return { updated: updated, added: added, addedNames: addedNames, keptNames: [], label: label };
}

function mergeCombatLoadouts(dump) { return mergeLoadouts(dump, 'combatLoadout', 'combat'); }
function mergeSkillingLoadouts(dump) { return mergeLoadouts(dump, 'skillingLoadout', 'skilling'); }

// 还原单个成员：备份里的成员已是计算器结构，这里只补齐字段 / 夹取取值范围（幂等）。
function restoreMemberDump(m) {
  if (!m || typeof m !== 'object') m = {};
  const out = Object.assign({}, m);
  out.name = String(m.name || '');
  const lv = Array.isArray(m.levels) ? m.levels : [];
  out.levels = SKILL_KEYS.map(function(_, i){ return Math.max(0, Math.floor(Number(lv[i]) || 0)); });
  out.equipment = (m.equipment && typeof m.equipment === 'object') ? m.equipment : {};
  out.ownedEquip = (m.ownedEquip && typeof m.ownedEquip === 'object') ? m.ownedEquip : {};
  if (!out.shrines || typeof out.shrines !== 'object') out.shrines = {};
  if (!out.houseRooms || typeof out.houseRooms !== 'object') out.houseRooms = {};
  if (!out.achievements || typeof out.achievements !== 'object') out.achievements = {};
  out._ts = Date.now();
  return out;
}

// 用「计算器备份」还原状态。返回 null 表示这份数据不是备份。
// 成员同样按角色名「合并」（不整体替换）：备份里有的 → 更新/新增；本地独有 → 原样保留。
// 这样既能把备份导回来，也不会因为备份里某人的字段是空的就把本地配置清空。
function importCalculatorDump(dump) {
  const src = (dump && dump.payload && typeof dump.payload === 'object') ? dump.payload : dump;
  const rawMembers = (src && Array.isArray(src.members)) ? src.members : null;
  if (!rawMembers) return null;
  // 公会名只在本地还没有时采用 —— 避免导入别人的备份时把当前共享空间的公会名改掉
  if (src.guild && !state.guild) state.guild = String(src.guild);
  const stat = mergeMembersByList(rawMembers.map(restoreMemberDump));
  if (Array.isArray(src.trials) && src.trials.length) {
    state.trials = src.trials.map(function(x){ return Object.assign({}, x); });
  }
  if (Array.isArray(src.combatTrials) && src.combatTrials.length === NUM_COMBAT_TRIALS) {
    state.combatTrials = src.combatTrials.map(function(x){ return Object.assign({}, x); });
  }
  state.deletedIds = [];   // 名单只增不减 → 旧墓碑（按 id）已无意义，留着反而会误删刚合并进来的成员
  if (src.guildBuildings && typeof src.guildBuildings === 'object') {
    const next = guildBuildingAllKeys().reduce(function(o,k){ o[k]=0; return o; }, {});
    for (const k of Object.keys(next)) {
      if (src.guildBuildings[k] != null) {
        next[k] = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number(src.guildBuildings[k]) || 0)));
      }
    }
    state.guildBuildings = next;
    state.guildBuildingsTs = Number(src.guildBuildingsTs) || Date.now();
  }
  applyTrialCaps();
  sanitizeTrials();
  applyCombatTrialCaps();
  state.members.forEach(normalizeMemberEquip);
  return { count: state.members.length, stat: stat };
}

// 导入后落盘：共享模式下立即全量覆盖 bin（不走合并，防止被旧数据覆盖），否则写本地。
// 本地写入统一走 saveData()（含配额满时清理旧缓存重试 + 失败告警），不要在这里
// 静默 setItem 一次——旧实现就是这里 catch 吞掉 QuotaExceededError 导致数据假保存。
async function persistAfterImport() {
  const data = JSON.stringify(sharedPayload());
  if (state.isShared && state.binId && hasBinWriteKey()) {
    return await forcePushToBin(data);   // false = 403 等，云端没写进去（binPut 已弹窗告警）
  }
  saveData();
  return true;
}

// === 合并导入（游戏成员 profile 数组 / 计算器备份）===
// 旧行为是「整体替换 state.members」，会把成员手动补的数据一把冲掉 —— 尤其是游戏导出
// 根本不包含的「装备拥有集合」（profile_shared 只有当前穿戴的 24 件，没有背包）。
// 现在按角色名「并集合并」（两种导入都走 mergeMembersByList）：
//   · 同名成员 → 逐字段合并：技能等级取较大值、个人神龛 / 房屋取非 0 值、成就取并集、
//                配装槽逐槽位非空才覆盖、装备拥有集合取并集 —— 空字段一律不覆盖本地。
//   · 采集里没有的名字 → 作为新成员追加。
//   · 本地有、采集里没有的成员（手动加的人 / 已退会的人）→ 原样保留，一个都不删。
// 也就是说：导入一份「空配置」只会补进空数据，绝不会把已配置好的成员刷空。

// 拥有集合并集：本地已有同家族的（普通款与 ★ 精炼款在游戏里互斥，只认一个）一律保留本地；
// 其余用采集值补进来并夹取强化范围。
function mergeOwnedEquip(local, remote) {
  const out = {};
  for (const slot of Object.keys(local || {})) out[slot] = Object.assign({}, local[slot]);
  for (const slot of Object.keys(remote || {})) {
    if (!out[slot]) out[slot] = {};
    const fams = {};
    for (const k of Object.keys(out[slot])) fams[iconBaseId(k)] = true;
    const src = remote[slot] || {};
    for (const k of Object.keys(src)) {
      const base = iconBaseId(k);
      if (fams[base]) continue;          // 同家族本地已有 → 保留本地的（不覆盖、不并存）
      out[slot][k] = clampEnhance(src[k]);
      fams[base] = true;
    }
  }
  return out;
}

// 值为「空」：新导入数据里这种值一律不覆盖本地已有配置（这正是「导入空配置把本地刷空」的根因）
function isBlankValue(v) {
  if (v === undefined || v === null || v === '') return true;
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === 'object') return Object.keys(v).length === 0;
  return false;
}

// 技能等级：逐项取较大值。游戏里技能等级只增不减，且空配置里的 0 不能把本地等级刷成 0。
function mergeSkillLevels(local, fresh, keys) {
  return (keys || SKILL_KEYS).map(function(_, i){
    const a = Math.max(0, Math.floor(Number((local || [])[i]) || 0));
    const b = Math.max(0, Math.floor(Number((fresh || [])[i]) || 0));
    return Math.max(a, b);
  });
}

// 配装槽（一槽一件）：新数据里该槽位没有装备 → 保留本地那件；有 → 用新值。
function mergeEquipSlots(local, fresh) {
  const out = {};
  for (const slot of Object.keys(local || {})) {
    const e = local[slot];
    if (e && e.iconId) out[slot] = { iconId: e.iconId, enhance: clampEnhance(e.enhance) };
  }
  for (const slot of Object.keys(fresh || {})) {
    const e = fresh[slot];
    if (!e || !e.iconId) continue;
    out[slot] = { iconId: e.iconId, enhance: clampEnhance(e.enhance) };
  }
  return out;
}

// 数值型字典（个人神龛 / 房屋房间）：新值为 0 或缺失 → 保留本地；非 0 → 以新值为准。
function mergeLevelDict(local, fresh) {
  const out = {};
  for (const k of Object.keys(local || {})) out[k] = Math.max(0, Math.floor(Number(local[k]) || 0));
  for (const k of Object.keys(fresh || {})) {
    const v = Math.max(0, Math.floor(Number(fresh[k]) || 0));
    if (v > 0 || out[k] === undefined) out[k] = v;
  }
  return out;
}

// 布尔型字典（成就档位）：成就是永久达成 → 取并集（本地勾过的一律保留）。
function mergeFlagDict(local, fresh) {
  const out = {};
  for (const k of Object.keys(local || {})) out[k] = !!local[k];
  for (const k of Object.keys(fresh || {})) out[k] = !!(out[k] || fresh[k]);
  return out;
}

// 一条新数据合并进已有成员（就地修改并返回 old）—— 全部字段按「并集 / 非空覆盖」处理：
//   · 技能等级 / 个人神龛 / 房屋 / 成就 / 拥有集合 → 合并（空值不覆盖）
//   · 配装槽 → 逐槽位非空才覆盖
//   · 其余原始 profile 字段（成就 buff、房屋 buff 等）→ 新值非空才覆盖
// 这样「导入一份空配置」只会补进空数据，绝不会把本地已有配置清空。
function mergeMemberFresh(old, fresh) {
  const levels = mergeSkillLevels(old.levels, fresh.levels);
  // 7 项战斗技能等级与生活技能一样「只增不减」；两边都没有时保持 undefined，
  // 让 combatLevelOf() 回退到 profile 原始 combatLevel，而不是误判成全 0。
  const combatSkills = (Array.isArray(old.combatSkills) || Array.isArray(fresh.combatSkills))
    ? mergeSkillLevels(old.combatSkills, fresh.combatSkills, COMBAT_SKILL_KEYS) : null;
  const equipment = mergeEquipSlots(old.equipment, fresh.equipment);
  const ownedEquip = mergeOwnedEquip(old.ownedEquip, fresh.ownedEquip);
  const shrines = mergeLevelDict(old.shrines, fresh.shrines);
  const houseRooms = mergeLevelDict(old.houseRooms, fresh.houseRooms);
  const achievements = mergeFlagDict(old.achievements, fresh.achievements);
  for (const k of Object.keys(fresh || {})) {
    if (k === 'id' || k === '_ts') continue;
    if (k === 'levels' || k === 'equipment' || k === 'ownedEquip' || k === 'shrines'
        || k === 'houseRooms' || k === 'achievements' || k === 'combatSkills') continue;
    // 原始游戏表已物化成 shrines / houseRooms / 全局 guildBuildings，不再逐人复制（撑爆共享 bin）。
    if (k === 'characterHouseRoomMap' || k === 'houseRoomLevels' || k === 'guildBuffLevels'
        || k === '_guildBuildingLevelMap' || k === 'guildBuildingLevelMap') continue;
    if (k === 'name') { if (fresh.name) old.name = String(fresh.name); continue; }
    if (isBlankValue(fresh[k])) continue;   // 空字段不覆盖
    // 战斗等级与技能等级一样只增不减：导入旧资料不会把本地较高值拉回去
    if (k === 'combatLevel') { old.combatLevel = Math.max(Number(old.combatLevel) || 0, Number(fresh[k]) || 0); continue; }
    // 定位是导入时给的默认分配：本地手动改过的优先，别被新导入的推断值覆盖回去
    if (k === 'combatPosition') { if (!old.combatPosition) old.combatPosition = fresh[k]; continue; }
    old[k] = fresh[k];
  }
  old.levels = levels;
  if (combatSkills) old.combatSkills = combatSkills;
  old.equipment = equipment;
  old.ownedEquip = ownedEquip;
  old.shrines = shrines;
  old.houseRooms = houseRooms;
  old.achievements = achievements;
  old._ts = Date.now();
  return old;
}

// 把一批「已归一化的新成员」按角色名合并进当前名单（并集语义：只增不删、字段取并集）。
// 返回 { updated, added, kept, updatedNames, addedNames, keptNames }。
function mergeMembersByList(freshList) {
  const before = state.members.slice();
  const byName = {};
  for (const m of before) {
    const k = String(m.name || '').trim();
    if (k && byName[k] === undefined) byName[k] = m;
  }
  let nextId = 0;
  for (const m of before) nextId = Math.max(nextId, (Number(m.id) || 0) + 1);
  const usedIds = {};
  const seen = {};
  const addedNames = [];
  const updatedNames = [];
  for (const fresh of freshList) {
    if (!fresh) continue;
    const k = String(fresh.name || '').trim();
    if (k && seen[k]) continue;          // 同一批数据里同一个人出现多次 → 只取第一条
    if (k) seen[k] = true;
    const old = k ? byName[k] : undefined;
    if (old && !usedIds[old.id]) {
      mergeMemberFresh(old, fresh);      // 已存在 → 更新（并保留本地手动补的数据）
      usedIds[old.id] = true;
      updatedNames.push(String(old.name || ''));
    } else {
      fresh.id = nextId++;
      fresh._ts = Date.now();
      state.members.push(fresh);         // 新成员 → 追加
      addedNames.push(String(fresh.name || ''));
    }
  }
  const keptNames = before.filter(function(m){ return !usedIds[m.id]; }).map(function(m){ return String(m.name || ''); });
  return {
    updated: updatedNames.length, added: addedNames.length, kept: keptNames.length,
    updatedNames: updatedNames, addedNames: addedNames, keptNames: keptNames,
  };
}

// 把采集到的 profile 数组合并进当前名单，返回统计；无有效成员时返回 null。
function mergeMembersFromProfiles(profiles) {
  if (!Array.isArray(profiles)) profiles = [profiles];
  const fresh = [];
  for (const profile of profiles) {
    const one = parseMemberFromProfile(profile);
    if (one) fresh.push(one);
  }
  if (!fresh.length) return null;
  const stat = mergeMembersByList(fresh);
  if (!stat.updated && !stat.added) return null;
  return stat;
}

function importJson() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json';
  input.onchange = () => {
    const file = input.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      let parsed;
      try { parsed = JSON.parse(reader.result); }
      catch(e) { alert('JSON parse error: ' + e.message); return; }

      // ⓪ 试炼配装导出（mwi-trial-roster）→ 成员是原始 profile，走 profile 合并路径；
      //    试炼名单只是「谁报了哪场」的描述，计算器的试炼配置（{skill,max}）不动。
      //    必须排在校验备份之前——它的 members 数组会被误判成计算器备份（真实事故：
      //    试炼配置被冲成花名册描述 → cfgs[j].skill 为 undefined → initialAssignment 崩）。
      if (isTrialRosterDump(parsed)) {
        const stat = mergeMembersFromProfiles(parsed.members);
        if (!stat) { alert(t('importFailed')); return; }
        if (parsed.guild && parsed.guild.name && !state.guild) state.guild = String(parsed.guild.name);
        state.deletedIds = [];
        if (parsed.guildBuildingLevelMap) applyImportedGuildBuildings([parsed]);
        // 本周试炼科目直接来自 roster（key 为生活技能 id；trial_* 是战斗试炼，跳过）。
        // 手工设置容易拿着上周的科目算（真实事故：默认科目是挤奶/采摘/木砍/奶酪，
        // 而本周是挤奶/采摘/缝纫/强化），这里自动同步；人数上限仍由营地等级派生。
        const skillKeys = (parsed.trials || []).map(function(x){ return String(x && x.key || ''); })
          .filter(function(k){ return SKILL_KEYS.indexOf(k) >= 0; });
        if (skillKeys.length === NUM_TRIALS) {
          state.trials = skillKeys.map(function(k){ return { skill: SKILL_KEYS.indexOf(k), max: 0 }; });
        } else {
          sanitizeTrials();   // 科目数量异常（或历史脏数据）→ 至少保证配置合法
        }
        applyTrialCaps();
        // 本周的 2 场战斗遭遇也直接来自 roster（key = trial_<encounter>），避免手动选错。
        const combatKeys = (parsed.trials || []).map(function(x){ return String(x && x.key || ''); })
          .filter(function(k){ return k.indexOf('trial_') === 0; })
          .map(function(k){ return k.slice(6); })
          .filter(function(k){ return COMBAT_ENCOUNTERS.some(function(e){ return e.key === k; }); });
        if (combatKeys.length === NUM_COMBAT_TRIALS) {
          state.combatTrials = combatKeys.map(function(k){ return { encounter:k, max:0 }; });
        }
        applyCombatTrialCaps();
        await persistAfterImport();
        renderAll();
        if (state.members.length > 0) calculate();
        showImportReport(stat);
        return;
      }

      // ⓪a 生活试炼配装导出（mwi-skilling-loadouts）→ 按名字挂到成员 skillingLoadout 字段，
      //     并把配装装备并集合并进当前 equipment/ownedEquip（成员详情可见、计算可用）。
      //     与资料档 profile / 战斗档是同一个人的不同数据，试炼配置不动。
      if (isSkillingLoadoutDump(parsed)) {
        const stat = mergeSkillingLoadouts(parsed);
        if (!stat) { alert(t('importFailed')); return; }
        if (parsed.guildBuildingLevelMap) applyImportedGuildBuildings([parsed]);
        await persistAfterImport();
        renderAll();
        if (state.members.length > 0) calculate();   // 配装现已参与计算 → 立即刷新结果
        showImportReport(stat);
        return;
      }

      // ⓪b 战斗配装导出（mwi-combat-loadouts）→ 按名字挂到成员 combatLoadout 字段，
      //     并把配装装备并集合并进当前 equipment/ownedEquip。试炼配置不动。
      if (isCombatLoadoutDump(parsed)) {
        const stat = mergeCombatLoadouts(parsed);
        if (!stat) { alert(t('importFailed')); return; }
        if (parsed.guildBuildingLevelMap) applyImportedGuildBuildings([parsed]);
        await persistAfterImport();
        renderAll();
        if (state.members.length > 0) calculate();   // 配装现已参与计算 → 立即刷新结果
        showImportReport(stat);
        return;
      }

      // ① 本计算器导出的备份 → 还原试炼 / 公会建筑 / 公会名；成员按角色名并集合并
      if (isCalculatorDump(parsed)) {
        const res = importCalculatorDump(parsed);
        if (!res) { alert(t('importFailed')); return; }
        await persistAfterImport();
        renderAll();
        if (state.members.length > 0) calculate();
        showImportReport(res.stat);
        return;
      }

      // ② 游戏导出的成员 profile 数组 → 按角色名「合并」进现有名单（不再整体替换）
      if (!Array.isArray(parsed)) { alert(t('importFormatUnknown')); return; }
      const stat = mergeMembersFromProfiles(parsed);
      if (!stat) { alert(t('importFailed')); return; }
      state.deletedIds = [];                      // 本端名单只增不减，历史删除标记已无意义
      applyImportedGuildBuildings(parsed);        // 若导出数据带公会建筑等级（guild_updated），自动预填
      applyTrialCaps();
      await persistAfterImport();
      renderAll();
      if (state.members.length > 0) calculate();
      showImportReport(stat);
    };
    reader.readAsText(file, 'UTF-8');
  };
  input.click();
}

// === 导入结果报告（更新 / 新增 / 保留，各一行；更新只报数量，新增与保留列出名字）===
// 「保留」名单里的名字可以删除：悬停变删除按钮 → 点一下变「确认删除?」→ 再点一下才真删（就地从报告与数据里移除）。
let importReportStat = null;   // { updated, added }（删除不改变这两项）
let importReportKept = [];     // 当前报告里的「保留」名单（可删除）

function irNameChip(name, deletable) {
  if (!deletable) return '<span class="ir-name">'+escHtml(name || '-')+'</span>';
  return '<span class="ir-name ir-del" data-name="'+escHtml(name || '')+'"'
    + ' onclick="irDelClick(this)" onmouseleave="irDelLeave(this)">'+escHtml(name || '-')+'</span>';
}
function importReportRowHtml(label, names, count, deletable) {
  const none = escHtml(t('importRepNone'));
  let listHtml = '';
  if (names !== null) {   // null = 该行不列名字（更新行只报数量）
    listHtml = '<div class="ir-names">'+((names && names.length)
      ? names.map(function(n){ return irNameChip(n, deletable); }).join('')
      : '<span class="ir-none">'+none+'</span>')+'</div>';
  }
  return '<div class="ir-row">'
    + '<div class="ir-head"><span class="ir-label">'+escHtml(label)+'</span>'
    + '<span class="ir-count">'+count+' '+escHtml(t('people'))+'</span></div>'
    + listHtml
    + '</div>';
}
function renderImportReport() {
  const body = document.getElementById('import-report-body');
  if (!body || !importReportStat) return;
  body.innerHTML = ''
    + importReportRowHtml(t('importRepUpdated'), null, importReportStat.updated, false)
    + importReportRowHtml(t('importRepAdded'), importReportStat.addedNames, importReportStat.added, false)
    + importReportRowHtml(t('importRepKept'), importReportKept, importReportKept.length, true);
}
function showImportReport(stat) {
  if (!stat) return;
  importReportStat = { updated: stat.updated, added: stat.added, addedNames: stat.addedNames || [] };
  importReportKept = (stat.keptNames || []).slice();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'import-report-overlay';
  overlay.onclick = function(e){ if (e.target === overlay) overlay.remove(); };
  overlay.innerHTML = '<div class="modal-dialog" style="max-width:640px">'
    + '<div class="modal-title"><span>'+escHtml(t('importRepTitle'))+'</span>'
    + '<button class="modal-close" onclick="document.getElementById(\'import-report-overlay\').remove()">&times;</button></div>'
    + '<div class="import-report" id="import-report-body"></div>'
    + '<div class="modal-actions"><button class="btn btn-primary" onclick="document.getElementById(\'import-report-overlay\').remove()">'+escHtml(t('confirm'))+'</button></div>'
    + '</div>';
  document.body.appendChild(overlay);
  renderImportReport();
}
// 「保留」名单删除交互：点一下 → 确认态；再点一下 → 真删。鼠标移开则取消确认态。
function irDelClick(el) {
  if (el.classList.contains('is-confirm')) { deleteKeptMemberFromReport(el); return; }
  el.classList.add('is-confirm');
  el.textContent = t('importDelConfirm');
}
function irDelLeave(el) {
  if (el.classList.contains('is-confirm')) {
    el.classList.remove('is-confirm');
    el.textContent = el.dataset.name || '-';
  }
}
async function deleteKeptMemberFromReport(el) {
  const name = el.dataset.name || '';
  const idx = state.members.findIndex(function(m){ return String(m.name || '').trim() === String(name).trim(); });
  if (idx < 0) { el.remove(); return; }
  const m = state.members[idx];
  state.members.splice(idx, 1);
  if (Array.isArray(state.deletedIds) && !state.deletedIds.includes(m.id)) state.deletedIds.push(m.id);
  importReportKept = importReportKept.filter(function(n){ return String(n).trim() !== String(name).trim(); });
  await persistAfterImport();          // 共享模式下立即全量覆盖 bin
  if (state.members.length > 0) calculate();   // 名单变了 → 后台重算并刷新表格 / 未分配面板
  else { renderAll(); }
  renderImportReport();                // 就地刷新报告（数量与名单）
}

// 导出数据里若带公会建筑等级（/guild_buildings/* 键 = 建筑 hrid），自动预填到 state.guildBuildings
function applyImportedGuildBuildings(profiles) {
  if (!Array.isArray(profiles)) profiles = [profiles];
  const keys = guildBuildingAllKeys();
  const hmap = (typeof GUILD_BUILDING_HRID_TO_KEY !== 'undefined') ? GUILD_BUILDING_HRID_TO_KEY : {};
  for (const prof of profiles) {
    const map = prof && (prof._guildBuildingLevelMap || prof.guildBuildingLevelMap || prof.guildBuildingLevelDict);
    if (!map || typeof map !== 'object') continue;
    const next = keys.reduce((o,k)=>(o[k]=0,o),{});
    let any = false;
    for (const [hrid, lv] of Object.entries(map)) {
      const base = String(hrid).replace('/guild_buildings/', '').replace('guild_', '');
      const key = hmap[base] || (next[base] !== undefined ? base : null);
      if (!key || next[key] === undefined) continue;
      const v = Math.max(0, Math.min(GUILD_BUILDING_MAX_LEVEL, Math.floor(Number(lv) || 0)));
      next[key] = v;
      if (v > 0) any = true;
    }
    if (any) { state.guildBuildings = next; state.guildBuildingsTs = Date.now(); return true; }
  }
  return false;
}


// === Data Persistence ===
// 本地缓存固定用一个键，不再随 state.guild 漂移。
// 旧版键名 = 'mwi_trial_' + state.guild：本地打开页时 guild 为空 → 读 mwi_trial_default；
// 导入带公会名的数据后 state.guild 被赋值 → 却写到 mwi_trial_<guild>，刷新又读回 default，
// 表现就是「导入后显示正常，一刷新就回到旧缓存」。公会名本就存在载荷内部，无需再进键名。
const LOCAL_STORAGE_KEY = 'mwi_trial_data_v2';
function getStorageKey() { return LOCAL_STORAGE_KEY; }

// 旧版按公会名分键会遗留多个大体积缓存（mwi_trial_default / mwi_trial_<公会名>，
// 甚至 state.guild 是对象时的 mwi_trial_[object Object] 垃圾键）。它们加起来能占满
// localStorage 的 ~5MB 配额，导致固定键写入时抛 QuotaExceededError —— 表现就是
// 「导入后显示正常（内存里有），一刷新就回到旧缓存（磁盘上写不进去）」。
// 这里统一扫描并删除所有这些旧键，只在迁移需要时先读出内容。
// 返回 { raw, srcKey, count }（raw 为选中那份的原文），供 migrateLegacyStorage 使用。
function purgeLegacyStorageKeys() {
  const legacy = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k.indexOf('mwi_trial_') !== 0 || k === LOCAL_STORAGE_KEY) continue;
      let raw = localStorage.getItem(k), obj = null;
      try { obj = JSON.parse(raw); } catch(e) {}
      legacy.push({ key: k, raw: raw, obj: obj });
    }
  } catch(e) {}
  legacy.forEach(function(x){ try { localStorage.removeItem(x.key); } catch(e) {} });
  return legacy;
}

// 首次使用新键时，从旧版缓存里迁移出「最新」的一份：
// 取成员 _ts 最大者（导入/编辑都会刷新 _ts），相同时取成员数多者。
// 关键：先 purge 删除旧键腾出配额，再写固定键，否则旧键占满空间会写入失败。
function migrateLegacyStorage() {
  const legacy = purgeLegacyStorageKeys();
  let best = null, bestTs = -1, bestCount = -1;
  legacy.forEach(function(x){
    const obj = x.obj;
    if (!obj || !Array.isArray(obj.members)) return;
    let ts = 0;
    obj.members.forEach(function(m){ if (m && Number(m._ts) > ts) ts = Number(m._ts); });
    const cnt = obj.members.length;
    if (ts > bestTs || (ts === bestTs && cnt > bestCount)) {
      bestTs = ts; bestCount = cnt; best = x;
    }
  });
  if (best && best.raw) {
    try { localStorage.setItem(LOCAL_STORAGE_KEY, best.raw); }
    catch(e) { console.warn('[mwi] 迁移写入失败:', e.name); }
    console.info('[mwi] 已迁移旧缓存到固定键:', best.key, '成员数:', bestCount);
    return best.raw;
  }
  return null;
}
// 共享载荷瘦身：只删「已物化」的冗余字段和配装原始字段，不动任何参与计算的数据。
// 旧缓存 / 旧 bin 里可能还有这些字段，所以读写两端都过一遍，避免 100KB 上限问题复发。
function compactMemberForSave(m) {
  if (!m || typeof m !== 'object') return m;
  const out = Object.assign({}, m);
  if (out.houseRooms && typeof out.houseRooms === 'object') delete out.characterHouseRoomMap;
  if (out.shrines && typeof out.shrines === 'object') delete out.guildBuffLevels;
  delete out._guildBuildingLevelMap;   // 公会建筑已提升到 state.guildBuildings（全局）
  for (const [field, kind] of [['skillingLoadout','skilling'], ['combatLoadout','combat']]) {
    if (!out[field]) continue;
    const c = normalizeLoadout(out[field], kind);
    if (c) out[field] = c; else delete out[field];
  }
  return out;
}
function compactPayload(data) {
  if (!data || typeof data !== 'object') return data;
  const out = Object.assign({}, data);
  if (Array.isArray(data.members)) out.members = data.members.map(compactMemberForSave);
  return out;
}

// 共享/持久化的统一载荷：成员（含个人神龛）+ 试炼槽 + 公会建筑（公会全局）等
function sharedPayload() {
  return compactPayload({
    guild: state.guild,
    members: state.members,
    trials: state.trials,
    combatTrials: state.combatTrials,
    deletedIds: state.deletedIds,
    guildBuildings: state.guildBuildings || {},
    guildBuildingsTs: state.guildBuildingsTs || 0
  });
}
function saveData() {
  const data = JSON.stringify(sharedPayload());
  try {
    localStorage.setItem(getStorageKey(), data);
  } catch(e) {
    // 配额满：先把旧版遗留缓存清掉腾空间，再重试一次。
    try {
      purgeLegacyStorageKeys();
      localStorage.setItem(getStorageKey(), data);
      console.info('[mwi] 配额已满，已清理旧缓存后重新保存成功');
    } catch(e2) {
      // 仍然失败才真正告警，不再静默吞掉（否则用户永远不知道数据没落盘）。
      console.error('[mwi] 本地缓存写入失败:', e2.name, e2.message);
      if (typeof alert === 'function' && !state._saveWarned) {
        state._saveWarned = true;
        alert('警告：浏览器本地存储已满，数据无法保存到本机！\n\n'
            + '本次修改只在当前页面有效，刷新后会丢失。\n'
            + '请到浏览器设置中清除本站缓存，或换一个浏览器后重新导入数据。');
      }
    }
  }
  if (state.isShared && state.binId && hasBinWriteKey()) saveToBin(data);
}
function loadData() {
  try {
    let raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      // 固定键已有数据：旧版遗留键（含 mwi_trial_[object Object] 垃圾）纯属占配额，直接清掉，
      // 否则 saveData 写入新数据时会因配额满而失败——这正是「刷新后回到旧缓存」的根因。
      purgeLegacyStorageKeys();
    } else {
      // 固定键不存在：迁移内部会先读旧键、删除腾空间、再写固定键。
      raw = migrateLegacyStorage();
    }
    if (raw) {
      Object.assign(state, compactPayload(JSON.parse(raw)));
      if (!Array.isArray(state.deletedIds)) state.deletedIds = [];
      if (!state.guildBuildings) state.guildBuildings = guildBuildingAllKeys().reduce((o,k)=>(o[k]=0,o),{});
      if (!state.guildBuildingsTs) state.guildBuildingsTs = 0;
      applyCombatTrialCaps();
      return true;
    }
  } catch(e) {}
  return false;
}

// === jsonbin.io ===
const BIN_BASE = 'https://api.jsonbin.io/v3/b';
let saveTimer = null;
let isSaving = false;
// 没有 Master Key 的访客只读：公开 bin 虽然裸 PUT 也能写，但会不断堆版本，这里直接禁止。
function hasBinWriteKey() { return !!(localStorage.getItem('mwi_master_key') || ''); }
// bin 写入统一检查响应状态。公开 bin 读取无需 key；写入带 X-Master-Key。
// 带 key 时同时发 X-Bin-Versioning:false，避免公开 bin 每次更新都堆一个版本（上限 1000）。
async function binPut(rec) {
  const mk = localStorage.getItem('mwi_master_key') || '';
  if (!mk) {
    if (typeof alert === 'function') alert(t('binReadOnly'));
    return false;
  }
  const pHeaders = {'Content-Type':'application/json'};
  pHeaders['X-Master-Key'] = mk;
  pHeaders['X-Bin-Versioning'] = 'false';
  const body = JSON.stringify(rec);
  const bodyBytes = (typeof TextEncoder !== 'undefined') ? new TextEncoder().encode(body).length : body.length;
  if (bodyBytes > 95000) console.warn('[mwi] bin PUT body 接近 jsonbin 免费套餐 100KB 上限:', bodyBytes, 'bytes');
  const resp = await fetch(BIN_BASE+'/'+state.binId, { method:'PUT', headers:pHeaders, body });
  if (!resp.ok) {
    // 读出真实错误体：jsonbin 返回 {message:...}，Cloudflare 拦截则是 "error code: 1010"
    let detail = '', rawMsg = '';
    try {
      const text = await resp.text();
      let msg = text;
      try { const j = JSON.parse(text); if (j && j.message) msg = j.message; } catch(_) {}
      rawMsg = String(msg).slice(0, 120);
      detail = ' · ' + rawMsg;
    } catch(_) {}
    // 免费套餐超限时给出针对性提示，不再笼统归咎于 Master Key / 频率 / 网络。
    const tooLarge = /100\s*kb|over 100kb|free users cannot update/i.test(rawMsg);
    const base = resp.status === 403
      ? t(tooLarge ? 'binWriteTooLarge' : 'binWriteDenied')
      : t('binWriteFailed').replace('{status}', resp.status).replace('{detail}', detail);
    const msg = resp.status === 403 ? (base + detail) : base;
    console.error('[mwi] bin PUT', resp.status, msg);
    if (typeof alert === 'function' && !state._binErrWarned) {
      state._binErrWarned = true;
      alert(msg);
    }
    return false;
  }
  state._binErrWarned = false;
  return true;
}
function saveToBin(data) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    if (isSaving) { saveTimer = setTimeout(()=>saveToBin(data), 3000); return; }
    isSaving = true;
    try {
      const localData = JSON.parse(data);
      const mk = localStorage.getItem('mwi_master_key') || '';
      // Fetch latest from bin for merge (public bin is readable without key)
      let merged = localData;
      try {
        const rHeaders = mk ? {'X-Master-Key':mk} : {};
        const resp = await fetch(BIN_BASE+'/'+state.binId+'/latest', { headers:rHeaders });
        if (resp.ok) {
          const json = await resp.json();
          if (json.record && json.record.z) {
            const dec = await decodeRecord(json.record);
            const remote = JSON.parse(dec);
            merged = compactPayload(mergeState(localData, remote));
          }
        }
      } catch(e) { console.warn('Merge fetch failed, saving without merge:', e); }
      const dataToSave = JSON.stringify(compactPayload(merged));
      const rec = await encodeRecord(dataToSave);
      const ok = await binPut(rec);
      if (!ok) return;   // 403 等：不要同步内存状态，避免把「没写成功」当成成功
      // Sync merged result back to local state (picks up others' changes)
      state.members = merged.members;
      state.trials = merged.trials;
      state.deletedIds = merged.deletedIds || [];
      if (merged.guildBuildings) state.guildBuildings = merged.guildBuildings;
      state.guildBuildingsTs = merged.guildBuildingsTs || state.guildBuildingsTs || 0;
    } catch(e) { console.error('Save failed:', e); }
    isSaving = false;
  }, 2000);
}
// 导入等场景：立即全量覆盖 bin，不做合并，确保本地数据成为权威版本，避免被旧数据覆盖。
// 返回是否写入成功；调用方（导入流程）据此把「仅存本地」的事实告诉用户。
async function forcePushToBin(data) {
  try {
    clearTimeout(saveTimer);
    const payload = compactPayload(JSON.parse(data));
    const rec = await encodeRecord(JSON.stringify(payload));
    const ok = await binPut(rec);
    if (!ok) return false;
    const parsed = payload;
    state.members = parsed.members;
    state.trials = parsed.trials;
    state.deletedIds = parsed.deletedIds || [];
    if (parsed.guildBuildings) state.guildBuildings = parsed.guildBuildings;
    state.guildBuildingsTs = parsed.guildBuildingsTs || state.guildBuildingsTs || 0;
    return true;
  } catch(e) { console.error('Force push failed:', e); return false; }
}

function mergeState(local, remote) {
  if (!remote || !remote.members) return local;
  // 合并删除标记（墓碑），确保某端删除的成员不会在合并时被远端重新加回
  const del = new Set([...(local.deletedIds||[]), ...(remote.deletedIds||[])]);
  const localMembers = local.members.filter(p => !del.has(p.id));
  // Build remote member map (排除已删除)
  const rMap = {};
  remote.members.forEach(p => { if (!del.has(p.id)) rMap[p.id] = p; });
  // Merge: for each local member, if remote has newer _ts, take remote
  const mergedMembers = localMembers.map(p => {
    const r = rMap[p.id];
    if (r && r._ts && (!p._ts || r._ts > p._ts)) return r;
    return p;
  });
  // Add remote members not present locally (added by others)，且非已删除
  const localIds = new Set(localMembers.map(p => p.id));
  remote.members.forEach(p => { if (!localIds.has(p.id) && !del.has(p.id)) mergedMembers.push(p); });
  // Merge trials by _ts
  const mergedTrials = local.trials.map((trial, i) => {
    const r = remote.trials && remote.trials[i];
    if (r && r._ts && (!trial._ts || r._ts > trial._ts)) return r;
    return trial;
  });
  // 公会建筑是「公会全局」，按时间戳取新（谁最后改的以谁为准）
  const lTs = local.guildBuildingsTs || 0, rTs = remote.guildBuildingsTs || 0;
  const mergedGB = (rTs > lTs && remote.guildBuildings) ? remote.guildBuildings : (local.guildBuildings || remote.guildBuildings || {});
  const mergedGBTs = Math.max(lTs, rTs);
  return { guild: local.guild || remote.guild, members: mergedMembers, trials: mergedTrials, deletedIds: [...del],
           guildBuildings: mergedGB, guildBuildingsTs: mergedGBTs };
}
async function loadFromBin() {
  try {
    const mk = localStorage.getItem('mwi_master_key') || '';
    const headers = mk ? {'X-Master-Key':mk} : {};
    const resp = await fetch(BIN_BASE+'/'+state.binId+'/latest', { headers });
    if (!resp.ok) {
      let detail = '';
      try { const body = await resp.text(); detail = ' · ' + body.slice(0, 120); } catch(_) {}
      console.error('[mwi] Load HTTP', resp.status, detail);
      if (typeof alert === 'function' && !state._binLoadWarned) {
        state._binLoadWarned = true;
        alert('无法从云端读取数据（HTTP '+resp.status+detail+'）。当前显示的是本地缓存，点「刷新」可重试。');
      }
      return false;
    }
    const json = await resp.json();
    if (json.record && json.record.z) {
      const dec = await decodeRecord(json.record);
      const data = compactPayload(JSON.parse(dec));
      Object.assign(state, data);
      if (!Array.isArray(state.deletedIds)) state.deletedIds = [];
      if (!state.guildBuildings) state.guildBuildings = {};
      if (!state.guildBuildingsTs) state.guildBuildingsTs = 0;
      return true;
    }
  } catch(e) { console.error('Load failed:', e); }
  return false;
}
async function createBin(guild, masterKey) {
  const data = JSON.stringify(Object.assign(sharedPayload(), { guild }));
  const rec = await encodeRecord(data);
  const resp = await fetch(BIN_BASE, {
    method:'POST',
    headers:{'Content-Type':'application/json','X-Master-Key':masterKey,'X-Bin-Name':'MWI_'+guild,'X-Bin-Private':'false'},
    body: JSON.stringify(rec)
  });
  const json = await resp.json();
  if (!resp.ok) throw new Error('jsonbin '+resp.status+': '+(json && json.message ? json.message : resp.statusText));
  return json.metadata ? json.metadata.id : null;
}

// === Compression (gzip) ===
// Returns gzipped bytes, or the input unchanged if CompressionStream is unavailable (older browsers).
async function gzipBytes(bytes) {
  if (typeof CompressionStream === 'undefined') return bytes;
  const cs = new CompressionStream('gzip');
  const writer = cs.writable.getWriter();
  writer.write(bytes); writer.close();
  const ab = await new Response(cs.readable).arrayBuffer();
  return new Uint8Array(ab);
}
async function gunzipBytes(bytes) {
  if (typeof DecompressionStream === 'undefined') return bytes;
  const ds = new DecompressionStream('gzip');
  const writer = ds.writable.getWriter();
  writer.write(bytes); writer.close();
  const ab = await new Response(ds.readable).arrayBuffer();
  return new Uint8Array(ab);
}

// Chunked base64 to avoid call-stack overflow on large payloads
function bytesToBase64(bytes) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}
function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
// gzip + base64，存 {z}。不再做 AES 加密：bin 本身就是 public，固定密码没有保密意义。
async function encodeRecord(text) {
  const bytes = new TextEncoder().encode(text);
  const gz = await gzipBytes(bytes);
  return { z: bytesToBase64(gz) };
}
async function decodeRecord(rec) {
  if (!rec || !rec.z) return null;
  const gz = base64ToBytes(rec.z);
  const bytes = await gunzipBytes(gz);
  return new TextDecoder().decode(bytes);
}

// === Share Dialog ===
function openShareDialog() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'share-overlay';
  overlay.onclick = (e) => { if (e.target === overlay) closeShareDialog(); };
  const storedKey = localStorage.getItem('mwi_master_key') || '';
  overlay.innerHTML = '<div class="modal-dialog" style="max-width:440px">'+
    '<div class="modal-title"><span>'+t('share')+'</span><button class="modal-close" onclick="closeShareDialog()">&times;</button></div>'+
    '<div class="share-field"><label>'+t('guildName')+'</label><input type="text" id="share-guild" value="'+escHtml(state.guild)+'" placeholder="MWI"></div>'+
    '<div class="share-field"><label>'+t('masterKey')+'</label><input type="text" id="share-masterkey" value="'+escHtml(storedKey)+'" placeholder="jsonbin.io"></div>'+
    '<div style="font-size:11px;color:var(--text-muted);margin:8px 0">'+t('shareHint')+'</div>'+
    (state.binId ? '<div class="share-field"><label>'+t('currentUrl')+'</label><div class="share-url" onclick="copyShareUrl()">'+escHtml(getShareUrl())+'</div></div>' : '')+
    '<div class="modal-actions">'+
      '<button class="btn" onclick="closeShareDialog()">'+t('closeBtn')+'</button>'+
      (state.binId
        ? '<button class="btn" onclick="saveMasterKey()">'+t('saveKeyBtn')+'</button>'+
          '<button class="btn btn-primary" onclick="retrySync()">'+t('retrySyncBtn')+'</button>'
        : '<button class="btn btn-primary" onclick="createShare()">'+t('createShare')+'</button>')+
    '</div>'+
  '</div>';
  document.body.appendChild(overlay);
}
// 已有 bin 时补录/更新 Master Key（访客打开分享链接默认没有 key → 只能读不能写）。
function saveMasterKey() {
  const inp = document.getElementById('share-masterkey');
  const mk = inp ? inp.value.trim() : '';
  if (!mk) { alert(t('fillAll')); return; }
  localStorage.setItem('mwi_master_key', mk);
  state._binErrWarned = false;   // 换了 key，允许下次失败重新告警
  updateConnectionStatus();
  alert(t('keySaved'));
}
async function retrySync() {
  if (!state.binId) return;
  if (!hasBinWriteKey()) { alert(t('binReadOnly')); return; }
  const ok = await forcePushToBin(JSON.stringify(sharedPayload()));
  if (ok) { alert(t('syncOk')); updateConnectionStatus(); }
}
function closeShareDialog() { const o = document.getElementById('share-overlay'); if (o) o.remove(); }
function getShareUrl() {
  const url = new URL(window.location.href);
  url.searchParams.set('guild', state.guild);
  url.searchParams.set('bin', state.binId);
  // Master Key 不写入 URL，只存创建者本地；访客需要写权限时在共享设置里补录。
  return url.toString();
}
function copyShareUrl() {
  navigator.clipboard.writeText(getShareUrl()).then(() => alert(t('linkCopied')));
}
async function createShare() {
  const guild = document.getElementById('share-guild').value.trim();
  const masterKey = document.getElementById('share-masterkey').value.trim();
  if (!guild || !masterKey) { alert(t('fillAll')); return; }
  try {
    localStorage.setItem('mwi_master_key', masterKey);
    state._binErrWarned = false;
    state.guild = guild;
    const binId = await createBin(guild, masterKey);
    if (!binId) { alert(t('createFailed')); return; }
    state.binId = binId;
    state.isShared = true;
    saveData();
    closeShareDialog();
    openShareDialog();
    updateConnectionStatus();
    alert(t('shareCreated'));
  } catch(e) { alert(t('createFailed')+': '+e.message); }
}
function updateConnectionStatus() {
  const el = document.getElementById('conn-status');
  const refreshBtn = document.getElementById('btn-refresh');
  if (state.isShared) {
    const hasKey = !!(localStorage.getItem('mwi_master_key') || '');
    el.textContent = t('connected')+': '+state.guild+(hasKey ? '' : ' · '+t('binReadOnly'));
    if (refreshBtn) refreshBtn.style.display = '';
  } else {
    el.textContent = t('offlineMode');
    if (refreshBtn) refreshBtn.style.display = 'none';
  }
}

async function refreshFromServer() {
  if (!state.isShared || !state.binId) return;
  clearTimeout(saveTimer);
  const ok = await loadFromBin();
  if (ok) {
    renderAll();
    if (state.members.length > 0) calculate();
  }
}

// === 一键书签：在游戏页点一下，把自己的装备数据送进计算器 ===
// 原理：书签是一段 javascript: URL，在【游戏标签页】里执行。它从 React fiber 挖出
// 游戏实时 state，一次拿到角色名 + 当前穿戴 + 背包全部库存，gzip+base64 编码后
// window.open 计算器并带 #mwiBookmark=<payload>。计算器启动时解压 + 导入。
// 刻意不走任何 WS 回退：向游戏发无效角色名（view_profile __self__）会触发游戏
// “找不到角色名称”红字报错。读不到 state 就直接给出明确提示，不再惊扰游戏。
function bookmarkRuntimeSource(calcUrl) {
  // 书签在游戏页运行：从 React fiber 挖出游戏实时 state，一次拿到角色名 +
  // 当前穿戴 + 背包全部库存。只读游戏 state，不发任何游戏指令。
  return '(function(){'
    + 'var CALC=' + JSON.stringify(String(calcUrl || '')) + ';'
    + 'var got=null, DONE=false;'
    + 'function log(m){try{console.log("[MWI书签]",m)}catch(e){}}'
    + 'function b64(u8){var s="";for(var i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(s)}'
    + 'function enc(obj){try{var s=JSON.stringify(obj),bytes=new TextEncoder().encode(s);'
      + 'if(typeof CompressionStream==="function"){return new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer().then(function(ab){return "G"+b64(new Uint8Array(ab))}).catch(function(){return "R"+b64(bytes)})}'
      + 'return Promise.resolve("R"+b64(bytes))}catch(e){return Promise.resolve("")}}'
    + 'function finish(){'
      + 'if(DONE||!got)return;DONE=true;'
      + 'enc(got).then(function(payload){'
        + 'if(!payload){alert("MWI书签：编码失败");return}'
        + 'var url=CALC+"#mwiBookmark="+encodeURIComponent(payload);'
        + 'var w=null;try{w=window.open(url,"mwiCalculator")}catch(e){}'
        + 'if(w){try{w.focus()}catch(e){}}'  // 已打开的计算器 tab 只改 hash 时不 reload，显式聚焦让结果可见
        + 'if(!w){try{navigator.clipboard.writeText(payload)}catch(e){};alert("MWI书签：已复制数据到剪贴板，请在计算器里点【从剪贴板导入】")}'
        + 'log("已送出 "+((got.sharableCharacter&&got.sharableCharacter.name)||"?")+" 的数据（含全部库存）")'
      + '})}'
    + 'function vals(c){if(Array.isArray(c))return c;if(c instanceof Map)return Array.from(c.values());if(c&&typeof c==="object")return Object.keys(c).map(function(k){return c[k]});return []}'
    + 'function getHost(){try{'
      + 'if(window.mwiHelper&&window.mwiHelper.game)return window.mwiHelper.game;'
      + 'if(window.mwi&&window.mwi.game)return window.mwi.game;'
      + 'var sels=["[class^=GamePage]","[class*=GamePage_gamePage__]","#root"];'
      + 'for(var i=0;i<sels.length;i++){var els=document.querySelectorAll(sels[i]);'
        + 'for(var j=0;j<els.length;j++){var k=Reflect.ownKeys(els[j]).find(function(x){return String(x).indexOf("__reactFiber$")===0});'
          + 'var f=k?els[j][k]:null;while(f){var h=f.stateNode;'
            + 'if(h&&typeof h==="object"&&(typeof h.handleSwitchCharacter==="function"||typeof h.handleGoToMarketplace==="function"))return h;'
            + 'f=f.return}}}'
      + '}catch(e){log("getHost 失败 "+e.message)}return null}'
    + 'function fromState(){try{'
      + 'var host=getHost();var st=host&&host.state;if(!st)return null;'
      // 真实游戏 state：物品/技能都是 Map，字段名为 characterItemMap / characterSkillMap。
      + 'var items=vals(st.characterItemMap);if(!items.length)return null;'
      + 'var name=(st.character&&st.character.name)||(st.characterInfo&&st.characterInfo.name)||"";'
      + 'if(!name)return null;'
      + 'var wm={},bag=[];'
      + 'for(var i=0;i<items.length;i++){var it=items[i];if(!it||!it.itemHrid)continue;'
        + 'var loc=it.itemLocationHrid||"";var rec={itemHrid:it.itemHrid,enhancementLevel:Number(it.enhancementLevel)||0};'
        + 'if(loc&&loc.indexOf("/item_locations/inventory")<0)wm[loc]=rec;else bag.push(rec)}'
      + 'var prof={sharableCharacter:{name:name},characterSkills:vals(st.characterSkillMap),wearableItemMap:wm,characterItems:bag};'
      // 战斗等级：游戏 state 里字段名随版本可能不同，按候选顺序取；取不到时计算器
      // 会优先用 characterSkills 里的 7 项战斗技能按公式推导，两者都没有才显示为 0。
      + 'var clv=(st.character&&st.character.combatLevel)||st.combatLevel||st.characterCombatLevel||0;'
      + 'if(Number(clv)>0)prof.combatLevel=Number(clv);'
      // 成就：真实字段是 characterAchievementMap（Map，value={achievementHrid,isCompleted}）。
      // 导入端 normalizeAchievementsMap 需要 {achHrid:bool}，这里归一化成布尔表。
      + 'var achv={};var am=st.characterAchievementMap;if(am){var aa=(am instanceof Map)?Array.from(am.values()):vals(am);'
        + 'for(var a=0;a<aa.length;a++){var au=aa[a];if(au&&au.achievementHrid)achv[au.achievementHrid]=(au.isCompleted===true||au.isCompleted===1)}}'
      + 'if(Object.keys(achv).length)prof.characterAchievements=achv;'
      + 'if(st.characterHouseRoomDict)prof.characterHouseRoomMap=st.characterHouseRoomDict;'
      + 'if(st.achievementActionTypeBuffsDict)prof.achievementActionTypeBuffsDict=st.achievementActionTypeBuffsDict;'
      // 神龛：characterGuildBuffDict 的 value 是 {level:N} 对象，导入端期望 {hrid:number}，取出 level。
      + 'var gb={};var gd=st.characterGuildBuffDict;if(gd){Object.keys(gd).forEach(function(gk){var gv=gd[gk];gb[gk]=(gv&&gv.level!=null)?Number(gv.level):0})}'
      + 'if(Object.keys(gb).length)prof.guildBuffLevelMap=gb;'
      + 'log("从游戏状态读到 "+name+"：穿戴 "+Object.keys(wm).length+" 件、库存 "+bag.length+" 件、技能 "+prof.characterSkills.length+" 项");'
      + 'return prof'
      + '}catch(e){log("fromState 失败 "+e.message);return null}}'
    // 唯一路径：直接读游戏 state（含背包库存）。不发任何 WS 指令，避免游戏报错。
    + 'var direct=fromState();'
    + 'if(direct){got=direct;finish();return;}'
    + 'alert("MWI书签：没读到游戏数据。请确认已登录游戏，且当前在角色游戏页面（网址含 game?characterId=），然后重试。");'
    + 'log("读取游戏状态失败：未找到角色 state");'
    + '})();';
}
function makeBookmarkUrl(calcUrl) {
  return 'javascript:' + bookmarkRuntimeSource(calcUrl);
}
// 拖拽链接时把文字临时改成书签名（浏览器用按下瞬间的文字作为书签名称），拖完恢复。
function bmLinkDown(el) { if (el) el.textContent = t('bmDragDown'); }
function bmLinkUp(el) { if (el) el.textContent = t('bmDrag'); }
// 自包含操作示意图：仿浏览器结构（标签页 / 地址栏 / 书签栏 / 页面），
// 展示把页面里的橙色按钮拖到收藏夹栏后变成「导入我的数据」。
function bookmarkDemoSvg() {
  return '<svg viewBox="0 0 520 168" style="width:100%;height:auto;display:block" xmlns="http://www.w3.org/2000/svg">'
    + '<defs><marker id="bmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">'
      + '<path d="M0,0 L6,3 L0,6 Z" fill="#e8730c"/></marker></defs>'
    // 浏览器外框 + 标签页
    + '<rect x="2" y="2" width="516" height="164" rx="8" fill="#33353b" stroke="#1e1f23"/>'
    + '<rect x="2" y="2" width="516" height="28" rx="8" fill="#2b2d33"/>'
    + '<rect x="12" y="6" width="142" height="22" rx="5" fill="#41434a"/>'
    + '<text x="22" y="21" font-size="10" fill="#e8e8e8">MWI 试炼计算器</text>'
    + '<text x="142" y="21" font-size="11" fill="#888">×</text>'
    + '<rect x="160" y="6" width="176" height="22" rx="5" fill="#36383e"/>'
    + '<text x="170" y="21" font-size="10" fill="#b9bcc2">银河奶牛放置</text>'
    // 地址栏
    + '<rect x="2" y="30" width="516" height="26" fill="#3b3e45"/>'
    + '<circle cx="20" cy="43" r="7" fill="#2b2d33"/><path d="M19,40 L16,43 L19,46" fill="none" stroke="#cfd2d8" stroke-width="1.5"/>'
    + '<circle cx="38" cy="43" r="7" fill="#2b2d33"/><path d="M39,46 L42,43 L39,40" fill="none" stroke="#777b83" stroke-width="1.5"/>'
    + '<circle cx="56" cy="43" r="7" fill="#2b2d33"/><path d="M53,40 A4,4 0 1,1 55,46 M53,40 L53,44 L56,44" fill="none" stroke="#cfd2d8" stroke-width="1.2"/>'
    + '<rect x="72" y="36" width="426" height="15" rx="7" fill="#2b2d33"/>'
    + '<text x="80" y="47" font-size="9" fill="#b9bcc2">127.0.0.1:14859/.../mwi_trial_calculator.html</text>'
    // 书签栏
    + '<rect x="2" y="56" width="516" height="26" fill="#35373d"/>'
    + '<rect x="12" y="63" width="6" height="6" fill="#b9bcc2"/><rect x="20" y="63" width="6" height="6" fill="#b9bcc2"/>'
    + '<rect x="12" y="72" width="6" height="6" fill="#b9bcc2"/><rect x="20" y="72" width="6" height="6" fill="#b9bcc2"/>'
    + '<text x="34" y="73" font-size="9" fill="#d4d6da">银河奶牛放置</text>'
    + '<circle cx="140" cy="69" r="5" fill="#4285f4"/><text x="148" y="73" font-size="9" fill="#d4d6da">Google</text>'
    + '<rect x="398" y="60" width="108" height="18" rx="4" fill="#e8730c"/>'
    + '<text x="452" y="73" text-anchor="middle" font-size="10" fill="#fff">导入我的数据</text>'
    // 页面内容
    + '<rect x="2" y="82" width="516" height="84" fill="#fff"/>'
    + '<text x="16" y="103" font-size="12" font-weight="700" fill="#333">MWI 试炼计算器</text>'
    + '<rect x="150" y="92" width="52" height="16" rx="3" fill="#eee"/>'
    + '<text x="176" y="104" text-anchor="middle" font-size="9" fill="#777">离线模式</text>'
    + '<rect x="16" y="118" width="128" height="26" rx="6" fill="#e8730c"/>'
    + '<text x="80" y="136" text-anchor="middle" font-size="11" fill="#fff">拖我到书签栏</text>'
    + '<path d="M150,129 C240,129 330,112 400,80" fill="none" stroke="#e8730c" stroke-width="2" marker-end="url(#bmArrow)"/>'
    + '<text x="270" y="119" text-anchor="middle" font-size="9" fill="#e8730c">按住拖动</text>'
    + '<text x="16" y="160" font-size="9" fill="#777">书签名 = 按下时的文字「导入我的数据」</text>'
    + '</svg>';
}
function openBookmarkDialog() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'bookmark-overlay';
  overlay.onclick = (e) => { if (e.target === overlay) closeBookmarkDialog(); };
  const calcUrl = window.location.href.split('#')[0];
  // 打开即自动生成书签链接，无需再点“生成书签”按钮。
  const href = makeBookmarkUrl(calcUrl);
  const stepBadge = 'display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;'
    + 'background:var(--accent,#4a90e2);color:#fff;font-size:13px;font-weight:700;flex:0 0 auto';
  const linkHtml = '<a class="btn btn-sm bm-drag-link" href="'+escHtml(href)+'" draggable="true"'
    + ' onmousedown="bmLinkDown(this)" ondragstart="bmLinkDown(this)" ondragend="bmLinkUp(this)" onmouseup="bmLinkUp(this)"'
    + ' style="margin-right:8px;user-select:none">'+escHtml(t('bmDrag'))+'</a>';
  const shortcutHtml = escHtml(t('bmShortcut')).replace('{key}', '<kbd class="bm-key">Ctrl+Shift+B</kbd>');
  const faqRow = (q, a) => '<div style="margin-bottom:9px">'
    + '<div style="font-size:12px;font-weight:600;color:var(--text)">❓ '+escHtml(q)+'</div>'
    + '<div style="font-size:11px;color:var(--text-muted);line-height:1.6;margin-top:2px;padding-left:18px">'+escHtml(a)+'</div>'
    + '</div>';
  overlay.innerHTML = '<div class="modal-dialog" style="max-width:560px">'+
    '<div class="modal-title"><span>'+t('bmTitle')+'</span><button class="modal-close" onclick="closeBookmarkDialog()">&times;</button></div>'+

    // 安全说明卡片
    '<div style="border:1px solid var(--border,#d9d9e3);border-left:3px solid #2e9e5b;background:var(--bg-subtle,#f5f6fa);'
      + 'border-radius:8px;padding:11px 14px;margin-bottom:16px">'
      + '<div style="font-size:13px;font-weight:600;color:#2e9e5b;margin-bottom:5px">🛡 '+t('bmSafeTitle')+'</div>'
      + '<div style="font-size:12px;color:var(--text);line-height:1.7">'+t('bmSafe')+'</div>'
    +'</div>'+

    // 步骤①：拖链接到书签栏（Ctrl+Shift+B 提示换字体 + 浏览器结构示意图）
    '<div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:14px">'
      + '<span style="'+stepBadge+'">1</span>'
      + '<div style="flex:1;min-width:0">'
        + '<div style="font-size:13px;font-weight:600;margin-bottom:4px">'+t('bmStep1')+'</div>'
        + '<div class="bm-shortcut">'+shortcutHtml+'</div>'
        + '<div id="bm-link" style="font-size:12px;margin-top:8px">'
          + linkHtml
          + '<button class="btn btn-sm" onclick="copyBookmark()">'+t('bmCopy')+'</button>'
          + '<textarea id="bm-url" readonly style="width:100%;height:50px;margin-top:8px;font-size:10px;word-break:break-all">'+escHtml(href)+'</textarea>'
        + '</div>'
        + '<div style="margin-top:10px;border:1px solid var(--border,#d9d9e3);border-radius:8px;padding:8px 10px;background:var(--bg-subtle,#f5f6fa)">'+bookmarkDemoSvg()+'</div>'
      + '</div>'
    + '</div>'+

    // 步骤②：在游戏角色页点书签；剪贴板导入兜底放在本步下面
    '<div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:14px">'
      + '<span style="'+stepBadge+'">2</span>'
      + '<div style="flex:1;font-size:13px;color:var(--text);line-height:1.7">'
        + t('bmStep2')
        + '<div style="margin-top:8px"><button class="btn btn-sm" onclick="importFromClipboard()">'+t('bmPaste')+'</button></div>'
      + '</div>'
    + '</div>'+

    // 常见问题（手机 / 读不到数据）
    '<div style="border-top:1px solid var(--border,#d9d9e3);padding-top:12px;margin:4px 0 14px">'
      + '<div style="font-size:13px;font-weight:600;margin-bottom:8px">'+t('bmFaqTitle')+'</div>'
      + faqRow(t('bmFaqMobileQ'), t('bmFaqMobileA'))
      + faqRow(t('bmFaqDataQ'), t('bmFaqDataA'))
    + '</div>'+

    '<div class="modal-actions">'+
      '<button class="btn" onclick="closeBookmarkDialog()">'+t('closeBtn')+'</button>'+
    '</div>'+
  '</div>';
  document.body.appendChild(overlay);
  overlay._calcUrl = calcUrl;
}
// 兼容旧调用：链接在打开对话框时已生成，此函数仅作幂等刷新。
function buildBookmarkLink() {
  const overlay = document.getElementById('bookmark-overlay');
  const calcUrl = overlay ? overlay._calcUrl : window.location.href.split('#')[0];
  if (!overlay) return;
  const href = makeBookmarkUrl(calcUrl);
  const box = document.getElementById('bm-link');
  if (box) box.innerHTML =
    '<a class="btn btn-sm bm-drag-link" href="'+escHtml(href)+'" draggable="true"'
      + ' onmousedown="bmLinkDown(this)" ondragstart="bmLinkDown(this)" ondragend="bmLinkUp(this)" onmouseup="if(event.button===0)bmLinkUp(this)"'
      + ' oncontextmenu="bmLinkDown(this);var el=this;setTimeout(function(){bmLinkUp(el)},1200)"'
      + ' style="margin-right:8px;user-select:none">'+escHtml(t('bmDrag'))+'</a>'+
    '<button class="btn btn-sm" onclick="copyBookmark()">'+t('bmCopy')+'</button>'+
    '<textarea id="bm-url" readonly style="width:100%;height:50px;margin-top:8px;font-size:10px;word-break:break-all">'+escHtml(href)+'</textarea>';
}
function copyBookmark() {
  const ta = document.getElementById('bm-url');
  if (!ta) return;
  const text = ta.value;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => alert(t('bmCopied')));
  } else { ta.select(); document.execCommand('copy'); alert(t('bmCopied')); }
}
function closeBookmarkDialog() { const o = document.getElementById('bookmark-overlay'); if (o) o.remove(); }

// 解压书签 payload（G=gzip, R=裸 base64），再走现有 profile 合并导入。
async function importBookmarkPayload(payload) {
  let text;
  try {
    const bytes = base64ToBytes(String(payload).slice(1));
    const raw = String(payload)[0] === 'G' ? await gunzipBytes(bytes) : bytes;
    text = new TextDecoder().decode(raw);
    const profile = JSON.parse(text);
    const name = (profile && profile.sharableCharacter && profile.sharableCharacter.name || '').trim();
    const stat = mergeMembersFromProfiles([profile]);
    if (!stat && !name) { alert(t('importFailed')); return; }
    await persistAfterImport();
    renderAll();
    if (state.members.length > 0) calculate();
    // 个人书签是单人导入：不弹批量导入的「更新/新增/保留」报告，
    // 而是直接打开该成员详情页，让用户立即看到刚导入的技能/装备。
    if (name) {
      const m = state.members.find(x => String(x.name || '').trim() === name);
      if (m) { openMemberDetail(m.id); return; }
    }
    if (stat) showImportReport(stat);
  } catch (e) {
    console.error('[bookmark] import failed:', e);
    alert(t('bmImportFail') || ('书签数据导入失败: ' + e.message));
  }
}
function handleBookmarkHash() {
  const m = /(?:^|#)mwiBookmark=([^&]+)/.exec(window.location.hash || '');
  if (!m) return;
  const payload = decodeURIComponent(m[1]);
  // 先清 hash，避免刷新重复导入
  try { history.replaceState(null, '', window.location.pathname + window.location.search); }
  catch (e) { window.location.hash = ''; }
  importBookmarkPayload(payload);
}
async function importFromClipboard() {
  try {
    const text = await navigator.clipboard.readText();
    if (!text || (text[0] !== 'G' && text[0] !== 'R')) { alert(t('bmImportFail') || '剪贴板里没有书签数据'); return; }
    await importBookmarkPayload(text.trim());
  } catch (e) { alert('无法读取剪贴板: ' + e.message); }
}

// === Init ===
async function init() {
  loadPrefs();
  renderGuildInputs();
  const params = new URLSearchParams(window.location.search);
  const guild = params.get('guild');
  const bin = params.get('bin');
  const mk = params.get('mk');
  if (mk) localStorage.setItem('mwi_master_key', mk);
  if (guild && bin) {
    state.guild = guild; state.binId = bin; state.isShared = true;
    let loadedFromShare = await loadFromBin();
    updateConnectionStatus();
    if (!state.trials) state.trials = [{skill:0,max:20},{skill:1,max:20},{skill:2,max:20},{skill:3,max:20}];
    applyTrialCaps();
    renderAll();
    if (loadedFromShare && state.members.length > 0) calculate();
  } else {
    loadData();
    if (!state.trials) state.trials = [{skill:0,max:20},{skill:1,max:20},{skill:2,max:20},{skill:3,max:20}];
    applyTrialCaps();
    renderAll();
  }
  handleBookmarkHash();   // 书签回传：解压 payload 并导入（异步，不阻塞首屏）
}
// 同源复用已打开的计算器标签时，书签只改 hash，需要监听 hashchange 完成导入 + 自动聚焦。
window.addEventListener('hashchange', handleBookmarkHash);
try { if (!window.name) window.name = 'mwiCalculator'; } catch (e) {}
init();
