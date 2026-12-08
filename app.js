/**
 * DCA Compound Calculator - Application Logic
 * Supports Multi-Language (Thai, English, Chinese)
 */

// --- Localization Dictionary ---
const i18n = {
  th: {
    docTitle: "DCA Compound Calculator - โปรแกรมคำนวณ DCA ดอกเบี้ยทบต้น",
    appSubtitle: "คำนวณการออมและลงทุนแบบถัวเฉลี่ยต้นทุน พร้อมรายงานรายเดือนทบต้น",
    panelTitle: "กำหนดเงื่อนไขการลงทุน",
    resetBtn: "รีเซ็ตค่า",
    presetLabel: "ตัวเลือกพอร์ตยอดนิยม (Presets)",
    presetSp500: "🇺🇸 S&P 500 / หุ้นโลก",
    presetGrowth: "📈 พอร์ตหุ้นเติบโต",
    presetDividend: "💰 กองทุนปันผล / ผสม",
    presetBond: "🛡️ ตราสารหนี้ / พันธบัตร",
    ratePerYear: "% ต่อปี",
    
    initialDepositLabel: "เงินลงทุนเริ่มต้น (ก้อนแรก)",
    monthlyDepositLabel: "เงินลงทุน DCA รายเดือน",
    annualReturnLabel: "ผลตอบแทนคาดหวังต่อปี",
    investmentYearsLabel: "ระยะเวลาการลงทุน",
    timingLabel: "ช่วงเวลาใส่เงินลงทุนในแต่ละเดือน",
    timingBeginning: "ต้นเดือน (เงินเดือนออก)",
    timingEnd: "ปลายเดือน",
    timingHelper: "* การลงทุนต้นเดือนจะได้รับดอกเบี้ยทบต้นของงวดนั้นทันที",

    advancedTitle: "ตัวเลือกขั้นสูง (Step-up & เป้าหมาย)",
    stepUpLabel: "Step-up DCA (เพิ่มเงินลงทุนทุกปี)",
    stepUpRateLabel: "อัตราเพิ่มเงินลงทุนต่อปี",
    stepUpHelper: "เช่น เมื่อเงินเดือนขึ้น ปรับเงินออมเพิ่มขึ้นทุก 12 เดือน",
    goalLabel: "เป้าหมายทางการเงิน (Target Goal)",
    goalHelper: "ระบบจะคำนวณและแจ้งว่าคุณจะบรรลุเป้าหมายในเดือนที่เท่าไหร่",
    inflationLabel: "ปรับตามอัตราเงินเฟ้อ (Real Value)",
    inflationHelper: "เพื่อดูอำนาจซื้อที่แท้จริงในอนาคต (มูลค่าคิดย้อนหลังเงินเฟ้อ)",

    percentPerYearSuffix: "% / ปี",
    yearsSuffix: "ปี",
    yrUnit: "ปี",
    currencyPrefix: "฿",
    bahtUnit: "บาท",
    bahtPerMonth: "บาท/ด.",
    yearsAndMonths: (y, m) => `${y} ปี (${m} เดือน)`,

    kpiTotalValueTitle: "มูลค่าพอร์ตสุทธิ (พอร์ตสุดท้าย)",
    kpiBadgeAtMaturity: "เมื่อครบกำหนด",
    kpiRealValueLabel: "มูลค่าแท้จริงหลังหักเงินเฟ้อ:",
    kpiTotalReturnLabel: "ผลตอบแทนรวมทั้งหมด:",
    kpiPrincipalTitle: "เงินต้นรวมที่ลงทุน (Principal)",
    kpiPortfolioShareLabel: "สัดส่วนในพอร์ต:",
    kpiProfitTitle: "กำไรจากผลตอบแทนทบต้น",
    kpiGrowthShareLabel: "เงินงอกเงย:",
    kpiAdvantageTitle: "เทียบกับเก็บเงินสดธรรมดา",
    kpiMultiplierLabel: "DCA ทบต้นเพิ่มขึ้น:",
    timesUnit: "เท่า",

    goalAchievedTitle: (goal) => `🎯 บรรลุเป้าหมาย ${goal} สำเร็จ!`,
    goalAchievedSubtitle: (y, m, idx) => `คุณจะแตะเป้าหมายนี้ใน <span class="highlight-text">ปีที่ ${y} เดือนที่ ${m}</span> (งวดที่ ${idx})`,
    goalPendingTitle: (goal) => `🎯 เป้าหมาย: ${goal}`,
    goalPendingSubtitle: (years, val, rem) => `เมื่อครบ ${years} ปี จะมี ${val} (ขาดอีก ${rem})`,
    goalSuccessBadge: "100% (สำเร็จ)",

    chartTitle: "การเติบโตของพอร์ต (เงินต้น vs กำไรทบต้น)",
    chartSubtitle: "สังเกตพลังดอกเบี้ยทบต้น (Compound Interest) ที่กำไรจะเร่งตัวเร็วขึ้นเรื่อยๆ",
    chartYearlyBtn: "รายปี",
    chartMonthlyBtn: "รายเดือน",
    chartPrincipalDataset: "เงินต้นสะสม (Principal)",
    chartProfitDataset: "กำไรสะสม (Compound Return)",
    chartFooterPrincipal: "เงินต้นสะสม:",
    chartFooterProfit: "ดอกเบี้ย/กำไรทบต้น:",
    chartYearLabel: (y) => `ปีที่ ${y}`,
    chartMonthLabel: (m) => `งวด ${m}`,
    chartTotalTooltip: "รวมมูลค่าพอร์ต:",

    milestonesTitle: "🚩 ก้าวสำคัญสู่ความมั่งคั่ง (Wealth Milestones)",
    milestoneAchieved: "✓ พิชิตแล้ว",
    milestoneFuture: "○ ในอนาคต",
    milestoneTime: (y, m) => `ปีที่ ${y} ด.${m}`,
    milestoneNotReached: "ยังไม่ถึงเป้า",

    tableTitle: "รายงานตารางรายเดือน แบบ ทบต้น",
    tableSubtitle: "แจกแจงเงินฝาก ผลตอบแทน และมูลค่าสะสมในแต่ละงวดอย่างละเอียด",
    tableModeMonthly: "รายเดือน (Detail)",
    tableModeYearly: "สรุปรายปี (Summary)",
    filterAllYears: "ดูทุกปี (ทุกเดือน)",
    filterYearOption: (y) => `ปีที่ ${y}`,
    exportCsvBtn: "ดาวน์โหลด CSV",

    thPeriod: "งวดที่",
    thYearMonth: "ปีที่ / เดือน",
    thDeposit: "เงินลงทุนงวดนี้",
    thCumPrincipal: "เงินต้นสะสม",
    thPeriodReturn: "ผลตอบแทนงวดนี้",
    thCumReturn: "ผลตอบแทนสะสม",
    thEndBalance: "มูลค่าพอร์ตปลายงวด",
    thRatio: "สัดส่วน (ต้น vs กำไร)",

    tableMonthlyYearCol: (y, m) => `ปีที่ ${y} (ด.${m})`,
    tableYearlyPeriodCol: (p) => `งวดสะสม ${p}`,
    tableYearlyYearCol: (y) => `ปีที่ ${y}`,
    tableYearlyDepositCol: (val) => `${val} / ปี`,
    tableInfoText: (start, end, total) => `แสดง ${start} - ${end} จากทั้งหมด ${total} เดือน`,
    tableInfoYearlyText: (total) => `สรุปรายปี ทั้งหมด ${total} ปี`,
    prevBtn: "ก่อนหน้า",
    nextBtn: "ถัดไป",
    ratioPrincipalTitle: (pct) => `เงินต้น: ${pct}%`,
    ratioProfitTitle: (pct) => `กำไร: ${pct}%`,

    disclaimerNote: "💡 <em>หมายเหตุ:</em> การคำนวณนี้เป็นแบบจำลองทางคณิตศาสตร์ ดอกเบี้ยทบต้นคำนวณแบบรายเดือน อัตราผลตอบแทนจริงอาจผันผวนตามสภาวะตลาด การลงทุนมีความเสี่ยง ผู้ลงทุนควรศึกษาข้อมูลก่อนตัดสินใจลงทุน",

    csvMonthlyHeader: "งวดที่,ปีที่,เดือนที่,เงินฝากงวดนี้,เงินต้นสะสม,ดอกเบี้ยงวดนี้,กำไรสะสม,มูลค่าพอร์ตปลายงวด\n",
    csvYearlyHeader: "ปีที่,เงินฝากทั้งปี,เงินต้นสะสม,ดอกเบี้ยรวมทั้งปี,กำไรสะสม,มูลค่าพอร์ตปลายปี\n"
  },

  en: {
    docTitle: "DCA Compound Calculator - Dollar-Cost Averaging & Compound Interest",
    appSubtitle: "Calculate Dollar-Cost Averaging with monthly compounding interest & reports",
    panelTitle: "Investment Parameters",
    resetBtn: "Reset",
    presetLabel: "Popular Presets",
    presetSp500: "🇺🇸 S&P 500 / Global",
    presetGrowth: "📈 Growth Stocks",
    presetDividend: "💰 Dividend / Balanced",
    presetBond: "🛡️ Bonds / Fixed Income",
    ratePerYear: "% / year",
    
    initialDepositLabel: "Initial Investment (Lump Sum)",
    monthlyDepositLabel: "Monthly DCA Contribution",
    annualReturnLabel: "Expected Annual Return",
    investmentYearsLabel: "Investment Horizon",
    timingLabel: "Contribution Timing (Monthly)",
    timingBeginning: "Beginning of Month",
    timingEnd: "End of Month",
    timingHelper: "* Beginning-of-month deposits compound immediately during that month",

    advancedTitle: "Advanced Options (Step-up & Target)",
    stepUpLabel: "Step-up DCA (Annual Increase)",
    stepUpRateLabel: "Annual Contribution Increase Rate",
    stepUpHelper: "e.g., Increase savings as salary grows every 12 months",
    goalLabel: "Financial Target Goal",
    goalHelper: "Calculates the exact year and month you will achieve your target",
    inflationLabel: "Adjust for Inflation (Real Value)",
    inflationHelper: "Evaluate future purchasing power in today's currency value",

    percentPerYearSuffix: "% / yr",
    yearsSuffix: "Years",
    yrUnit: "Yr",
    currencyPrefix: "฿",
    bahtUnit: "THB",
    bahtPerMonth: "THB/mo",
    yearsAndMonths: (y, m) => `${y} Years (${m} Months)`,

    kpiTotalValueTitle: "Total Portfolio Value",
    kpiBadgeAtMaturity: "At Maturity",
    kpiRealValueLabel: "Inflation-adjusted (Real Value):",
    kpiTotalReturnLabel: "Total Return:",
    kpiPrincipalTitle: "Total Principal Invested",
    kpiPortfolioShareLabel: "Portfolio Share:",
    kpiProfitTitle: "Total Compound Profit",
    kpiGrowthShareLabel: "Gain Share:",
    kpiAdvantageTitle: "vs. Cash Savings Only",
    kpiMultiplierLabel: "Compound Multiplier:",
    timesUnit: "x",

    goalAchievedTitle: (goal) => `🎯 Target Goal ${goal} Achieved!`,
    goalAchievedSubtitle: (y, m, idx) => `You will reach this goal in <span class="highlight-text">Year ${y}, Month ${m}</span> (Period #${idx})`,
    goalPendingTitle: (goal) => `🎯 Target Goal: ${goal}`,
    goalPendingSubtitle: (years, val, rem) => `After ${years} years: ${val} (Short by ${rem})`,
    goalSuccessBadge: "100% (Achieved)",

    chartTitle: "Portfolio Growth (Principal vs Compound Profit)",
    chartSubtitle: "Experience the snowball effect of compound interest as returns accelerate",
    chartYearlyBtn: "Yearly",
    chartMonthlyBtn: "Monthly",
    chartPrincipalDataset: "Cumulative Principal",
    chartProfitDataset: "Compound Profit",
    chartFooterPrincipal: "Cumulative Principal:",
    chartFooterProfit: "Compound Profit:",
    chartYearLabel: (y) => `Year ${y}`,
    chartMonthLabel: (m) => `Month ${m}`,
    chartTotalTooltip: "Total Portfolio Value:",

    milestonesTitle: "🚩 Wealth Milestones",
    milestoneAchieved: "✓ Achieved",
    milestoneFuture: "○ Future",
    milestoneTime: (y, m) => `Yr ${y} Mo ${m}`,
    milestoneNotReached: "Not reached",

    tableTitle: "Monthly Compound Interest Schedule",
    tableSubtitle: "Detailed breakdown of monthly deposits, compound earnings, and ending balance",
    tableModeMonthly: "Monthly Detail",
    tableModeYearly: "Yearly Summary",
    filterAllYears: "All Years (Every Month)",
    filterYearOption: (y) => `Year ${y}`,
    exportCsvBtn: "Download CSV",

    thPeriod: "Period #",
    thYearMonth: "Year / Month",
    thDeposit: "Deposit This Period",
    thCumPrincipal: "Cumulative Principal",
    thPeriodReturn: "Return This Period",
    thCumReturn: "Cumulative Return",
    thEndBalance: "Ending Portfolio Value",
    thRatio: "Ratio (Principal vs Profit)",

    tableMonthlyYearCol: (y, m) => `Yr ${y} (Mo ${m})`,
    tableYearlyPeriodCol: (p) => `Cumulative Mo ${p}`,
    tableYearlyYearCol: (y) => `Year ${y}`,
    tableYearlyDepositCol: (val) => `${val} / yr`,
    tableInfoText: (start, end, total) => `Showing ${start} - ${end} of ${total} months`,
    tableInfoYearlyText: (total) => `Yearly summary: ${total} years total`,
    prevBtn: "Previous",
    nextBtn: "Next",
    ratioPrincipalTitle: (pct) => `Principal: ${pct}%`,
    ratioProfitTitle: (pct) => `Profit: ${pct}%`,

    disclaimerNote: "💡 <em>Note:</em> Calculations are mathematical simulations compounding monthly. Actual market returns fluctuate. Investments involve risk; consider carefully before investing.",

    csvMonthlyHeader: "Period,Year,Month,Monthly Deposit,Cumulative Principal,Monthly Return,Cumulative Return,Ending Balance\n",
    csvYearlyHeader: "Year,Annual Deposits,Cumulative Principal,Annual Interest,Cumulative Return,Ending Balance\n"
  },

  zh: {
    docTitle: "DCA 定投复利计算器 - 基金/股票定投及复利收益分析",
    appSubtitle: "精准计算定投复利增长模型，提供按月复利明细与可视化图表",
    panelTitle: "投资参数设置",
    resetBtn: "重置数据",
    presetLabel: "常用投资组合 (Presets)",
    presetSp500: "🇺🇸 标普500 / 全球股票",
    presetGrowth: "📈 成长型股票",
    presetDividend: "💰 高股息 / 平衡基金",
    presetBond: "🛡️ 债券 / 固收产品",
    ratePerYear: "% / 年",
    
    initialDepositLabel: "初始投资本金 (首期)",
    monthlyDepositLabel: "每月定投金额 (DCA)",
    annualReturnLabel: "预期年化收益率",
    investmentYearsLabel: "计划投资期限",
    timingLabel: "每月定投扣款时间",
    timingBeginning: "月初 (发薪日)",
    timingEnd: "月末",
    timingHelper: "* 月初投入资金当月立即开始享受复利计息",

    advancedTitle: "高级选项 (递增定投 & 财务目标)",
    stepUpLabel: "每年递增定投 (Step-up DCA)",
    stepUpRateLabel: "每年定投递增比例",
    stepUpHelper: "例如随每年加薪逐步提高每月储蓄与定投额度",
    goalLabel: "财务目标金额 (Target Goal)",
    goalHelper: "系统将精准测算您在第几年第几个月达成目标",
    inflationLabel: "通货膨胀调整 (实际购买力)",
    inflationHelper: "按通胀率折算未来资产相当于今天的实际购买力",

    percentPerYearSuffix: "% / 年",
    yearsSuffix: "年",
    yrUnit: "年",
    currencyPrefix: "฿",
    bahtUnit: "泰铢",
    bahtPerMonth: "泰铢/月",
    yearsAndMonths: (y, m) => `${y} 年 (${m} 个月)`,

    kpiTotalValueTitle: "最终资产总值 (期末净值)",
    kpiBadgeAtMaturity: "期满达成",
    kpiRealValueLabel: "扣除通胀后实际价值:",
    kpiTotalReturnLabel: "累计总收益率:",
    kpiPrincipalTitle: "累计本金投入 (Principal)",
    kpiPortfolioShareLabel: "资产占比:",
    kpiProfitTitle: "复利收益总额 (Compound Profit)",
    kpiGrowthShareLabel: "增值利润占比:",
    kpiAdvantageTitle: "对比纯现金储蓄",
    kpiMultiplierLabel: "复利增值倍数:",
    timesUnit: "倍",

    goalAchievedTitle: (goal) => `🎯 顺利达成目标 ${goal}！`,
    goalAchievedSubtitle: (y, m, idx) => `您将在 <span class="highlight-text">第 ${y} 年 第 ${m} 个月</span> (第 ${idx} 期) 达成此目标`,
    goalPendingTitle: (goal) => `🎯 目标金额: ${goal}`,
    goalPendingSubtitle: (years, val, rem) => `投资 ${years} 年后期末为 ${val} (还差 ${rem})`,
    goalSuccessBadge: "100% (已达标)",

    chartTitle: "资产复利增长走势 (本金 vs 收益)",
    chartSubtitle: "感受复利滚雪球的力量，后期收益呈指数级爆发增长",
    chartYearlyBtn: "按年汇总",
    chartMonthlyBtn: "按月明细",
    chartPrincipalDataset: "累计本金投入",
    chartProfitDataset: "复利增值收益",
    chartFooterPrincipal: "累计本金:",
    chartFooterProfit: "复利收益:",
    chartYearLabel: (y) => `第 ${y} 年`,
    chartMonthLabel: (m) => `第 ${m} 期`,
    chartTotalTooltip: "资产总值:",

    milestonesTitle: "🚩 财富里程碑 (Milestones)",
    milestoneAchieved: "✓ 已达成",
    milestoneFuture: "○ 规划中",
    milestoneTime: (y, m) => `第 ${y} 年 ${m} 月`,
    milestoneNotReached: "尚未达成",

    tableTitle: "按月复利明细报表",
    tableSubtitle: "逐期展示每月定投金额、当期复利收益及资产净值累计",
    tableModeMonthly: "月度明细",
    tableModeYearly: "年度汇总",
    filterAllYears: "查看全部年份 (所有月份)",
    filterYearOption: (y) => `第 ${y} 年`,
    exportCsvBtn: "导出 CSV 报表",

    thPeriod: "期数",
    thYearMonth: "年份 / 月份",
    thDeposit: "本期定投",
    thCumPrincipal: "累计本金",
    thPeriodReturn: "本期收益",
    thCumReturn: "累计收益",
    thEndBalance: "期末净值",
    thRatio: "占比 (本金 vs 收益)",

    tableMonthlyYearCol: (y, m) => `第 ${y} 年 (${m}月)`,
    tableYearlyPeriodCol: (p) => `累计 ${p} 期`,
    tableYearlyYearCol: (y) => `第 ${y} 年`,
    tableYearlyDepositCol: (val) => `${val} / 年`,
    tableInfoText: (start, end, total) => `显示第 ${start} - ${end} 期，共 ${total} 个月`,
    tableInfoYearlyText: (total) => `年度汇总 共 ${total} 年`,
    prevBtn: "上一页",
    nextBtn: "下一页",
    ratioPrincipalTitle: (pct) => `本金: ${pct}%`,
    ratioProfitTitle: (pct) => `收益: ${pct}%`,

    disclaimerNote: "💡 <em>风险提示:</em> 本计算模型基于数学月度复利测算，实际市场收益率存在波动。投资有风险，决策须谨慎。",

    csvMonthlyHeader: "期数,年份,月份,本期定投,累计本金,本期收益,累计收益,期末净值\n",
    csvYearlyHeader: "年份,年度定投总额,累计本金,年度收益总计,累计收益,期末净值\n"
  }
};

