import { homePaths, type Language } from "./languages";

export const labels = {
	en: ["PlayStation guides", "Frequently asked questions", "Privacy policy"],
	cn: ["PlayStation 使用指南", "常见问题", "隐私政策"],
	tw: ["PlayStation 使用指南", "常見問題", "隱私權政策"],
};
export const languages = Object.keys(homePaths) as Language[];
export const guides: Array<{
	slug: string;
	copy: Record<Language, [string, string, string, string]>;
}> = [
	{
		slug: "playstation-stats",
		copy: {
			en: [
				"PlayStation stats",
				"Where can I find my PlayStation stats?",
				"Open Insights in PlayStats on iPhone or iPad to see your playtime, games and PSN spending for the year.",
				"Start with the year in Library Insights. Compare the game count with hours played, then open a game to see its own playtime and trophy progress.",
			],
			cn: [
				"PlayStation 数据统计",
				"在哪里查看 PlayStation 年度数据？",
				"在 iPhone 或 iPad 上打开 PlayStats 的统计页，查看当年的游玩时长、游戏数量和 PSN 消费。",
				"先核对游戏库统计的年份，再对照游戏数量和总时长。想知道时间花在哪款游戏上，可以打开游戏详情查看时长和奖杯进度。",
			],
			tw: [
				"PlayStation 數據統計",
				"在哪裡查看 PlayStation 年度數據？",
				"在 iPhone 或 iPad 上開啟 PlayStats 的統計頁，查看當年的遊玩時數、遊戲數量和 PSN 消費。",
				"先確認遊戲庫統計的年份，再對照遊戲數量和總時數。想知道時間花在哪款遊戲上，可以開啟遊戲詳情查看時數和獎盃進度。",
			],
		},
	},
	{
		slug: "playtime",
		copy: {
			en: [
				"PS5 playtime tracker",
				"How many hours have I played a PS5 game?",
				"Find the PS5 game in your PlayStats library and open its details to see hours played, sessions and trophy progress.",
				"Check the platform label if you played both the PS4 and PS5 versions. For a card you can send to friends, choose the game details when creating a share card.",
			],
			cn: [
				"PS5 游玩时长查询",
				"怎么看一款 PS5 游戏玩了多久？",
				"在 PlayStats 游戏库中找到这款 PS5 游戏，打开详情即可查看游玩时长、游玩次数和奖杯进度。",
				"如果玩过 PS4 和 PS5 两个版本，先核对平台标记。想把这款游戏的记录发给朋友，可以用游戏详情生成分享卡片。",
			],
			tw: [
				"PS5 遊玩時數查詢",
				"怎麼看一款 PS5 遊戲玩了多久？",
				"在 PlayStats 遊戲庫中找到這款 PS5 遊戲，開啟詳情即可查看遊玩時數、遊玩次數和獎盃進度。",
				"如果玩過 PS4 和 PS5 兩個版本，先確認平台標記。想把這款遊戲的紀錄傳給朋友，可以用遊戲詳情產生分享卡片。",
			],
		},
	},
	{
		slug: "psn-spending",
		copy: {
			en: [
				"PSN spending tracker",
				"How much did I spend on PSN this year?",
				"In PlayStats, check PSN spending for the selected year. Open the transaction details to review individual purchases and explore spending trends.",
				"To investigate a spike, compare the dates and amounts with your PlayStation receipts. The PS Plus claim count is a separate figure from annual spending.",
			],
			cn: [
				"PSN 消费记录",
				"怎么查今年在 PSN 花了多少钱？",
				"在 PlayStats 的 PSN 消费统计中核对年份和年度金额，打开交易明细查看每笔购买和消费趋势。",
				"某段时间的开销特别高时，可以按日期和金额核对 PlayStation 收据。PS Plus 领取数量单独统计，年度支出请看消费金额。",
			],
			tw: [
				"PSN 消費紀錄",
				"怎麼查今年在 PSN 花了多少錢？",
				"在 PlayStats 的 PSN 消費統計中確認年份和年度金額，開啟交易明細查看每筆購買和消費趨勢。",
				"某段時間的開銷特別高時，可以按日期和金額核對 PlayStation 收據。PS Plus 領取數量單獨統計，年度支出請看消費金額。",
			],
		},
	},
	{
		slug: "trophies",
		copy: {
			en: [
				"PlayStation trophy calendar",
				"When did I unlock a PlayStation trophy?",
				"Open the trophy calendar in PlayStats and check the activity grid for the year you played. Use the date to find the trophies you earned that day.",
				"Looking for a platinum? Start with your platinum collection. To see what you still need for one game, open its trophy list and check unlock progress.",
			],
			cn: [
				"PlayStation 奖杯日历",
				"怎么查奖杯的解锁日期？",
				"打开 PlayStats 奖杯日历，查看游玩当年的活动网格，按日期回顾当天获得的奖杯。",
				"找白金奖杯时，可以先浏览白金收藏。想知道一款游戏还差哪些奖杯，打开该游戏的奖杯列表查看解锁进度。",
			],
			tw: [
				"PlayStation 獎盃日曆",
				"怎麼查獎盃的解鎖日期？",
				"開啟 PlayStats 獎盃日曆，查看遊玩當年的活動格狀圖，按日期回顧當天獲得的獎盃。",
				"找白金獎盃時，可以先瀏覽白金收藏。想知道一款遊戲還差哪些獎盃，開啟該遊戲的獎盃清單查看解鎖進度。",
			],
		},
	},
	{
		slug: "game-library",
		copy: {
			en: [
				"PSN game library",
				"How do I find a game I played recently?",
				"Open recently played games in PlayStats to pick up where you left off. For older titles, browse the full PlayStation library.",
				"Open a title to review its completion rate. To show friends what you have been playing, make a recent games card or share your full library.",
			],
			cn: [
				"PSN 游戏库",
				"如何找到最近玩过的游戏？",
				"打开 PlayStats 的最近游玩列表查找刚玩过的游戏。想回顾更早的作品，可以浏览完整的 PlayStation 游戏库。",
				"打开单款游戏查看完成率。想让朋友看看你在玩什么，可以制作最近游玩卡片，也可以分享整个游戏库。",
			],
			tw: [
				"PSN 遊戲庫",
				"如何找到最近玩過的遊戲？",
				"開啟 PlayStats 的最近遊玩清單查找剛玩過的遊戲。想回顧更早的作品，可以瀏覽完整的 PlayStation 遊戲庫。",
				"開啟單款遊戲查看完成率。想讓朋友看看你在玩什麼，可以製作最近遊玩卡片，也可以分享整個遊戲庫。",
			],
		},
	},
	{
		slug: "live-activities",
		copy: {
			en: [
				"PlayStation Live Activities",
				"Can I see my current game on the iPhone Lock Screen?",
				"PlayStats Live Activities show your current PlayStation game, playtime and trophy progress on the Lock Screen and, on supported iPhones, the Dynamic Island.",
				"If the activity is missing, check that Live Activities are allowed for PlayStats in iPhone Settings. For a history of past sessions, open the game details.",
			],
			cn: [
				"PlayStation 实时活动",
				"怎样在 iPhone 锁屏查看正在玩的游戏？",
				"PlayStats 实时活动可在锁屏上显示当前游戏、游玩时长和奖杯进度。支持灵动岛的 iPhone 也能在灵动岛查看。",
				"如果没有显示，请在 iPhone 设置里检查是否允许 PlayStats 使用实时活动。要回顾以前的游玩记录，可以打开游戏详情。",
			],
			tw: [
				"PlayStation 即時動態",
				"如何在 iPhone 鎖定畫面查看正在玩的遊戲？",
				"PlayStats 即時動態可在鎖定畫面顯示目前的遊戲、遊玩時數和獎盃進度。支援動態島的 iPhone 也能在動態島查看。",
				"如果沒有顯示，請在 iPhone 設定裡確認是否允許 PlayStats 使用即時動態。要回顧以前的遊玩紀錄，可以開啟遊戲詳情。",
			],
		},
	},
	{
		slug: "widgets",
		copy: {
			en: [
				"PSN widgets for iPhone",
				"How do I add a trophy widget to my Home Screen?",
				"Touch and hold the iPhone Home Screen, choose Edit, then Add Widget. Search for PlayStats, select a trophy widget and tap Add Widget.",
				"Choose the calendar to see trophy activity over time or the platinum collection to display milestones. Other widgets show recent games and profile stats.",
			],
			cn: [
				"iPhone PSN 小组件",
				"如何把奖杯小组件添加到主屏幕？",
				"长按 iPhone 主屏幕空白处，轻点“编辑”，选择“添加小组件”。搜索 PlayStats，选中奖杯小组件后轻点“添加小组件”。",
				"想看近期解锁记录可以选奖杯日历，想展示白金成就可以选白金收藏。还可以添加最近游玩和个人统计小组件。",
			],
			tw: [
				"iPhone PSN 小工具",
				"如何把獎盃小工具加入主畫面？",
				"長按 iPhone 主畫面空白處，點「編輯」，選擇「加入小工具」。搜尋 PlayStats，選取獎盃小工具後點「加入小工具」。",
				"想看近期解鎖紀錄可以選獎盃日曆，想展示白金成就可以選白金收藏。還可以加入最近遊玩和個人統計小工具。",
			],
		},
	},
];
