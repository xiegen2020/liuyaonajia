/**
 * 纳甲六爻排盘 JavaScript 版本
 * 基于 najia Python 库移植
 */

// ==================== 常量定义 ====================

// 六神
const SHEN6 = ['青龙', '朱雀', '勾陈', '螣蛇', '白虎', '玄武'];

// 六亲
const QING6 = ['兄弟', '父母', '官鬼', '妻财', '子孙'];

// 五行
const XING5 = ['木', '火', '土', '金', '水'];

// 天干
const GANS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

// 地支
const ZHIS = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 地支五行 (子水、丑土、寅木、卯木、辰土、巳火、午火、未土、申金、酉金、戌土、亥水)
const ZHI5 = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];

// 八宫
const GUAS = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤'];

// 卦五行 (乾金、兑金、离火、震木、巽木、坎水、艮土、坤土)
const GUA5 = [3, 3, 1, 0, 0, 4, 2, 2];

// 八卦爻位
const YAOS = ['111', '110', '101', '100', '011', '010', '001', '000'];

// 纳甲配置 (内卦, 外卦)
const NAJIA = [
    ['甲子寅辰', '壬午申戌'],  // 乾
    ['丁巳卯丑', '丁亥酉未'],  // 兑
    ['己卯丑亥', '己酉未巳'],  // 离
    ['庚子寅辰', '庚午申戌'],  // 震
    ['辛丑亥酉', '辛未巳卯'],  // 巽
    ['戊寅辰午', '戊申戌子'],  // 坎
    ['丙辰午申', '丙戌子寅'],  // 艮
    ['乙未巳卯', '癸丑亥酉'],  // 坤
];

// 64卦名
const GUA64 = {
    '111111': '乾为天', '011111': '天风姤', '001111': '天山遁', '000111': '天地否',
    '000011': '风地观', '000001': '山地剥', '000101': '火地晋', '111101': '火天大有',
    '110110': '兑为泽', '010110': '泽水困', '000110': '泽地萃', '001110': '泽山咸',
    '001010': '水山蹇', '001000': '地山谦', '001100': '雷山小过', '110100': '雷泽归妹',
    '101101': '离为火', '001101': '火山旅', '011101': '火风鼎', '010101': '火水未济',
    '010001': '山水蒙', '010011': '风水涣', '010111': '天水讼', '101111': '天火同人',
    '100100': '震为雷', '000100': '雷地豫', '010100': '雷水解', '011100': '雷风恒',
    '011000': '地风升', '011010': '水风井', '011110': '泽风大过', '100110': '泽雷随',
    '011011': '巽为风', '111011': '风天小畜', '101011': '风火家人', '100011': '风雷益',
    '100111': '天雷无妄', '100101': '火雷噬嗑', '100001': '山雷颐', '011001': '山风蛊',
    '010010': '坎为水', '110010': '水泽节', '100010': '水雷屯', '101010': '水火既济',
    '101110': '泽火革', '101100': '雷火丰', '101000': '地火明夷', '010000': '地水师',
    '001001': '艮为山', '101001': '山火贲', '111001': '山天大畜', '110001': '山泽损',
    '110101': '火泽睽', '110111': '天泽履', '110011': '风泽中孚', '001011': '风山渐',
    '000000': '坤为地', '100000': '地雷复', '110000': '地泽临', '111000': '地天泰',
    '111100': '雷天大壮', '111110': '泽天夬', '111010': '水天需', '000010': '水地比'
};

// 旬空
const KONG = ['子丑', '寅卯', '辰巳', '午未', '申酉', '戌亥'];

// 六冲卦
const CHONG = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤', '大壮', '无妄'];

// 六合卦
const LIUHE = ['否', '困', '旅', '豫', '节', '贲', '复', '泰'];

// 显示符号
const SYMBOL = [
    ['━　━', '━━━━', '━　━', '○→', '×→'],
    ['▅▅  ▅▅', '▅▅▅▅▅▅', '▅▅  ▅▅', '○→', '×→'],
    ['▅▅▅  ▅▅▅', '▅▅▅▅▅▅▅▅', '▅▅▅  ▅▅▅', '○→', '×→']
];


