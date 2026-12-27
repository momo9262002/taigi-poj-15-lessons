/**
 * 台語白話字（Pe̍h-ōe-jī / POJ）15 課完整原創教學資料
 * 全部內容依正統白話字拼寫規範獨立編寫。
 */

const POJ_LESSONS = [
  {
    id: 1,
    title: '白話字規則',
    subtitle: '10 個核心重點',
    category: '基礎觀念',
    intro: '白話字（Pe̍h-ōe-jī，簡稱 POJ）是自 19 世紀沿用至今、歷史最悠久的台語羅馬字書寫系統。先掌握以下 10 個核心規則，後面的聲母、韻母與變調就會非常清晰。',
    keyPoints: [
      { no: '01', title: '17 個基本字母＋右上點與鼻化號', desc: '白話字只使用 a, b, c, e, g, h, i, j, k, l, m, n, o, p, s, t, u，加上右上點 o͘ 與右上小 n（ⁿ），即可完整拼寫所有台語音節。' },
      { no: '02', title: '送氣音加上 h', desc: '清塞音與塞擦音只要「送氣（會噴出氣流）」，就在後面加 h：p / ph、t / th、k / kh、ch / chh。' },
      { no: '03', title: '有聲濁音 b、l、g、j', desc: '台語有明顯的濁聲母 b、g、j（發音時聲帶先振動），與華語的 ㄅ、ㄍ 不同。' },
      { no: '04', title: '區分 o 與 o͘（右上點）', desc: '白話字用 o 表示央/閉圓唇音（如 hó 好），用右上加點的 o͘ 表示開口圓唇音（如 hó͘ 虎、o͘ 烏）。' },
      { no: '05', title: '舌齒音寫作 ch、chh', desc: '白話字將舌齒音拼作 ch、chh、s、j；遇到母音 i 時會自然顎化變柔和（如 chi、chhi、si、ji）。' },
      { no: '06', title: '複元音寫作 oa、oe、eng、ek', desc: '這是白話字最鮮明的視覺特色：góa（我）、ōe（話）、seng（生）、sek（色），與臺羅的 ua、ue、ing、ik 不同。' },
      { no: '07', title: '鼻化元音在尾端加 ⁿ', desc: '母音帶鼻音時在韻母尾端加右上標 ⁿ（如 saⁿ 衫、phīⁿ 鼻）；但聲母已是 m、n、ng 時自帶鼻音，不重複寫 ⁿ。' },
      { no: '08', title: '標調位置有口訣', desc: '單母音標在該母音；iu/ui 永遠標在 u（chúi、iû）；無尾音的 oa/oe 標在 o（góa、ōe）；有尾音的 oan/oah 標在 a（goán、oa̍h）。' },
      { no: '09', title: '入聲收 -p、-t、-k、-h', desc: '短促頓住的音節稱「入聲」，分第 4 聲（無調號，如 pak 北）與第 8 聲（加直豎，如 pe̍h 白）。' },
      { no: '10', title: '寫本調、讀變調，用連字號組詞', desc: '詞內音節以單連字號 - 連接（Tâi-oân），書寫永遠記「本調」，朗讀時再依規律變調；雙連字號 -- 後面接輕聲（lâi--ah）。' },
    ],
    cards: [
      { poj: 'Pe̍h-ōe-jī', ipa: '[peʔ⁴⁻³² ue³³⁻²¹ dzi³³]', label: '白話字', tip: '三個音節用連字號相連，寫本調、唸變調。', examples: [
        { poj: 'Pe̍h-ōe-jī', hanzi: '白話字', zh: '台語白話字' },
        { poj: 'Tâi-gí', hanzi: '台語', zh: '台灣台語' },
        { poj: 'Tâi-oân-ōe', hanzi: '台灣話', zh: '台灣話' },
      ]},
      { poj: 'o vs o͘', ipa: '[o / ə] vs [ɔ]', label: '雙 o 區別', tip: 'o 嘴唇較收攏；o͘ 嘴型張得更圓更開。', examples: [
        { poj: 'hó', hanzi: '好', zh: '好' },
        { poj: 'hó͘', hanzi: '虎', zh: '老虎' },
        { poj: 'tō', hanzi: '道', zh: '道理' },
        { poj: 'tō͘', hanzi: '度', zh: '溫度／度' },
      ]},
      { poj: 'ch / chh', ipa: '[ts / tsʰ]', label: '白話字舌齒音', tip: '不捲舌！加 h 就是送氣音。', examples: [
        { poj: 'chúi', hanzi: '水', zh: '水' },
        { poj: 'chhài', hanzi: '菜', zh: '蔬菜' },
        { poj: 'chhiú', hanzi: '手', zh: '手' },
      ]},
      { poj: 'aⁿ / oa / eng', ipa: '[ã / ua / iŋ]', label: '典型 POJ 拼法', tip: '認得 ⁿ、oa/oe、eng/ek，讀白話字文章就無障礙。', examples: [
        { poj: 'saⁿ', hanzi: '衫', zh: '衣服' },
        { poj: 'góa', hanzi: '我', zh: '我' },
        { poj: 'pêng-an', hanzi: '平安', zh: '平安' },
      ]},
    ],
    quiz: [
      { q: '白話字（POJ）中，用來標示鼻化元音的符號是哪一個？', options: ['右上標 ⁿ（如 saⁿ）', '雙寫 nn（如 sann）', '波浪號 ~（如 sã）', '底線 _（如 sa_）'], answer: 0, explain: '正統白話字在母音尾端加上標 ⁿ（Unicode U+207F）表示鼻化元音，例如 saⁿ（衫）。' },
      { q: '下列哪一組是正確的台語白話字（POJ）拼法？', options: ['guá / tsuí', 'góa / chúi', 'goá / chuí', 'wá / cuí'], answer: 1, explain: '白話字用 oa、ch，且 oa 無子音尾時標在 o（góa），ui 永遠標在 u（chúi）。' },
      { q: '白話字詞彙書寫時，調號應該標示「本調」還是「變調」？', options: ['標示本調，朗讀時再變調', '標示變調後的聲調', '只有最後一字標調', '完全不標調'], answer: 0, explain: '白話字採取「寫本調、讀變調」原則，讓同一個語素在不同詞彙中保持一致字形。' },
    ],
  },
  {
    id: 2,
    title: '八個聲調',
    subtitle: '衫 短 褲 闊 人 (矮) 鼻 直',
    category: '聲調基礎',
    intro: '傳統漢語韻書將台語分為八個聲調（其中第 6 聲「陽上」在台灣現代通行腔大多已併入第 2 聲或第 7 聲，因此實際日常區分為七個調值）。點擊下方每張聲調卡即可聆聽標準五度音高旋律！',
    keyPoints: [
      { no: '口訣', title: '傳統八聲對照：衫、短、褲、闊、人、矮、鼻、直', desc: '1 衫 saⁿ（高平 55）、2 短 té（高降 53）、3 褲 khò͘（低降 21）、4 闊 khoah（中促 32）、5 人 lâng（低升 13）、6 矮 óe（併入第2聲）、7 鼻 phīⁿ（中平 33）、8 直 ti̍t（高促 54）。' },
      { no: '分類', title: '舒聲（1、2、3、5、7）vs 入聲（4、8）', desc: '舒聲可以自然拉長；入聲因結尾收 -p、-t、-k 或喉塞音 -h，發音短促而頓住。' },
      { no: '調號', title: '一眼辨識白話字調號', desc: '1 與 4 無調號（看有無入聲尾區分）；2 往右上撇（ˊ）；3 往左上撇（ˋ）；5 像屋頂（ˆ）；7 像平線（ˉ）；8 是一根小直豎（̍）。' },
    ],
    cards: [
      { poj: '1 陰平 (55)', ipa: '55 高平', toneDemo: 1, label: '無標號', tip: '音高像華語第一聲，平穩不下降。', examples: [
        { poj: 'saⁿ', hanzi: '衫', zh: '衣服' },
        { poj: 'sai', hanzi: '獅', zh: '獅子' },
        { poj: 'tong', hanzi: '東', zh: '東方' },
      ]},
      { poj: '2 陰上 (53)', ipa: '53 高降', toneDemo: 2, label: '銳音符 ˊ', tip: '從高音俐落往下降，類似華語第四聲但略輕快。', examples: [
        { poj: 'té', hanzi: '短', zh: '短' },
        { poj: 'hó͘', hanzi: '虎', zh: '老虎' },
        { poj: 'chúi', hanzi: '水', zh: '水' },
      ]},
      { poj: '3 陰去 (21)', ipa: '21 低降', toneDemo: 3, label: '重音符 ˋ', tip: '起音就低，輕輕往下沉，不要像華語三聲勾起來。', examples: [
        { poj: 'khò͘', hanzi: '褲', zh: '褲子' },
        { poj: 'pà', hanzi: '豹', zh: '花豹' },
        { poj: 'khì', hanzi: '去', zh: '去' },
      ]},
      { poj: '4 陰入 (32)', ipa: '32 中短促', toneDemo: 4, label: '無標號 + p/t/k/h', tip: '中等音高短促收尾，像是話講到一半突然煞車。', examples: [
        { poj: 'khoah', hanzi: '闊', zh: '寬闊' },
        { poj: 'pih', hanzi: '鱉', zh: '甲魚／鱉' },
        { poj: 'pak', hanzi: '北', zh: '北方' },
      ]},
      { poj: '5 陽平 (13)', ipa: '13 低升', toneDemo: 5, label: '揚抑符 ˆ', tip: '從低處穩穩往上爬升，類似華語第二聲但起點更低。', examples: [
        { poj: 'lâng', hanzi: '人', zh: '人' },
        { poj: 'kâu', hanzi: '猴', zh: '猴子' },
        { poj: 'tê', hanzi: '茶', zh: '茶' },
      ]},
      { poj: '6 陽上 (併)', ipa: '併入 2 / 7', toneDemo: 6, label: '多併入第 2 聲', tip: '台灣主流腔中，古陽上字已併入第 2 聲（或部分泉腔保留低平 22）。', examples: [
        { poj: 'óe', hanzi: '矮', zh: '矮' },
        { poj: 'góa', hanzi: '我', zh: '我' },
        { poj: 'lāu', hanzi: '老', zh: '年老（併第7聲）' },
      ]},
      { poj: '7 陽去 (33)', ipa: '33 中平', toneDemo: 7, label: '長音符 ˉ', tip: '中等高度平平拖長，比第 1 聲低一階。', examples: [
        { poj: 'phīⁿ', hanzi: '鼻', zh: '鼻子' },
        { poj: 'chhiūⁿ', hanzi: '象', zh: '大象' },
        { poj: 'tōa', hanzi: '大', zh: '大' },
      ]},
      { poj: '8 陽入 (54)', ipa: '54 高短促', toneDemo: 8, label: '上直豎 ̍ + p/t/k/h', tip: '高音短促停住，比第 4 聲明顯更高亮。', examples: [
        { poj: 'ti̍t', hanzi: '直', zh: '筆直' },
        { poj: 'lo̍k', hanzi: '鹿', zh: '梅花鹿' },
        { poj: 'pe̍h', hanzi: '白', zh: '白色' },
      ]},
    ],
    quiz: [
      { q: '白話字中，母音上方加一條平橫線（例如 tōa、phīⁿ）代表第幾聲？', options: ['第 1 聲（陰平）', '第 5 聲（陽平）', '第 7 聲（陽去）', '第 8 聲（陽入）'], answer: 2, explain: '長音符（macron ˉ）代表第 7 聲陽去（中平調 33）。' },
      { q: '「pe̍h（白）」上方的小直豎代表第幾聲？', options: ['第 4 聲（陰入）', '第 8 聲（陽入）', '第 3 聲（陰去）', '第 2 聲（陰上）'], answer: 1, explain: '上直豎（̍）專門標示第 8 聲陽入（高短促調 54），且音節必收 -p、-t、-k 或 -h。' },
      { q: '下列哪個字是第 4 聲（陰入）？', options: ['pak（北）', 'ba̍k（目）', 'pà（豹）', 'pa（巴）'], answer: 0, explain: 'pak 收入聲尾 -k 且無調號，屬於第 4 聲陰入；ba̍k 有直豎是第 8 聲；pa 無入聲尾是第 1 聲。' },
    ],
  },
  {
    id: 3,
    title: '單元音',
    subtitle: 'a  i  u  e  o͘  o',
    category: '基本母音',
    intro: '台語白話字共有六個基本單元音：a、i、u、e、o͘、o。最關鍵的是分清楚「加右上點的 o͘」與「不加點的 o」——在台語裡這兩個音完全不同，會改變詞義！',
    keyPoints: [
      { no: '重點', title: 'o͘ [ɔ] 與 o [o / ə] 的嘴型差別', desc: '發 o͘（如烏 o͘、虎 hó͘）時嘴巴圓而微張、舌位偏低後，很接近英文的 paw / all；發 o（如好 hó、蚵 ô）時嘴唇收得較小，在南部偏 [ə]（接近華語 ㄜ）、在北部偏 [o]。' },
      { no: '提醒', title: 'e [e] 不要唸成 ㄜ', desc: '白話字的 e 永遠是清晰的 [e]（嘴角往兩旁拉開，像英文 bed 的母音或「茶 tê」），絕不是華語拼音的 ㄜ。' },
    ],
    cards: [
      { poj: 'a', ipa: '[a]', label: '低央不圓唇', tip: '嘴巴自然張大，同華語「阿」。', examples: [
        { poj: 'a-pa', hanzi: '阿爸', zh: '爸爸' },
        { poj: 'pa', hanzi: '巴', zh: '乾肉／巴' },
        { poj: 'chha', hanzi: '差', zh: '差別' },
      ]},
      { poj: 'i', ipa: '[i]', label: '高前不圓唇', tip: '嘴角向兩側拉平，舌尖抵下齒，同「衣」。', examples: [
        { poj: 'i', hanzi: '伊', zh: '他／她' },
        { poj: 'bí', hanzi: '米', zh: '白米' },
        { poj: 'ti', hanzi: '豬', zh: '豬' },
      ]},
      { poj: 'u', ipa: '[u]', label: '高後圓唇', tip: '雙唇圓嘟嘟往前突出，同「烏」的 ㄨ 音。', examples: [
        { poj: 'ū', hanzi: '有', zh: '有' },
        { poj: 'chhù', hanzi: '厝', zh: '房子' },
        { poj: 'gû', hanzi: '牛', zh: '牛' },
      ]},
      { poj: 'e', ipa: '[e]', label: '中前不圓唇', tip: '嘴巴半開、嘴角微拉，清晰的「ㄝ」音。', examples: [
        { poj: 'tê', hanzi: '茶', zh: '茶' },
        { poj: 'ke', hanzi: '家／雞', zh: '家／雞' },
        { poj: 'pē', hanzi: '父', zh: '父親' },
      ]},
      { poj: 'o͘', ipa: '[ɔ]', label: '半低後圓唇（右上點）', tip: '嘴巴張大成圓形，喉音較寬厚，如「烏、芋、虎」。', examples: [
        { poj: 'o͘', hanzi: '烏', zh: '黑色' },
        { poj: 'hó͘', hanzi: '虎', zh: '老虎' },
        { poj: 'lō͘', hanzi: '路', zh: '道路' },
        { poj: 'ō͘', hanzi: '芋', zh: '芋頭' },
      ]},
      { poj: 'o', ipa: '[o] / [ə]', label: '半高後/央圓唇', tip: '嘴唇較小且放鬆，不同腔調介於 [o] 與 [ə] 之間。', examples: [
        { poj: 'hó', hanzi: '好', zh: '好' },
        { poj: 'ô', hanzi: '蚵', zh: '牡蠣' },
        { poj: 'bô', hanzi: '無', zh: '沒有' },
        { poj: 'ko', hanzi: '高', zh: '高' },
      ]},
    ],
    quiz: [
      { q: '「老虎」與「好」在白話字中分別怎麼拼？', options: ['hó（老虎）、hó͘（好）', 'hó͘（老虎）、hó（好）', 'hóo（老虎）、hó（好）', 'hú（老虎）、hó（好）'], answer: 1, explain: '「虎」的母音是開口較大的 [ɔ]，白話字拼為 hó͘；「好」是 hó。' },
      { q: '白話字中的母音 e（例如 tê 茶）應該怎麼發音？', options: ['像華語「鵝」的 ㄜ', '像「ㄝ」[e]，嘴角往兩側微拉', '像「歐」[o]', '不發音'], answer: 1, explain: '台語白話字的 e 讀作清晰的前母音 [e]（近似注音 ㄝ）。' },
      { q: '下列哪個詞的母音是 o͘ [ɔ]？', options: ['bô（無）', 'tê（茶）', 'lō͘（路）', 'gû（牛）'], answer: 2, explain: '「路」讀作 lō͘，使用右上點 o͘。' },
    ],
  },
  {
    id: 4,
    title: '合唇音',
    subtitle: 'p  ph  m  b',
    category: '聲母系統',
    intro: '合唇音（雙唇音）發音時上下嘴唇先閉合再放開。台語在雙唇塞音上漂亮地分成三組對立：清不送氣 p、清送氣 ph、濁音 b，再加上鼻音 m！',
    keyPoints: [
      { no: '對比', title: 'p（清不送氣）vs ph（清送氣）vs b（濁音）', desc: '把手掌放在嘴前：唸 p（包 pau）幾乎沒有氣流；唸 ph（泡 phàu）會有明顯熱氣吹到手掌；唸 b（無 bô）時手指輕按喉結，發音前就能感覺聲帶已經在振動！' },
      { no: '注意', title: '不要用英文的 p / b 來套台語！', desc: '台語的 p 對應注音 ㄅ（不送氣），ph 對應 ㄆ（送氣），而 b 是純粹的濁雙唇音 [b]（類似英文 boy 但更濁實）。' },
    ],
    cards: [
      { poj: 'p', ipa: '[p]', label: '清不送氣雙唇塞音', tip: '雙唇緊閉後輕放，不噴氣、聲帶不先振（似注音 ㄅ）。', examples: [
        { poj: 'pau', hanzi: '包', zh: '包子／包裹' },
        { poj: 'pí', hanzi: '比', zh: '比較' },
        { poj: 'pē', hanzi: '父', zh: '父親' },
        { poj: 'pò', hanzi: '報', zh: '報紙／報告' },
      ]},
      { poj: 'ph', ipa: '[pʰ]', label: '清送氣雙唇塞音', tip: '雙唇閉合後用力送出明顯氣流（似注音 ㄆ）。', examples: [
        { poj: 'phê', hanzi: '皮', zh: '皮膚／外皮' },
        { poj: 'phang', hanzi: '芳', zh: '香' },
        { poj: 'phòa', hanzi: '破', zh: '破損' },
        { poj: 'phō', hanzi: '抱', zh: '擁抱' },
      ]},
      { poj: 'm', ipa: '[m]', label: '雙唇鼻音', tip: '雙唇閉合，氣流從鼻腔流出（似注音 ㄇ）；可單獨成音節如 m̄（毋）。', examples: [
        { poj: 'má', hanzi: '媽／馬', zh: '祖母／馬' },
        { poj: 'mī', hanzi: '麵', zh: '麵條' },
        { poj: 'mê', hanzi: '暝', zh: '夜晚' },
        { poj: 'm̄', hanzi: '毋', zh: '不／不要' },
      ]},
      { poj: 'b', ipa: '[b]', label: '濁雙唇塞音', tip: '雙唇閉合同時喉嚨先振動發聲，再鬆開嘴唇。', examples: [
        { poj: 'bí', hanzi: '米', zh: '米' },
        { poj: 'bô', hanzi: '無', zh: '沒有' },
        { poj: 'bóe', hanzi: '買', zh: '買' },
        { poj: 'bē', hanzi: '賣', zh: '賣' },
      ]},
    ],
    quiz: [
      { q: '「買（bóe）」的聲母 b 與「包（pau）」的聲母 p 最大差異是什麼？', options: ['b 是送氣音', 'b 是濁音（聲帶振動），p 是清音不送氣', 'p 要咬下唇', '兩者發音完全一樣'], answer: 1, explain: '台語的 p 是清不送氣 [p]，b 是濁塞音 [b]，發 b 時聲帶會明顯振動。' },
      { q: '想拼寫「香（芳）」，應該選哪個合唇音聲母？', options: ['pang', 'phang', 'bang', 'mang'], answer: 1, explain: '「芳（香）」是送氣音，白話字拼作 phang。' },
      { q: '下列哪個字是鼻音 m 單獨構成一個音節？', options: ['mī（麵）', 'm̄（毋）', 'bô（無）', 'phê（皮）'], answer: 1, explain: 'm̄（毋／不）是以雙唇鼻音 m 直接充當韻腹的成音節鼻音。' },
    ],
  },
  {
    id: 5,
    title: '舌尖音',
    subtitle: 't  th  n  l',
    category: '聲母系統',
    intro: '舌尖音（齒齦音）發音時以舌尖輕抵上排牙齒後方的牙齦（齒齦）。t 與 th 是一組清塞音對立，n 是舌尖鼻音，l 是舌尖邊音（在台語中常帶輕微彈舌濁感）。',
    keyPoints: [
      { no: '對比', title: 't（不送氣）vs th（送氣）', desc: 't 近似注音 ㄉ（如茶 tê、大 tōa），th 近似注音 ㄊ（如頭 thâu、土 thô͘）。' },
      { no: '特色', title: 'l 的台語質感與 n 的鼻化', desc: '台語的 l 發音時舌尖輕拍齒齦（常聽起來略帶濁音 d 的彈性），而 n 後面的母音會自然帶鼻音，不需再加 ⁿ。' },
    ],
    cards: [
      { poj: 't', ipa: '[t]', label: '清不送氣舌尖塞音', tip: '舌尖抵上齒齦後輕放，不噴氣（似注音 ㄉ）。', examples: [
        { poj: 'tê', hanzi: '茶', zh: '茶' },
        { poj: 'tōa', hanzi: '大', zh: '大' },
        { poj: 'ti', hanzi: '豬', zh: '豬' },
        { poj: 'tó', hanzi: '島／倒', zh: '島嶼／倒下' },
      ]},
      { poj: 'th', ipa: '[tʰ]', label: '清送氣舌尖塞音', tip: '舌尖抵上齒齦後強力送氣（似注音 ㄊ）。', examples: [
        { poj: 'thâu', hanzi: '頭', zh: '頭' },
        { poj: 'thô͘', hanzi: '塗', zh: '泥土' },
        { poj: 'thì', hanzi: '剃', zh: '剃髮' },
        { poj: 'thàn', hanzi: '趁', zh: '賺錢' },
      ]},
      { poj: 'n', ipa: '[n]', label: '舌尖鼻音', tip: '舌尖抵上齒齦，氣流從鼻腔出（似注音 ㄋ）。', examples: [
        { poj: 'nî', hanzi: '年', zh: '年份' },
        { poj: 'niau', hanzi: '貓', zh: '貓咪' },
        { poj: 'nā', hanzi: '若', zh: '如果' },
        { poj: 'nńg', hanzi: '軟', zh: '柔軟' },
      ]},
      { poj: 'l', ipa: '[l / d]', label: '舌尖邊音（輕彈）', tip: '舌尖輕輕彈觸上齒齦，聲帶振動、氣流從舌兩側滑出。', examples: [
        { poj: 'lâi', hanzi: '來', zh: '來' },
        { poj: 'lâng', hanzi: '人', zh: '人' },
        { poj: 'lí', hanzi: '你', zh: '你' },
        { poj: 'lāu', hanzi: '老', zh: '年老' },
      ]},
    ],
    quiz: [
      { q: '「泥土（塗）」在白話字中應該怎麼拼？', options: ['tô͘', 'thô͘', 'tô', 'thô'], answer: 1, explain: '「塗」的聲母是送氣舌尖音 th，母音是開口圓唇 o͘，第 5 聲，拼作 thô͘。' },
      { q: '「貓」的台語白話字拼法是？', options: ['liau', 'niau', 'tiau', 'thiau'], answer: 1, explain: '「貓」以舌尖鼻音 n 開頭，拼作 niau。' },
      { q: '下列哪個詞的聲母是清不送氣舌尖音 t？', options: ['thâu（頭）', 'lâi（來）', 'tōa（大）', 'nî（年）'], answer: 2, explain: 'tōa（大）的聲母是 t（清不送氣舌尖塞音）。' },
    ],
  },
  {
    id: 6,
    title: '舌根音',
    subtitle: 'k  kh  ng  g',
    category: '聲母系統',
    intro: '舌根音（軟顎音）是將舌頭後部（舌根）抬高抵住口腔後方軟顎發出的音。除了 k、kh 外，台語還保留了華語裡沒有作聲母的「ng」與濁舌根音「g」！',
    keyPoints: [
      { no: '突破', title: '練習濁音 g [ɡ]（我 góa、牛 gû）', desc: '許多華語母語者容易把 g 唸成清音 ㄍ（k）。訣竅是：先在喉嚨深處哼出一點「嗯」的聲帶振動，再張口說出 góa（我）或 gō͘（五）！' },
      { no: '突破', title: '練習聲母 ng [ŋ]（雅 ngá、硬 ngē）', desc: '先拖長「光 kong」尾端的 -ng，停在舌根抵住軟顎的鼻音狀態，接著直接接上母音 a 或 e，就能輕鬆唸出 ngá（雅）、ngē（硬）！' },
    ],
    cards: [
      { poj: 'k', ipa: '[k]', label: '清不送氣舌根塞音', tip: '舌根抵軟顎輕放，不送氣（似注音 ㄍ）。', examples: [
        { poj: 'káu', hanzi: '狗', zh: '狗' },
        { poj: 'ko', hanzi: '高', zh: '高' },
        { poj: 'kì', hanzi: '記', zh: '記得' },
        { poj: 'ke', hanzi: '雞／家', zh: '雞／家庭' },
      ]},
      { poj: 'kh', ipa: '[kʰ]', label: '清送氣舌根塞音', tip: '舌根抵軟顎後強力吐氣（似注音 ㄎ）。', examples: [
        { poj: 'khì', hanzi: '去', zh: '去' },
        { poj: 'khó͘', hanzi: '苦', zh: '苦味' },
        { poj: 'khí', hanzi: '起／齒', zh: '起來／牙齒' },
        { poj: 'khang', hanzi: '空', zh: '洞／空隙' },
      ]},
      { poj: 'ng', ipa: '[ŋ]', label: '舌根鼻音', tip: '舌根貼住軟顎，氣流全從鼻腔送出；可作聲母也能獨立成音節（如 n̂g 黃）。', examples: [
        { poj: 'ngá', hanzi: '雅', zh: '優雅' },
        { poj: 'ngē', hanzi: '硬', zh: '堅硬' },
        { poj: 'Ngô͘', hanzi: '吳', zh: '姓氏吳' },
        { poj: 'ngiâ', hanzi: '迎', zh: '迎接' },
      ]},
      { poj: 'g', ipa: '[ɡ]', label: '濁舌根塞音', tip: '舌根抵軟顎，同時聲帶先振動發聲（似英文 go 的 g）。', examples: [
        { poj: 'góa', hanzi: '我', zh: '我' },
        { poj: 'gû', hanzi: '牛', zh: '牛' },
        { poj: 'gō͘', hanzi: '五', zh: '數字五' },
        { poj: 'gín-á', hanzi: '囡仔', zh: '小孩子' },
      ]},
    ],
    quiz: [
      { q: '「我（góa）」與「狗（káu）」的聲母差別在於？', options: ['g 是濁舌根音，k 是清不送氣舌根音', 'g 是送氣音，k 不送氣', '兩者發音相同', 'g 是鼻音'], answer: 0, explain: '台語的 g 是聲帶振動的濁音 [ɡ]，而 k 是清不送氣音 [k]。' },
      { q: '「硬（ngē）」的聲母 ng 發音位置在哪裡？', options: ['雙唇閉合', '舌尖抵牙齒', '舌根抵住軟顎、氣流走鼻腔', '喉嚨摩擦'], answer: 2, explain: 'ng 是舌根鼻音 [ŋ]，與韻尾 -ng 部位相同，只是放在音節開頭。' },
      { q: '「苦」的白話字拼法是哪一個？', options: ['kó͘', 'khó͘', 'gó͘', 'khó'], answer: 1, explain: '「苦」是送氣舌根音 kh 搭配開口圓唇 o͘，第 2 聲，拼作 khó͘。' },
    ],
  },
  {
    id: 7,
    title: '舌齒音',
    subtitle: 'ch  chh  s  j',
    category: '聲母系統',
    intro: '這是白話字拼法最具辨識度的一課！白話字使用 ch、chh、s、j 來拼寫舌齒音（齒齦塞擦音與擦音），完全不捲舌；遇到母音 i 時，會自然轉為細緻的舌面音（顎化）。',
    keyPoints: [
      { no: '規則', title: '不遇 i：清脆平舌 [ts / tsʰ / s / dz]', desc: '接 a、o、o͘、u、e 時，舌尖輕碰上排牙齒後方，類似華語 ㄗ、ㄘ、ㄙ（但 j 是濁音 [dz / z]）。' },
      { no: '規則', title: '遇見 i：自然顎化 [tɕ / tɕʰ / ɕ / dʑ]', desc: '當 ch、chh、s、j 後面接 i（如 chi、chhi、si、ji），舌面自然抬起，聽起來非常接近華語的 ㄐ、ㄑ、ㄒ（與濁音 j）！同一套字母自動涵蓋兩組音，非常省力。' },
      { no: '腔調', title: 'j 的地區口音差異', desc: '濁舌齒音 j（如字 jī、日 ji̍t）在北部與鹿港常唸成濁擦音 [z / dz]，在高雄、台南等偏漳腔地區則常唸得接近 l。白話字統一寫作 j。' },
    ],
    cards: [
      { poj: 'ch', ipa: '[ts] / [tɕ]', label: '清不送氣舌齒塞擦音', tip: '平舌不捲舌（似 ㄗ）；接 i 時自然柔和化（似 ㄐ）。', examples: [
        { poj: 'chúi', hanzi: '水', zh: '水' },
        { poj: 'chò', hanzi: '做', zh: '做' },
        { poj: 'chiáu', hanzi: '鳥', zh: '鳥類' },
        { poj: 'chîⁿ', hanzi: '錢', zh: '金錢' },
      ]},
      { poj: 'chh', ipa: '[tsʰ] / [tɕʰ]', label: '清送氣舌齒塞擦音', tip: '在 ch 的基礎上送出強氣流（似 ㄘ）；接 i 時似 ㄑ。', examples: [
        { poj: 'chhài', hanzi: '菜', zh: '青菜' },
        { poj: 'chhù', hanzi: '厝', zh: '房子' },
        { poj: 'chhiú', hanzi: '手', zh: '手' },
        { poj: 'chhiò', hanzi: '笑', zh: '微笑／笑' },
      ]},
      { poj: 's', ipa: '[s] / [ɕ]', label: '清舌齒擦音', tip: '舌尖靠近齒齦吹出細氣流（似 ㄙ）；接 i 時似 ㄒ。', examples: [
        { poj: 'saⁿ', hanzi: '衫／三', zh: '衣服／數字三' },
        { poj: 'sì', hanzi: '四', zh: '數字四' },
        { poj: 'sim', hanzi: '心', zh: '心臟／心情' },
        { poj: 'sió', hanzi: '小', zh: '小' },
      ]},
      { poj: 'j', ipa: '[dz / z / dʑ]', label: '濁舌齒塞擦／擦音', tip: '發 s/ch 部位的濁音（聲帶振動）；部分南部腔會讀近 l。', examples: [
        { poj: 'jī', hanzi: '字／二', zh: '文字／數字二' },
        { poj: 'ji̍t', hanzi: '日', zh: '太陽／日子' },
        { poj: 'jû', hanzi: '如', zh: '如同' },
        { poj: 'jiok', hanzi: '逐', zh: '追趕' },
      ]},
    ],
    quiz: [
      { q: '白話字中「手（chhiú）」的 chh 遇到母音 i 時，實際聽起來接近什麼音？', options: ['捲舌的 ㄔ', '不送氣的 ㄐ', '柔和送氣的 ㄑ [tɕʰ]', '雙唇音 ㄆ'], answer: 2, explain: 'ch、chh、s、j 遇到母音 i 會自然顎化，chhi 讀作 [tɕʰi]，近似注音 ㄑㄧ。' },
      { q: '下列哪個詞使用白話字正確拼寫「房子（厝）」？', options: ['tshù', 'chhù', 'chù', 'sù'], answer: 1, explain: '白話字送氣舌齒音拼作 chh，「厝」為第 3 聲，拼作 chhù。' },
      { q: '「日（ji̍t）」的聲母 j 是屬於哪一種音？', options: ['濁舌齒音', '清送氣舌齒音', '舌根鼻音', '雙唇濁音'], answer: 0, explain: 'j 是濁舌齒音 [dz/z/dʑ]，接 i 時顎化。' },
    ],
  },
  {
    id: 8,
    title: '喉音與零聲母',
    subtitle: 'h  Ø (零聲母)',
    category: '聲母系統',
    intro: '完成所有輔音聲母的最後一塊拼圖：清喉擦音 h，以及不帶任何輔音開頭、直接由母音起音的「零聲母」。',
    keyPoints: [
      { no: '喉音', title: 'h [h] 輕柔吐氣，不刮喉嚨', desc: '台語的 h 是從聲門輕輕呼出氣息（像英文 hat 的 h），比華語舌根擦音 ㄏ [x] 更輕、更靠後，不需要摩擦軟顎。' },
      { no: '零聲母', title: '白話字零聲母直接以母音起頭', desc: '當音節沒有聲母時，直接寫母音本身（例如 a、î、ū、ê、ō͘、au、ài），不會在前面硬補 y 或 w！例如「雨」是 hō͘，「芋」是 ō͘，「歐」是 au。' },
    ],
    cards: [
      { poj: 'h', ipa: '[h]', label: '清喉擦音', tip: '嘴巴直接擺出後面母音的形狀，輕輕哈一口氣發聲。', examples: [
        { poj: 'hó', hanzi: '好', zh: '好' },
        { poj: 'hoe', hanzi: '花', zh: '花朵' },
        { poj: 'hî', hanzi: '魚', zh: '魚' },
        { poj: 'hō͘', hanzi: '雨', zh: '雨水' },
      ]},
      { poj: 'Ø (單母音起頭)', ipa: '[ʔV / V]', label: '零聲母（單元音）', tip: '直接清楚發出母音，前面沒有輔音字母。', examples: [
        { poj: 'a-î', hanzi: '阿姨', zh: '阿姨' },
        { poj: 'ū', hanzi: '有', zh: '有' },
        { poj: 'ê', hanzi: '鞋／的', zh: '鞋子／的' },
        { poj: 'ō͘', hanzi: '芋', zh: '芋頭' },
      ]},
      { poj: 'Ø (複母音起頭)', ipa: '[ʔVV]', label: '零聲母（複元音）', tip: '絕不加 w 或 y！直接寫 au、ai、oa、ia 等。', examples: [
        { poj: 'ài', hanzi: '愛', zh: '愛／想要' },
        { poj: 'au', hanzi: '甌', zh: '杯子' },
        { poj: 'óa', hanzi: '倚', zh: '靠近' },
        { poj: 'iāu', hanzi: '要', zh: '重要' },
      ]},
    ],
    quiz: [
      { q: '「阿姨」在白話字中應該怎麼拼（注意零聲母）？', options: ['a-yî', 'a-î', 'ha-hî', 'wa-yî'], answer: 1, explain: '白話字不使用 y 或 w 當零聲母輔音，直接寫作 a-î。' },
      { q: '台語聲母 h（例如 hó 好）與華語注音 ㄏ 的發音差別？', options: ['台語 h 比較輕柔，發音位置在喉嚨（聲門）', '台語 h 要用力刮軟顎', '台語 h 要雙唇合起來', '台語 h 不發音'], answer: 0, explain: '台語的 h 是清喉擦音 [h]，氣流輕柔直接從喉部呼出。' },
      { q: '「花」的白話字拼法是？', options: ['hua', 'hue', 'hoe', 'foe'], answer: 2, explain: '白話字用 oe 表示 [ue] 韻，「花」拼作 hoe。' },
    ],
  },
  {
    id: 9,
    title: '複元音',
    subtitle: 'ai  au  ia  iu  io  oa  oe  ui  iau  oai',
    category: '韻母系統',
    intro: '由兩個或三個母音順滑連讀形成的韻母稱為複元音。白話字最大的特色是將 [ua / ue / uai] 寫作 oa / oe / oai，並且有自己專屬的「標調位置法則」！',
    keyPoints: [
      { no: '拼法', title: 'oa / oe / oai 其實是介音 u 的滑動', desc: '唸 oa（如我 góa）、oe（如話 ōe）、oai（如怪 koài）時，嘴唇由圓唇快速滑向 a 或 e，聽感近似 [ua / ue / uai]。' },
      { no: '標調1', title: 'iu 與 ui — 調號永遠標在 u 上！', desc: '白話字鐵則：手 chhiú、水 chúi、油 iû、貴 kùi，不論 i 在前還是在後，調號一律標在 u。' },
      { no: '標調2', title: 'oa 與 oe — 無尾音時標在 o 上！', desc: '單純的 oa / oe（含鼻化 oaⁿ）標在 o：我 góa、大 tōa、話 ōe、買 bóe；若是三母音 oai 或後面加了子音尾（如 oan、oah），則標在中間的 a：怪 koài、阮 goán、活 oa̍h。' },
    ],
    cards: [
      { poj: 'ai / au', ipa: '[ai / au]', label: '前響雙元音', tip: '由響亮的 a 滑向 i 或 u，調號標在 a。', examples: [
        { poj: 'Tâi-oân', hanzi: '台灣', zh: '台灣' },
        { poj: 'hái', hanzi: '海', zh: '大海' },
        { poj: 'thâu', hanzi: '頭', zh: '頭' },
        { poj: 'káu', hanzi: '狗', zh: '狗' },
      ]},
      { poj: 'ia / io', ipa: '[ia / io]', label: 'i 介音雙元音', tip: '由短促的 i 快速滑向 a 或 o，調號標在 a / o。', examples: [
        { poj: 'siá', hanzi: '寫', zh: '書寫' },
        { poj: 'kiâⁿ', hanzi: '行', zh: '走路（鼻化）' },
        { poj: 'kiò', hanzi: '叫', zh: '呼喚' },
        { poj: 'sió', hanzi: '小', zh: '小' },
      ]},
      { poj: 'iu / ui', ipa: '[iu / ui]', label: '高母音組合（調標 u）', tip: '牢記 POJ 規則：iu 與 ui 調號一律標在 u！', examples: [
        { poj: 'chhiú', hanzi: '手', zh: '手' },
        { poj: 'iû', hanzi: '油', zh: '油' },
        { poj: 'chúi', hanzi: '水', zh: '水' },
        { poj: 'kùi', hanzi: '貴', zh: '昂貴' },
      ]},
      { poj: 'oa / oe', ipa: '[ua / ue]', label: 'o 介音雙元音（調標 o）', tip: 'POJ 特色拼法！無子音尾時調號標在 o 上。', examples: [
        { poj: 'góa', hanzi: '我', zh: '我' },
        { poj: 'tōa', hanzi: '大', zh: '大' },
        { poj: 'ōe', hanzi: '話', zh: '語言／話' },
        { poj: 'bóe', hanzi: '買', zh: '購買' },
      ]},
      { poj: 'iau / oai', ipa: '[iau / uai]', label: '三元音（調標中間 a）', tip: '三個母音連貫滑動，調號都標在最響亮的中間母音 a。', examples: [
        { poj: 'chiáu', hanzi: '鳥', zh: '鳥' },
        { poj: 'niau', hanzi: '貓', zh: '貓' },
        { poj: 'koài', hanzi: '怪', zh: '奇怪' },
        { poj: 'oāi', hanzi: '歪', zh: '歪斜' },
      ]},
    ],
    quiz: [
      { q: '依據正統白話字標調規則，「水」應該標在哪個字母上？', options: ['chuí（標在 i）', 'chúi（標在 u）', 'chūi（第7聲）', 'cúi（沒有 h）'], answer: 1, explain: '白話字的 iu / ui 組合一律把調號標在 u 上，所以是 chúi。' },
      { q: '「說話」的「話（第 7 聲）」在白話字中正確拼法是？', options: ['uē', 'oē', 'ōe', 'ōa'], answer: 2, explain: '白話字用 oe，且無子音尾時調號標在 o 上，因此是 ōe。' },
      { q: '三元音「奇怪」的「怪（第 3 聲）」調號應該標在哪裡？', options: ['kòai', 'koài', 'koaì', 'kuài'], answer: 1, explain: 'oai 為三元音，調號標在中間最響亮的母音 a 上，拼作 koài。' },
    ],
  },
  {
    id: 10,
    title: '鼻化元音',
    subtitle: 'aⁿ  iⁿ  eⁿ  oⁿ  aiⁿ  auⁿ  iaⁿ  iuⁿ  oaⁿ',
    category: '韻母系統',
    intro: '台語有豐富的「鼻化元音」：發母音時軟顎稍微放下，讓氣流同時從口腔與鼻腔共鳴而出。白話字在母音尾端加上俐落的上標小 ⁿ 來標記！',
    keyPoints: [
      { no: '手感', title: '捏鼻子測試鼻化元音！', desc: '發純口元音 sa（抓）時捏住鼻子，聲音幾乎不變；發鼻化元音 saⁿ（衫／三）時捏住鼻子，會立刻感覺鼻腔共鳴被堵住！' },
      { no: '省寫', title: '聲母為 m、n、ng 時不寫 ⁿ', desc: '因為 m、n、ng 本身就是鼻音聲母，會自然帶動後面的母音鼻化，所以「麵」寫 mī、「年」寫 nî、「硬」寫 ngē，不必寫成 mīⁿ。' },
      { no: '注意', title: 'oⁿ 其實是 [ɔ̃]（鼻化的 o͘）', desc: '在鼻化韻裡，白話字直接寫 oⁿ（不再加右上點），例如好勢的「惡」以外常見的 m̄-koh、hōⁿ（唬／哦）或 ioⁿ（少數腔調）。' },
    ],
    cards: [
      { poj: 'aⁿ / iⁿ / eⁿ', ipa: '[ã / ĩ / ẽ]', label: '單母音鼻化', tip: '發 a、i、e 時同時讓鼻腔共鳴，尾端不閉口也不抬舌。', examples: [
        { poj: 'saⁿ', hanzi: '衫／三', zh: '衣服／數字三' },
        { poj: 'phīⁿ', hanzi: '鼻', zh: '鼻子' },
        { poj: 'tīⁿ', hanzi: '甜', zh: '甜味' },
        { poj: 'sēⁿ', hanzi: '姓', zh: '姓氏（漳腔）' },
      ]},
      { poj: 'aiⁿ / iauⁿ', ipa: '[ãĩ / ĩãũ]', label: '複元音鼻化', tip: '整個複元音滑動過程都保持鼻腔共鳴。', examples: [
        { poj: 'pháiⁿ', hanzi: '歹', zh: '不好／壞' },
        { poj: 'cháiⁿ-iūⁿ', hanzi: '怎樣', zh: '怎麼樣' },
        { poj: 'kàiⁿ', hanzi: '肩', zh: '用肩扛起' },
      ]},
      { poj: 'iaⁿ / iuⁿ', ipa: '[ĩã / ĩũ]', label: 'i 介音鼻化', tip: '非常高頻！像「兄 hiaⁿ」、「影 iáⁿ」、「羊 iûⁿ」、「想 siūⁿ」。', examples: [
        { poj: 'iáⁿ', hanzi: '影', zh: '影子／電影' },
        { poj: 'hiaⁿ', hanzi: '兄', zh: '哥哥' },
        { poj: 'iûⁿ', hanzi: '羊', zh: '山羊／綿羊' },
        { poj: 'siūⁿ', hanzi: '想', zh: '思考／想念' },
      ]},
      { poj: 'oaⁿ / uiⁿ / iauⁿ', ipa: '[ũã / ũĩ / ĩãũ]', label: 'o/u/三元音鼻化', tip: '注意 oaⁿ 調號標在 o（khòaⁿ、óaⁿ）；uiⁿ 調號標在 u（kūiⁿ）。', examples: [
        { poj: 'soaⁿ', hanzi: '山', zh: '山脈' },
        { poj: 'khòaⁿ', hanzi: '看', zh: '觀看' },
        { poj: 'óaⁿ', hanzi: '碗', zh: '飯碗' },
        { poj: 'kūiⁿ', hanzi: '縣', zh: '縣市' },
      ]},
    ],
    quiz: [
      { q: '「看（第 3 聲）」在白話字中的正確寫法與標調位置是？', options: ['khoàⁿ', 'khòaⁿ', 'khuànn', 'khòan'], answer: 1, explain: 'oaⁿ 沒有子音尾，調號標在 o 上，鼻化用右上標 ⁿ，故為 khòaⁿ。' },
      { q: '為什麼「年（nî）」和「麵（mī）」發音有鼻音，卻不寫成 nîⁿ 和 mīⁿ？', options: ['因為它們其實沒有鼻音', '因為聲母 m、n、ng 本身就自帶鼻化效果，不重複標記 ⁿ', '因為第 5、7 聲不能加 ⁿ', '只是印刷漏掉'], answer: 1, explain: '白話字採經濟原則：聲母是 m、n、ng 時，後續母音自動鼻化，不再附加 ⁿ。' },
      { q: '「想（siūⁿ）」與「山（soaⁿ）」共同擁有哪個特徵？', options: ['都是入聲字', '都是鼻化元音，結尾有 ⁿ', '都收鼻音尾 -n', '都是第 1 聲'], answer: 1, explain: '兩者都是鼻化元音，在韻母尾端以 ⁿ 標示。' },
    ],
  },
  {
    id: 11,
    title: '收 m、n 的韻母',
    subtitle: 'am  im  om  iam  an  in  un  ian  oan',
    category: '鼻音韻尾',
    intro: '台語完整保留了古漢語的三套鼻音韻尾：-m、-n、-ng。本課先練收 -m（最後雙唇閉合）與收 -n（最後舌尖抵上齒齦）的韻母！',
    keyPoints: [
      { no: '閉口', title: '收 -m 一定要把嘴唇閉起來！', desc: '華語已經失去 -m 韻尾，但台語保存得非常完整！唸「心 sim」、「南 lâm」、「點 tiám」結束時，上下嘴唇必須確實合攏。' },
      { no: '舌尖', title: '收 -n 結束時舌尖抵上齒齦', desc: '唸「安 an」、「真 chin」、「春 chhun」、「台灣 Tâi-oân」時，嘴唇微開、舌尖輕抵上牙齦收尾。' },
      { no: '標調', title: '注意 oan 的標調位置！', desc: '因為 oan 後面帶有子音尾 -n（三字母韻母），依據白話字規則，調號要標在中間的 a 上：台灣 Tâi-oân、阮 goán、歡喜 hoaⁿ-hí（oaⁿ 標 o，oan 標 a）！' },
    ],
    cards: [
      { poj: 'am / im / om', ipa: '[am / im / om]', label: '單元音 + m（閉口）', tip: '結束瞬間雙唇確實閉合，讓餘音從鼻子哼出。', examples: [
        { poj: 'lâm', hanzi: '南', zh: '南方' },
        { poj: 'sim', hanzi: '心', zh: '心' },
        { poj: 'kim', hanzi: '金', zh: '黃金' },
        { poj: 'som', hanzi: '參', zh: '人參' },
      ]},
      { poj: 'iam', ipa: '[iam]', label: 'i 介音 + am', tip: 'i 快速滑向 a，最後雙唇閉合成 m。', examples: [
        { poj: 'tiám', hanzi: '點', zh: '點鐘／點心' },
        { poj: 'iâm', hanzi: '鹽', zh: '食鹽' },
        { poj: 'tiām', hanzi: '恬', zh: '安靜' },
      ]},
      { poj: 'an / in / un', ipa: '[an / in / un]', label: '單元音 + n（舌尖）', tip: '結束時舌尖輕點上齒齦，不要閉嘴也不要抬舌根。', examples: [
        { poj: 'an', hanzi: '安', zh: '平安' },
        { poj: 'chin', hanzi: '真', zh: '真正／很' },
        { poj: 'chhun', hanzi: '春', zh: '春天' },
        { poj: 'gín-á', hanzi: '囡仔', zh: '小孩' },
      ]},
      { poj: 'ian / oan', ipa: '[iɛn / uan]', label: '介音 + an（調標 a）', tip: 'ian 的 a 聽起來偏 [ɛ]（類似煙）；oan 有子音尾，調號標在 a（Tâi-oân、goán）！', examples: [
        { poj: 'tiān', hanzi: '電', zh: '電力' },
        { poj: 'thiⁿ-pêng', hanzi: '天平', zh: '（對照）' },
        { poj: 'Tâi-oân', hanzi: '台灣', zh: '台灣' },
        { poj: 'goán', hanzi: '阮', zh: '我們（排除聽者）' },
      ].filter((_, i) => i !== 1)},
    ],
    quiz: [
      { q: '唸完「心（sim）」與「新（sin）」時，嘴型有什麼明顯不同？', options: ['sim 結束時雙唇閉合，sin 結束時舌尖抵齒齦、嘴微開', '兩者嘴型完全相同', 'sin 要閉嘴，sim 要張嘴', 'sim 是入聲字'], answer: 0, explain: '-m 是雙唇鼻音尾（必閉唇），-n 是舌尖鼻音尾（舌尖抵齒齦）。' },
      { q: '「台灣」的白話字正確拼寫與標調是？', options: ['Tâi-ôan', 'Tâi-oân', 'Tâi-uân', 'Tái-oân'], answer: 1, explain: 'oan 帶有子音尾 -n，依據正統 POJ 規則調號標在中間的 a 上，因此是 Tâi-oân。' },
      { q: '下列哪個字是「閉口韻（收 -m）」？', options: ['tiān（電）', 'iâm（鹽）', 'chhun（春）', 'goán（阮）'], answer: 1, explain: 'iâm（鹽）以雙唇鼻音 -m 收尾。' },
    ],
  },
  {
    id: 12,
    title: '收 ng 的韻母',
    subtitle: 'ang  eng  ong  iang  iong  oang  ng',
    category: '鼻音韻尾',
    intro: '舌根鼻音韻尾 -ng 讓聲音聽起來宏亮飽滿。本課要特別記住白話字的招牌拼法：**eng**（實際讀音接近 [iəŋ / iŋ]），以及成音節韻化鼻音 **ng**（如黃 n̂g、門 mn̂g）！',
    keyPoints: [
      { no: '必背', title: '白話字的 eng 讀作 [iŋ / iəŋ]！', desc: '這是學習白話字最重要的對應之一：明 bêng、平 pêng、冰 peng、生 seng、成 sêng，白話字一律寫作 eng（而非 ing），唸起來口腔偏前高、似「英」帶輕微過渡音。' },
      { no: '成音節', title: 'ng 可以單獨當韻母（調標在 n 上）！', desc: '像 黃 n̂g、門 mn̂g、長 tn̂g、飯 pn̄g、湯 thng、遠 hn̄g，整個韻母只有 ng，調號要標在字母 n 的上方！' },
    ],
    cards: [
      { poj: 'ang', ipa: '[aŋ]', label: 'a + ng', tip: '嘴巴張大發 a，再將舌根抬起抵軟顎收鼻音。', examples: [
        { poj: 'lâng', hanzi: '人', zh: '人' },
        { poj: 'phang', hanzi: '芳', zh: '香' },
        { poj: 'káng', hanzi: '港', zh: '港口' },
      ]},
      { poj: 'eng', ipa: '[iŋ / iəŋ]', label: 'POJ 特色韻母 eng', tip: '寫成 eng，但舌位高前，近似「英」[iŋ]（略帶極短的 ㄜ 過渡）。', examples: [
        { poj: 'pêng-an', hanzi: '平安', zh: '平安' },
        { poj: 'peng', hanzi: '冰', zh: '冰塊' },
        { poj: 'bêng', hanzi: '明', zh: '明亮' },
        { poj: 'chheng', hanzi: '清', zh: '清澈' },
      ]},
      { poj: 'ong', ipa: '[ɔŋ]', label: 'o + ng（圓唇後鼻音）', tip: '母音接近開口圓唇 o͘ [ɔ]，再收舌根鼻音 -ng。', examples: [
        { poj: 'tong', hanzi: '東', zh: '東方' },
        { poj: 'hông', hanzi: '紅／王', zh: '（文讀）紅／王' },
        { poj: 'hōng', hanzi: '鳳', zh: '鳳凰' },
        { poj: 'kong', hanzi: '公／光', zh: '阿公／光芒' },
      ]},
      { poj: 'iang / iong / oang', ipa: '[iaŋ / iɔŋ / uaŋ]', label: '介音 + ng', tip: '由 i 或 o 快速滑向主母音，再以舌根鼻音 -ng 收尾。', examples: [
        { poj: 'siōng', hanzi: '上', zh: '最／上' },
        { poj: 'tiong', hanzi: '中', zh: '中央' },
        { poj: 'hiông', hanzi: '雄', zh: '英雄／高雄' },
        { poj: 'chhiang', hanzi: '昌（白讀罕用）', zh: '（介音示範）' },
      ].slice(0, 3).concat([{ poj: 'liâng', hanzi: '涼', zh: '涼爽' }])},
      { poj: 'ng (成音節)', ipa: '[ŋ̍]', label: '自成音節的 ng（調標 n）', tip: '沒有任何母音字母，直接用舌根鼻音唱出聲調，調號標在 n 上！', examples: [
        { poj: 'n̂g', hanzi: '黃', zh: '黃色' },
        { poj: 'mn̂g', hanzi: '門', zh: '大門' },
        { poj: 'pn̄g', hanzi: '飯', zh: '米飯' },
        { poj: 'tn̂g', hanzi: '長', zh: '長度長' },
      ]},
    ],
    quiz: [
      { q: '白話字中「冰（peng）」與「平安（pêng-an）」的韻母 eng 實際發音接近哪個音？', options: ['像英文 pen 的 [ɛŋ]', '高前舌位 [iŋ / iəŋ]，接近「英」', '像「翁」[ɔŋ]', '像「安」[an]'], answer: 1, explain: '白話字的 eng 對應實際音值 [iŋ / iəŋ]，是 POJ 最重要的拼寫慣例之一。' },
      { q: '「米飯（第 7 聲）」的成音節鼻音白話字應該怎麼標調？', options: ['pnḡ', 'pn̄g', 'p̄ng', 'pūng'], answer: 1, explain: '韻化輔音 ng 的調號一律標在 n 上方，因此「飯」拼作 pn̄g。' },
      { q: '「高雄」的「雄（第 5 聲）」正確白話字拼法是？', options: ['hiông', 'hîong', 'hióng', 'hûng'], answer: 0, explain: 'iong 的主母音是 o，第 5 聲加揚抑符，拼作 hiông（Ko-hiông）。' },
    ],
  },
  {
    id: 13,
    title: '收 h 的入聲',
    subtitle: 'ah  ih  uh  eh  oh  o͘h  auh  iah  oah  oeh',
    category: '入聲系統',
    intro: '收 -h 的入聲在發音尾端會用聲帶突然關緊來煞車，語音學上稱為「喉塞音 [ʔ]」。它分為第 4 聲（無調號，中短促）與第 8 聲（加直豎 ̍，高短促）。',
    keyPoints: [
      { no: '手感', title: '韻尾 -h 不是吐氣，而是喉嚨「卡住煞車」！', desc: '許多初學者看到尾端的 h 會想吐氣，這是錯的！聲母 h 才吐氣；韻尾 -h 是聲門瞬間緊閉停頓，像被嚇一跳時短促發出「啊！ah」的煞車感。' },
      { no: '變調', title: '收 -h 的入聲在變調時會「脫落」', desc: '預習第 15 課的精髓：收 -h 的字在變調位置時，喉塞音會消失，4(-h) 變成舒聲第 2 聲，8(-h) 變成舒聲第 3 聲！' },
      { no: '標調', title: '注意 oah、oeh 第 8 聲的標調位置', desc: '因為帶有子音尾 -h，調號標在第二個母音上：活 oa̍h、狹 oe̍h！' },
    ],
    cards: [
      { poj: 'ah / ih / uh', ipa: '[aʔ / iʔ / uʔ]', label: '高／低母音 + 喉塞音', tip: '發完母音瞬間把喉嚨關起來停住，不可拖尾音。', examples: [
        { poj: 'ah', hanzi: '鴨', zh: '鴨子（第4聲）' },
        { poj: 'bah', hanzi: '肉', zh: '肉類（第4聲）' },
        { poj: 'tih', hanzi: '滴', zh: '水滴（第4聲）' },
        { poj: 'tuh', hanzi: '揬', zh: '戳／頂撞' },
      ]},
      { poj: 'eh / oh / o͘h', ipa: '[eʔ / oʔ / ɔʔ]', label: '中母音 + 喉塞音', tip: '對比第 4 聲（較低短）與第 8 聲（較高短）的音高差距！', examples: [
        { poj: 'pe̍h', hanzi: '白', zh: '白色（第8聲）' },
        { poj: 'seh', hanzi: '雪', zh: '雪花（第4聲）' },
        { poj: 'o̍h', hanzi: '學', zh: '學習（第8聲）' },
        { poj: 'toh', hanzi: '桌', zh: '桌子（第4聲）' },
      ]},
      { poj: 'iah / ioh / oah / oeh', ipa: '[iaʔ / ioʔ / uaʔ / ueʔ]', label: '複元音 + 喉塞音', tip: '注意 oah / oeh 的第 8 聲直豎標在 a / e：oa̍h（活）、oe̍h（狹）。', examples: [
        { poj: 'ia̍h', hanzi: '頁／亦', zh: '書頁／也' },
        { poj: 'io̍h', hanzi: '藥', zh: '藥物' },
        { poj: 'oa̍h', hanzi: '活', zh: '活著／生活' },
        { poj: 'khoah', hanzi: '闊', zh: '寬闊' },
      ]},
      { poj: 'aⁿh / hm̍h', ipa: '[ãʔ / hm̩ʔ]', label: '鼻化與擬聲入聲', tip: '保持鼻腔共鳴並用喉嚨短促煞車，常見於語氣詞與應答詞。', examples: [
        { poj: 'haⁿh', hanzi: '啥／哈', zh: '疑問語氣詞' },
        { poj: 'hm̍h', hanzi: '哼', zh: '嘆氣／應聲' },
        { poj: 'hⁿh', hanzi: '嗯', zh: '短促應答聲' },
      ]},
    ],
    quiz: [
      { q: '白話字音節尾端的 -h（例如 bah 肉、pe̍h 白）應該如何發音？', options: ['用力向外吐氣', '喉嚨（聲門）瞬間關緊短促停住', '把母音拉得很長', '嘴唇閉起來'], answer: 1, explain: '韻尾 -h 代表喉塞音 [ʔ]，發音時聲門短促閉合煞車，絕不是吐氣。' },
      { q: '「生活」的「活（第 8 聲）」正確白話字寫法是？', options: ['o̍ah', 'oa̍h', 'ua̍h', 'oah'], answer: 1, explain: 'oah 帶有子音尾 -h，第 8 聲直豎標在 a 上，拼作 oa̍h。' },
      { q: '「學習」的「學（o̍h）」與「桌子」的「桌（toh）」聲調分別是？', options: ['o̍h 第 4 聲、toh 第 8 聲', 'o̍h 第 8 聲、toh 第 4 聲', '兩個都是第 4 聲', '兩個都是第 8 聲'], answer: 1, explain: '有上直豎的 o̍h 是第 8 聲陽入（高促），無調號收 -h 的 toh 是第 4 聲陰入（中促）。' },
    ],
  },
  {
    id: 14,
    title: '收 p、t、k 的入聲',
    subtitle: 'ap  ip  op  at  it  ut  oat  ak  ek  ok',
    category: '入聲系統',
    intro: '除了喉塞音 -h，台語還保留了古漢語極為工整的三套塞音入聲尾：-p（雙唇閉合）、-t（舌尖抵齒齦）、-k（舌根抵軟顎），剛好與鼻音韻尾 -m、-n、-ng 一一對應！',
    keyPoints: [
      { no: '工整對應', title: '鼻音尾 vs 入聲尾完美成對！', desc: '雙唇閉合：-m ↔ -p（十 cha̍p）；舌尖抵齒齦：-n ↔ -t（日 ji̍t）；舌根抵軟顎：-ng ↔ -k（北 pak）。發音時只做「阻擋閉合」的動作，**不要把氣噴出來**（無聲除阻）！' },
      { no: 'POJ 特色', title: '白話字的 ek 對應 eng（讀近 [ik̚]）！', desc: '就像 eng 讀近 [iŋ]，白話字把色 sek、德 tek、力 le̍k、竹 tek 寫作 **ek**（而不是 ik）！另外「月」寫作 goa̍t（oat 標在 a 上）。' },
    ],
    cards: [
      { poj: '-p (ap / ip / iap)', ipa: '[ap̚ / ip̚ / iap̚]', label: '雙唇入聲尾（對應 -m）', tip: '結束時上下嘴唇迅速閉緊停住，不爆破吐氣！', examples: [
        { poj: 'cha̍p', hanzi: '十', zh: '數字十（第8聲）' },
        { poj: 'lip', hanzi: '（參考）', zh: '—' },
        { poj: 'ji̍p', hanzi: '入', zh: '進入（第8聲）' },
        { poj: 'ia̍p', hanzi: '葉', zh: '葉子（文讀）' },
      ].filter((_, i) => i !== 1)},
      { poj: '-t (at / it / ut / iat / oat)', ipa: '[at̚ / it̚ / ut̚ / iɛt̚ / uat̚]', label: '舌尖入聲尾（對應 -n）', tip: '結束時舌尖迅速抵住上齒齦停住，嘴微開不吐氣！', examples: [
        { poj: 'it', hanzi: '一', zh: '第一（文讀）' },
        { poj: 'chi̍t', hanzi: '一', zh: '一個（白讀）' },
        { poj: 'ji̍t', hanzi: '日', zh: '太陽／日期' },
        { poj: 'goa̍t', hanzi: '月', zh: '月亮／月份（文讀）' },
      ]},
      { poj: '-k (ak / ok / iok)', ipa: '[ak̚ / ɔk̚ / iɔk̚]', label: '舌根入聲尾（對應 -ng）', tip: '結束時舌根迅速抬高抵住軟顎擋住氣流，不發出「克」的爆音！', examples: [
        { poj: 'pak', hanzi: '北', zh: '北方（第4聲）' },
        { poj: 'ba̍k', hanzi: '目', zh: '眼睛（第8聲）' },
        { poj: 'kok', hanzi: '國', zh: '國家（第4聲）' },
        { poj: 'lo̍k', hanzi: '鹿', zh: '鹿（第8聲）' },
      ]},
      { poj: 'ek', ipa: '[ik̚ / iək̚]', label: 'POJ 特色入聲 ek', tip: '與 eng 相呼應！白話字寫作 ek，實際讀音舌位高前、似短促的 [ik̚]。', examples: [
        { poj: 'sek', hanzi: '色', zh: '顏色' },
        { poj: 'le̍k', hanzi: '力', zh: '力量' },
        { poj: 'tek', hanzi: '竹／德', zh: '竹子／品德' },
        { poj: 'pe̍k', hanzi: '白（文）', zh: '明白（文讀）' },
      ]},
    ],
    quiz: [
      { q: '唸「十（cha̍p）」的入聲尾 -p 時，正確的發音方式是？', options: ['雙唇閉緊後再用力吐出「噗」的音', '雙唇迅速閉合擋住氣流即停住，不爆破吐氣', '舌尖抵住上排牙齒', '拉長母音'], answer: 1, explain: '台語 -p/-t/-k 入聲尾皆為「唯閉塞音（無聲除阻）」，只需迅速阻擋氣流停住即可。' },
      { q: '白話字中「顏色」的「色」與「力量」的「力」怎麼拼？', options: ['sik / li̍k', 'sek / le̍k', 'siek / lie̍k', 'seh / le̍h'], answer: 1, explain: '白話字使用 ek（對應 eng），因此為 sek（色）、le̍k（力）。' },
      { q: '「一（chi̍t）」與「目（ba̍k）」的入聲尾分別對應哪組鼻音尾？', options: ['-t 對應 -n；-k 對應 -ng', '-t 對應 -m；-k 對應 -n', '-t 對應 -ng；-k 對應 -m', '兩者都對應 -h'], answer: 0, explain: '發音部位完全成對：-p/-m（雙唇）、-t/-n（舌尖）、-k/-ng（舌根）。' },
    ],
  },
  {
    id: 15,
    title: '變調',
    subtitle: '5 → 7 → 3 → 2 → 1 → 7',
    category: '進階實戰',
    intro: '變調是台語最迷人的靈魂！在多音節詞彙或句子中，原則上**只有最後一個音節讀本調**，前面的音節都要依「變調循環輪」轉換成新的聲調。學會這張循環圖，你就能把白話字唸得道地自然！',
    keyPoints: [
      { no: '核心輪', title: '舒聲變調大循環：1 → 7 → 3 → 2 → 1，且 5 → 7（偏泉／北部 5 → 3）', desc: '口訣很好記：高平(1)降成中平(7)，中平(7)降成低降(3)，低降(3)反彈成高降(2)，高降(2)拉平回高平(1)！第 5 聲則匯入第 7 聲（台灣通行腔）或第 3 聲（偏泉／北部腔）。' },
      { no: '入聲變', title: '入聲變調分兩派：-p/-t/-k 互變，-h 脫落變舒聲！', desc: '① 收 -p/-t/-k：4 ↔ 8 互換（低促變高促、高促變低促）。② 收 -h：喉塞音脫落，4(-h) → 2（高降）、8(-h) → 3（低降）。' },
      { no: '輕聲', title: '雙連字號 -- 後面讀輕聲，前面保本調！', desc: '看到 -- 時（例如來矣 lâi--ah、講出來 kóng--chhut-lâi），-- 前面那個字要**保持本調不變調**，而 -- 後面的字全部輕輕地讀低平輕聲。' },
      { no: '三疊詞', title: '三疊形容詞（âng-âng-âng 紅紅紅）', desc: '第一字加強讀變調（如陽平 5 常拉高為類似第 5 聲或第 9 聲強調），第二字一般變調，第三字維持本調。' },
    ],
    cards: [
      { poj: '1 → 7 → 3 → 2 → 1', ipa: '舒聲循環', label: '四大舒聲循環變調', tip: '點擊例詞聆聽實際「前字變調＋尾字本調」的真實旋律！', examples: [
        { poj: 'Tâi-oân', hanzi: '台灣', zh: '5(變7) + 5(本)' },
        { poj: 'Tâi-gí', hanzi: '台語', zh: '5(變7) + 2(本)' },
        { poj: 'hó-chia̍h', hanzi: '好食', zh: '2(變1) + 8(本)' },
        { poj: 'kàu-su', hanzi: '教師', zh: '3(變2) + 1(本)' },
      ]},
      { poj: '4(-p/t/k) ↔ 8(-p/t/k)', ipa: '塞音入聲互換', label: 'p / t / k 入聲互變', tip: '中短促(4)與高短促(8)互相對調，韻尾依然緊閉保留。', examples: [
        { poj: 'chi̍t-pah', hanzi: '一百', zh: '8(變4) + 4(本)' },
        { poj: 'kok-ka', hanzi: '國家', zh: '4(變8) + 1(本)' },
        { poj: 'ba̍k-chiu', hanzi: '目睭', zh: '8(變4) + 1(本)' },
        { poj: 'cha̍p-gō͘', hanzi: '十五', zh: '8(變4) + 7(本)' },
      ]},
      { poj: '4(-h)→2 / 8(-h)→3', ipa: '喉塞音脫落', label: '-h 入聲變舒聲', tip: '喉塞音 -h 消失不見！第 4 聲變高降(2)，第 8 聲變低降(3)。', examples: [
        { poj: 'Pe̍h-ōe-jī', hanzi: '白話字', zh: '8(-h→3) + 7(→3) + 7(本)' },
        { poj: 'bah-pau', hanzi: '肉包', zh: '4(-h→2) + 1(本)' },
        { poj: 'o̍h-tông', hanzi: '學堂', zh: '8(-h→3) + 5(本)' },
        { poj: 'toh-téng', hanzi: '桌頂', zh: '4(-h→2) + 2(本)' },
      ]},
      { poj: '詞尾 --輕聲', ipa: '前保本調＋後輕短', label: '雙連字號 -- 輕聲', tip: '白話字用 -- 明確標示輕聲邊界，讀起來絕不混淆！', examples: [
        { poj: 'lâi--ah', hanzi: '來矣', zh: 'lâi 保持第5聲本調' },
        { poj: 'khì--lah', hanzi: '去啦', zh: 'khì 保持第3聲本調' },
        { poj: 'cháu--chhut-lâi', hanzi: '走出來', zh: 'cháu 保第2聲，後全輕讀' },
      ]},
    ],
    quiz: [
      { q: '「好食（hó-chia̍h）」中，第一個字 hó（本調第 2 聲）實際朗讀時會變成第幾聲？', options: ['第 1 聲（高平 55）', '第 3 聲（低降 21）', '第 7 聲（中平 33）', '維持第 2 聲'], answer: 0, explain: '依變調循環 2 → 1，hó 在非詞尾位置會變讀成第 1 聲（ho），因此「好食」聽起來像 ho-chia̍h！' },
      { q: '「白話字（Pe̍h-ōe-jī）」的第一個字 Pe̍h（收 -h 的第 8 聲）變調後會怎麼讀？', options: ['變第 4 聲（peʔ）', '喉塞音脫落，變第 3 聲（pè）', '喉塞音脫落，變第 2 聲（pé）', '變第 1 聲（pe）'], answer: 1, explain: '收 -h 的第 8 聲在變調時喉塞音脫落並轉為第 3 聲低降調（8(-h) → 3）。' },
      { q: '「肉包（bah-pau）」的第一個字 bah（收 -h 第 4 聲）變調後會變第幾聲？', options: ['第 8 聲', '第 2 聲（高降，且 -h 脫落）', '第 7 聲', '第 5 聲'], answer: 1, explain: '收 -h 的第 4 聲變調規則是 4(-h) → 2，且喉塞音脫落，聽起來接近 bá-pau。' },
      { q: '看到雙連字號「lâi--ah（來矣）」，前面的 lâi 要變調嗎？', options: ['要變成第 7 聲', '要變成第 3 聲', '不用變調，維持第 5 聲本調', '變成入聲'], answer: 2, explain: '雙連字號 -- 表示其後為輕聲成分，因此 -- 之前的音節必須維持本調！' },
    ],
  },
];

