import type { Language } from "./languages";
import store from "./store.json";

const captions: Record<string, Record<Language, [string, string]>> = {
	home: {
		en: ["Game library", "Browse your games and recently played titles."],
		cn: ["游戏库", "浏览收藏的游戏和最近游玩记录。"],
		tw: ["遊戲庫", "瀏覽收藏的遊戲和最近遊玩紀錄。"],
	},
	replay: {
		en: ["Game Replay", "Revisit your year in games, playtime and trophies."],
		cn: ["年度回顾", "回顾一年的游戏、游玩时长与奖杯。"],
		tw: ["年度回顧", "回顧一年的遊戲、遊玩時數與獎盃。"],
	},
	shelf: {
		en: ["Game shelf", "See your collection arranged on shelves."],
		cn: ["游戏陈列架", "把游戏收藏摆上书架。"],
		tw: ["遊戲陳列架", "把遊戲收藏擺上書架。"],
	},
	widgets: {
		en: [
			"Widgets",
			"See recent games and release countdowns on your Home Screen.",
		],
		cn: ["小组件", "在主屏幕查看最近游玩和发售倒计时。"],
		tw: ["小工具", "在主畫面查看最近遊玩和發售倒數。"],
	},
	"live-activity": {
		en: ["Live Activities", "Follow your progress on the Lock Screen."],
		cn: ["实时活动", "在锁屏查看游戏进度。"],
		tw: ["即時動態", "在鎖定畫面查看遊戲進度。"],
	},
	platinum: {
		en: ["Platinum tickets", "Keep a ticket for each platinum trophy."],
		cn: ["白金纪念票", "收藏每个白金奖杯的纪念票。"],
		tw: ["白金紀念票", "收藏每個白金獎盃的紀念票。"],
	},
	detail: {
		en: [
			"Trophy progress",
			"Check playtime and unlocked trophies for each game.",
		],
		cn: ["奖杯进度", "查看单款游戏的时长和奖杯解锁进度。"],
		tw: ["獎盃進度", "查看單款遊戲的時數和獎盃解鎖進度。"],
	},
	share: {
		en: ["Share cards", "Share your game stats with friends."],
		cn: ["分享卡片", "把游戏战报分享给朋友。"],
		tw: ["分享卡片", "把遊戲戰報分享給朋友。"],
	},
};
export function gallery(lang: Language, device: "iphone" | "ipad") {
	return store[lang][device].map((key) => ({
		key,
		file: `/assets/screenshots/store/${lang}/${device}/${key}.jpg`,
		text: captions[key][lang],
	}));
}
export function screenshots(lang: Language) {
	return [...gallery(lang, "iphone"), ...gallery(lang, "ipad")].map(
		(s) => s.file,
	);
}