// ==================== 工具函数 ====================

/**
 * 计算旬空
 * @param {string} gz - 日干支，如 "甲子"
 * @returns {string} 旬空，如 "戌亥"
 */
function getXkong(gz) {
    const gan = gz[0];
    const zhi = gz[1];
    let gm = GANS.indexOf(gan);
    let zm = ZHIS.indexOf(zhi);
    
    if (gm === zm || zm < gm) {
        zm += 12;
    }
    const xk = Math.floor((zm - gm) / 2) - 1;
    return KONG[xk];
}

/**
 * 获取六神
 * @param {string} gz - 日干支
 * @returns {string[]} 六神数组（从初爻到上爻）
 */
function getGod6(gz) {
    const gan = gz[0];
    let gm = GANS.indexOf(gan);
    let num = Math.ceil((gm + 1) / 2) - 7;
    
    if (gm === 4) num = -4;
    if (gm === 5) num = -3;
    if (gm > 5) num += 1;
    
    const result = [...SHEN6.slice(num), ...SHEN6.slice(0, num)];
    return result;
}

/**
 * 获取世应爻
 * @param {string} symbol - 卦的二进制码
 * @returns {number[]} [世爻, 应爻, 卦宫位置]
 */
function setShiYao(symbol) {
    const wai = symbol.slice(3);  // 外卦
    const nei = symbol.slice(0, 3);  // 内卦
    
    function shiy(shi, index = null) {
        const ying = shi > 3 ? shi - 3 : shi + 3;
        index = index === null ? shi : index;
        return [shi, ying, index];
    }
    
    // 天同二世天变五
    if (wai[2] === nei[2]) {
        if (wai[1] !== nei[1] && wai[0] !== nei[0]) {
            return shiy(2);
        }
    } else {
        if (wai[1] === nei[1] && wai[0] === nei[0]) {
            return shiy(5);
        }
    }
    
    // 人同游魂人变归
    if (wai[1] === nei[1]) {
        if (wai[0] !== nei[0] && wai[2] !== nei[2]) {
            return shiy(4, 7);  // 游魂
        }
    } else {
        if (wai[0] === nei[0] && wai[2] === nei[2]) {
            return shiy(3, 7);  // 归魂
        }
    }
    
    // 地同四世地变初
    if (wai[0] === nei[0]) {
        if (wai[1] !== nei[1] && wai[2] !== nei[2]) {
            return shiy(4);
        }
    } else {
        if (wai[1] === nei[1] && wai[2] === nei[2]) {
            return shiy(1);
        }
    }
    
    // 本宫六世
    if (wai === nei) {
        return shiy(6);
    }
    
    // 三世异
    return shiy(3);
}

/**
 * 判断游魂归魂
 * @param {string} symbol - 卦码
 * @returns {string} 游魂/归魂/空
 */
function getSoul(symbol) {
    const wai = symbol.slice(3);
    const nei = symbol.slice(0, 3);
    
    if (wai[1] === nei[1]) {
        if (wai[0] !== nei[0] && wai[2] !== nei[2]) {
            return '游魂';
        }
    } else {
        if (wai[0] === nei[0] && wai[2] === nei[2]) {
            return '归魂';
        }
    }
    return '';
}

/**
 * 判断六冲卦
 * @param {string} symbol - 卦码
 * @returns {boolean}
 */
function isAttack(symbol) {
    const wai = symbol.slice(3);
    const nei = symbol.slice(0, 3);
    
    if (wai === nei) return true;
    
    const gua = [nei, wai];
    if (gua.includes('100') && gua.includes('111')) {
        return true;
    }
    return false;
}

/**
 * 判断六合卦
 * @param {string} symbol - 卦码
 * @returns {string|null}
 */
function isUnite(symbol) {
    const name = GUA64[symbol];
    for (const x of LIUHE) {
        if (name && name.includes(x)) {
            return '六合';
        }
    }
    return null;
}

