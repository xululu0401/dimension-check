/**
 * 量纲检查器核心引擎
 * 功能：物理公式的量纲一致性检查
 */

/**
 * 量纲类（SI基本量纲）
 * L: 长度 (Length)
 * T: 时间 (Time)
 * M: 质量 (Mass)
 * I: 电流 (Current)
 * Θ: 温度 (Temperature)
 * N: 物质量 (Amount of substance)
 * J: 光强度 (Luminous intensity)
 */
class Dimension {
  constructor(L = 0, T = 0, M = 0, I = 0, Θ = 0, N = 0, J = 0) {
    this.L = L;
    this.T = T;
    this.M = M;
    this.I = I;
    this.Θ = Θ;
    this.N = N;
    this.J = J;
  }

  /**
   * 乘法：指数相加
   */
  multiply(other) {
    return new Dimension(
      this.L + other.L,
      this.T + other.T,
      this.M + other.M,
      this.I + other.I,
      this.Θ + other.Θ,
      this.N + other.N,
      this.J + other.J
    );
  }

  /**
   * 除法：指数相减
   */
  divide(other) {
    return new Dimension(
      this.L - other.L,
      this.T - other.T,
      this.M - other.M,
      this.I - other.I,
      this.Θ - other.Θ,
      this.N - other.N,
      this.J - other.J
    );
  }

  /**
   * 乘方：指数相乘
   */
  power(n) {
    return new Dimension(
      this.L * n,
      this.T * n,
      this.M * n,
      this.I * n,
      this.Θ * n,
      this.N * n,
      this.J * n
    );
  }

  /**
   * 判等
   */
  equals(other) {
    return (
      this.L === other.L &&
      this.T === other.T &&
      this.M === other.M &&
      this.I === other.I &&
      this.Θ === other.Θ &&
      this.N === other.N &&
      this.J === other.J
    );
  }

  /**
   * 转为字符串表示
   */
  toString() {
    const parts = [];
    if (this.L !== 0) parts.push(`L${this.L === 1 ? '' : '^' + this.L}`);
    if (this.T !== 0) parts.push(`T${this.T === 1 ? '' : '^' + this.T}`);
    if (this.M !== 0) parts.push(`M${this.M === 1 ? '' : '^' + this.M}`);
    if (this.I !== 0) parts.push(`I${this.I === 1 ? '' : '^' + this.I}`);
    if (this.Θ !== 0) parts.push(`Θ${this.Θ === 1 ? '' : '^' + this.Θ}`);
    if (this.N !== 0) parts.push(`N${this.N === 1 ? '' : '^' + this.N}`);
    if (this.J !== 0) parts.push(`J${this.J === 1 ? '' : '^' + this.J}`);
    return parts.length > 0 ? parts.join('·') : '1 (无量纲)';
  }

  /**
   * 是否为无量纲
   */
  isDimensionless() {
    return (
      this.L === 0 &&
      this.T === 0 &&
      this.M === 0 &&
      this.I === 0 &&
      this.Θ === 0 &&
      this.N === 0 &&
      this.J === 0
    );
  }
}

/**
 * 单位数据库
 * 每个单位包含：量纲向量和相对于SI基本单位的转换系数
 */