// --- State Management ---
const state = {
  lang: 'th', // 'th' | 'en' | 'zh'
  initialDeposit: 10000,
  monthlyDeposit: 5000,
  annualReturn: 8.0,
  investmentYears: 10,
  timing: 'beginning', // 'beginning' | 'end'
  stepUpEnabled: false,
  stepUpRate: 5.0,
  goalEnabled: true,
  targetGoal: 1000000,
  inflationEnabled: false,
  inflationRate: 2.5,
  
  // UI & View state
  chartView: 'yearly', // 'yearly' | 'monthly'
  tableMode: 'monthly', // 'monthly' | 'yearly'
  yearFilter: 'all',
  currentPage: 1,
  pageSize: 24,
  
  // Calculated dataset cache
  monthlyData: [],
  yearlyData: []
};

// --- Preset Configurations ---
const PRESETS = {
  sp500: {
    annualReturn: 10.0,
    monthlyDeposit: 5000,
    investmentYears: 10
  },
  growth: {
    annualReturn: 8.0,
    monthlyDeposit: 5000,
    investmentYears: 10
  },
  dividend: {
    annualReturn: 5.0,
    monthlyDeposit: 5000,
    investmentYears: 10
  },
  bond: {
    annualReturn: 3.0,
    monthlyDeposit: 5000,
    investmentYears: 10
  }
};

