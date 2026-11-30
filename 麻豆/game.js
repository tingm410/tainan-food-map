let currentStoryStep = 0;
let typewriterTimer = null;
let modalDelayTimer = null;
let currentFullText = "";
let isTypewriting = false;
let pendingAction = null;
let isChoiceAnswered = false;
let lastEnterTime = 0;

// 開場歷史書分頁狀態（與新化統一為 3 頁）
let currentBookPage = 1;
const totalBookPages = 3;

// 蠟筆圖片清單
const CRAYONS = [
    { key: "white", label: "白", color: "#FFFFFF", img: "劇情/蠟筆_白.png" },
    { key: "red", label: "紅", color: "#E53935", img: "劇情/蠟筆_紅.png" },
    { key: "pink", label: "粉", color: "#F48FB1", img: "劇情/蠟筆_粉.png" },
    { key: "purple", label: "紫", color: "#9C27B0", img: "劇情/蠟筆_紫.png" },
    { key: "yellow", label: "黃", color: "#FFD54F", img: "劇情/蠟筆_黃.png" },
    { key: "black", label: "黑", color: "#212121", img: "劇情/蠟筆_黑.png" },
    { key: "green", label: "綠", color: "#4CAF50", img: "劇情/蠟筆_綠.png" },
    { key: "orange", label: "橙", color: "#FF7043", img: "劇情/蠟筆_橙.png" },
    { key: "indigo", label: "靛", color: "#3F51B5", img: "劇情/蠟筆_靛.png" },
    { key: "blue", label: "藍", color: "#03A9F4", img: "劇情/蠟筆_藍.png" }
];

const MARU_IMGS = {
    normal: "小丸/吉祥物柚子帽.png",
    think: "小丸/吉祥物柚子帽_睜眼閉口.png",
    happy: "小丸/吉祥物柚子帽_彎眉抬手.png",
    smile: "小丸/吉祥物柚子帽_彎眉閉口.png",
    sparkle: "小丸/吉祥物柚子帽_彎眉閉眼.png",
    laugh: "小丸/吉祥物柚子帽_彎眉開口.png"
};

const SHOP_IMGS = {
    normal: "劇情/文旦店店長.png",
    smile: "劇情/睜眼微笑.png",
    laugh: "劇情/睜眼開口笑.png",
    calmSmile: "劇情/閉眼微笑.png",
    calmLaugh: "劇情/閉眼開口笑.png"
};

