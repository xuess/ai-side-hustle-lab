/* 自动生成：scripts/fetch-portfolio-lab-data.mjs；刷新请运行 npm run data:portfolio */
window.PORTFOLIO_LAB_DATA = {
  "generatedAt": "2026-12-15 20:05:17（北京时间）",
  "generatedAtIso": "2026-12-15T12:05:17.004Z",
  "sources": [
    {
      "name": "天天基金基金持仓",
      "url": "https://fundf10.eastmoney.com/ccmx_{code}.html",
      "api": "https://fundf10.eastmoney.com/FundArchivesDatas.aspx?type=jjcc",
      "note": "最新披露的股票投资明细；ETF 联接基金可能只披露少量直接持股，不等于完整穿透持仓。"
    },
    {
      "name": "天天基金累计净值",
      "url": "https://fund.eastmoney.com/{code}.html",
      "api": "https://fund.eastmoney.com/pingzhongdata/{code}.js",
      "note": "用于近似基金总回报；实际分红、拆分和费率以基金公告为准。"
    },
    {
      "name": "韭圈儿指数历史",
      "url": "https://funddb.cn/",
      "api": "https://ai2.jiucaishuo.com/api/index-valuation/history",
      "note": "指数收盘价历史；用于跟踪误差/跟踪偏离初筛。"
    }
  ],
  "methodology": {
    "holdings": "取天天基金最新披露的股票投资明细。ETF 联接基金可能只披露少量直接持股，不能等同于完整穿透持仓；重叠度必须与 benchmark 暴露一起看。",
    "tracking": "用基金累计净值近似总回报，与韭圈儿指数收盘价按日期对齐，计算近 3 年日收益差的标准差并年化。指数为价格指数，不含分红；QDII 另有汇率/时区影响。",
    "overlap": "重叠度提供两个口径：1) 披露持仓的重叠，仅作初筛；2) benchmark 指数暴露，用于判断同一指数、同一地区、同一风格的重复风险。",
    "limitations": [
      "没有完整穿透到 ETF 底层持仓，因此披露持仓重叠可能低估真实重叠。",
      "没有交易成本、申赎确认时差、税费和分红处理差异。",
      "QDII 跟踪误差受汇率、交易日历和净值滞后影响。",
      "债券、黄金、现金类基金不适用股票持仓重叠分析。"
    ]
  },
  "funds": [
    {
      "code": "110020",
      "name": "易方达沪深300ETF联接A",
      "group": "cn_300",
      "family": "指数型-股票",
      "benchmark": "000300.SH",
      "benchmarkName": "沪深300",
      "indexExposure": {
        "region": "A股",
        "style": "大盘宽基",
        "relatedTo": [
          "cn_500",
          "cn_1000",
          "cn_dividend"
        ],
        "note": "与中证500/1000成分不重叠，但同受A股系统性风险影响。"
      },
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "holdings": {
        "code": "110020",
        "quarter": "2026Q3",
        "asOf": "2026-09-30",
        "holdings": [
          {
            "code": "688825",
            "name": "长鑫科技",
            "pct": 0.05
          },
          {
            "code": "300308",
            "name": "中际旭创",
            "pct": 0.02
          },
          {
            "code": "300750",
            "name": "宁德时代",
            "pct": 0.02
          },
          {
            "code": "600519",
            "name": "贵州茅台",
            "pct": 0.02
          },
          {
            "code": "601088",
            "name": "中国神华",
            "pct": 0.02
          },
          {
            "code": "300502",
            "name": "新易盛",
            "pct": 0.01
          },
          {
            "code": "601318",
            "name": "中国平安",
            "pct": 0.01
          },
          {
            "code": "000333",
            "name": "美的集团",
            "pct": 0.01
          },
          {
            "code": "600036",
            "name": "招商银行",
            "pct": 0.01
          },
          {
            "code": "601899",
            "name": "紫金矿业",
            "pct": 0.01
          }
        ],
        "disclosedStockPct": 0.18,
        "available": true
      },
      "tracking": {
        "windowYears": 3,
        "observations": 718,
        "startDate": "2023-12-15",
        "endDate": "2026-12-14",
        "fundAnnualizedPct": 7.631,
        "benchmarkAnnualizedPct": 5.239,
        "trackingErrorPct": 1.235,
        "trackingDifferencePct": 2.392,
        "cumulativeFundPct": 27.65,
        "cumulativeBenchmarkPct": 19.65,
        "beta": 0.939,
        "rSquared": 0.999
      },
      "trackingNote": "累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。"
    },
    {
      "code": "160119",
      "name": "南方中证500ETF联接(LOF)A",
      "group": "cn_500",
      "family": "指数型-股票",
      "benchmark": "000905.SH",
      "benchmarkName": "中证500",
      "indexExposure": {
        "region": "A股",
        "style": "中盘宽基",
        "relatedTo": [
          "cn_300",
          "cn_1000"
        ],
        "note": "与沪深300成分不重叠，但同属A股贝塔。"
      },
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "holdings": {
        "code": "160119",
        "quarter": "2026Q3",
        "asOf": "2026-09-30",
        "holdings": [
          {
            "code": "688825",
            "name": "长鑫科技",
            "pct": 0.15
          },
          {
            "code": "688498",
            "name": "源杰科技",
            "pct": 0.03
          },
          {
            "code": "300604",
            "name": "长川科技",
            "pct": 0.02
          },
          {
            "code": "688120",
            "name": "华海清科",
            "pct": 0.02
          },
          {
            "code": "688801",
            "name": "燧原科技",
            "pct": 0.02
          },
          {
            "code": "688361",
            "name": "中科飞测",
            "pct": 0.02
          },
          {
            "code": "688347",
            "name": "华虹宏力",
            "pct": 0.02
          },
          {
            "code": "300857",
            "name": "协创数据",
            "pct": 0.02
          },
          {
            "code": "002281",
            "name": "光迅科技",
            "pct": 0.01
          },
          {
            "code": "002436",
            "name": "兴森科技",
            "pct": 0.01
          }
        ],
        "disclosedStockPct": 0.32,
        "available": true
      },
      "tracking": {
        "windowYears": 3,
        "observations": 718,
        "startDate": "2023-12-15",
        "endDate": "2026-12-14",
        "fundAnnualizedPct": 7.71,
        "benchmarkAnnualizedPct": 7.09,
        "trackingErrorPct": 2.712,
        "trackingDifferencePct": 0.621,
        "cumulativeFundPct": 22.73,
        "cumulativeBenchmarkPct": 19.68,
        "beta": 0.899,
        "rSquared": 1
      },
      "trackingNote": "累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。"
    },
    {
      "code": "016630",
      "name": "易方达中证1000ETF联接A",
      "group": "cn_1000",
      "family": "指数型-股票",
      "benchmark": "000852.SH",
      "benchmarkName": "中证1000",
      "indexExposure": {
        "region": "A股",
        "style": "小盘宽基",
        "relatedTo": [
          "cn_500",
          "cn_300"
        ],
        "note": "小盘波动更高，和沪深300/中证500相关性低于其内部。"
      },
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "holdings": {
        "code": "016630",
        "quarter": "2026Q2",
        "asOf": "2026-06-30",
        "holdings": [
          {
            "code": "002484",
            "name": "江海股份",
            "pct": 0.01
          },
          {
            "code": "300672",
            "name": "国科微",
            "pct": 0.01
          },
          {
            "code": "002428",
            "name": "云南锗业",
            "pct": 0.01
          },
          {
            "code": "300776",
            "name": "帝尔激光",
            "pct": 0
          },
          {
            "code": "002222",
            "name": "福晶科技",
            "pct": 0
          },
          {
            "code": "000811",
            "name": "冰轮环境",
            "pct": 0
          },
          {
            "code": "300438",
            "name": "鹏辉能源",
            "pct": 0
          },
          {
            "code": "301217",
            "name": "铜冠铜箔",
            "pct": 0
          },
          {
            "code": "002245",
            "name": "蔚蓝锂芯",
            "pct": 0
          },
          {
            "code": "301511",
            "name": "德福科技",
            "pct": 0
          }
        ],
        "disclosedStockPct": 0.03,
        "available": true
      },
      "tracking": {
        "windowYears": 3,
        "observations": 718,
        "startDate": "2023-12-15",
        "endDate": "2026-12-14",
        "fundAnnualizedPct": 3.394,
        "benchmarkAnnualizedPct": 2.173,
        "trackingErrorPct": 2.422,
        "trackingDifferencePct": 1.221,
        "cumulativeFundPct": 6.26,
        "cumulativeBenchmarkPct": 3.73,
        "beta": 0.932,
        "rSquared": 0.997
      },
      "trackingNote": "累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。"
    },
    {
      "code": "009051",
      "name": "易方达中证红利ETF联接发起式A",
      "group": "cn_dividend",
      "family": "指数型-股票",
      "benchmark": "000922.CSI",
      "benchmarkName": "中证红利",
      "indexExposure": {
        "region": "A股",
        "style": "红利/价值",
        "relatedTo": [
          "cn_300"
        ],
        "note": "红利指数与大盘价值股存在部分行业重叠。"
      },
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "holdings": {
        "code": "009051",
        "quarter": "2026Q3",
        "asOf": "2026-09-30",
        "holdings": [
          {
            "code": "920196",
            "name": "南方乳业",
            "pct": 0
          },
          {
            "code": "920162",
            "name": "莫森泰克",
            "pct": 0
          },
          {
            "code": "920157",
            "name": "宇特光电",
            "pct": 0
          },
          {
            "code": "601928",
            "name": "凤凰传媒",
            "pct": 0
          },
          {
            "code": "600502",
            "name": "安徽建工",
            "pct": 0
          },
          {
            "code": "601598",
            "name": "中国外运",
            "pct": 0
          }
        ],
        "disclosedStockPct": 0,
        "available": true
      },
      "tracking": {
        "windowYears": 3,
        "observations": 717,
        "startDate": "2023-12-15",
        "endDate": "2026-12-14",
        "fundAnnualizedPct": 6.77,
        "benchmarkAnnualizedPct": 3.626,
        "trackingErrorPct": 3.038,
        "trackingDifferencePct": 3.144,
        "cumulativeFundPct": 22.75,
        "cumulativeBenchmarkPct": 11.78,
        "beta": 0.814,
        "rSquared": 0.996
      },
      "trackingNote": "累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。"
    },
    {
      "code": "000948",
      "name": "华夏沪港通恒生ETF联接A",
      "group": "hk_hsi",
      "family": "指数型-股票",
      "benchmark": "HSI.HI",
      "benchmarkName": "恒生指数",
      "indexExposure": {
        "region": "港股",
        "style": "港股大盘",
        "relatedTo": [],
        "note": "港股大盘，含港币/美元汇率暴露。"
      },
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.1,
        "salesPct": 0,
        "opPct": 0.6
      },
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "holdings": {
        "code": "000948",
        "quarter": "2026Q3",
        "asOf": "2026-09-30",
        "holdings": [
          {
            "code": "02688",
            "name": "新奥能源",
            "pct": 0.01
          }
        ],
        "disclosedStockPct": 0.01,
        "available": true
      },
      "tracking": {
        "windowYears": 3,
        "observations": 717,
        "startDate": "2023-12-15",
        "endDate": "2026-12-14",
        "fundAnnualizedPct": 11.885,
        "benchmarkAnnualizedPct": 12.801,
        "trackingErrorPct": 2.681,
        "trackingDifferencePct": -0.916,
        "cumulativeFundPct": 33.32,
        "cumulativeBenchmarkPct": 32.99,
        "beta": 0.923,
        "rSquared": 0.989
      },
      "trackingNote": "累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。"
    },
    {
      "code": "020988",
      "name": "南方恒生科技ETF发起联接(QDII)A",
      "group": "hk_hstech",
      "family": "指数型-海外股票",
      "benchmark": "HSTECH.HI",
      "benchmarkName": "恒生科技",
      "indexExposure": {
        "region": "港股",
        "style": "港股科技",
        "relatedTo": [
          "hk_hsi",
          "us_ndx"
        ],
        "note": "科技权重高，与纳指100、恒生指数存在风格相关性。"
      },
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "holdings": {
        "code": "020988",
        "quarter": null,
        "asOf": null,
        "holdings": [],
        "disclosedStockPct": 0,
        "available": false
      },
      "tracking": {
        "windowYears": 3,
        "observations": 605,
        "startDate": "2024-05-21",
        "endDate": "2026-12-14",
        "fundAnnualizedPct": -0.881,
        "benchmarkAnnualizedPct": 1.486,
        "trackingErrorPct": 3.87,
        "trackingDifferencePct": -2.367,
        "cumulativeFundPct": -11.53,
        "cumulativeBenchmarkPct": -8.74,
        "beta": 0.936,
        "rSquared": 0.988
      },
      "trackingNote": "累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。"
    },
    {
      "code": "017641",
      "name": "摩根标普500指数(QDII)人民币A",
      "group": "us_sp500",
      "family": "指数型-海外股票",
      "benchmark": "SPX.GI",
      "benchmarkName": "标普500",
      "indexExposure": {
        "region": "美股",
        "style": "美股大盘",
        "relatedTo": [
          "us_ndx"
        ],
        "note": "与纳指100存在部分重仓股重叠。"
      },
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.15,
        "salesPct": 0,
        "opPct": 0.65
      },
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "holdings": {
        "code": "017641",
        "quarter": "2026Q3",
        "asOf": "2026-09-30",
        "holdings": [
          {
            "code": "NVDA",
            "name": "英伟达",
            "pct": 8.01
          },
          {
            "code": "AAPL",
            "name": "苹果",
            "pct": 7.01
          },
          {
            "code": "MSFT",
            "name": "微软",
            "pct": 5.43
          },
          {
            "code": "AMZN",
            "name": "亚马逊",
            "pct": 3.5
          },
          {
            "code": "GOOGL",
            "name": "谷歌-A",
            "pct": 2.89
          },
          {
            "code": "AVGO",
            "name": "博通",
            "pct": 2.4
          },
          {
            "code": "GOOG",
            "name": "谷歌-C",
            "pct": 2.31
          },
          {
            "code": "META",
            "name": "Meta Platforms Inc-A",
            "pct": 2.29
          },
          {
            "code": "MU",
            "name": "美光科技",
            "pct": 1.74
          },
          {
            "code": "TSLA",
            "name": "特斯拉",
            "pct": 1.43
          }
        ],
        "disclosedStockPct": 37.01,
        "available": true
      },
      "tracking": {
        "windowYears": 3,
        "observations": 694,
        "startDate": "2023-12-15",
        "endDate": "2026-12-11",
        "fundAnnualizedPct": 11.248,
        "benchmarkAnnualizedPct": 14.848,
        "trackingErrorPct": 1.886,
        "trackingDifferencePct": -3.599,
        "cumulativeFundPct": 37.42,
        "cumulativeBenchmarkPct": 49.73,
        "beta": 0.929,
        "rSquared": 0.99
      },
      "trackingNote": "累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。"
    },
    {
      "code": "270042",
      "name": "广发纳斯达克100ETF联接人民币(QDII)A",
      "group": "us_ndx",
      "family": "指数型-海外股票",
      "benchmark": "NDX.GI",
      "benchmarkName": "纳斯达克100",
      "indexExposure": {
        "region": "美股",
        "style": "美股科技",
        "relatedTo": [
          "us_sp500",
          "hk_hstech"
        ],
        "note": "科技权重显著高于标普500。"
      },
      "fees": {
        "mgmtPct": 0.8,
        "custodyPct": 0.2,
        "salesPct": 0,
        "opPct": 1
      },
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "holdings": {
        "code": "270042",
        "quarter": null,
        "asOf": null,
        "holdings": [],
        "disclosedStockPct": 0,
        "available": false
      },
      "tracking": {
        "windowYears": 3,
        "observations": 705,
        "startDate": "2023-12-15",
        "endDate": "2026-12-11",
        "fundAnnualizedPct": 12.269,
        "benchmarkAnnualizedPct": 16.902,
        "trackingErrorPct": 1.845,
        "trackingDifferencePct": -4.634,
        "cumulativeFundPct": 40.42,
        "cumulativeBenchmarkPct": 58.29,
        "beta": 0.945,
        "rSquared": 0.996
      },
      "trackingNote": "累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。"
    }
  ],
  "dataQualityChecks": [
    {
      "name": "基金覆盖",
      "expected": "8",
      "actual": "8",
      "status": "pass"
    },
    {
      "name": "披露持仓可用",
      "expected": "≥ 1",
      "actual": "6",
      "status": "pass"
    },
    {
      "name": "跟踪指标可用",
      "expected": "≥ 4",
      "actual": "8",
      "status": "pass"
    },
    {
      "name": "ETF 联接持仓披露不足提示",
      "expected": "已标注",
      "actual": "已标记 5 只低披露基金",
      "status": "pass"
    }
  ]
};