// --- DOM References ---
const dom = {
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  resetBtn: document.getElementById('resetBtn'),
  presetChips: document.querySelectorAll('.preset-chip'),
  langBtns: document.querySelectorAll('.lang-btn'),

  // Inputs
  initialDeposit: document.getElementById('initialDeposit'),
  initialDepositRange: document.getElementById('initialDepositRange'),
  initialDepositBadge: document.getElementById('initialDepositBadge'),

  monthlyDeposit: document.getElementById('monthlyDeposit'),
  monthlyDepositRange: document.getElementById('monthlyDepositRange'),
  monthlyDepositBadge: document.getElementById('monthlyDepositBadge'),

  annualReturn: document.getElementById('annualReturn'),
  annualReturnRange: document.getElementById('annualReturnRange'),
  annualReturnBadge: document.getElementById('annualReturnBadge'),

  investmentYears: document.getElementById('investmentYears'),
  investmentYearsRange: document.getElementById('investmentYearsRange'),
  investmentYearsBadge: document.getElementById('investmentYearsBadge'),

  timingRadios: document.querySelectorAll('input[name="timing"]'),

  // Advanced toggles
  toggleAdvancedBtn: document.getElementById('toggleAdvancedBtn'),
  advancedContent: document.getElementById('advancedContent'),

  stepUpToggle: document.getElementById('stepUpToggle'),
  stepUpInputs: document.getElementById('stepUpInputs'),
  stepUpRate: document.getElementById('stepUpRate'),
  stepUpRateBadge: document.getElementById('stepUpRateBadge'),

  goalToggle: document.getElementById('goalToggle'),
  goalInputs: document.getElementById('goalInputs'),
  targetGoal: document.getElementById('targetGoal'),

  inflationToggle: document.getElementById('inflationToggle'),
  inflationInputs: document.getElementById('inflationInputs'),
  inflationRate: document.getElementById('inflationRate'),

  // KPI elements
  goalBanner: document.getElementById('goalBanner'),
  goalTitle: document.getElementById('goalTitle'),
  goalSubtitle: document.getElementById('goalSubtitle'),
  goalPercentText: document.getElementById('goalPercentText'),
  goalProgressBar: document.getElementById('goalProgressBar'),

  kpiTotalValue: document.getElementById('kpiTotalValue'),
  kpiRealValueContainer: document.getElementById('kpiRealValueContainer'),
  kpiRealValue: document.getElementById('kpiRealValue'),
  kpiGainPercent: document.getElementById('kpiGainPercent'),
  kpiTotalInvested: document.getElementById('kpiTotalInvested'),
  kpiPrincipalRatio: document.getElementById('kpiPrincipalRatio'),
  kpiTotalProfit: document.getElementById('kpiTotalProfit'),
  kpiProfitRatio: document.getElementById('kpiProfitRatio'),
  kpiDcaAdvantage: document.getElementById('kpiDcaAdvantage'),
  kpiTimesMultiplier: document.getElementById('kpiTimesMultiplier'),

  pillPrincipal: document.getElementById('pillPrincipal'),
  pillProfit: document.getElementById('pillProfit'),

  // Milestones
  milestonesTrack: document.getElementById('milestonesTrack'),

  // Chart
  chartCanvas: document.getElementById('growthChart'),
  chartViewButtons: document.querySelectorAll('[data-chart-view]'),

  // Table & Controls
  viewModeMonthly: document.getElementById('viewModeMonthly'),
  viewModeYearly: document.getElementById('viewModeYearly'),
  yearFilterWrapper: document.getElementById('yearFilterWrapper'),
  yearFilter: document.getElementById('yearFilter'),
  exportCsvBtn: document.getElementById('exportCsvBtn'),
  dcaTable: document.getElementById('dcaTable'),
  tableBody: document.getElementById('tableBody'),
  tableInfo: document.getElementById('tableInfo'),
  paginationControls: document.getElementById('paginationControls'),
  prevPageBtn: document.getElementById('prevPageBtn'),
  nextPageBtn: document.getElementById('nextPageBtn'),
  pageNumbers: document.getElementById('pageNumbers')
};