const storyScript = [
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "",
        text: "中秋節即將到來，麻豆街上的文旦店忙著準備過節用品。\n玩家與小丸搭乘神祕列車抵達麻豆，看見文旦店門口擺滿了圓滾滾的麻豆文旦，店裡還掛著月亮和兔子的裝飾。",
        marukoImg: MARU_IMGS.normal,
        charImg: "",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "小丸",
        text: "「哇！到處都是柚子耶！是不是因為中秋節快到了，所以大家都在準備文旦呀？」",
        marukoImg: MARU_IMGS.sparkle,
        charImg: "",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "",
        text: "(小丸好奇地走進店裡，發現文旦店店長正忙著整理一箱箱文旦，桌上還放著彩繪筆、謎題卡片和幾顆尚未裝飾的文旦。)",
        marukoImg: MARU_IMGS.normal,
        charImg: SHOP_IMGS.normal,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "小丸",
        text: "「你們是在準備中秋節的禮物嗎？這些文旦怎麼還放著彩繪筆呀？」",
        marukoImg: MARU_IMGS.normal,
        charImg: SHOP_IMGS.normal,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "文旦店店長",
        text: "「你們來得正好！中秋節快到了，我今年想做點不一樣的東西，特別設計了『猜謎彩繪文旦』活動。」",
        marukoImg: MARU_IMGS.normal,
        charImg: SHOP_IMGS.smile,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "小丸",
        text: "「猜謎彩繪文旦？聽起來好有趣！那要怎麼玩呢？」",
        marukoImg: MARU_IMGS.sparkle,
        charImg: SHOP_IMGS.smile,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "文旦店店長",
        text: "「很簡單！我準備了一些跟中秋節有關的謎題，參加的人要先猜出答案，再把答案畫在文旦的外皮上。最後將彩繪好的文旦裝進禮盒，就能變成一份特別的中秋禮物。」",
        marukoImg: MARU_IMGS.normal,
        charImg: SHOP_IMGS.normal,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "小丸",
        text: "「原來文旦還可以這樣玩！那桌上的文旦怎麼都還沒畫呢？」",
        marukoImg: MARU_IMGS.think,
        charImg: SHOP_IMGS.normal,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "文旦店店長",
        text: "「唉，雖然活動已經準備好了，但我還沒完成展示用的彩繪文旦。想畫得漂亮，就得先猜對謎題，再把圖案畫得清楚又可愛。我一個人忙不過來，正想找人幫忙呢！」",
        marukoImg: MARU_IMGS.think,
        charImg: SHOP_IMGS.calmSmile,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "小丸",
        text: "「這聽起來很好玩耶！我們要不要一起完成中秋節的彩繪文旦？」",
        marukoImg: MARU_IMGS.happy,
        charImg: SHOP_IMGS.calmSmile,
        bgImg: "劇情/冰店.png",
        choices: [
            {
                text: "「猜謎還要畫圖？感覺很有趣，我想試試看！」",
                speaker: "小丸",
                nextText: "「嘿嘿！那我們就來比賽看看，誰能猜得又快又畫得漂亮！」",
                marukoImg: MARU_IMGS.laugh,
                charImg: SHOP_IMGS.smile
            },
            {
                text: "「可是我不太會畫畫，這樣也可以幫忙嗎？」",
                speaker: "小丸 & 文旦店店長",
                nextText: "小丸：「沒關係！我們可以畫簡單一點的圖案，只要讓大家看得出答案就可以了！」\n\n文旦店店長：「哈哈，有這份熱情就好！畫畫不一定要很厲害，能把答案表現出來就很棒了。」",
                marukoImg: MARU_IMGS.happy,
                charImg: SHOP_IMGS.laugh
            }
        ]
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "文旦店店長",
        text: "「太好了！我準備了三道中秋謎題，每猜對一題，就能在一顆文旦上畫出答案。完成三顆文旦後，就能組成一份完整的中秋彩繪展示。」",
        marukoImg: MARU_IMGS.smile,
        charImg: SHOP_IMGS.normal,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "小丸",
        text: "「三道題目？那我們要仔細動腦筋了！快開始吧！」",
        marukoImg: MARU_IMGS.happy,
        charImg: SHOP_IMGS.normal,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪大作戰",
        speaker: "文旦店店長",
        text: "「記住喔！先猜出正確答案，再動手畫在文旦上。每一顆都要畫得清楚，才能完成這份特別的中秋禮物！」",
        marukoImg: MARU_IMGS.smile,
        charImg: SHOP_IMGS.smile,
        bgImg: "劇情/冰店.png",
        isGameTrigger: true
    },

    // --- 索引 13：三顆文旦完成後的成功劇情 ---
    {
        title: "麻豆區：柚香猜謎彩繪完成！",
        speaker: "",
        text: "(三顆文旦依序完成彩繪，第一顆畫著圓月，第二顆畫著可愛的玉兔，第三顆則有漂亮的月餅圖案。文旦店店長將三顆文旦放在展示架上，作為今年中秋節的特別展示。)",
        marukoImg: MARU_IMGS.happy,
        charImg: SHOP_IMGS.smile,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪完成！",
        speaker: "小丸",
        text: "「哇！三顆文旦都完成了！月亮、玉兔和月餅，全部都是中秋節的代表！」",
        marukoImg: MARU_IMGS.laugh,
        charImg: SHOP_IMGS.smile,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香猜謎彩繪完成！",
        speaker: "文旦店店長",
        text: "「太棒了！這份彩繪作品真的很特別，沒想到普通的文旦也能變成這麼可愛的中秋裝飾！」",
        marukoImg: MARU_IMGS.laugh,
        charImg: SHOP_IMGS.laugh,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：任務完成與柚香印票機",
        speaker: "文旦店店長",
        text: "「今天真的多虧你們幫忙！有了這三顆彩繪文旦，今年的中秋展示一定會更加特別！」",
        marukoImg: MARU_IMGS.happy,
        charImg: SHOP_IMGS.smile,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：任務完成與柚香印票機",
        speaker: "小丸",
        text: "「能幫上忙真是太好了！而且這次還學到了好多中秋節的小知識呢！對了，我們完成麻豆的任務了，接下來是不是也能繼續前往其他地方了？」",
        marukoImg: MARU_IMGS.happy,
        charImg: SHOP_IMGS.normal,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：任務完成與柚香印票機",
        speaker: "文旦店店長",
        text: "「咦？你們這張地圖看起來好特別，上面有好多不同的地方，是旅行用的地圖嗎？」",
        marukoImg: MARU_IMGS.think,
        charImg: SHOP_IMGS.normal,
        bgImg: "劇情/冰店.png",
        choices: [
            {
                text: "「這是一張特別的地圖，只要完成一個地方的探索，那個地方就會亮起來！」",
                speaker: "小丸 & 文旦店店長",
                nextText: "小丸：「沒錯！而且完成任務後，還能取得前往下一個地方的車票喔！」\n\n文旦店店長：「原來如此！聽起來真有趣，看來這趟旅程還有很多地方等著你們去探索。」",
                marukoImg: MARU_IMGS.happy,
                charImg: SHOP_IMGS.smile
            },
            {
                text: "「我們正在尋找下一個目的地，不知道這張地圖還藏著什麼秘密。」",
                speaker: "小丸 & 文旦店店長",
                nextText: "小丸：「對呀！每次完成任務，就會出現新的線索，讓我們能繼續前往下一站！」\n\n文旦店店長：「既然是這樣，那我倒是有個東西可以讓你們試試看！」",
                marukoImg: MARU_IMGS.sparkle,
                charImg: SHOP_IMGS.smile
            }
        ]
    },
    {
        title: "麻豆區：柚香印票機",
        speaker: "",
        text: "(文旦店店長轉身走到店舖角落，搬出一台木製的小型印刷機。機器上刻著柚花與文旦的圖案，旁邊還有一個小小的出票口。)",
        marukoImg: MARU_IMGS.sparkle,
        charImg: SHOP_IMGS.normal,
        propImg: "劇情/柚香印票機.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香印票機",
        speaker: "小丸",
        text: "「咦？這台機器是做什麼用的呀？」",
        marukoImg: MARU_IMGS.sparkle,
        charImg: SHOP_IMGS.normal,
        propImg: "劇情/柚香印票機.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香印票機",
        speaker: "文旦店店長",
        text: "「這是我自己改裝的『柚香印票機』，平常可以用來替文旦禮盒印上特別的圖案。不過，我一直覺得它還有其他用途，只是從來沒有真正試過。」",
        marukoImg: MARU_IMGS.normal,
        charImg: SHOP_IMGS.normal,
        propImg: "劇情/柚香印票機.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香印票機",
        speaker: "小丸",
        text: "「印票機？難道它也能印出車票嗎？」",
        marukoImg: MARU_IMGS.think,
        charImg: SHOP_IMGS.normal,
        propImg: "劇情/柚香印票機.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香印票機",
        speaker: "文旦店店長",
        text: "「聽起來很不可思議吧？不如把你們剛完成的三顆彩繪文旦放到機器旁邊，再將這張地圖放到印刷台上試試看！」",
        marukoImg: MARU_IMGS.smile,
        charImg: SHOP_IMGS.smile,
        propImg: "劇情/柚香印票機.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香印票機",
        speaker: "",
        text: "(三顆彩繪文旦依序放上展示台。玩家把神祕地圖放在印刷台上，機器上的柚花圖案突然亮起。)",
        marukoImg: MARU_IMGS.sparkle,
        charImg: SHOP_IMGS.smile,
        propImg: "劇情/示範一下.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：柚香印票機",
        speaker: "小丸",
        text: "「哇！你們看！月亮、玉兔和月餅的圖案都亮起來了！」",
        marukoImg: MARU_IMGS.laugh,
        charImg: SHOP_IMGS.laugh,
        propImg: "劇情/示範一下.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：取得下一站車票",
        speaker: "",
        text: "(機器開始緩緩運作，伴隨著「喀！喀！喀！」的聲音，一張印有列車圖案的車票從出票口滑了出來。)",
        marukoImg: MARU_IMGS.happy,
        charImg: SHOP_IMGS.smile,
        propImg: "劇情/再示範一下.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：取得下一站車票",
        speaker: "文旦店店長",
        text: "「真的成功了！看來這三顆完成的彩繪文旦，正好啟動了這台機器！」",
        marukoImg: MARU_IMGS.happy,
        charImg: SHOP_IMGS.laugh,
        propImg: "劇情/再示範一下.png",
        bgImg: "劇情/冰店.png",
        showTicketModal: true
    },
    {
        title: "麻豆區：取得下一站車票",
        speaker: "小丸",
        text: "「太好了！這就是下一站的車票！不知道接下來又會遇到什麼有趣的故事呢？」",
        marukoImg: MARU_IMGS.laugh,
        charImg: SHOP_IMGS.smile,
        bgImg: "劇情/冰店.png"
    },
    {
        title: "麻豆區：前往下一站",
        speaker: "文旦店店長",
        text: "「帶著這份中秋回憶繼續旅行吧！祝你們一路順利，也希望你們能認識更多不同地方的特色美食！」",
        marukoImg: MARU_IMGS.smile,
        charImg: SHOP_IMGS.calmLaugh,
        propImg: "劇情/柚香印票機.png",
        bgImg: "劇情/冰店.png"
    },
    {
        title: "前往下一站",
        speaker: "系統提示",
        text: "麻豆區關卡完成，請準備搭乘火車，展開新的冒險！",
        marukoImg: "",
        charImg: "",
        bgImg: "劇情/冰店.png",
        isFinalStoryEnd: true
    }
];