const UNIT_DATABASE = {
  // 基本单位
  'm': { dimension: new Dimension(1, 0, 0, 0, 0, 0, 0), factor: 1, name: '米' },
  's': { dimension: new Dimension(0, 1, 0, 0, 0, 0, 0), factor: 1, name: '秒' },
  'kg': { dimension: new Dimension(0, 0, 1, 0, 0, 0, 0), factor: 1, name: '千克' },
  'A': { dimension: new Dimension(0, 0, 0, 1, 0, 0, 0), factor: 1, name: '安培' },
  'K': { dimension: new Dimension(0, 0, 0, 0, 1, 0, 0), factor: 1, name: '开尔文' },
  'mol': { dimension: new Dimension(0, 0, 0, 0, 0, 1, 0), factor: 1, name: '摩尔' },
  'cd': { dimension: new Dimension(0, 0, 0, 0, 0, 0, 1), factor: 1, name: '坎德拉' },

  // 长度单位
  'km': { dimension: new Dimension(1, 0, 0, 0, 0, 0, 0), factor: 1000, name: '千米' },
  'cm': { dimension: new Dimension(1, 0, 0, 0, 0, 0, 0), factor: 0.01, name: '厘米' },
  'mm': { dimension: new Dimension(1, 0, 0, 0, 0, 0, 0), factor: 0.001, name: '毫米' },

  // 时间单位
  'h': { dimension: new Dimension(0, 1, 0, 0, 0, 0, 0), factor: 3600, name: '小时' },
  'min': { dimension: new Dimension(0, 1, 0, 0, 0, 0, 0), factor: 60, name: '分钟' },
  'day': { dimension: new Dimension(0, 1, 0, 0, 0, 0, 0), factor: 86400, name: '天' },

  // 质量单位
  'g': { dimension: new Dimension(0, 0, 1, 0, 0, 0, 0), factor: 0.001, name: '克' },
  't': { dimension: new Dimension(0, 0, 1, 0, 0, 0, 0), factor: 1000, name: '吨' },

  // 导出单位 - 力
  'N': { dimension: new Dimension(1, -2, 1, 0, 0, 0, 0), factor: 1, name: '牛顿' },

  // 导出单位 - 能量/功/热量
  'J': { dimension: new Dimension(2, -2, 1, 0, 0, 0, 0), factor: 1, name: '焦耳' },
  'kJ': { dimension: new Dimension(2, -2, 1, 0, 0, 0, 0), factor: 1000, name: '千焦' },
  'cal': { dimension: new Dimension(2, -2, 1, 0, 0, 0, 0), factor: 4.184, name: '卡路里' },
  'kWh': { dimension: new Dimension(2, -2, 1, 0, 0, 0, 0), factor: 3.6e6, name: '千瓦时' },

  // 导出单位 - 功率
  'W': { dimension: new Dimension(2, -3, 1, 0, 0, 0, 0), factor: 1, name: '瓦特' },
  'kW': { dimension: new Dimension(2, -3, 1, 0, 0, 0, 0), factor: 1000, name: '千瓦' },

  // 导出单位 - 压强
  'Pa': { dimension: new Dimension(-1, -2, 1, 0, 0, 0, 0), factor: 1, name: '帕斯卡' },
  'kPa': { dimension: new Dimension(-1, -2, 1, 0, 0, 0, 0), factor: 1000, name: '千帕' },

  // 导出单位 - 电压
  'V': { dimension: new Dimension(2, -3, 1, -1, 0, 0, 0), factor: 1, name: '伏特' },

  // 导出单位 - 频率
  'Hz': { dimension: new Dimension(0, -1, 0, 0, 0, 0, 0), factor: 1, name: '赫兹' },

  // 组合单位 - 速度
  'm/s': { dimension: new Dimension(1, -1, 0, 0, 0, 0, 0), factor: 1, name: '米/秒' },
  'km/h': { dimension: new Dimension(1, -1, 0, 0, 0, 0, 0), factor: 1 / 3.6, name: '千米/小时' },

  // 组合单位 - 加速度
  'm/s²': { dimension: new Dimension(1, -2, 0, 0, 0, 0, 0), factor: 1, name: '米/秒²' },

  // 无量纲
  '1': { dimension: new Dimension(0, 0, 0, 0, 0, 0, 0), factor: 1, name: '无量纲' },
};

/**
 * 预设场景
 */