// Global Chart Instance
let growthChartInstance = null;

// --- Helper Translation Getter ---
function t(key, ...args) {
  const langPack = i18n[state.lang] || i18n.th;
  const val = langPack[key];
  if (typeof val === 'function') {
    return val(...args);
  }
  return val !== undefined ? val : (i18n.th[key] || key);
}

// --- Formatters ---
const formatCurrency = (val, decimals = 0) => {
  if (isNaN(val)) return '฿0';
  const prefix = t('currencyPrefix');
  const locale = state.lang === 'th' ? 'th-TH' : (state.lang === 'zh' ? 'zh-CN' : 'en-US');
  return prefix + Number(val).toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

const formatNumber = (val, decimals = 0) => {
  if (isNaN(val)) return '0';
  const locale = state.lang === 'th' ? 'th-TH' : (state.lang === 'zh' ? 'zh-CN' : 'en-US');
  return Number(val).toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

// --- Apply Language Changes to DOM ---
function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem('dca-lang', lang);

  // Update active button state
  dom.langBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Update static elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (translation) {
      if (translation.includes('<')) {
        el.innerHTML = translation;
      } else {
        el.textContent = translation;
      }
    }
  });

  // Update preset rates labels
  document.querySelectorAll('[data-preset-rate]').forEach(el => {
    const rate = el.getAttribute('data-preset-rate');
    el.textContent = `${rate}${t('ratePerYear')}`;
  });

  // Update year button units
  document.querySelectorAll('.btn-yr').forEach(el => {
    // Keep year number
  });

  syncBadges();
  updateUI();
}