const MADOU_STAGES = [
    {
        id: 1,
        badge: "第一關：月圓圓猜謎題",
        cardImg: "劇情/謎題卡1.png",
        options: [
            { key: "A", text: "A. 燈籠", correct: false },
            { key: "B", text: "B. 月亮", correct: true },
            { key: "C", text: "C. 星星", correct: false }
        ],
        wrongMsg: {
            A: "燈籠也會發光沒錯，但題目說的是掛在夜空中,再想想看，抬頭望向天空時，哪個東西會照亮夜晚呢？",
            C: "星星也在天空裡呀！不過星星通常是一閃一閃的，不會變成圓圓的一大顆喔"
        },
        rightMsg: "中秋節當然少不了又圓又亮的月亮啦！",
        paintIntro: "畫一個大大的月亮！第一顆文旦就完成啦！",
        paintInstruction: "選擇蠟筆，在文旦外皮上畫出一個圓月（限時 40 秒）",
        timeLimit: 40,
        defaultCrayonKey: "yellow",
        title: "月亮文旦"
    },
    {
        id: 2,
        badge: "第二關：月宮裡的神祕住客",
        cardImg: "劇情/謎題卡2.png",
        options: [
            { key: "A", text: "A. 嫦娥", correct: false },
            { key: "B", text: "B. 小狗", correct: false },
            { key: "C", text: "C. 玉兔", correct: true }
        ],
        wrongMsg: {
            B: "小狗也有耳朵沒錯，可是牠不會住在月亮上，也不會搗藥喔！想想看，傳說中住在月宮裡，還有兩隻長長耳朵的動物是什麼呢？",
            A: "嫦娥也是月宮裡的角色，不過題目說的是有長長耳朵,提示一下，牠是一種可愛的小動物，也是大家熟悉的中秋故事角色。"
        },
        rightMsg: "就是月宮裡的玉兔!牠可是中秋故事裡很重要的角色呢~",
        paintIntro: "這次要畫長長的兔子耳朵，記得加上可愛的小臉喔！",
        paintInstruction: "選擇蠟筆，在文旦外皮上畫出兔子（限時 40 秒）",
        timeLimit: 40,
        defaultCrayonKey: "white",
        title: "玉兔文旦"
    },
    {
        id: 3,
        badge: "第三關：中秋桌上少不了的美食",
        cardImg: "劇情/謎題卡3.png",
        options: [
            { key: "A", text: "A. 月餅", correct: true },
            { key: "B", text: "B. 鳳梨酥", correct: false },
            { key: "C", text: "C. 蛋黃酥", correct: false }
        ],
        wrongMsg: {
            B: "鳳梨酥也是甜甜的點心沒錯，不過它比較常見的是方形，跟題目描述的圓圓外形不太一樣喔！",
            C: "蛋黃酥也很適合中秋節吃,提示一下，很多人賞月時都會準備它，而且常常會切成好幾小塊一起吃。"
        },
        rightMsg: "中秋節賞月時，怎麼可以少了月餅呢！",
        paintIntro: "最後一顆了！這次要畫一個圓圓的月餅，幫它加上漂亮的花紋！",
        paintInstruction: "選擇蠟筆，在文旦外皮上畫出月餅（限時 40 秒）",
        timeLimit: 40,
        defaultCrayonKey: "orange",
        title: "月餅文旦"
    }
];