// 聲母與韻母總表（供「POJ 總表與轉換器」分頁查閱）
const POJ_REFERENCE = {
  initials: [
    { group: '合唇音（雙唇）', items: [
      { poj: 'p', ipa: '[p]', ex: 'pau 包', lesson: 4 },
      { poj: 'ph', ipa: '[pʰ]', ex: 'phê 皮', lesson: 4 },
      { poj: 'm', ipa: '[m]', ex: 'mī 麵', lesson: 4 },
      { poj: 'b', ipa: '[b]', ex: 'bí 米', lesson: 4 },
    ]},
    { group: '舌尖音（齒齦）', items: [
      { poj: 't', ipa: '[t]', ex: 'tê 茶', lesson: 5 },
      { poj: 'th', ipa: '[tʰ]', ex: 'thâu 頭', lesson: 5 },
      { poj: 'n', ipa: '[n]', ex: 'nî 年', lesson: 5 },
      { poj: 'l', ipa: '[l/d]', ex: 'lâng 人', lesson: 5 },
    ]},
    { group: '舌根音（軟顎）', items: [
      { poj: 'k', ipa: '[k]', ex: 'káu 狗', lesson: 6 },
      { poj: 'kh', ipa: '[kʰ]', ex: 'khì 去', lesson: 6 },
      { poj: 'ng', ipa: '[ŋ]', ex: 'ngē 硬', lesson: 6 },
      { poj: 'g', ipa: '[ɡ]', ex: 'góa 我', lesson: 6 },
    ]},
    { group: '舌齒音（遇 i 顎化）', items: [
      { poj: 'ch', ipa: '[ts/tɕ]', ex: 'chúi 水', lesson: 7 },
      { poj: 'chh', ipa: '[tsʰ/tɕʰ]', ex: 'chhài 菜', lesson: 7 },
      { poj: 's', ipa: '[s/ɕ]', ex: 'saⁿ 衫', lesson: 7 },
      { poj: 'j', ipa: '[dz/z]', ex: 'ji̍t 日', lesson: 7 },
    ]},
    { group: '喉音與零聲母', items: [
      { poj: 'h', ipa: '[h]', ex: 'hó 好', lesson: 8 },
      { poj: 'Ø', ipa: '(零聲母)', ex: 'ài 愛', lesson: 8 },
    ]},
  ],
  finals: [
    { group: '單元音', lesson: 3, items: ['a', 'i', 'u', 'e', 'o͘', 'o'] },
    { group: '複元音', lesson: 9, items: ['ai', 'au', 'ia', 'iu', 'io', 'oa', 'oe', 'ui', 'iau', 'oai'] },
    { group: '鼻化元音', lesson: 10, items: ['aⁿ', 'iⁿ', 'eⁿ', 'oⁿ', 'aiⁿ', 'iaⁿ', 'iuⁿ', 'ioⁿ', 'oaⁿ', 'uiⁿ', 'iauⁿ', 'oaiⁿ'] },
    { group: '收 m、n 韻母', lesson: 11, items: ['am', 'im', 'om', 'iam', 'an', 'in', 'un', 'ian', 'oan', 'm'] },
    { group: '收 ng 韻母', lesson: 12, items: ['ang', 'eng', 'ong', 'iang', 'iong', 'oang', 'ng'] },
    { group: '收 h 入聲', lesson: 13, items: ['ah', 'ih', 'uh', 'eh', 'oh', 'o͘h', 'auh', 'iah', 'iuh', 'ioh', 'oah', 'oeh', 'uih'] },
    { group: '收 p/t/k 入聲', lesson: 14, items: ['ap', 'ip', 'op', 'iap', 'at', 'it', 'ut', 'iat', 'oat', 'ak', 'ek', 'ok', 'iak', 'iok'] },
  ],
  tlCompare: [
    { item: '開口圓唇 [ɔ]', tl: 'oo（hóo 虎）', poj: 'o͘（hó͘ 虎）' },
    { item: '舌齒清不送氣', tl: 'ts（tsuí 水）', poj: 'ch（chúi 水）' },
    { item: '舌齒清送氣', tl: 'tsh（tshài 菜）', poj: 'chh（chhài 菜）' },
    { item: 'u 介音複元音', tl: 'ua / ue / uai / uan', poj: 'oa / oe / oai / oan' },
    { item: '高前舌根韻', tl: 'ing / ik（pîng / sik）', poj: 'eng / ek（pêng / sek）' },
    { item: '鼻化標記', tl: 'nn（sann 衫）', poj: 'ⁿ（saⁿ 衫）' },
    { item: 'iu / ui 標調', tl: '標在後一母音（tsuí）', poj: '一律標在 u（chúi）' },
    { item: 'oa / oe 標調', tl: '標在 a / e（guá / uē）', poj: '無尾音標 o（góa / ōe）；有尾音標 a/e（goán / oa̍h）' },
  ],
};