// --- Compound Interest Calculation Core ---
function calculateDCA() {
  const P0 = parseFloat(state.initialDeposit) || 0;
  const initialPMT = parseFloat(state.monthlyDeposit) || 0;
  const rAnnual = (parseFloat(state.annualReturn) || 0) / 100;
  const years = parseInt(state.investmentYears) || 1;
  const totalMonths = years * 12;
  const monthlyRate = rAnnual / 12;
  const timing = state.timing; // 'beginning' | 'end'
  
  const stepUpEnabled = state.stepUpEnabled;
  const stepUpRate = (parseFloat(state.stepUpRate) || 0) / 100;

  let currentBalance = P0;
  let cumulativePrincipal = P0;
  let currentPMT = initialPMT;

  const monthlyRecords = [];
  const yearlyRecords = [];

  let currentYearDeposits = 0;
  let currentYearInterest = 0;

  for (let m = 1; m <= totalMonths; m++) {
    const yearIndex = Math.ceil(m / 12);
    const monthInYear = ((m - 1) % 12) + 1;

    // Apply Annual Step-Up at month 13, 25, 37...
    if (stepUpEnabled && m > 1 && monthInYear === 1) {
      currentPMT = currentPMT * (1 + stepUpRate);
    }

    const depositThisMonth = currentPMT;
    let interestThisMonth = 0;

    if (timing === 'beginning') {
      const balanceWithDeposit = currentBalance + depositThisMonth;
      interestThisMonth = balanceWithDeposit * monthlyRate;
      currentBalance = balanceWithDeposit + interestThisMonth;
      cumulativePrincipal += depositThisMonth;
    } else {
      interestThisMonth = currentBalance * monthlyRate;
      currentBalance = currentBalance + interestThisMonth + depositThisMonth;
      cumulativePrincipal += depositThisMonth;
    }

    const cumulativeProfit = Math.max(0, currentBalance - cumulativePrincipal);

    monthlyRecords.push({
      monthIndex: m,
      year: yearIndex,
      monthInYear: monthInYear,
      deposit: depositThisMonth,
      cumulativePrincipal: cumulativePrincipal,
      monthlyInterest: interestThisMonth,
      cumulativeProfit: cumulativeProfit,
      endingBalance: currentBalance
    });

    currentYearDeposits += depositThisMonth;
    currentYearInterest += interestThisMonth;

    if (monthInYear === 12 || m === totalMonths) {
      yearlyRecords.push({
        year: yearIndex,
        annualDeposits: currentYearDeposits,
        cumulativePrincipal: cumulativePrincipal,
        annualInterest: currentYearInterest,
        cumulativeProfit: cumulativeProfit,
        endingBalance: currentBalance
      });
      currentYearDeposits = 0;
      currentYearInterest = 0;
    }
  }

  state.monthlyData = monthlyRecords;
  state.yearlyData = yearlyRecords;

  return { monthlyRecords, yearlyRecords };
}

// --- Update UI View ---
function updateUI() {
  const { monthlyRecords, yearlyRecords } = calculateDCA();
  if (monthlyRecords.length === 0) return;

  const finalRecord = monthlyRecords[monthlyRecords.length - 1];
  const totalValue = finalRecord.endingBalance;
  const totalInvested = finalRecord.cumulativePrincipal;
  const totalProfit = finalRecord.cumulativeProfit;
  const gainPercent = totalInvested > 0 ? (totalProfit / totalInvested) * 100 : 0;

  // Real Value Adjusted for Inflation
  const inflationEnabled = state.inflationEnabled;
  const inflationRate = (parseFloat(state.inflationRate) || 0) / 100;
  const years = state.investmentYears;
  const realValue = totalValue / Math.pow(1 + inflationRate, years);

  // 1. Update KPI Cards
  dom.kpiTotalValue.textContent = formatCurrency(totalValue);
  dom.kpiTotalInvested.textContent = formatCurrency(totalInvested);
  dom.kpiTotalProfit.textContent = formatCurrency(totalProfit);
  dom.kpiGainPercent.textContent = `+${formatNumber(gainPercent, 1)}%`;

  const princRatio = totalValue > 0 ? (totalInvested / totalValue) * 100 : 100;
  const profRatio = totalValue > 0 ? (totalProfit / totalValue) * 100 : 0;
  dom.kpiPrincipalRatio.textContent = `${formatNumber(princRatio, 1)}%`;
  dom.kpiProfitRatio.textContent = `${formatNumber(profRatio, 1)}%`;

  // Compare with simple cash savings
  const cashSavings = totalInvested;
  const dcaAdvantage = totalValue - cashSavings;
  const timesMultiplier = cashSavings > 0 ? (totalValue / cashSavings) : 1;
  dom.kpiDcaAdvantage.textContent = `+${formatCurrency(dcaAdvantage)}`;
  dom.kpiTimesMultiplier.textContent = `${formatNumber(timesMultiplier, 1)} ${t('timesUnit')}`;

  // Chart footer pills
  dom.pillPrincipal.textContent = formatCurrency(totalInvested);
  dom.pillProfit.textContent = formatCurrency(totalProfit);

  // Inflation display
  if (inflationEnabled) {
    dom.kpiRealValueContainer.style.display = 'block';
    dom.kpiRealValue.textContent = formatCurrency(realValue);
  } else {
    dom.kpiRealValueContainer.style.display = 'none';
  }

  // 2. Goal Banner
  updateGoalBanner(monthlyRecords, totalValue);

  // 3. Milestones
  renderMilestones(monthlyRecords);

  // 4. Update Year Filter Dropdown
  updateYearFilterOptions();

  // 5. Update Chart
  updateChart();

  // 6. Update Table
  renderTable();
}

// --- Goal Banner Logic ---
function updateGoalBanner(records, finalBalance) {
  if (!state.goalEnabled) {
    dom.goalBanner.style.display = 'none';
    return;
  }
  dom.goalBanner.style.display = 'flex';

  const goal = parseFloat(state.targetGoal) || 1000000;
  const goalFormatted = formatCurrency(goal);

  const reachedIndex = records.findIndex(r => r.endingBalance >= goal);

  if (reachedIndex !== -1) {
    const reachedMonth = records[reachedIndex];
    dom.goalTitle.textContent = t('goalAchievedTitle', goalFormatted);
    dom.goalSubtitle.innerHTML = t('goalAchievedSubtitle', reachedMonth.year, reachedMonth.monthInYear, reachedMonth.monthIndex);
    dom.goalPercentText.textContent = t('goalSuccessBadge');
    dom.goalProgressBar.style.width = '100%';
    dom.goalProgressBar.style.background = 'linear-gradient(90deg, #10b981, #059669)';
  } else {
    const currentPercent = Math.min(99.9, (finalBalance / goal) * 100);
    const remaining = goal - finalBalance;
    dom.goalTitle.textContent = t('goalPendingTitle', goalFormatted);
    dom.goalSubtitle.innerHTML = t('goalPendingSubtitle', state.investmentYears, formatCurrency(finalBalance), formatCurrency(remaining));
    dom.goalPercentText.textContent = `${formatNumber(currentPercent, 1)}%`;
    dom.goalProgressBar.style.width = `${currentPercent}%`;
    dom.goalProgressBar.style.background = 'linear-gradient(90deg, #3b82f6, #8b5cf6)';
  }
}