/**
 * 获取卦类型
 * @param {string} symbol - 卦码
 * @returns {string}
 */
function getType(symbol) {
    const soul = getSoul(symbol);
    if (soul) return soul;
    if (isAttack(symbol)) return '六冲';
    const unite = isUnite(symbol);
    if (unite) return unite;
    return '';
}

/**
 * 获取卦宫
 * @param {string} symbol - 卦码
 * @param {number} index - 世爻
 * @returns {number} 卦宫索引
 */
function getPalace(symbol, index) {
    const wai = symbol.slice(3);
    const nei = symbol.slice(0, 3);
    const hun = getSoul(symbol);
    
    // 归魂内卦是本宫
    if (hun === '归魂') {
        return YAOS.indexOf(nei);
    }
    
    // 一二三六外卦宫
    if ([1, 2, 3, 6].includes(index)) {
        return YAOS.indexOf(wai);
    }
    
    // 四五游魂内变更
    if ([4, 5].includes(index) || hun === '游魂') {
        const changed = nei.split('').map(c => c === '1' ? '0' : '1').join('');
        return YAOS.indexOf(changed);
    }
    
    return YAOS.indexOf(wai);
}


/**
 * 获取纳甲干支
 * @param {string} symbol - 卦码
 * @returns {string[]} 六爻纳甲干支数组
 */
function getNajia(symbol) {
    const wai = symbol.slice(3);
    const nei = symbol.slice(0, 3);
    
    const waiIdx = YAOS.indexOf(wai);
    const neiIdx = YAOS.indexOf(nei);
    
    const neiGan = NAJIA[neiIdx][0][0];
    const ngz = [];
    for (let i = 1; i < 4; i++) {
        ngz.push(neiGan + NAJIA[neiIdx][0][i]);
    }
    
    const waiGan = NAJIA[waiIdx][1][0];
    const wgz = [];
    for (let i = 1; i < 4; i++) {
        wgz.push(waiGan + NAJIA[waiIdx][1][i]);
    }
    
    return [...ngz, ...wgz];
}

/**
 * 获取干支五行
 * @param {string} gz - 干支
 * @returns {string} 干支+五行
 */
function getGZ5X(gz) {
    const zhi = gz[1];
    const zm = ZHIS.indexOf(zhi);
    return gz + XING5[ZHI5[zm]];
}

/**
 * 获取六亲
 * @param {string|number} w1 - 卦宫五行
 * @param {string|number} w2 - 爻五行
 * @returns {string} 六亲
 */
function getQin6(w1, w2) {
    if (typeof w1 === 'string') w1 = XING5.indexOf(w1);
    if (typeof w2 === 'string') w2 = XING5.indexOf(w2);
    
    let ws = w1 - w2;
    if (ws < 0) ws += 5;
    return QING6[ws];
}

/**
 * 计算变卦
 * @param {number[]} params - 投掷参数
 * @param {number} gong - 本卦卦宫
 * @returns {object|null} 变卦信息
 */
function getTransform(params, gong) {
    if (!params.includes(3) && !params.includes(4)) {
        return null;
    }
    
    const mark = params.map(v => [1, 4].includes(v) ? '1' : '0').join('');
    const najia = getNajia(mark);
    const gongWx = XING5[GUA5[gong]];
    
    const qin6 = najia.map(gz => {
        const zhiWx = ZHI5[ZHIS.indexOf(gz[1])];
        return getQin6(gongWx, XING5[zhiWx]);
    });
    
    const qinx = najia.map(gz => getGZ5X(gz));
    
    const shiy = setShiYao(mark);
    const bianGong = getPalace(mark, shiy[0]);
    
    return {
        name: GUA64[mark],
        mark: mark,
        qin6: qin6,
        qinx: qinx,
        gong: GUAS[bianGong]
    };
}

/**
 * 计算伏神
 * @param {number} gong - 卦宫索引
 * @param {string[]} qins - 本卦六亲
 * @returns {object|null} 伏神信息
 */