window.onload = function () {
    initCrayonStrip();
    initGlobalKeyListener();
    resetBookPage();
    document.getElementById("historyBookModal").classList.add("active");
};

/* ==================== 歷史書分頁控制（與新化統一） ==================== */
function changeBookPage(direction) {
    const currentPageEl = document.getElementById(`bookPage${currentBookPage}`);
    if (currentPageEl) currentPageEl.classList.remove("active");

    currentBookPage += direction;
    if (currentBookPage < 1) currentBookPage = 1;
    if (currentBookPage > totalBookPages) currentBookPage = totalBookPages;

    const newPageEl = document.getElementById(`bookPage${currentBookPage}`);
    if (newPageEl) newPageEl.classList.add("active");

    document.getElementById("pageIndicator").innerText = `${currentBookPage} / ${totalBookPages}`;
    document.getElementById("prevPageBtn").style.display = currentBookPage === 1 ? "none" : "inline-block";
    document.getElementById("nextPageBtn").style.display = currentBookPage === totalBookPages ? "none" : "inline-block";

    const startStoryBtn = document.getElementById("startStoryBtn");
    if (startStoryBtn) {
        startStoryBtn.style.display = currentBookPage === totalBookPages ? "inline-block" : "none";
    }
}

function resetBookPage() {
    currentBookPage = 1;
    for (let i = 1; i <= totalBookPages; i++) {
        const page = document.getElementById(`bookPage${i}`);
        if (page) page.classList.remove("active");
    }
    const page1 = document.getElementById("bookPage1");
    if (page1) page1.classList.add("active");

    document.getElementById("pageIndicator").innerText = `1 / ${totalBookPages}`;
    document.getElementById("prevPageBtn").style.display = "none";
    document.getElementById("nextPageBtn").style.display = "inline-block";

    const startStoryBtn = document.getElementById("startStoryBtn");
    if (startStoryBtn) startStoryBtn.style.display = "none";
}

function startStoryFromBook() {
    document.getElementById("historyBookModal").classList.remove("active");
    document.getElementById("storyModal").classList.add("active");
    currentStoryStep = 0;
    renderStoryStep();
}

/* ==================== 蠟筆與全鍵盤 Enter 控制 ==================== */
function initCrayonStrip() {
    const strip = document.getElementById("crayonStrip");
    strip.innerHTML = "";
    CRAYONS.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "crayon-item";
        btn.dataset.key = c.key;
        btn.dataset.color = c.color;
        btn.dataset.img = c.img;
        btn.title = `${c.label}色蠟筆`;

        const imgEl = document.createElement("img");
        imgEl.src = c.img;
        imgEl.alt = `${c.label}色蠟筆`;
        imgEl.className = "crayon-img";

        const labelEl = document.createElement("span");
        labelEl.className = "crayon-label";
        labelEl.innerText = c.label;

        btn.appendChild(imgEl);
        btn.appendChild(labelEl);
        btn.onclick = () => selectCrayon(c);
        strip.appendChild(btn);
    });
}

function initGlobalKeyListener() {
    window.addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        e.preventDefault();
        e.stopPropagation();
        if (e.repeat) return;

        const gameModal = document.getElementById("gameModal");
        if (gameModal && gameModal.classList.contains("show")) {
            closeModal();
            return;
        }

        const minigameView = document.getElementById("minigameView");
        if (minigameView && getComputedStyle(minigameView).display !== "none") return;

        const historyModal = document.getElementById("historyBookModal");
        if (historyModal && historyModal.classList.contains("active")) return;

        const storyModal = document.getElementById("storyModal");
        if (!storyModal || !storyModal.classList.contains("active")) return;

        const choicesEl = document.getElementById("storyChoices");
        if (choicesEl && getComputedStyle(choicesEl).display !== "none") return;

        const startGameBtn = document.getElementById("startMinigameFromStoryBtn");
        if (startGameBtn && getComputedStyle(startGameBtn).display !== "none") {
            showGameInstructionModal(e);
            return;
        }

        nextDialogue(e);
    }, true);
}