// --- Milestones Logic ---
function renderMilestones(records) {
  const milestoneValues = [100000, 500000, 1000000, 2000000, 5000000, 10000000, 20000000];
  dom.milestonesTrack.innerHTML = '';

  milestoneValues.forEach(target => {
    const found = records.find(r => r.endingBalance >= target);
    const item = document.createElement('div');
    item.className = `milestone-item ${found ? 'achieved' : ''}`;

    let label = '';
    if (state.lang === 'th') {
      label = target >= 1000000 ? `${target / 1000000} ล้านบาท` : `${formatNumber(target / 1000)}k บาท`;
    } else if (state.lang === 'zh') {
      label = target >= 10000 ? `${target / 10000}万 泰铢` : `${formatNumber(target)} 泰铢`;
    } else {
      label = target >= 1000000 ? `${target / 1000000}M THB` : `${formatNumber(target / 1000)}k THB`;
    }

    let timeText = found 
      ? t('milestoneTime', found.year, found.monthInYear) 
      : t('milestoneNotReached');

    item.innerHTML = `
      <span class="milestone-badge">${found ? t('milestoneAchieved') : t('milestoneFuture')}</span>
      <div class="milestone-target">${label}</div>
      <div class="milestone-time">${timeText}</div>
    `;
    dom.milestonesTrack.appendChild(item);
  });
}

// --- Year Filter Dropdown ---
function updateYearFilterOptions() {
  const prevVal = dom.yearFilter.value;
  dom.yearFilter.innerHTML = `<option value="all">${t('filterAllYears')}</option>`;
  
  for (let y = 1; y <= state.investmentYears; y++) {
    const opt = document.createElement('option');
    opt.value = y.toString();
    opt.textContent = t('filterYearOption', y);
    dom.yearFilter.appendChild(opt);
  }

  if (prevVal && (prevVal === 'all' || parseInt(prevVal) <= state.investmentYears)) {
    dom.yearFilter.value = prevVal;
  } else {
    dom.yearFilter.value = 'all';
    state.yearFilter = 'all';
  }
}