function getHidden(gong, qins) {
    const qinSet = new Set(qins);
    if (qinSet.size >= 5) return null;
    
    const mark = YAOS[gong] + YAOS[gong];
    const najia = getNajia(mark);
    const gongWx = XING5[GUA5[gong]];
    
    const qin6 = najia.map(gz => {
        const zhiWx = ZHI5[ZHIS.indexOf(gz[1])];
        return getQin6(gongWx, XING5[zhiWx]);
    });
    
    const qinx = najia.map(gz => getGZ5X(gz));
    
    // 找出缺失的六亲位置
    const allQins = new Set(qin6);
    const missing = [...allQins].filter(q => !qinSet.has(q));
    const seat = [];
    for (let i = 0; i < 6; i++) {
        if (missing.includes(qin6[i])) {
            seat.push(i);
        }
    }
    
    return {
        name: GUA64[mark],
        mark: mark,
        qin6: qin6,
        qinx: qinx,
        seat: seat
    };
}


// ==================== 农历干支计算 ====================

/**
 * 干支计算工具
 * 使用精确的儒略日算法
 */
const LunarData = {
    
    /**
     * 计算儒略日
     * @param {number} year - 年
     * @param {number} month - 月
     * @param {number} day - 日
     * @returns {number} 儒略日
     */
    getJulianDay: function(year, month, day) {
        if (month <= 2) {
            month += 12;
            year -= 1;
        }
        const a = Math.floor(year / 100);
        const b = 2 - a + Math.floor(a / 4);
        return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + b - 1524.5;
    },
    
    /**
     * 计算日干支
     * @param {Date} date - 日期
     * @returns {string} 日干支
     */
    getDayGZ: function(date) {
        const jd = this.getJulianDay(date.getFullYear(), date.getMonth() + 1, date.getDate());
        // 以甲子日为基准：儒略日 2451911 是 2001年1月1日，该日为辛巳日
        // 辛=7, 巳=5，所以偏移量为 (jd - 2451911 + 7) % 10 和 (jd - 2451911 + 5) % 12
        // 更简单：2000年1月7日是甲子日，儒略日为 2451551
        const baseJD = 2451550; // 2000年1月6日是癸亥日，1月7日是甲子日
        const diff = Math.floor(jd - baseJD);
        const ganIdx = ((diff % 10) + 10) % 10;
        const zhiIdx = ((diff % 12) + 12) % 12;
        return GANS[ganIdx] + ZHIS[zhiIdx];
    },
    
    /**
     * 计算时干支
     * @param {string} dayGan - 日干
     * @param {number} hour - 小时
     * @returns {string} 时干支
     */
    getHourGZ: function(dayGan, hour) {
        // 时辰：23-1子，1-3丑，3-5寅...
        let zhiIdx;
        if (hour === 23) {
            zhiIdx = 0; // 子时
        } else {
            zhiIdx = Math.floor((hour + 1) / 2) % 12;
        }
        
        // 日上起时：甲己还加甲，乙庚丙作初，丙辛从戊起，丁壬庚子居，戊癸何方发，壬子是真途
        const dayGanIdx = GANS.indexOf(dayGan);
        const baseGan = [0, 2, 4, 6, 8][dayGanIdx % 5];
        const ganIdx = (baseGan + zhiIdx) % 10;
        
        return GANS[ganIdx] + ZHIS[zhiIdx];
    },
    
    /**
     * 计算月干支
     * @param {number} year - 年
     * @param {number} month - 月（1-12）
     * @returns {string} 月干支
     */
    getMonthGZ: function(year, month) {
        // 月支固定：正月寅、二月卯...
        // 简化处理：不考虑节气，以公历月份近似
        // 公历12月≈子月，1月≈丑月，2月≈寅月...
        const monthZhiMap = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; // 1月=丑，2月=寅...
        // 调整：公历月份对应的地支
        // 1月->丑(1), 2月->寅(2), ..., 11月->子(0), 12月->丑(1)
        let zhiIdx = (month + 1) % 12;
        if (zhiIdx === 0) zhiIdx = 12;
        zhiIdx = zhiIdx % 12;
        
        // 年上起月：甲己之年丙作首（正月为丙寅）
        const yearGanIdx = (year - 4) % 10;
        const baseGan = [2, 4, 6, 8, 0][yearGanIdx % 5]; // 甲己->丙，乙庚->戊，丙辛->庚，丁壬->壬，戊癸->甲
        // 正月寅(2)，所以月干 = baseGan + (month - 1)
        const ganIdx = (baseGan + month - 1) % 10;
        
        // 地支：正月=寅(2)，二月=卯(3)...
        const monthZhi = (month + 1) % 12;
        
        return GANS[ganIdx] + ZHIS[monthZhi];
    },
    
    /**
     * 计算年干支
     * @param {number} year - 年
     * @returns {string} 年干支
     */
    getYearGZ: function(year) {
        // 以立春为界，简化处理用公历年
        const ganIdx = (year - 4) % 10;
        const zhiIdx = (year - 4) % 12;
        return GANS[ganIdx] + ZHIS[zhiIdx];
    }
};