function handleStoryClick() {
    const choicesEl = document.getElementById("storyChoices");
    if (choicesEl && choicesEl.style.display !== "none") return;
    const startGameBtn = document.getElementById("startMinigameFromStoryBtn");
    if (startGameBtn && startGameBtn.style.display !== "none") return;
    nextDialogue();
}

function startTypewriter(text, onComplete) {
    if (typewriterTimer) clearInterval(typewriterTimer);
    currentFullText = text;
    isTypewriting = true;

    const dialogueEl = document.getElementById("dialogueText");
    dialogueEl.innerText = "";

    let index = 0;
    typewriterTimer = setInterval(() => {
        if (index < text.length) {
            dialogueEl.innerText += text.charAt(index);
            index++;
        } else {
            clearInterval(typewriterTimer);
            typewriterTimer = null;
            isTypewriting = false;
            if (onComplete) onComplete();
        }
    }, 28);
}

function handleStepTextComplete(step) {
    const speakerEl = document.getElementById("speakerName");
    const marukoEl = document.getElementById("storyCharMaruko");
    const charEl = document.getElementById("storyChar");
    const choicesEl = document.getElementById("storyChoices");
    const nextBtn = document.getElementById("nextDialogueBtn");
    const startGameBtn = document.getElementById("startMinigameFromStoryBtn");

    if (step.choices && !isChoiceAnswered) {
        choicesEl.innerHTML = "";
        choicesEl.style.display = "flex";
        step.choices.forEach((c) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "story-choice-btn";
            btn.innerText = c.text;
            btn.onclick = (event) => {
                event.stopPropagation();
                isChoiceAnswered = true;
                choicesEl.innerHTML = "";
                choicesEl.style.display = "none";

                if (c.speaker !== undefined) {
                    if (c.speaker.trim() === "") {
                        speakerEl.style.display = "none";
                    } else {
                        speakerEl.innerText = c.speaker;
                        speakerEl.style.display = "block";
                    }
                }
                if (c.marukoImg && marukoEl) marukoEl.src = c.marukoImg;
                if (c.charImg && charEl) charEl.src = c.charImg;

                startTypewriter(c.nextText, () => {
                    nextBtn.style.display = "inline-block";
                });
            };
            choicesEl.appendChild(btn);
        });
    } else if (step.isGameTrigger) {
        startGameBtn.style.display = "inline-block";
    } else if (step.showTicketModal) {
        modalDelayTimer = setTimeout(() => {
            modalDelayTimer = null;
            showRewardModal("ticket");
            nextBtn.style.display = "inline-block";
        }, 900);
    } else {
        nextBtn.style.display = "inline-block";
    }
}

function renderStoryStep() {
    isChoiceAnswered = false;
    if (modalDelayTimer) {
        clearTimeout(modalDelayTimer);
        modalDelayTimer = null;
    }

    const step = storyScript[currentStoryStep];
    const speakerEl = document.getElementById("speakerName");
    document.getElementById("storyTitle").innerText = step.title || "麻豆區：柚香猜謎彩繪大作戰";

    if (!step.speaker || step.speaker.trim() === "" || step.text.startsWith("(")) {
        speakerEl.style.display = "none";
    } else {
        speakerEl.innerText = step.speaker;
        speakerEl.style.display = "block";
    }

    if (step.bgImg) {
        const bgEl = document.getElementById("storyBg");
        bgEl.src = step.bgImg;
        bgEl.style.display = "block";
    }

    const marukoEl = document.getElementById("storyCharMaruko");
    if (marukoEl) {
        if (step.marukoImg) {
            marukoEl.src = step.marukoImg;
            marukoEl.style.display = "block";
        } else {
            marukoEl.style.display = "none";
        }
    }

    const charEl = document.getElementById("storyChar");
    if (charEl) {
        if (step.charImg) {
            charEl.src = step.charImg;
            charEl.style.display = "block";
        } else {
            charEl.style.display = "none";
        }
    }

    const propWrapEl = document.getElementById("storyPropDisplay");
    const propImgEl = document.getElementById("storyPropImg");
    if (propWrapEl && propImgEl) {
        if (step.propImg) {
            propImgEl.src = step.propImg;
            propWrapEl.style.display = "block";
        } else {
            propWrapEl.style.display = "none";
            propImgEl.src = "";
        }
    }

    const choicesEl = document.getElementById("storyChoices");
    const nextBtn = document.getElementById("nextDialogueBtn");
    const startGameBtn = document.getElementById("startMinigameFromStoryBtn");

    choicesEl.style.display = "none";
    nextBtn.style.display = "none";
    startGameBtn.style.display = "none";

    startTypewriter(step.text, () => {
        handleStepTextComplete(step);
    });
}