// --- Chart Rendering ---
function updateChart() {
  if (!dom.chartCanvas) return;

  const isDark = document.body.classList.contains('theme-dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(0, 0, 0, 0.05)';

  let labels = [];
  let principalData = [];
  let profitData = [];

  if (state.chartView === 'yearly') {
    labels = state.yearlyData.map(d => t('chartYearLabel', d.year));
    principalData = state.yearlyData.map(d => Math.round(d.cumulativePrincipal));
    profitData = state.yearlyData.map(d => Math.round(d.cumulativeProfit));
  } else {
    labels = state.monthlyData.map(d => t('chartMonthLabel', d.monthIndex));
    principalData = state.monthlyData.map(d => Math.round(d.cumulativePrincipal));
    profitData = state.monthlyData.map(d => Math.round(d.cumulativeProfit));
  }

  const chartConfig = {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: t('chartPrincipalDataset'),
          data: principalData,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.25)',
          fill: true,
          tension: 0.25,
          pointRadius: state.chartView === 'yearly' ? 4 : 0,
          pointHoverRadius: 6,
          pointBackgroundColor: '#3b82f6',
          borderWidth: 2.5
        },
        {
          label: t('chartProfitDataset'),
          data: profitData,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.35)',
          fill: true,
          tension: 0.25,
          pointRadius: state.chartView === 'yearly' ? 4 : 0,
          pointHoverRadius: 6,
          pointBackgroundColor: '#10b981',
          borderWidth: 2.5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: textColor,
            font: { family: 'Prompt', size: 12, weight: '500' },
            usePointStyle: true,
            boxWidth: 8
          }
        },
        tooltip: {
          backgroundColor: isDark ? '#1e293b' : '#0f172a',
          titleColor: '#fff',
          bodyColor: '#e2e8f0',
          borderColor: isDark ? '#334155' : '#e2e8f0',
          borderWidth: 1,
          padding: 12,
          boxPadding: 6,
          usePointStyle: true,
          callbacks: {
            title: function(items) {
              return items[0].label;
            },
            label: function(context) {
              return ` ${context.dataset.label}: ${formatCurrency(context.raw)}`;
            },
            afterBody: function(items) {
              const princ = items[0]?.raw || 0;
              const prof = items[1]?.raw || 0;
              const total = princ + prof;
              return [
                '-----------------------------',
                `${t('chartTotalTooltip')} ${formatCurrency(total)}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: {
            color: textColor,
            font: { family: 'Prompt', size: 11 },
            maxTicksLimit: state.chartView === 'yearly' ? 15 : 12
          }
        },
        y: {
          stacked: true,
          grid: { color: gridColor },
          ticks: {
            color: textColor,
            font: { family: 'JetBrains Mono', size: 11 },
            callback: function(value) {
              if (value >= 1000000) return (value / 1000000).toFixed(1) + 'M';
              if (value >= 1000) return (value / 1000).toFixed(0) + 'k';
              return value;
            }
          }
        }
      }
    }
  };

  if (growthChartInstance) {
    growthChartInstance.data = chartConfig.data;
    growthChartInstance.options = chartConfig.options;
    growthChartInstance.update();
  } else {
    growthChartInstance = new Chart(dom.chartCanvas, chartConfig);
  }
}

// --- Table Rendering ---
function renderTable() {
  const isMonthly = state.tableMode === 'monthly';
  dom.tableBody.innerHTML = '';

  if (isMonthly) {
    dom.yearFilterWrapper.style.display = 'block';
    dom.paginationControls.style.display = 'flex';

    let filteredRecords = state.monthlyData;
    if (state.yearFilter !== 'all') {
      const selectedYear = parseInt(state.yearFilter);
      filteredRecords = state.monthlyData.filter(r => r.year === selectedYear);
    }

    const totalItems = filteredRecords.length;
    const totalPages = Math.ceil(totalItems / state.pageSize) || 1;
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    const startIndex = (state.currentPage - 1) * state.pageSize;
    const endIndex = Math.min(startIndex + state.pageSize, totalItems);
    const pagedRecords = filteredRecords.slice(startIndex, endIndex);

    dom.tableInfo.textContent = t('tableInfoText', startIndex + 1, endIndex, totalItems);

    pagedRecords.forEach(r => {
      const isYearEnd = r.monthInYear === 12;
      const row = document.createElement('tr');
      if (isYearEnd) row.className = 'year-milestone-row';

      const total = r.endingBalance;
      const pRatio = total > 0 ? (r.cumulativePrincipal / total) * 100 : 100;
      const rRatio = total > 0 ? (r.cumulativeProfit / total) * 100 : 0;

      row.innerHTML = `
        <td class="col-center"><strong>${r.monthIndex}</strong></td>
        <td class="col-center">${t('tableMonthlyYearCol', r.year, r.monthInYear)}</td>
        <td class="col-right">${formatCurrency(r.deposit)}</td>
        <td class="col-right">${formatCurrency(r.cumulativePrincipal)}</td>
        <td class="col-right text-success">+${formatCurrency(r.monthlyInterest)}</td>
        <td class="col-right text-success">+${formatCurrency(r.cumulativeProfit)}</td>
        <td class="col-right"><strong>${formatCurrency(r.endingBalance)}</strong></td>
        <td class="col-center ratio-cell">
          <div class="ratio-bar">
            <div class="ratio-principal" style="width: ${pRatio}%" title="${t('ratioPrincipalTitle', pRatio.toFixed(1))}"></div>
            <div class="ratio-profit" style="width: ${rRatio}%" title="${t('ratioProfitTitle', rRatio.toFixed(1))}"></div>
          </div>
          <div class="ratio-text">
            <span>${pRatio.toFixed(0)}%</span>
            <span>${rRatio.toFixed(0)}%</span>
          </div>
        </td>
      `;
      dom.tableBody.appendChild(row);
    });

    renderPagination(totalPages);
  } else {
    // Yearly Summary View
    dom.yearFilterWrapper.style.display = 'none';
    dom.paginationControls.style.display = 'none';
    dom.tableInfo.textContent = t('tableInfoYearlyText', state.yearlyData.length);

    state.yearlyData.forEach(yr => {
      const row = document.createElement('tr');
      const total = yr.endingBalance;
      const pRatio = total > 0 ? (yr.cumulativePrincipal / total) * 100 : 100;
      const rRatio = total > 0 ? (yr.cumulativeProfit / total) * 100 : 0;

      row.innerHTML = `
        <td class="col-center"><strong>${t('tableYearlyYearCol', yr.year)}</strong></td>
        <td class="col-center">${t('tableYearlyPeriodCol', yr.year * 12)}</td>
        <td class="col-right">${t('tableYearlyDepositCol', formatCurrency(yr.annualDeposits))}</td>
        <td class="col-right">${formatCurrency(yr.cumulativePrincipal)}</td>
        <td class="col-right text-success">+${formatCurrency(yr.annualInterest)}</td>
        <td class="col-right text-success">+${formatCurrency(yr.cumulativeProfit)}</td>
        <td class="col-right"><strong>${formatCurrency(yr.endingBalance)}</strong></td>
        <td class="col-center ratio-cell">
          <div class="ratio-bar">
            <div class="ratio-principal" style="width: ${pRatio}%" title="${t('ratioPrincipalTitle', pRatio.toFixed(1))}"></div>
            <div class="ratio-profit" style="width: ${rRatio}%" title="${t('ratioProfitTitle', rRatio.toFixed(1))}"></div>
          </div>
          <div class="ratio-text">
            <span>${pRatio.toFixed(0)}%</span>
            <span>${rRatio.toFixed(0)}%</span>
          </div>
        </td>
      `;
      dom.tableBody.appendChild(row);
    });
  }
}

// --- Pagination Controls ---
function renderPagination(totalPages) {
  dom.pageNumbers.innerHTML = '';
  dom.prevPageBtn.disabled = state.currentPage === 1;
  dom.nextPageBtn.disabled = state.currentPage === totalPages;

  let start = Math.max(1, state.currentPage - 2);
  let end = Math.min(totalPages, state.currentPage + 2);

  for (let i = start; i <= end; i++) {
    const pageBtn = document.createElement('div');
    pageBtn.className = `page-num ${i === state.currentPage ? 'active' : ''}`;
    pageBtn.textContent = i;
    pageBtn.addEventListener('click', () => {
      state.currentPage = i;
      renderTable();
    });
    dom.pageNumbers.appendChild(pageBtn);
  }
}

// --- Export CSV Logic ---
function exportCSV() {
  const isMonthly = state.tableMode === 'monthly';
  let csvContent = '\uFEFF'; // UTF-8 BOM for Thai/Chinese in Excel

  if (isMonthly) {
    csvContent += t('csvMonthlyHeader');
    state.monthlyData.forEach(r => {
      csvContent += `${r.monthIndex},${r.year},${r.monthInYear},${r.deposit.toFixed(2)},${r.cumulativePrincipal.toFixed(2)},${r.monthlyInterest.toFixed(2)},${r.cumulativeProfit.toFixed(2)},${r.endingBalance.toFixed(2)}\n`;
    });
  } else {
    csvContent += t('csvYearlyHeader');
    state.yearlyData.forEach(r => {
      csvContent += `${r.year},${r.annualDeposits.toFixed(2)},${r.cumulativePrincipal.toFixed(2)},${r.annualInterest.toFixed(2)},${r.cumulativeProfit.toFixed(2)},${r.endingBalance.toFixed(2)}\n`;
    });
  }

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `dca_report_${state.lang}_${state.tableMode}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// --- Event Listeners Setup ---
function setupEventListeners() {
  // Language Switcher
  dom.langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      if (selectedLang && selectedLang !== state.lang) {
        applyLanguage(selectedLang);
      }
    });
  });

  // Theme Toggle
  dom.themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('theme-dark');
    document.body.classList.toggle('theme-light');
    const isDark = document.body.classList.contains('theme-dark');
    localStorage.setItem('dca-theme', isDark ? 'dark' : 'light');
    updateChart();
  });

  // Presets
  dom.presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      dom.presetChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const presetKey = chip.getAttribute('data-preset');
      const p = PRESETS[presetKey];
      if (p) {
        state.annualReturn = p.annualReturn;
        dom.annualReturn.value = p.annualReturn;
        dom.annualReturnRange.value = p.annualReturn;

        state.monthlyDeposit = p.monthlyDeposit;
        dom.monthlyDeposit.value = p.monthlyDeposit;
        dom.monthlyDepositRange.value = p.monthlyDeposit;

        state.investmentYears = p.investmentYears;
        dom.investmentYears.value = p.investmentYears;
        dom.investmentYearsRange.value = p.investmentYears;

        syncBadges();
        updateUI();
      }
    });
  });

  // Initial Deposit
  syncInputAndRange(dom.initialDeposit, dom.initialDepositRange, val => {
    state.initialDeposit = val;
    dom.initialDepositBadge.textContent = `${formatNumber(val)} ${t('bahtUnit')}`;
    updateUI();
  });

  // Monthly Deposit
  syncInputAndRange(dom.monthlyDeposit, dom.monthlyDepositRange, val => {
    state.monthlyDeposit = val;
    dom.monthlyDepositBadge.textContent = `${formatNumber(val)} ${t('bahtPerMonth')}`;
    updateUI();
  });

  // Annual Return
  syncInputAndRange(dom.annualReturn, dom.annualReturnRange, val => {
    state.annualReturn = val;
    dom.annualReturnBadge.textContent = `${val.toFixed(1)} ${t('ratePerYear')}`;
    clearPresetSelection();
    updateUI();
  });

  // Investment Years
  syncInputAndRange(dom.investmentYears, dom.investmentYearsRange, val => {
    state.investmentYears = val;
    dom.investmentYearsBadge.textContent = t('yearsAndMonths', val, val * 12);
    state.currentPage = 1;
    updateUI();
  });

  // Quick Add Buttons
  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      const range = document.getElementById(targetId + 'Range');

      if (btn.hasAttribute('data-add')) {
        const addVal = parseFloat(btn.getAttribute('data-add')) || 0;
        input.value = addVal === 0 ? 0 : (parseFloat(input.value) || 0) + addVal;
      } else if (btn.hasAttribute('data-set')) {
        input.value = btn.getAttribute('data-set');
      }

      if (range) range.value = input.value;
      input.dispatchEvent(new Event('input'));
    });
  });

  // Timing (Beginning / End)
  dom.timingRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      state.timing = e.target.value;
      updateUI();
    });
  });

  // Accordion Toggle
  dom.toggleAdvancedBtn.addEventListener('click', () => {
    dom.toggleAdvancedBtn.classList.toggle('open');
    dom.advancedContent.classList.toggle('open');
  });

  // Step-Up Toggle & Input
  dom.stepUpToggle.addEventListener('change', (e) => {
    state.stepUpEnabled = e.target.checked;
    dom.stepUpRate.disabled = !state.stepUpEnabled;
    dom.stepUpInputs.classList.toggle('disabled', !state.stepUpEnabled);
    updateUI();
  });

  dom.stepUpRate.addEventListener('input', (e) => {
    state.stepUpRate = parseFloat(e.target.value) || 0;
    dom.stepUpRateBadge.textContent = `${state.stepUpRate}% ${t('ratePerYear')}`;
    updateUI();
  });

  // Target Goal Toggle & Input
  dom.goalToggle.addEventListener('change', (e) => {
    state.goalEnabled = e.target.checked;
    dom.goalInputs.classList.toggle('disabled', !state.goalEnabled);
    updateUI();
  });

  dom.targetGoal.addEventListener('input', (e) => {
    state.targetGoal = parseFloat(e.target.value) || 0;
    updateUI();
  });

  // Inflation Toggle & Input
  dom.inflationToggle.addEventListener('change', (e) => {
    state.inflationEnabled = e.target.checked;
    dom.inflationRate.disabled = !state.inflationEnabled;
    dom.inflationInputs.classList.toggle('disabled', !state.inflationEnabled);
    updateUI();
  });

  dom.inflationRate.addEventListener('input', (e) => {
    state.inflationRate = parseFloat(e.target.value) || 0;
    updateUI();
  });

  // Reset Button
  dom.resetBtn.addEventListener('click', () => {
    resetDefaults();
  });

  // Chart View (Yearly / Monthly)
  dom.chartViewButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      dom.chartViewButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.chartView = btn.getAttribute('data-chart-view');
      updateChart();
    });
  });

  // Table View Mode (Monthly vs Yearly)
  dom.viewModeMonthly.addEventListener('click', () => {
    dom.viewModeMonthly.classList.add('active');
    dom.viewModeYearly.classList.remove('active');
    state.tableMode = 'monthly';
    state.currentPage = 1;
    renderTable();
  });

  dom.viewModeYearly.addEventListener('click', () => {
    dom.viewModeYearly.classList.add('active');
    dom.viewModeMonthly.classList.remove('active');
    state.tableMode = 'yearly';
    renderTable();
  });

  // Year Filter
  dom.yearFilter.addEventListener('change', (e) => {
    state.yearFilter = e.target.value;
    state.currentPage = 1;
    renderTable();
  });

  // Pagination buttons
  dom.prevPageBtn.addEventListener('click', () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      renderTable();
    }
  });

  dom.nextPageBtn.addEventListener('click', () => {
    state.currentPage++;
    renderTable();
  });

  // Export CSV
  dom.exportCsvBtn.addEventListener('click', exportCSV);
}

