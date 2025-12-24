# 六爻排盘 JavaScript 版本

纯静态 JavaScript 六爻排盘程序。

## 文件说明

- `najialiuyao.js` - 核心排盘库
- `index.html` - 网页版排盘界面

## 使用方法

### 浏览器使用

直接打开 `index.html` 即可使用网页版排盘。

### Node.js 使用

```javascript
const { Najia } = require('./najia.js');

const najia = new Najia(1);
najia.compile({
    params: [2, 2, 4, 1, 4, 3],  // 六次投掷结果
    date: new Date('2024-12-23 12:00')
});
console.log(najia.render());
```

### ES6 模块使用

```javascript
import { Najia } from './najia.js';
```

## 硬币参数说明

背为阳(3)，字为阴(2)：

| 投掷结果 | 数值 | 爻象 | 参数值 |
|---------|------|------|--------|
| 三个背 | 9 | 老阳 ○ | 3 |
| 两背一字 | 8 | 少阴 ▅▅ ▅▅ | 2 |
| 一背两字 | 7 | 少阳 ▅▅▅▅ | 1 |
| 三个字 | 6 | 老阴 × | 4 |

## 注意事项

1. 日干支计算使用简化算法，可能与专业农历库有1-2天偏差
2. 如需精确日干支，建议引入 `lunar-javascript` 等专业农历库
3. 卦象核心计算（卦名、卦宫、世应、六亲、纳甲）与 Python 版本一致

## 功能特性

- ✅ 64卦排盘
- ✅ 世应爻计算
- ✅ 六亲配置
- ✅ 六神配置
- ✅ 纳甲干支
- ✅ 变卦计算
- ✅ 伏神计算
- ✅ 游魂/归魂/六冲/六合判断
- ✅ 旬空计算