function nextDialogue(e) {
    if (e) e.stopPropagation();
    const now = Date.now();
    if (now - lastEnterTime < 180) return;
    lastEnterTime = now;

    if (modalDelayTimer) return;
    const step = storyScript[currentStoryStep];

    if (isTypewriting) {
        if (typewriterTimer) clearInterval(typewriterTimer);
        typewriterTimer = null;
        isTypewriting = false;
        document.getElementById("dialogueText").innerText = currentFullText;
        handleStepTextComplete(step);
        return;
    }

    const choicesEl = document.getElementById("storyChoices");
    const startGameBtn = document.getElementById("startMinigameFromStoryBtn");
    if ((choicesEl && choicesEl.style.display !== "none") ||
        (startGameBtn && startGameBtn.style.display !== "none")) {
        return;
    }

    if (step && step.isFinalStoryEnd) {
        finishMadouAndReturnMap();
        return;
    }

    currentStoryStep++;
    if (currentStoryStep < storyScript.length) {
        renderStoryStep();
    }
}

function finishMadouAndReturnMap() {
    clearInterval(timerId);
    resetCrayonCursor();
    localStorage.setItem("madou_completed", "true");
    if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "STAGE_CLEARED", region: "麻豆" }, "*");
        return;
    }
    document.getElementById("storyModal").classList.remove("active");
    document.getElementById("minigameView").style.display = "none";
    resetBookPage();
    document.getElementById("historyBookModal").classList.add("active");
}

function showGameInstructionModal(e) {
    if (e) e.stopPropagation();
    if (document.activeElement) document.activeElement.blur();

    const imgWrap = document.getElementById("modalImgWrap");
    if (imgWrap) imgWrap.style.display = "none";

    document.getElementById("modalTitle").innerText = "柚香猜謎彩繪大作戰說明";
    document.getElementById("modalText").innerHTML = `
        <div style="text-align:left; line-height:1.8;">
            <p style="color:#ffd700; font-weight:bold; margin-bottom:8px;">【操作簡介】</p>
            <p>1. 一共有 <b>3 道中秋謎題</b>，猜對後才能開始彩繪該顆文旦，每顆限時 <b>40 秒</b>。</p>
            <p>2. 點選蠟筆後，畫在柚子上，時間內按下「完成彩繪」並完成 <b>3 顆彩繪文旦</b> 即算通關！</p>
        </div>
    `;
    document.getElementById("modalBtn").innerText = "開始遊戲";
    pendingAction = "startMinigame";
    document.getElementById("gameModal").classList.add("show");
}

function showRewardModal(type) {
    if (type === "ticket") {
        showModal("獲得神秘列車車票！", "機器印出了一張散發淡淡柚花香氣的下一站車票！", "收下", () => {
            nextDialogue();
        }, "劇情/車票.png");
    }
}

function showModal(title, text, btnText, action, imgSrc = "") {
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalText").innerText = text;
    document.getElementById("modalBtn").innerText = btnText;

    const imgWrap = document.getElementById("modalImgWrap");
    const imgEl = document.getElementById("modalImg");
    if (imgWrap && imgEl) {
        if (imgSrc) {
            imgEl.src = imgSrc;
            imgWrap.style.display = "flex";
        } else {
            imgWrap.style.display = "none";
            imgEl.src = "";
        }
    }

    pendingAction = action;
    document.getElementById("gameModal").classList.add("show");
}

function closeModal() {
    document.getElementById("gameModal").classList.remove("show");
    if (!pendingAction) return;

    const action = pendingAction;
    pendingAction = null;

    if (action === "startMinigame") {
        startMinigame();
    } else if (action === "enterPaintStage") {
        beginPaintStage();
    } else if (action === "retryPaintStage") {
        beginPaintStage();
    } else if (action === "winToOutro") {
        resetCrayonCursor();
        document.getElementById("minigameView").style.display = "none";
        document.getElementById("storyModal").classList.add("active");
        currentStoryStep = 13;
        renderStoryStep();
    } else if (typeof action === "function") {
        action();
    }
}

/* ==================== 柚香猜謎彩繪小遊戲核心 ==================== */
let currentStageIdx = 0;
let timerId = null;
let secLeft = 0;

const canvas = document.getElementById("pomeloCanvas");
const ctx = canvas.getContext("2d");

const strokeCanvas = document.createElement("canvas");
strokeCanvas.width = canvas.width;
strokeCanvas.height = canvas.height;
const strokeCtx = strokeCanvas.getContext("2d");

let isDrawing = false;
let brushColor = "#FFD54F";
let brushWidth = 10;
let strokeCount = 0;
let lastPoint = null;

const POMELO_BOX = { x: 65, y: 8, w: 370, h: 430 };

const pomeloBgImg = new Image();
let pomeloBgReady = false;
pomeloBgImg.onload = () => {
    pomeloBgReady = true;
    renderCompositeCanvas();
};
pomeloBgImg.onerror = () => {
    pomeloBgReady = false;
    renderCompositeCanvas();
};
pomeloBgImg.src = "劇情/文旦.png";

function tracePomeloBodyPath(targetCtx) {
    const { x, y, w, h } = POMELO_BOX;
    const cx = x + w * 0.5;
    targetCtx.beginPath();
    targetCtx.moveTo(cx, y + h * 0.14);
    targetCtx.bezierCurveTo(
        x + w * 0.76, y + h * 0.18,
        x + w * 0.96, y + h * 0.46,
        x + w * 0.89, y + h * 0.72
    );
    targetCtx.bezierCurveTo(
        x + w * 0.83, y + h * 0.95,
        x + w * 0.66, y + h * 0.99,
        cx, y + h * 0.99
    );
    targetCtx.bezierCurveTo(
        x + w * 0.34, y + h * 0.99,
        x + w * 0.17, y + h * 0.95,
        x + w * 0.11, y + h * 0.72
    );
    targetCtx.bezierCurveTo(
        x + w * 0.04, y + h * 0.46,
        x + w * 0.24, y + h * 0.18,
        cx, y + h * 0.14
    );
    targetCtx.closePath();
}