// --- Helper Functions ---
function syncInputAndRange(inputEl, rangeEl, callback) {
  inputEl.addEventListener('input', () => {
    const val = parseFloat(inputEl.value) || 0;
    rangeEl.value = val;
    callback(val);
  });

  rangeEl.addEventListener('input', () => {
    const val = parseFloat(rangeEl.value) || 0;
    inputEl.value = val;
    callback(val);
  });
}

function clearPresetSelection() {
  dom.presetChips.forEach(c => c.classList.remove('active'));
}

function syncBadges() {
  dom.initialDepositBadge.textContent = `${formatNumber(state.initialDeposit)} ${t('bahtUnit')}`;
  dom.monthlyDepositBadge.textContent = `${formatNumber(state.monthlyDeposit)} ${t('bahtPerMonth')}`;
  dom.annualReturnBadge.textContent = `${state.annualReturn.toFixed(1)} ${t('ratePerYear')}`;
  dom.investmentYearsBadge.textContent = t('yearsAndMonths', state.investmentYears, state.investmentYears * 12);
  dom.stepUpRateBadge.textContent = `${state.stepUpRate}% ${t('ratePerYear')}`;
}

function resetDefaults() {
  state.initialDeposit = 10000;
  state.monthlyDeposit = 5000;
  state.annualReturn = 8.0;
  state.investmentYears = 10;
  state.timing = 'beginning';
  state.stepUpEnabled = false;
  state.stepUpRate = 5.0;
  state.goalEnabled = true;
  state.targetGoal = 1000000;
  state.inflationEnabled = false;
  state.currentPage = 1;

  dom.initialDeposit.value = 10000;
  dom.initialDepositRange.value = 10000;
  dom.monthlyDeposit.value = 5000;
  dom.monthlyDepositRange.value = 5000;
  dom.annualReturn.value = 8;
  dom.annualReturnRange.value = 8;
  dom.investmentYears.value = 10;
  dom.investmentYearsRange.value = 10;
  dom.targetGoal.value = 1000000;

  dom.stepUpToggle.checked = false;
  dom.stepUpRate.disabled = true;
  dom.stepUpInputs.classList.add('disabled');

  dom.goalToggle.checked = true;
  dom.goalInputs.classList.remove('disabled');

  dom.inflationToggle.checked = false;
  dom.inflationRate.disabled = true;
  dom.inflationInputs.classList.add('disabled');

  const begRadio = document.querySelector('input[name="timing"][value="beginning"]');
  if (begRadio) begRadio.checked = true;

  dom.presetChips.forEach(c => {
    c.classList.toggle('active', c.getAttribute('data-preset') === 'growth');
  });

  syncBadges();
  updateUI();
}

// --- Initialization ---
function initApp() {
  // Saved Theme
  const savedTheme = localStorage.getItem('dca-theme');
  if (savedTheme === 'dark') {
    document.body.classList.remove('theme-light');
    document.body.classList.add('theme-dark');
  }

  // Saved Language
  const savedLang = localStorage.getItem('dca-lang') || 'th';
  state.lang = savedLang;

  setupEventListeners();
  applyLanguage(savedLang);
}

// Launch
document.addEventListener('DOMContentLoaded', initApp);