// ==================== 主类 ====================

class Najia {
    constructor(verbose = 1) {
        this.verbose = Math.min(verbose, 2);
        this.data = null;
    }
    
    /**
     * 编译卦象
     * @param {object} options - 配置选项
     * @param {number[]} options.params - 六次投掷结果 [初爻...上爻]
     * @param {string|Date} options.date - 日期时间
     * @param {string} options.title - 标题
     * @param {string} options.gender - 性别
     * @returns {Najia} this
     */
    compile(options) {
        const { params, date, title = '', gender = '' } = options;
        
        // 解析日期
        const solar = typeof date === 'string' ? new Date(date) : (date || new Date());
        
        // 计算干支
        const dayGZ = LunarData.getDayGZ(solar);
        const hourGZ = LunarData.getHourGZ(dayGZ[0], solar.getHours());
        const monthGZ = LunarData.getMonthGZ(solar.getFullYear(), solar.getMonth() + 1);
        const yearGZ = LunarData.getYearGZ(solar.getFullYear());
        
        const lunar = {
            xkong: getXkong(dayGZ),
            gz: {
                year: yearGZ,
                month: monthGZ,
                day: dayGZ,
                hour: hourGZ
            }
        };
        
        // 卦码
        const mark = params.map(p => p % 2).join('');
        
        // 世应爻
        const shiy = setShiYao(mark);
        
        // 卦宫
        const gong = getPalace(mark, shiy[0]);
        
        // 卦名
        const name = GUA64[mark];
        
        // 纳甲
        const najia = getNajia(mark);
        const gongWx = XING5[GUA5[gong]];
        
        // 六亲
        const qin6 = najia.map(gz => {
            const zhiWx = ZHI5[ZHIS.indexOf(gz[1])];
            return getQin6(gongWx, XING5[zhiWx]);
        });
        
        // 干支五行
        const qinx = najia.map(gz => getGZ5X(gz));
        
        // 六神
        const god6 = getGod6(dayGZ);
        
        // 动爻位置
        const dong = params.map((x, i) => x > 2 ? i : -1).filter(i => i >= 0);
        
        // 伏神
        const hide = getHidden(gong, qin6);
        
        // 变卦
        const bian = getTransform(params, gong);
        
        this.data = {
            params,
            gender,
            title,
            solar: {
                year: solar.getFullYear(),
                month: solar.getMonth() + 1,
                day: solar.getDate(),
                hour: solar.getHours(),
                minute: solar.getMinutes()
            },
            lunar,
            god6,
            dong,
            name,
            mark,
            gong: GUAS[gong],
            shiy,
            qin6,
            qinx,
            bian,
            hide
        };
        
        return this;
    }

    
    /**
     * 渲染排盘结果
     * @returns {string} 排盘文本
     */
    render() {
        const d = this.data;
        const symbal = SYMBOL[this.verbose];
        
        // 世应标记
        const shiyMark = [];
        for (let i = 0; i < 6; i++) {
            if (i === d.shiy[0] - 1) {
                shiyMark.push('世');
            } else if (i === d.shiy[1] - 1) {
                shiyMark.push('应');
            } else {
                shiyMark.push('  ');
            }
        }
        
        // 动爻标记
        const dyao = d.params.map(x => {
            if (x === 3) return '○→';
            if (x === 4) return '×→';
            return '    ';
        });
        
        // 本卦爻象
        const mainMark = d.mark.split('').map(x => symbal[parseInt(x)]);
        
        // 卦类型
        const mainType = getType(d.mark);
        
        // 伏神显示
        const hideQin6 = [];
        const empty6 = '　　　　　　';
        if (d.hide) {
            for (let i = 0; i < 6; i++) {
                if (d.hide.seat.includes(i)) {
                    hideQin6.push(` ${d.hide.qin6[i]}${d.hide.qinx[i]} `);
                } else {
                    hideQin6.push(empty6);
                }
            }
        } else {
            for (let i = 0; i < 6; i++) {
                hideQin6.push('  ');
            }
        }
        
        // 变卦显示
        let bianQin6 = ['', '', '', '', '', ''];
        let bianMark = ['', '', '', '', '', ''];
        let bianType = '';
        let bianGong = '';
        let bianName = '';
        
        if (d.bian && d.bian.name) {
            bianName = d.bian.name;
            bianGong = d.bian.gong;
            bianType = getType(d.bian.mark);
            bianMark = d.bian.mark.split('').map(x => symbal[parseInt(x)]);
            bianQin6 = d.bian.qin6.map((q, i) => {
                if (d.dong.includes(i)) {
                    return `${q}${d.bian.qinx[i]}`;
                }
                return `  ${q}${d.bian.qinx[i]}`;
            });
        }
        
        // 构建输出
        let output = '';
        output += `${d.gender}测：${d.title}\n\n`;
        output += `公历：${d.solar.year}年 ${d.solar.month}月 ${d.solar.day}日 ${d.solar.hour}时 ${d.solar.minute}分\n`;
        output += `干支：${d.lunar.gz.year}年 ${d.lunar.gz.month}月 ${d.lunar.gz.day}日 ${d.lunar.gz.hour}时 （旬空：${d.lunar.xkong})\n\n`;
        
        output += `得「${d.name}」`;
        if (bianName) {
            output += `之「${bianName}」`;
        }
        output += `卦\n\n`;
        
        // 卦宫标题
        const indent = d.hide ? '　　　　　　　　' : '　　　';
        output += `${indent}${d.gong}宫:${d.name}`;
        if (mainType) output += ` (${mainType})`;
        if (bianName) {
            output += `　　${bianGong}宫:${bianName}`;
            if (bianType) output += ` (${bianType})`;
        }
        output += '\n';
        
        // 六爻（从上爻到初爻）
        for (let i = 5; i >= 0; i--) {
            output += `${d.god6[i]}`;
            output += `${hideQin6[i]}`;
            output += `${d.qin6[i]}${d.qinx[i]} `;
            output += `${mainMark[i]} `;
            output += `${shiyMark[i]} `;
            output += `${dyao[i]} `;
            if (bianName) {
                output += `${bianQin6[i]} ${bianMark[i]}`;
            }
            output += '\n';
        }
        
        return output;
    }
    
    /**
     * 获取排盘数据
     * @returns {object} 排盘数据
     */
    getData() {
        return this.data;
    }
}

// ==================== 导出 ====================

// 支持 ES6 模块和 CommonJS
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Najia, GANS, ZHIS, XING5, GUA64, GUAS };
}

// 支持浏览器全局变量
if (typeof window !== 'undefined') {
    window.Najia = Najia;
    window.NajiaConst = { GANS, ZHIS, XING5, GUA64, GUAS, QING6, SHEN6 };
}