function drawFallbackPomelo(targetCtx) {
    const { x, y, w, h } = POMELO_BOX;
    const cx = x + w * 0.5;

    targetCtx.save();
    targetCtx.fillStyle = "#4caf50";
    targetCtx.strokeStyle = "#2e7d32";
    targetCtx.lineWidth = 3;
    targetCtx.beginPath();
    targetCtx.moveTo(cx + 6, y + h * 0.14);
    targetCtx.quadraticCurveTo(x + w * 0.78, y + h * 0.01, x + w * 0.84, y + h * 0.18);
    targetCtx.quadraticCurveTo(x + w * 0.66, y + h * 0.23, cx + 6, y + h * 0.14);
    targetCtx.fill();
    targetCtx.stroke();

    const grad = targetCtx.createLinearGradient(0, y + h * 0.14, 0, y + h);
    grad.addColorStop(0, "#c5e1a5");
    grad.addColorStop(0.45, "#9ccc65");
    grad.addColorStop(1, "#7cb342");

    tracePomeloBodyPath(targetCtx);
    targetCtx.fillStyle = grad;
    targetCtx.fill();

    targetCtx.fillStyle = "rgba(255, 255, 255, 0.22)";
    targetCtx.beginPath();
    targetCtx.ellipse(x + w * 0.34, y + h * 0.45, w * 0.09, h * 0.17, -0.2, 0, Math.PI * 2);
    targetCtx.fill();

    tracePomeloBodyPath(targetCtx);
    targetCtx.strokeStyle = "#558b2f";
    targetCtx.lineWidth = 4;
    targetCtx.stroke();
    targetCtx.restore();
}

function renderCompositeCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (pomeloBgReady && pomeloBgImg.naturalWidth > 0) {
        ctx.drawImage(pomeloBgImg, POMELO_BOX.x, POMELO_BOX.y, POMELO_BOX.w, POMELO_BOX.h);
    } else {
        drawFallbackPomelo(ctx);
    }
    ctx.drawImage(strokeCanvas, 0, 0);
}

function isPointOnPomelo(x, y) {
    ctx.save();
    tracePomeloBodyPath(ctx);
    const inside = ctx.isPointInPath(x, y);
    ctx.restore();
    return inside;
}

function setCursorFromCrayonImg(imgSrc) {
    const tmp = new Image();
    tmp.onload = () => {
        const c = document.createElement("canvas");
        c.width = 48;
        c.height = 48;
        const tctx = c.getContext("2d");
        tctx.drawImage(tmp, 0, 0, 48, 48);
        const dataUrl = c.toDataURL("image/png");
        canvas.style.cursor = `url("${dataUrl}") 10 38, crosshair`;
    };
    tmp.onerror = () => {
        canvas.style.cursor = "crosshair";
    };
    tmp.src = imgSrc;
}

function resetCrayonCursor() {
    canvas.style.cursor = "crosshair";
}

function selectCrayon(crayonObj) {
    brushColor = crayonObj.color;
    document.querySelectorAll(".crayon-item").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.key === crayonObj.key);
    });
    setCursorFromCrayonImg(crayonObj.img);
}

function startMinigame() {
    document.getElementById("storyModal").classList.remove("active");
    document.getElementById("minigameView").style.display = "flex";
    document.getElementById("scoreText").innerText = "0 / 3";
    loadStage(0);
}

function loadStage(idx) {
    currentStageIdx = idx;
    clearInterval(timerId);
    resetCrayonCursor();

    const stage = MADOU_STAGES[idx];
    document.getElementById("stageBadge").innerText = stage.badge;
    document.getElementById("scoreText").innerText = `${idx} / 3`;
    document.getElementById("timerBadge").style.display = "none";

    document.getElementById("riddlePanel").style.display = "block";
    document.getElementById("paintPanel").style.display = "none";

    document.getElementById("riddleCardImg").src = stage.cardImg;

    const optContainer = document.getElementById("riddleOptions");
    optContainer.innerHTML = "";
    stage.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "riddle-option-btn";
        btn.innerText = opt.text;
        btn.onclick = () => {
            const imgWrap = document.getElementById("modalImgWrap");
            if (imgWrap) imgWrap.style.display = "none";

            if (opt.correct) {
                document.getElementById("modalTitle").innerText = "答對了！";
                document.getElementById("modalText").innerHTML = `<p>${stage.rightMsg}</p><p style="margin-top:8px;color:#ffd700;">${stage.paintIntro}</p>`;
                document.getElementById("modalBtn").innerText = `開始彩繪「${stage.title}」`;
                pendingAction = "enterPaintStage";
                document.getElementById("gameModal").classList.add("show");
            } else {
                document.getElementById("modalTitle").innerText = "再想想看！";
                document.getElementById("modalText").innerText = stage.wrongMsg[opt.key];
                document.getElementById("modalBtn").innerText = "再選一次";
                pendingAction = null;
                document.getElementById("gameModal").classList.add("show");
            }
        };
        optContainer.appendChild(btn);
    });
}