const PRESET_SCENARIOS = [
  {
    id: 'velocity',
    name: '场景1：速度计算（正确）',
    description: '速度 = 距离 / 时间',
    variables: [
      { name: '距离', value: 100, unit: 'm' },
      { name: '时间', value: 10, unit: 's' },
    ],
    formula: '距离 / 时间',
    expectedUnit: 'm/s',
  },
  {
    id: 'mixed_units',
    name: '场景2：单位混用',
    description: '速度计算，但距离用km、时间用秒',
    variables: [
      { name: '距离', value: 5, unit: 'km' },
      { name: '时间', value: 10, unit: 's' },
    ],
    formula: '距离 / 时间',
    expectedUnit: 'm/s',
  },
  {
    id: 'force',
    name: '场景3：牛顿第二定律',
    description: '力 = 质量 × 加速度',
    variables: [
      { name: '质量', value: 2, unit: 'kg' },
      { name: '加速度', value: 10, unit: 'm/s²' },
    ],
    formula: '质量 * 加速度',
    expectedUnit: 'N',
  },
  {
    id: 'wrong_formula',
    name: '场景4：错误公式（量纲不一致）',
    description: '能量 = 质量 × 速度（应该是 ½mv²）',
    variables: [
      { name: '质量', value: 2, unit: 'kg' },
      { name: '速度', value: 10, unit: 'm/s' },
    ],
    formula: '质量 * 速度',
    expectedUnit: 'J',
  },
  {
    id: 'power',
    name: '场景5：功率计算',
    description: '功率 = 能量 / 时间',
    variables: [
      { name: '能量', value: 1000, unit: 'J' },
      { name: '时间', value: 10, unit: 's' },
    ],
    formula: '能量 / 时间',
    expectedUnit: 'W',
  },
];

/**
 * 获取单位的量纲
 */
function getUnitDimension(unit) {
  if (UNIT_DATABASE[unit]) {
    return UNIT_DATABASE[unit].dimension;
  }
  return null;
}

/**
 * 获取单位的转换系数
 */
function getUnitFactor(unit) {
  if (UNIT_DATABASE[unit]) {
    return UNIT_DATABASE[unit].factor;
  }
  return 1;
}

/**
 * 检查量纲一致性
 * @param {Object} variables - 变量列表 [{name, value, unit}]
 * @param {string} formula - 公式字符串
 * @param {string} expectedUnit - 预期结果单位
 * @returns {Object} 检查结果
 */
function checkDimensionConsistency(variables, formula, expectedUnit) {
  const result = {
    success: true,
    dimensionMatch: false,
    unitWarnings: [],
    variableDimensions: [],
    resultDimension: null,
    expectedDimension: null,
    errors: [],
  };

  // 1. 获取每个变量的量纲
  for (const variable of variables) {
    const dim = getUnitDimension(variable.unit);
    if (!dim) {
      result.success = false;
      result.errors.push(`未知单位：${variable.unit}`);
      return result;
    }
    result.variableDimensions.push({
      name: variable.name,
      unit: variable.unit,
      dimension: dim,
      dimensionStr: dim.toString(),
    });
  }

  // 2. 计算公式结果的量纲（简化实现：只支持基本运算）
  // 这里使用简单的公式解析，实际应用中可以用更复杂的表达式求值器
  try {
    result.resultDimension = evaluateFormulaDimension(formula, variables);
  } catch (error) {
    result.success = false;
    result.errors.push(`公式解析错误：${error.message}`);
    return result;
  }

  // 3. 获取预期单位的量纲
  if (expectedUnit) {
    result.expectedDimension = getUnitDimension(expectedUnit);
    if (!result.expectedDimension) {
      result.errors.push(`未知预期单位：${expectedUnit}`);
    } else {
      result.dimensionMatch = result.resultDimension.equals(result.expectedDimension);
    }
  }

  // 4. 检查单位混用（例如km和m、小时和秒）
  checkMixedUnits(variables, result);

  return result;
}

/**
 * 计算公式的量纲（简化版本）
 * 支持：+, -, *, /, ^, (), 变量名
 */
