/**
 * 台語白話字（Pe̍h-ōe-jī / POJ）語音與轉換引擎
 * 提供：
 * 1. POJ 音節解析與聲調偵測（1–8 聲）
 * 2. 臺羅（TL）↔ 白話字（POJ）雙向轉換 & 數字調號轉白話字
 * 3. 台語連讀變調計算（支援通行腔 5→7 與偏泉/北部腔 5→3）
 * 4. Web Audio API 五度標調旋律合成（單字聲調與多音節變調旋律）
 */

const POJEngine = (() => {
  // 組合用調號對照（Unicode Combining Diacritical Marks）
  const COMBINING = {
    2: '\u0301', // acute (陰上 á)
    3: '\u0300', // grave (陰去 à)
    5: '\u0302', // circumflex (陽平 â)
    6: '\u030C', // caron (陽上 ǎ，保留符號)
    7: '\u0304', // macron (陽去 ā)
    8: '\u030D', // vertical line above (陽入 a̍)
    9: '\u0306', // breve (第九聲 ă)
  };

  const TONE_MARKS_REGEX = /[\u0301\u0300\u0302\u030C\u0304\u030D\u0306]/g;
  const DOT_RIGHT = '\u0358'; // o͘ 右上點

  // 8 個聲調的詳細資料（五度標調、傳統調名、POJ 調號說明）
  const TONE_INFO = {
    1: { num: 1, name: '陰平', short: '第 1 聲', pitch: '55', contour: [5, 5], desc: '高平調，平穩拉高', mark: '無標號', sample: 'saⁿ', hanzi: '衫', meaning: '衣服' },
    2: { num: 2, name: '陰上', short: '第 2 聲', pitch: '53', contour: [5, 3], desc: '高降調，由高往中降', mark: 'ˊ (銳音符)', sample: 'té', hanzi: '短', meaning: '短' },
    3: { num: 3, name: '陰去', short: '第 3 聲', pitch: '21', contour: [2, 1], desc: '低降調，低沉略降', mark: 'ˋ (重音符)', sample: 'khò͘', hanzi: '褲', meaning: '褲子' },
    4: { num: 4, name: '陰入', short: '第 4 聲', pitch: '32', contour: [3, 2], shortDur: true, desc: '中短促調，收 -p/-t/-k/-h', mark: '無標號 + 入聲尾', sample: 'khoah', hanzi: '闊', meaning: '寬闊' },
    5: { num: 5, name: '陽平', short: '第 5 聲', pitch: '13', contour: [1, 3], desc: '低升調，由低往上揚', mark: 'ˆ (揚抑符)', sample: 'lâng', hanzi: '人', meaning: '人' },
    6: { num: 6, name: '陽上', short: '第 6 聲', pitch: '22', contour: [2, 2], desc: '現代台灣通行腔多併入第 2 聲或第 7 聲', mark: 'ˇ (多併入 2/7)', sample: 'óe', hanzi: '矮', meaning: '多併入第2聲' },
    7: { num: 7, name: '陽去', short: '第 7 聲', pitch: '33', contour: [3, 3], desc: '中平調，平穩中等高度', mark: 'ˉ (長音符)', sample: 'phīⁿ', hanzi: '鼻', meaning: '鼻子' },
    8: { num: 8, name: '陽入', short: '第 8 聲', pitch: '54', contour: [5, 4], shortDur: true, desc: '高短促調，收 -p/-t/-k/-h', mark: '̍ (上直豎)', sample: 'ti̍t', hanzi: '直', meaning: '筆直' },
  };

  /**
   * 偵測單一 POJ 音節的本調（1–8）與入聲尾類型
   */
  function detectTone(syllable) {
    const raw = syllable.trim();
    if (!raw) return { tone: 1, coda: '', clean: '' };

    const nfd = raw.normalize('NFD');
    let tone = null;
    if (nfd.includes('\u0301')) tone = 2;
    else if (nfd.includes('\u0300')) tone = 3;
    else if (nfd.includes('\u0302')) tone = 5;
    else if (nfd.includes('\u030C')) tone = 6;
    else if (nfd.includes('\u0304')) tone = 7;
    else if (nfd.includes('\u030D')) tone = 8;
    else if (nfd.includes('\u0306')) tone = 9;

    // 保留右上點 \u0358，去除聲調符號以判斷韻尾
    const noTone = nfd.replace(TONE_MARKS_REGEX, '').normalize('NFC');
    const lower = noTone.toLowerCase();

    let coda = '';
    if (/[ptkh]$/.test(lower)) {
      coda = lower.slice(-1);
    }

    if (tone === null) {
      tone = coda ? 4 : 1;
    }

    return { tone, coda, clean: noTone };
  }

  /**
   * 依據正統白話字（POJ）規則，把聲調號碼（1-8）標到無調音節上
   */
  function applyPojTone(baseSyllable, toneNum) {
    const t = Number(toneNum);
    if (!t || t === 1 || t === 4) {
      return baseSyllable.normalize('NFC');
    }
    const mark = COMBINING[t];
    if (!mark) return baseSyllable.normalize('NFC');

    // 先拆解出乾淨字元陣列（將 o + \u0358 視為一個母音單位）
    const nfd = baseSyllable.normalize('NFD').replace(TONE_MARKS_REGEX, '');
    const tokens = [];
    for (let i = 0; i < nfd.length; i++) {
      if (nfd[i + 1] === DOT_RIGHT) {
        tokens.push({ ch: nfd[i], dot: true });
        i++;
      } else {
        tokens.push({ ch: nfd[i], dot: false });
      }
    }

    // 找出所有母音位置（含 o͘）
    const vowelIndices = [];
    tokens.forEach((tk, idx) => {
      if (/[aeiouAEIOU]/.test(tk.ch)) {
        vowelIndices.push(idx);
      }
    });

    let targetIdx = -1;

    if (vowelIndices.length === 1) {
      targetIdx = vowelIndices[0];
    } else if (vowelIndices.length >= 2) {
      const seq = vowelIndices.map(i => tokens[i].ch.toLowerCase()).join('');
      const lastVowelIdx = vowelIndices[vowelIndices.length - 1];
      // 判斷母音之後是否有非鼻化子音尾（例如 n, ng, m, p, t, k, h）
      const tailStr = tokens.slice(lastVowelIdx + 1).map(x => x.ch.toLowerCase()).join('');
      const hasConsonantCoda = /[mnptkhg]/.test(tailStr);

      if (seq === 'oa' || seq === 'oe') {
        // 正統 POJ：無子音尾的 oa/oe（含 oaⁿ/oeⁿ）標在 o；有子音尾（oah/oeh/oan/oat/oang/oak）標在 a/e
        targetIdx = hasConsonantCoda ? vowelIndices[1] : vowelIndices[0];
      } else if (seq === 'iu' || seq === 'ui') {
        // 正統 POJ：iu / ui 永遠標在 u 上
        const uPos = vowelIndices.find(i => tokens[i].ch.toLowerCase() === 'u');
        targetIdx = uPos !== undefined ? uPos : vowelIndices[1];
      } else {
        // 其餘複元音依優先序：a > o > e > u > i
        const priority = ['a', 'o', 'e', 'u', 'i'];
        for (const p of priority) {
          const found = vowelIndices.find(i => tokens[i].ch.toLowerCase() === p);
          if (found !== undefined) {
            targetIdx = found;
            break;
          }
        }
      }
    } else {
      // 鼻音成音節：ng 優先（避免 mn̂g、nńg 誤標到前面的聲母 m 或第一個 n），其次為 m
      let ngIdx = -1;
      for (let i = tokens.length - 2; i >= 0; i--) {
        if (tokens[i].ch.toLowerCase() === 'n' && tokens[i + 1].ch.toLowerCase() === 'g') {
          ngIdx = i;
          break;
        }
      }
      if (ngIdx !== -1) {
        targetIdx = ngIdx;
      } else {
        const mIdx = tokens.findIndex(tk => tk.ch.toLowerCase() === 'm');
        const nIdx = tokens.findIndex(tk => tk.ch.toLowerCase() === 'n');
        if (mIdx !== -1) targetIdx = mIdx;
        else if (nIdx !== -1) targetIdx = nIdx;
      }
    }

    if (targetIdx === -1) return baseSyllable.normalize('NFC');

    // 組合回字串（若有右點，調號先於右點組合以獲得最佳字型渲染）
    const out = tokens.map((tk, idx) => {
      if (idx === targetIdx) {
        return tk.dot ? tk.ch + mark + DOT_RIGHT : tk.ch + mark;
      }
      return tk.dot ? tk.ch + DOT_RIGHT : tk.ch;
    }).join('');

    return out.normalize('NFC');
  }

  /**
   * 數字調號白話字轉調號（例如：goa2 ai3 Tai5-gi2 -> góa ài Tâi-gí）
   * 支援 oo -> o͘, nn/N -> ⁿ
   */
  function numericToPoj(text) {
    return text.replace(/([A-Za-z\u0358ⁿ]+)([1-9])?/g, (match, word, num) => {
      if (!num) {
        // 仍可轉換單純的 oo 與字尾 nn/N
        return convertAsciiPojShortcuts(word);
      }
      const clean = convertAsciiPojShortcuts(word);
      return applyPojTone(clean, num);
    });
  }

  function convertAsciiPojShortcuts(syl) {
    let s = syl;
    // oo -> o͘（保留大小寫）
    s = s.replace(/OO/g, 'O' + DOT_RIGHT).replace(/Oo/g, 'O' + DOT_RIGHT).replace(/oo/g, 'o' + DOT_RIGHT);
    // 尾端 nn 或 N -> ⁿ（排除雙字母如 inn -> iⁿ, sann -> saⁿ）
    s = s.replace(/([aeiouAEIOU\u0358])nn([hH]?)$/, '$1ⁿ$2');
    s = s.replace(/([aeiouAEIOU\u0358])N([hH]?)$/, '$1ⁿ$2');
    return s;
  }

  /**
   * 臺羅（TL）轉正統白話字（POJ）
   * 處理：ts->ch, tsh->chh, oo->o͘, ua->oa, ue->oe, uai->oai, uan->oan, uat->oat, uang->oang,
   * ing->eng, ik->ek, nn->ⁿ, 以及重新套用正統 POJ 標調位置（如 tsuí -> chúi, guá -> góa）
   */
  function tlToPoj(input) {
    // 逐音節處理，保留連字號與標點
    return input.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF\u0300-\u036Fⁿ]+[1-9]?/g, (token) => {
      // 若帶數字調號
      const numMatch = token.match(/^(.+?)([1-9])$/);
      let syl = numMatch ? numMatch[1] : token;
      let tone = numMatch ? Number(numMatch[2]) : null;

      // 先將 TL 調號解析出來
      const info = detectTone(syl);
      if (tone === null) tone = info.tone;
      let base = info.clean;

      // 記住是否首字母大寫或全大寫
      const isAllUpper = base.length > 1 && base === base.toUpperCase() && /[A-Z]/.test(base);
      const isCap = !isAllUpper && /^[A-Z]/.test(base);

      let low = base.toLowerCase();

      // 1. 聲母：tsh -> chh, ts -> ch
      if (low.startsWith('tsh')) low = 'chh' + low.slice(3);
      else if (low.startsWith('ts')) low = 'ch' + low.slice(2);

      // 2. oo -> o͘
      low = low.replace(/oo/g, 'o' + DOT_RIGHT);

      // 3. 鼻化 nn -> ⁿ（僅在母音後且在韻尾或 h 前）
      low = low.replace(/([aeiou\u0358])nn(h?)$/, '$1ⁿ$2');

      // 4. ua / ue -> oa / oe（包含 uah, uan, uat, uai, uang, ueh, uaⁿ 等）
      low = low.replace(/ua/g, 'oa').replace(/ue/g, 'oe');

      // 5. ing -> eng, ik -> ek（僅在單獨韻母，排除 iang/iong 等，這裡剛好 ing/ik 不會撞到）
      low = low.replace(/(^|[^aeiou\u0358])ing$/, '$1eng');
      low = low.replace(/(^|[^aeiou\u0358])ik$/, '$1ek');

      // 6. 還原大小寫
      if (isAllUpper) {
        low = low.replace(/[a-z]/g, c => c.toUpperCase());
      } else if (isCap) {
        low = low.charAt(0).toUpperCase() + low.slice(1);
      }

      // 7. 依正統 POJ 標調規則重新加上調號
      return applyPojTone(low, tone);
    });
  }

  /**
   * 白話字（POJ）轉臺羅（TL）
   */
  function pojToTl(input) {
    return input.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF\u0300-\u036Fⁿ]+/g, (token) => {
      const info = detectTone(token);
      const tone = info.tone;
      let base = info.clean;

      const isAllUpper = base.length > 1 && base === base.toUpperCase() && /[A-Z]/.test(base);
      const isCap = !isAllUpper && /^[A-Z]/.test(base);

      let low = base.toLowerCase();

      // 1. chh -> tsh, ch -> ts
      if (low.startsWith('chh')) low = 'tsh' + low.slice(3);
      else if (low.startsWith('ch')) low = 'ts' + low.slice(2);

      // 2. o͘ -> oo
      low = low.replace(new RegExp('o' + DOT_RIGHT, 'g'), 'oo');

      // 3. ⁿ -> nn
      low = low.replace(/ⁿ/g, 'nn');

      // 4. oa -> ua, oe -> ue
      low = low.replace(/oa/g, 'ua').replace(/oe/g, 'ue');

      // 5. eng -> ing, ek -> ik
      low = low.replace(/(^|[^aeiou])eng$/, '$1ing');
      low = low.replace(/(^|[^aeiou])ek$/, '$1ik');

      if (isAllUpper) {
        low = low.replace(/[a-z]/g, c => c.toUpperCase());
      } else if (isCap) {
        low = low.charAt(0).toUpperCase() + low.slice(1);
      }

      return applyTlTone(low, tone);
    });
  }

  /**
   * 臺羅（TL）標調規則：a > oo > e > o > i/u（iu/ui 標在後一母音）
   */
  function applyTlTone(baseSyllable, toneNum) {
    const t = Number(toneNum);
    if (!t || t === 1 || t === 4) return baseSyllable.normalize('NFC');
    const mark = COMBINING[t];
    if (!mark) return baseSyllable.normalize('NFC');

    const chars = Array.from(baseSyllable);
    const vowelIdx = [];
    chars.forEach((c, i) => {
      if (/[aeiouAEIOU]/.test(c)) vowelIdx.push(i);
    });

    let target = -1;
    if (vowelIdx.length === 1) {
      target = vowelIdx[0];
    } else if (vowelIdx.length >= 2) {
      const seq = vowelIdx.map(i => chars[i].toLowerCase()).join('');
      if (seq === 'oo') {
        target = vowelIdx[0];
      } else if (seq === 'iu' || seq === 'ui') {
        target = vowelIdx[1];
      } else {
        for (const p of ['a', 'e', 'o', 'u', 'i']) {
          const idx = vowelIdx.find(i => chars[i].toLowerCase() === p);
          if (idx !== undefined) { target = idx; break; }
        }
      }
    } else {
      const lowStr = baseSyllable.toLowerCase();
      const ngIdx = lowStr.lastIndexOf('ng');
      if (ngIdx !== -1) {
        target = ngIdx;
      } else {
        const mIdx = chars.findIndex(c => c.toLowerCase() === 'm');
        const nIdx = chars.findIndex(c => c.toLowerCase() === 'n');
        target = mIdx !== -1 ? mIdx : nIdx;
      }
    }

    if (target === -1) return baseSyllable.normalize('NFC');
    chars[target] = chars[target] + mark;
    return chars.join('').normalize('NFC');
  }

  /**
   * 計算單一音節的變調結果
   * dialect: 'south' (通行/南部 5->7) | 'north' (偏泉/北部 5->3)
   */
  function getSandhiTone(tone, coda, dialect = 'south') {
    if (tone === 1) return { tone: 7, rule: '1 → 7（高平變中平）', dropH: false };
    if (tone === 7) return { tone: 3, rule: '7 → 3（中平變低降）', dropH: false };
    if (tone === 3) return { tone: 2, rule: '3 → 2（低降變高降）', dropH: false };
    if (tone === 2) return { tone: 1, rule: '2 → 1（高降變高平）', dropH: false };
    if (tone === 5) {
      return dialect === 'north'
        ? { tone: 3, rule: '5 → 3（偏泉／北部腔）', dropH: false }
        : { tone: 7, rule: '5 → 7（通行／南部腔）', dropH: false };
    }
    if (tone === 6) return { tone: 7, rule: '6 → 7（陽上併入）', dropH: false };
    if (tone === 4) {
      if (coda === 'h') return { tone: 2, rule: '4(-h) → 2（喉塞音脫落，變高降）', dropH: true };
      return { tone: 8, rule: `4(-${coda}) → 8（中促變高促）`, dropH: false };
    }
    if (tone === 8) {
      if (coda === 'h') return { tone: 3, rule: '8(-h) → 3（喉塞音脫落，變低降）', dropH: true };
      return { tone: 4, rule: `8(-${coda}) → 4（高促變中促）`, dropH: false };
    }
    return { tone, rule: '維持本調', dropH: false };
  }

  /**
   * 解析完整白話字詞組的逐音節本調與變調
   * 支援 `--` 輕聲標記（`--` 前一字維持本調，`--` 後的音節讀低輕聲 3）
   */
  function analyzeSandhi(phrase, dialect = 'south') {
    const trimmed = phrase.trim();
    if (!trimmed) return [];

    // 先以空白切成詞群，詞群內再依 -- 與 - 拆解
    const words = trimmed.split(/\s+/);
    const result = [];

    words.forEach((word, wIdx) => {
      const neutralParts = word.split('--');
      const mainPart = neutralParts[0];
      const neutralTail = neutralParts.slice(1).join('-');

      const mainSyllables = mainPart.split('-').filter(Boolean);
      mainSyllables.forEach((syl, idx) => {
        const info = detectTone(syl);
        const isLastMain = idx === mainSyllables.length - 1;
        // 句中非末詞或詞內非末字需要變調；簡化教學模式：每一連字詞群的最後一字讀本調，其餘讀變調
        if (isLastMain) {
          result.push({
            syllable: syl,
            baseTone: info.tone,
            spokenTone: info.tone,
            coda: info.coda,
            isSandhi: false,
            isNeutral: false,
            rule: '詞尾維持本調',
            spokenForm: syl,
            wordBreakAfter: idx === mainSyllables.length - 1 && !neutralTail && wIdx < words.length - 1,
          });
        } else {
          const s = getSandhiTone(info.tone, info.coda, dialect);
          let spokenBase = info.clean;
          if (s.dropH && spokenBase.toLowerCase().endsWith('h')) {
            spokenBase = spokenBase.slice(0, -1);
          }
          result.push({
            syllable: syl,
            baseTone: info.tone,
            spokenTone: s.tone,
            coda: info.coda,
            isSandhi: true,
            isNeutral: false,
            rule: s.rule,
            spokenForm: applyPojTone(spokenBase, s.tone),
            wordBreakAfter: false,
          });
        }
      });

      if (neutralTail) {
        const nSyls = neutralTail.split('-').filter(Boolean);
        nSyls.forEach((syl, idx) => {
          const info = detectTone(syl);
          result.push({
            syllable: '--' + syl,
            baseTone: info.tone,
            spokenTone: 3,
            coda: info.coda,
            isSandhi: false,
            isNeutral: true,
            rule: '雙連字號輕聲（讀低平輕短）',
            spokenForm: syl,
            wordBreakAfter: idx === nSyls.length - 1 && wIdx < words.length - 1,
          });
        });
      }
    });

    return result;
  }

  /**
   * Web Audio API 聲調旋律合成器
   * 將五度標調 (1..5) 對應至自然人聲基頻區間（約 165Hz–285Hz），並以柔和複合泛音播放
   */
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // 五度音高對應頻率（Hz），採用自然舒適的中低音域
  const LEVEL_HZ = {
    1: 165,
    2: 192,
    3: 222,
    4: 256,
    5: 294,
  };

  function scheduleToneNote(ctx, toneNum, startTime, isNeutral = false) {
    const info = TONE_INFO[toneNum] || TONE_INFO[1];
    const dur = isNeutral ? 0.16 : info.shortDur ? 0.14 : 0.34;
    const [startLvl, endLvl] = isNeutral ? [2, 1] : info.contour;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc2.type = 'sine';

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, startTime);

    const f1 = LEVEL_HZ[startLvl] || 222;
    const f2 = LEVEL_HZ[endLvl] || 222;

    osc1.frequency.setValueAtTime(f1, startTime);
    osc2.frequency.setValueAtTime(f1 * 2, startTime);

    if (toneNum === 5 && !isNeutral) {
      // 陽平 13 先略沉再上揚
      osc1.frequency.linearRampToValueAtTime(LEVEL_HZ[1] * 0.96, startTime + dur * 0.32);
      osc1.frequency.exponentialRampToValueAtTime(f2, startTime + dur);
      osc2.frequency.linearRampToValueAtTime(LEVEL_HZ[1] * 1.92, startTime + dur * 0.32);
      osc2.frequency.exponentialRampToValueAtTime(f2 * 2, startTime + dur);
    } else {
      osc1.frequency.exponentialRampToValueAtTime(f2, startTime + dur);
      osc2.frequency.exponentialRampToValueAtTime(f2 * 2, startTime + dur);
    }

    const peak = isNeutral ? 0.12 : 0.22;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.025);
    gain.gain.setValueAtTime(peak * 0.9, startTime + dur - 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + (info.shortDur ? 0.015 : 0.05));

    const subGain = ctx.createGain();
    subGain.gain.value = 0.28;

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + dur + 0.07);
    osc2.stop(startTime + dur + 0.07);

    return dur + (info.shortDur ? 0.09 : 0.1);
  }

  function playTone(toneNum) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    scheduleToneNote(ctx, toneNum, ctx.currentTime + 0.02);
  }

  function playPhraseMelody(phrase, dialect = 'south', onStep = null) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const steps = analyzeSandhi(phrase, dialect);
    let t = ctx.currentTime + 0.03;

    steps.forEach((step, idx) => {
      const delayMs = Math.max(0, (t - ctx.currentTime) * 1000);
      if (onStep) {
        setTimeout(() => onStep(idx, step), delayMs);
      }
      const adv = scheduleToneNote(ctx, step.spokenTone, t, step.isNeutral);
      t += adv + (step.wordBreakAfter ? 0.14 : 0.02);
    });

    if (onStep) {
      setTimeout(() => onStep(-1, null), Math.max(0, (t - ctx.currentTime) * 1000));
    }
  }

  /**
   * 教育部《臺灣台語常用詞辭典》真人語音查詢與播放
   * 音檔即時連結自 https://sutian.moe.edu.tw/media/senn/mp3/imtong/subak/<folder>/<id>.mp3
   */
  let currentAudio = null;
  let seqToken = 0;
  let moeIndexLower = null;

  function ensureMoeIndex() {
    if (moeIndexLower) return moeIndexLower;
    moeIndexLower = {};
    if (typeof MOE_AUDIO_MAP !== 'undefined') {
      Object.keys(MOE_AUDIO_MAP).forEach(k => {
        moeIndexLower[k.normalize('NFC').toLowerCase()] = MOE_AUDIO_MAP[k];
      });
    }
    return moeIndexLower;
  }

  function getMoeId(pojWord) {
    if (!pojWord) return null;
    const norm = pojWord.trim().normalize('NFC').replace(/^[.,!?;:「」『』()（）]+|[.,!?;:「」『』()（）]+$/g, '');
    if (!norm) return null;
    if (typeof MOE_AUDIO_MAP !== 'undefined' && MOE_AUDIO_MAP[norm]) {
      return MOE_AUDIO_MAP[norm];
    }
    const idx = ensureMoeIndex();
    return idx[norm.toLowerCase()] || null;
  }

  function getMoeAudioUrl(pojWord) {
    const id = getMoeId(pojWord);
    if (!id) return null;
    if (typeof MOE_AUDIO_CUSTOM_PATHS !== 'undefined' && MOE_AUDIO_CUSTOM_PATHS[id]) {
      return `https://sutian.moe.edu.tw/media/senn/mp3/imtong/${MOE_AUDIO_CUSTOM_PATHS[id]}`;
    }
    const folder = Math.floor(id / 1000);
    return `https://sutian.moe.edu.tw/media/senn/mp3/imtong/subak/${folder}/${id}.mp3`;
  }

  function getMoeEntryUrl(pojWord) {
    const id = getMoeId(pojWord);
    if (id) {
      return `https://sutian.moe.edu.tw/zh-hant/su/${id}/`;
    }
    const tl = pojToTl(pojWord || '').trim();
    return `https://sutian.moe.edu.tw/zh-hant/tshiau/?lui=tai_su&tsha=${encodeURIComponent(tl)}`;
  }

  function stopMoeAudio() {
    seqToken++;
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      currentAudio = null;
    }
  }

  function playSingleAudioUrl(url, myToken) {
    return new Promise((resolve) => {
      if (myToken !== seqToken || !url) {
        resolve(false);
        return;
      }
      const audio = new Audio(url);
      audio.preload = 'auto';
      currentAudio = audio;
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        if (currentAudio === audio) currentAudio = null;
        resolve(ok);
      };
      audio.addEventListener('ended', () => finish(true));
      audio.addEventListener('error', () => finish(false));
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => finish(false));
      }
    });
  }

  /**
   * 播放教育部辭典真人錄音；若無對應音檔或播放失敗則回傳 false（可自動改播聲調旋律）
   */
  function playMoeAudio(pojWord, { onStart, onEnd, onFallback } = {}) {
    const url = getMoeAudioUrl(pojWord);
    if (!url) {
      if (onFallback) onFallback();
      return false;
    }
    stopMoeAudio();
    const myToken = seqToken;
    if (onStart) onStart(url);
    playSingleAudioUrl(url, myToken).then((ok) => {
      if (myToken !== seqToken) return;
      if (onEnd) onEnd();
      if (!ok && onFallback) onFallback();
    });
    return true;
  }

  /**
   * 依序連播多個白話字詞條的教育部真人錄音
   */
  async function playVoiceSequence(words, { onStep, onDone, gapMs = 260 } = {}) {
    stopMoeAudio();
    const myToken = seqToken;
    for (let i = 0; i < words.length; i++) {
      if (myToken !== seqToken) return;
      const w = words[i];
      if (onStep) onStep(i, w);
      const url = getMoeAudioUrl(w);
      if (url) {
        await playSingleAudioUrl(url, myToken);
      } else {
        const info = detectTone(w);
        playTone(info.tone);
        await new Promise(r => setTimeout(r, 380));
      }
      if (myToken !== seqToken) return;
      if (i < words.length - 1 && gapMs > 0) {
        await new Promise(r => setTimeout(r, gapMs));
      }
    }
    if (myToken === seqToken && onDone) onDone();
  }

  /**
   * 朗讀任意白話字詞彙或句子：
   * 1. 若整詞在教育部辭典對照表中，直接播放整詞原音
   * 2. 否則拆解詞群與變調後實際音節，逐詞／逐音節從 1,800+ 真人語音庫串流朗讀
   */
  async function speakPojText(phrase, dialect = 'south', { onStep, onDone } = {}) {
    const clean = (phrase || '').trim();
    if (!clean) return;

    const wholeUrl = getMoeAudioUrl(clean);
    if (wholeUrl) {
      stopMoeAudio();
      const myToken = seqToken;
      if (onStep) onStep(0, clean);
      await playSingleAudioUrl(wholeUrl, myToken);
      if (myToken === seqToken && onDone) onDone();
      return;
    }

    const steps = analyzeSandhi(clean, dialect);
    if (steps.length === 0) return;

    stopMoeAudio();
    const myToken = seqToken;

    for (let i = 0; i < steps.length; i++) {
      if (myToken !== seqToken) return;
      const st = steps[i];
      if (onStep) onStep(i, st);
      const cleanRaw = st.syllable.replace(/^--/, '');
      // 依序嘗試：變調後實際讀音 -> 本調原音 -> 該音節第1/4聲近似
      const url = getMoeAudioUrl(st.spokenForm) || getMoeAudioUrl(cleanRaw);
      if (url) {
        await playSingleAudioUrl(url, myToken);
      } else {
        playTone(st.spokenTone);
        await new Promise(r => setTimeout(r, 320));
      }
      if (myToken !== seqToken) return;
      if (i < steps.length - 1) {
        await new Promise(r => setTimeout(r, st.wordBreakAfter ? 200 : 40));
      }
    }
    if (myToken === seqToken && onDone) onDone();
  }

  /**
   * 為韻母速查表的任一韻母找出一個對應的教育部真人示範音節
   */
  function findDemoForFinal(finalStr) {
    const f = (finalStr || '').trim().toLowerCase();
    if (!f) return null;
    const isEntering = /[ptkh]$/.test(f);
    const tones = isEntering ? [4, 8] : [1, 5, 2, 3, 7];
    // 先找零聲母
    for (const t of tones) {
      const cand = applyPojTone(f, t);
      if (getMoeId(cand)) return cand;
    }
    // 再配常見清聲母
    const initials = ['k', 'p', 't', 's', 'ch', 'h', 'l', 'b', 'm', 'chh', 'kh', 'th', 'ph'];
    for (const ini of initials) {
      for (const t of tones) {
        const cand = applyPojTone(ini + f, t);
        if (getMoeId(cand)) return cand;
      }
    }
    return null;
  }

  /**
   * 產生 ChhoeTaigi（找台語）白話字辭典外部查詢連結，方便學習者看多本白話字辭典釋義
   */
  function getDictionaryUrl(pojWord) {
    const clean = pojWord.replace(/--/g, '-').trim();
    return `https://chhoe.taigi.info/search?method=basic&searchMethod=equals&spellingMethod=PojUnicode&spelling=${encodeURIComponent(clean)}`;
  }

  return {
    TONE_INFO,
    detectTone,
    applyPojTone,
    numericToPoj,
    tlToPoj,
    pojToTl,
    getSandhiTone,
    analyzeSandhi,
    playTone,
    playPhraseMelody,
    getMoeId,
    getMoeAudioUrl,
    getMoeEntryUrl,
    playMoeAudio,
    playVoiceSequence,
    speakPojText,
    findDemoForFinal,
    stopMoeAudio,
    getDictionaryUrl,
  };
})();