function beginPaintStage() {
    const stage = MADOU_STAGES[currentStageIdx];
    document.getElementById("riddlePanel").style.display = "none";
    document.getElementById("paintPanel").style.display = "flex";
    document.getElementById("paintInstruction").innerText = stage.paintInstruction;

    const defaultCrayon = CRAYONS.find((c) => c.key === stage.defaultCrayonKey) || CRAYONS[0];
    selectCrayon(defaultCrayon);

    isDrawing = false;
    strokeCount = 0;
    lastPoint = null;
    strokeCtx.clearRect(0, 0, strokeCanvas.width, strokeCanvas.height);
    renderCompositeCanvas();

    secLeft = 40;
    document.getElementById("timerBadge").style.display = "block";
    document.getElementById("timerSec").innerText = secLeft;

    clearInterval(timerId);
    timerId = setInterval(() => {
        secLeft--;
        document.getElementById("timerSec").innerText = secLeft;
        if (secLeft <= 0) {
            clearInterval(timerId);
            isDrawing = false;
            lastPoint = null;
            showModal(
                "時間到囉！",
                "沒有在時間內完成，再來一次！",
                "再來一次",
                "retryPaintStage"
            );
        }
    }, 1000);
}

function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    return {
        x: ((cx - rect.left) / rect.width) * canvas.width,
        y: ((cy - rect.top) / rect.height) * canvas.height
    };
}

function stampBrushAt(p) {
    if (!isPointOnPomelo(p.x, p.y)) {
        lastPoint = null;
        return;
    }

    strokeCtx.save();
    tracePomeloBodyPath(strokeCtx);
    strokeCtx.clip();

    strokeCtx.strokeStyle = brushColor;
    strokeCtx.lineWidth = brushWidth;
    strokeCtx.lineCap = "round";
    strokeCtx.lineJoin = "round";
    strokeCtx.beginPath();
    if (lastPoint && isPointOnPomelo(lastPoint.x, lastPoint.y)) {
        strokeCtx.moveTo(lastPoint.x, lastPoint.y);
        strokeCtx.lineTo(p.x, p.y);
    } else {
        strokeCtx.moveTo(p.x - 0.1, p.y);
        strokeCtx.lineTo(p.x, p.y);
    }
    strokeCtx.stroke();
    strokeCtx.restore();

    lastPoint = { x: p.x, y: p.y };
    strokeCount++;
    renderCompositeCanvas();
}

canvas.addEventListener("mousedown", (e) => {
    const p = getPos(e);
    if (!isPointOnPomelo(p.x, p.y)) return;
    isDrawing = true;
    lastPoint = { x: p.x, y: p.y };
    stampBrushAt(p);
});

canvas.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;
    stampBrushAt(getPos(e));
});

window.addEventListener("mouseup", () => {
    isDrawing = false;
    lastPoint = null;
});

canvas.addEventListener("touchstart", (e) => {
    const p = getPos(e);
    if (!isPointOnPomelo(p.x, p.y)) return;
    e.preventDefault();
    isDrawing = true;
    lastPoint = { x: p.x, y: p.y };
    stampBrushAt(p);
}, { passive: false });

canvas.addEventListener("touchmove", (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    stampBrushAt(getPos(e));
}, { passive: false });

window.addEventListener("touchend", () => {
    isDrawing = false;
    lastPoint = null;
});

document.getElementById("brushSize").addEventListener("input", (e) => {
    brushWidth = parseInt(e.target.value, 10);
});

document.getElementById("btnClearCanvas").addEventListener("click", () => {
    strokeCount = 0;
    lastPoint = null;
    strokeCtx.clearRect(0, 0, strokeCanvas.width, strokeCanvas.height);
    renderCompositeCanvas();
});

document.getElementById("btnFinishPaint").addEventListener("click", () => {
    if (strokeCount < 20) {
        showModal("再多畫一點吧！", "再多畫幾筆把圖案畫清楚一點吧！", "繼續畫", null);
        return;
    }
    finishCurrentPomelo();
});

function finishCurrentPomelo() {
    clearInterval(timerId);
    const completedCount = currentStageIdx + 1;
    document.getElementById("scoreText").innerText = `${completedCount} / 3`;

    if (completedCount < MADOU_STAGES.length) {
        loadStage(completedCount);
    } else {
        showModal(
            "柚香猜謎彩繪完成！",
            "快回到店裡聽聽店長怎麼說吧！",
            "交給店長",
            "winToOutro"
        );
    }
}

window.addEventListener('load', () => {
    const urls = new Set([
        '劇情/文旦.png',
        '劇情/柚香印票機.png',
        '劇情/示範一下.png',
        '劇情/再示範一下.png'
    ]);
    CRAYONS.forEach(c => urls.add(c.img));
    Object.values(MARUKO_EXPR).forEach(src => urls.add(src));
    Object.values(MANAGER_EXPR).forEach(src => urls.add(src));
    MADOU_STAGES.forEach(s => urls.add(s.cardImg));
    setTimeout(() => {
        urls.forEach(src => {
            const img = new Image();
            img.decoding = 'async';
            img.src = src;
        });
    }, 150);
});