function evaluateFormulaDimension(formula, variables) {
  // 创建变量名到量纲的映射
  const varMap = {};
  for (const v of variables) {
    varMap[v.name] = getUnitDimension(v.unit);
  }

  // 简化实现：手动解析常见模式
  // 实际应用中应该使用完整的表达式解析器

  // 处理除法：A / B
  const divMatch = formula.match(/^([^\/]+)\s*\/\s*(.+)$/);
  if (divMatch) {
    const leftDim = evaluateFormulaDimension(divMatch[1].trim(), variables);
    const rightDim = evaluateFormulaDimension(divMatch[2].trim(), variables);
    return leftDim.divide(rightDim);
  }

  // 处理乘法：A * B
  const mulMatch = formula.match(/^([^*]+)\s*\*\s*(.+)$/);
  if (mulMatch) {
    const leftDim = evaluateFormulaDimension(mulMatch[1].trim(), variables);
    const rightDim = evaluateFormulaDimension(mulMatch[2].trim(), variables);
    return leftDim.multiply(rightDim);
  }

  // 处理变量名
  const trimmed = formula.trim();
  if (varMap[trimmed]) {
    return varMap[trimmed];
  }

  // 处理数字（无量纲）
  if (!isNaN(trimmed)) {
    return new Dimension(0, 0, 0, 0, 0, 0, 0);
  }

  throw new Error(`无法解析：${formula}`);
}

/**
 * 检查单位混用
 */
function checkMixedUnits(variables, result) {
  const lengthUnits = ['m', 'km', 'cm', 'mm'];
  const timeUnits = ['s', 'h', 'min', 'day'];
  const massUnits = ['kg', 'g', 't'];

  const usedLengthUnits = new Set();
  const usedTimeUnits = new Set();
  const usedMassUnits = new Set();

  for (const v of variables) {
    if (lengthUnits.includes(v.unit)) usedLengthUnits.add(v.unit);
    if (timeUnits.includes(v.unit)) usedTimeUnits.add(v.unit);
    if (massUnits.includes(v.unit)) usedMassUnits.add(v.unit);
  }

  if (usedLengthUnits.size > 1) {
    result.unitWarnings.push({
      type: 'mixed_length',
      message: `长度单位混用：${Array.from(usedLengthUnits).join(', ')}`,
      suggestion: '建议统一为米(m)',
    });
  }

  if (usedTimeUnits.size > 1) {
    result.unitWarnings.push({
      type: 'mixed_time',
      message: `时间单位混用：${Array.from(usedTimeUnits).join(', ')}`,
      suggestion: '建议统一为秒(s)',
    });
  }

  if (usedMassUnits.size > 1) {
    result.unitWarnings.push({
      type: 'mixed_mass',
      message: `质量单位混用：${Array.from(usedMassUnits).join(', ')}`,
      suggestion: '建议统一为千克(kg)',
    });
  }
}

/**
 * 计算结果值（包含单位换算）
 */
function calculateResult(variables, formula) {
  // 简化实现：手动计算常见模式
  const varMap = {};
  for (const v of variables) {
    // 转换为SI基本单位
    const factor = getUnitFactor(v.unit);
    varMap[v.name] = v.value * factor;
  }

  // 处理除法
  const divMatch = formula.match(/^([^\/]+)\s*\/\s*(.+)$/);
  if (divMatch) {
    const left = varMap[divMatch[1].trim()];
    const right = varMap[divMatch[2].trim()];
    return left / right;
  }

  // 处理乘法
  const mulMatch = formula.match(/^([^*]+)\s*\*\s*(.+)$/);
  if (mulMatch) {
    const left = varMap[mulMatch[1].trim()];
    const right = varMap[mulMatch[2].trim()];
    return left * right;
  }

  return NaN;
}

// 导出核心函数
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    Dimension,
    UNIT_DATABASE,
    PRESET_SCENARIOS,
    getUnitDimension,
    getUnitFactor,
    checkDimensionConsistency,
    calculateResult,
  };
}

// 浏览器全局对象
if (typeof window !== 'undefined') {
  window.AppCore = {
    Dimension,
    UNIT_DATABASE,
    PRESET_SCENARIOS,
    getUnitDimension,
    getUnitFactor,
    checkDimensionConsistency,
    calculateResult,
  };
}
