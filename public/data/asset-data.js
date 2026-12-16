/* 自动生成：scripts/fetch-asset-data.mjs；请勿手改，刷新请运行 npm run data:refresh */
window.ASSET_DATA = {
  "generatedAt": "2026-12-15 20:05:14（北京时间）",
  "generatedAtIso": "2026-12-15T12:05:14.011Z",
  "sources": [
    {
      "name": "韭圈儿指数估值",
      "url": "https://funddb.cn/",
      "api": "https://ai2.jiucaishuo.com/api/index-valuation",
      "note": "PE/PB/股息率/风险溢价及近 10 年历史分位；免费公开接口，无需 key。"
    },
    {
      "name": "天天基金基金档案",
      "url": "https://fundf10.eastmoney.com/",
      "api": "https://fundf10.eastmoney.com/jjfl_{code}.html",
      "note": "基金费率、申购状态、单日限额、起购金额、规模等；免费公开页面。"
    },
    {
      "name": "东方财富中美国债收益率",
      "url": "https://data.eastmoney.com/cjsj/zmgzsyl.html",
      "api": "https://datacenter.eastmoney.com/api/data/get?type=RPTA_WEB_TREASURYYIELD",
      "note": "中国/美国国债收益率曲线最新值，用于债券票息/久期与风险溢价参考；免费公开接口。"
    }
  ],
  "methodology": {
    "valuation": "指数估值来自韭圈儿公开接口：PE/PB/股息率为最新值，分位数为近 10 年历史分位（部分指数历史不足 10 年）；风险溢价(差值) = 1/PE - 对应市场 10 年期国债收益率，数值越高、分位越高表示股票相对债券越便宜。不同数据商口径可能不同（例如中证官网与韭圈儿 PE 可能不一致），不要混用分位。",
    "funds": "基金费率、状态、限购、起购、规模均取自天天基金基金档案页面的公开信息快照。申购费为页面展示的「天天基金优惠费率」，其他平台可能不同；管理费/托管费/销售服务费按年从基金资产中计提；赎回费按持有期阶梯收取。限购是动态的，下单前务必以销售平台和基金公司最新公告为准。",
    "feeEstimate": "页面中的费用测算为近似估算：申购费按金额×费率（固定费按每笔固定金额）；运作费按年费率×持有年限简单折算（实际按日计提、已体现在净值中）；未考虑净值涨跌、税费、平台差异、转换费与强制赎回条款。",
    "macro": "中美国债收益率来自东方财富公开接口最新值，用于债券票息/久期与股债性价比参考，不代表未来利率走势；数据可能滞后，投资前请核对最新值。"
  },
  "valuationRule": {
    "description": "三票制：PE 分位、PB 分位、风险溢价(差值)分位各投一票。三项各按 低/中/高 计 +1/0/-1 分，总分 ≥ +2 为绿灯，≤ -1 为红灯，其余为黄灯。",
    "thresholds": {
      "pePct": {
        "low": 30,
        "high": 70,
        "lowScore": 1,
        "midScore": 0,
        "highScore": -1
      },
      "pbPct": {
        "low": 30,
        "high": 70,
        "lowScore": 1,
        "midScore": 0,
        "highScore": -1
      },
      "erpPct": {
        "low": 30,
        "high": 70,
        "highScore": 1,
        "midScore": 0,
        "lowScore": -1
      },
      "greenMinScore": 2,
      "redMaxScore": -1
    }
  },
  "groups": [
    {
      "key": "cn_300",
      "name": "沪深300",
      "category": "A股宽基",
      "indexCode": "000300.SH",
      "role": "A股核心",
      "note": ""
    },
    {
      "key": "cn_500",
      "name": "中证500",
      "category": "A股宽基",
      "indexCode": "000905.SH",
      "role": "A股中盘",
      "note": ""
    },
    {
      "key": "cn_1000",
      "name": "中证1000",
      "category": "A股宽基",
      "indexCode": "000852.SH",
      "role": "A股小盘",
      "note": ""
    },
    {
      "key": "cn_dividend",
      "name": "中证红利",
      "category": "A股策略",
      "indexCode": "000922.CSI",
      "role": "高股息/价值",
      "note": ""
    },
    {
      "key": "hk_hsi",
      "name": "恒生指数",
      "category": "港股",
      "indexCode": "HSI.HI",
      "role": "港股大盘",
      "note": ""
    },
    {
      "key": "hk_hstech",
      "name": "恒生科技",
      "category": "港股",
      "indexCode": "HSTECH.HI",
      "role": "港股科技",
      "note": ""
    },
    {
      "key": "us_sp500",
      "name": "标普500",
      "category": "美股QDII",
      "indexCode": "SPX.GI",
      "role": "美股大盘",
      "note": ""
    },
    {
      "key": "us_ndx",
      "name": "纳斯达克100",
      "category": "美股QDII",
      "indexCode": "NDX.GI",
      "role": "美股科技",
      "note": ""
    },
    {
      "key": "bond_rate",
      "name": "中债7-10年国开债",
      "category": "债券",
      "indexCode": "",
      "role": "利率债/久期",
      "note": ""
    },
    {
      "key": "bond_short",
      "name": "短债",
      "category": "债券",
      "indexCode": "",
      "role": "中短债/流动性",
      "note": ""
    },
    {
      "key": "cash",
      "name": "现金/货币",
      "category": "现金",
      "indexCode": "",
      "role": "现金管理",
      "note": ""
    },
    {
      "key": "gold",
      "name": "黄金",
      "category": "黄金",
      "indexCode": "",
      "role": "黄金ETF联接",
      "note": ""
    }
  ],
  "pairs": [
    {
      "id": "cn_300_efund",
      "group": "cn_300",
      "label": "易方达沪深300ETF联接",
      "primary": true,
      "aCode": "110020",
      "cCode": "007339"
    },
    {
      "id": "cn_500_nf",
      "group": "cn_500",
      "label": "南方中证500ETF联接(LOF)",
      "primary": true,
      "aCode": "160119",
      "cCode": "004348"
    },
    {
      "id": "cn_1000_efund",
      "group": "cn_1000",
      "label": "易方达中证1000ETF联接",
      "primary": true,
      "aCode": "016630",
      "cCode": "016631"
    },
    {
      "id": "cn_dividend_efund",
      "group": "cn_dividend",
      "label": "易方达中证红利ETF联接",
      "primary": true,
      "aCode": "009051",
      "cCode": "009052"
    },
    {
      "id": "cn_dividend_zs",
      "group": "cn_dividend",
      "label": "招商中证红利ETF联接",
      "primary": false,
      "aCode": "012643",
      "cCode": "012644"
    },
    {
      "id": "hk_hsi_hx",
      "group": "hk_hsi",
      "label": "华夏沪港通恒生ETF联接",
      "primary": true,
      "aCode": "000948",
      "cCode": "005734"
    },
    {
      "id": "hk_hstech_nf",
      "group": "hk_hstech",
      "label": "南方恒生科技ETF联接",
      "primary": true,
      "aCode": "020988",
      "cCode": "020989"
    },
    {
      "id": "hk_hstech_efund",
      "group": "hk_hstech",
      "label": "易方达恒生科技ETF联接",
      "primary": false,
      "aCode": "013308",
      "cCode": "013309"
    },
    {
      "id": "us_sp500_bs",
      "group": "us_sp500",
      "label": "博时标普500ETF联接",
      "primary": true,
      "aCode": "050025",
      "cCode": "006075"
    },
    {
      "id": "us_sp500_mg",
      "group": "us_sp500",
      "label": "摩根标普500指数(QDII)",
      "primary": false,
      "aCode": "017641",
      "cCode": "019305"
    },
    {
      "id": "us_sp500_efund",
      "group": "us_sp500",
      "label": "易方达标普500指数(QDII)",
      "primary": false,
      "aCode": "161125",
      "cCode": "012860"
    },
    {
      "id": "us_ndx_gf",
      "group": "us_ndx",
      "label": "广发纳斯达克100ETF联接(QDII)",
      "primary": true,
      "aCode": "270042",
      "cCode": "006479"
    },
    {
      "id": "us_ndx_mg",
      "group": "us_ndx",
      "label": "摩根纳斯达克100指数(QDII)",
      "primary": false,
      "aCode": "019172",
      "cCode": "019173"
    },
    {
      "id": "us_ndx_nf",
      "group": "us_ndx",
      "label": "南方纳斯达克100指数(QDII)",
      "primary": false,
      "aCode": "016452",
      "cCode": "016453"
    },
    {
      "id": "bond_rate_efund",
      "group": "bond_rate",
      "label": "易方达中债7-10年期国开行债券指数",
      "primary": true,
      "aCode": "003358",
      "cCode": "009803"
    },
    {
      "id": "bond_short_hx",
      "group": "bond_short",
      "label": "华夏短债债券",
      "primary": true,
      "aCode": "004672",
      "cCode": "004673"
    },
    {
      "id": "cash_cd_nf",
      "group": "cash",
      "label": "南方中证同业存单AAA指数7天持有",
      "primary": true,
      "aCode": "014430",
      "cCode": null
    },
    {
      "id": "cash_yeb",
      "group": "cash",
      "label": "天弘余额宝货币",
      "primary": false,
      "aCode": "000198",
      "cCode": null
    },
    {
      "id": "gold_icbc",
      "group": "gold",
      "label": "工银黄金ETF联接",
      "primary": true,
      "aCode": "008142",
      "cCode": "008143"
    }
  ],
  "funds": [
    {
      "code": "110020",
      "name": "易方达沪深300ETF联接A",
      "type": "指数型-股票",
      "manager": "易方达基金",
      "established": "2009-08-26",
      "scaleYi": 158.24,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.12,
          "currentFixedYuan": null,
          "originalRatePct": 1.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.08,
          "currentFixedYuan": null,
          "originalRatePct": 0.8,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元，小于1000万元",
          "minYuan": 5000000,
          "maxYuan": 9999999.99,
          "currentRatePct": 0.02,
          "currentFixedYuan": null,
          "originalRatePct": 0.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于1000万元",
          "minYuan": 10000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于等于364天",
          "minDays": 7,
          "maxDays": 364,
          "ratePct": 0.5
        },
        {
          "label": "大于等于365天，小于等于729天",
          "minDays": 365,
          "maxDays": 729,
          "ratePct": 0.25
        },
        {
          "label": "大于等于730天",
          "minDays": 730,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_110020.html",
      "fetchedAt": "2026-12-15T12:05:09.693Z",
      "pairId": "cn_300_efund",
      "group": "cn_300",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "007339",
      "name": "易方达沪深300ETF联接C",
      "type": "指数型-股票",
      "manager": "易方达基金",
      "established": "2019-04-25",
      "scaleYi": 90.66,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0.2,
        "opPct": 0.4
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_007339.html",
      "fetchedAt": "2026-12-15T12:05:09.723Z",
      "pairId": "cn_300_efund",
      "group": "cn_300",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "160119",
      "name": "南方中证500ETF联接(LOF)A",
      "type": "指数型-股票",
      "manager": "南方基金",
      "established": "2009-09-25",
      "scaleYi": 66.3,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.12,
          "currentFixedYuan": null,
          "originalRatePct": 1.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.07,
          "currentFixedYuan": null,
          "originalRatePct": 0.7,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元，小于1000万元",
          "minYuan": 5000000,
          "maxYuan": 9999999.99,
          "currentRatePct": 0.02,
          "currentFixedYuan": null,
          "originalRatePct": 0.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于1000万元",
          "minYuan": 10000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于30天",
          "minDays": 7,
          "maxDays": 29,
          "ratePct": 0.5
        },
        {
          "label": "大于等于30天，小于180天",
          "minDays": 30,
          "maxDays": 179,
          "ratePct": 0.25
        },
        {
          "label": "大于等于180天",
          "minDays": 180,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_160119.html",
      "fetchedAt": "2026-12-15T12:05:09.746Z",
      "pairId": "cn_500_nf",
      "group": "cn_500",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "004348",
      "name": "南方中证500ETF联接(LOF)C",
      "type": "指数型-股票",
      "manager": "南方基金",
      "established": "2017-02-23",
      "scaleYi": 7.59,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0.4,
        "opPct": 0.6
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_004348.html",
      "fetchedAt": "2026-12-15T12:05:09.739Z",
      "pairId": "cn_500_nf",
      "group": "cn_500",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "016630",
      "name": "易方达中证1000ETF联接A",
      "type": "指数型-股票",
      "manager": "易方达基金",
      "established": "2023-01-18",
      "scaleYi": 2.49,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.12,
          "currentFixedYuan": null,
          "originalRatePct": 1.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.08,
          "currentFixedYuan": null,
          "originalRatePct": 0.8,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_016630.html",
      "fetchedAt": "2026-12-15T12:05:09.655Z",
      "pairId": "cn_1000_efund",
      "group": "cn_1000",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "016631",
      "name": "易方达中证1000ETF联接C",
      "type": "指数型-股票",
      "manager": "易方达基金",
      "established": "2023-01-18",
      "scaleYi": 3.31,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0.3,
        "opPct": 0.5
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_016631.html",
      "fetchedAt": "2026-12-15T12:05:09.715Z",
      "pairId": "cn_1000_efund",
      "group": "cn_1000",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "009051",
      "name": "易方达中证红利ETF联接发起式A",
      "type": "指数型-股票",
      "manager": "易方达基金",
      "established": "2020-07-08",
      "scaleYi": 55.42,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.06,
          "currentFixedYuan": null,
          "originalRatePct": 0.6,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.03,
          "currentFixedYuan": null,
          "originalRatePct": 0.3,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于等于29天",
          "minDays": 7,
          "maxDays": 29,
          "ratePct": 0.5
        },
        {
          "label": "大于等于30天，小于等于179天",
          "minDays": 30,
          "maxDays": 179,
          "ratePct": 0.1
        },
        {
          "label": "大于等于180天",
          "minDays": 180,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_009051.html",
      "fetchedAt": "2026-12-15T12:05:09.703Z",
      "pairId": "cn_dividend_efund",
      "group": "cn_dividend",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "009052",
      "name": "易方达中证红利ETF联接发起式C",
      "type": "指数型-股票",
      "manager": "易方达基金",
      "established": "2020-07-08",
      "scaleYi": 23.17,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0.1,
        "opPct": 0.3
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_009052.html",
      "fetchedAt": "2026-12-15T12:05:09.872Z",
      "pairId": "cn_dividend_efund",
      "group": "cn_dividend",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "012643",
      "name": "招商中证红利ETF联接A",
      "type": "指数型-股票",
      "manager": "招商基金",
      "established": "2022-02-23",
      "scaleYi": 7.8,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.2,
        "custodyPct": 0.1,
        "salesPct": 0,
        "opPct": 0.3
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.06,
          "currentFixedYuan": null,
          "originalRatePct": 0.6,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于300万元",
          "minYuan": 1000000,
          "maxYuan": 2999999.99,
          "currentRatePct": 0.03,
          "currentFixedYuan": null,
          "originalRatePct": 0.3,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于300万元，小于500万元",
          "minYuan": 3000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.01,
          "currentFixedYuan": null,
          "originalRatePct": 0.1,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_012643.html",
      "fetchedAt": "2026-12-15T12:05:09.990Z",
      "pairId": "cn_dividend_zs",
      "group": "cn_dividend",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "012644",
      "name": "招商中证红利ETF联接C",
      "type": "指数型-股票",
      "manager": "招商基金",
      "established": "2022-02-23",
      "scaleYi": 4.87,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.2,
        "custodyPct": 0.1,
        "salesPct": 0.1,
        "opPct": 0.4
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_012644.html",
      "fetchedAt": "2026-12-15T12:05:11.819Z",
      "pairId": "cn_dividend_zs",
      "group": "cn_dividend",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "000948",
      "name": "华夏沪港通恒生ETF联接A",
      "type": "指数型-股票",
      "manager": "华夏基金",
      "established": "2015-01-13",
      "scaleYi": 7.98,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.1,
        "salesPct": 0,
        "opPct": 0.6
      },
      "purchaseTiers": [
        {
          "label": "小于50万元",
          "minYuan": 0,
          "maxYuan": 499999.99,
          "currentRatePct": 0.12,
          "currentFixedYuan": null,
          "originalRatePct": 1.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于50万元，小于200万元",
          "minYuan": 500000,
          "maxYuan": 1999999.99,
          "currentRatePct": 0.09,
          "currentFixedYuan": null,
          "originalRatePct": 0.9,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于200万元，小于500万元",
          "minYuan": 2000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.06,
          "currentFixedYuan": null,
          "originalRatePct": 0.6,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于1年",
          "minDays": 7,
          "maxDays": 364,
          "ratePct": 0.5
        },
        {
          "label": "大于等于1年",
          "minDays": 365,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_000948.html",
      "fetchedAt": "2026-12-15T12:05:09.773Z",
      "pairId": "hk_hsi_hx",
      "group": "hk_hsi",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "005734",
      "name": "华夏沪港通恒生ETF联接C",
      "type": "指数型-股票",
      "manager": "华夏基金",
      "established": "2018-03-08",
      "scaleYi": 5.32,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.1,
        "salesPct": 0.3,
        "opPct": 0.9
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_005734.html",
      "fetchedAt": "2026-12-15T12:05:09.914Z",
      "pairId": "hk_hsi_hx",
      "group": "hk_hsi",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "020988",
      "name": "南方恒生科技ETF发起联接(QDII)A",
      "type": "指数型-海外股票",
      "manager": "南方基金",
      "established": "2024-05-21",
      "scaleYi": 6.32,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.1,
          "currentFixedYuan": null,
          "originalRatePct": 1,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于200万元",
          "minYuan": 1000000,
          "maxYuan": 1999999.99,
          "currentRatePct": 0.06,
          "currentFixedYuan": null,
          "originalRatePct": 0.6,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于200万元，小于500万元",
          "minYuan": 2000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.03,
          "currentFixedYuan": null,
          "originalRatePct": 0.3,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_020988.html",
      "fetchedAt": "2026-12-15T12:05:12.010Z",
      "pairId": "hk_hstech_nf",
      "group": "hk_hstech",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "020989",
      "name": "南方恒生科技ETF发起联接(QDII)C",
      "type": "指数型-海外股票",
      "manager": "南方基金",
      "established": "2024-05-21",
      "scaleYi": 14.11,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0.15,
        "opPct": 0.35
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_020989.html",
      "fetchedAt": "2026-12-15T12:05:09.994Z",
      "pairId": "hk_hstech_nf",
      "group": "hk_hstech",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "013308",
      "name": "易方达恒生科技ETF联接(QDII)A",
      "type": "指数型-海外股票",
      "manager": "易方达基金",
      "established": "2022-04-29",
      "scaleYi": 58.87,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.2,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.25
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.05,
          "currentFixedYuan": null,
          "originalRatePct": 0.5,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.02,
          "currentFixedYuan": null,
          "originalRatePct": 0.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于等于29天",
          "minDays": 7,
          "maxDays": 29,
          "ratePct": 0.5
        },
        {
          "label": "大于等于30天，小于等于179天",
          "minDays": 30,
          "maxDays": 179,
          "ratePct": 0.1
        },
        {
          "label": "大于等于180天",
          "minDays": 180,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_013308.html",
      "fetchedAt": "2026-12-15T12:05:10.102Z",
      "pairId": "hk_hstech_efund",
      "group": "hk_hstech",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "013309",
      "name": "易方达恒生科技ETF联接(QDII)C",
      "type": "指数型-海外股票",
      "manager": "易方达基金",
      "established": "2022-04-29",
      "scaleYi": 94.58,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.2,
        "custodyPct": 0.05,
        "salesPct": 0.3,
        "opPct": 0.55
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_013309.html",
      "fetchedAt": "2026-12-15T12:05:12.201Z",
      "pairId": "hk_hstech_efund",
      "group": "hk_hstech",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "050025",
      "name": "博时标普500ETF联接A",
      "type": "指数型-海外股票",
      "manager": "博时基金",
      "established": "2012-06-14",
      "scaleYi": 63.48,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "暂停申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "不支持",
      "sipSupported": true,
      "dailyLimitText": "100.00元",
      "dailyLimitYuan": 100,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "---",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.6,
        "custodyPct": 0.2,
        "salesPct": 0,
        "opPct": 0.8
      },
      "purchaseTiers": [
        {
          "label": "小于50万元",
          "minYuan": 0,
          "maxYuan": 499999.99,
          "currentRatePct": 0.12,
          "currentFixedYuan": null,
          "originalRatePct": 1.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于50万元，小于100万元",
          "minYuan": 500000,
          "maxYuan": 999999.99,
          "currentRatePct": 0.08,
          "currentFixedYuan": null,
          "originalRatePct": 0.8,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.03,
          "currentFixedYuan": null,
          "originalRatePct": 0.3,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于730天",
          "minDays": 7,
          "maxDays": 729,
          "ratePct": 0.5
        },
        {
          "label": "大于等于730天，小于1095天",
          "minDays": 730,
          "maxDays": 1094,
          "ratePct": 0.25
        },
        {
          "label": "大于等于1095天",
          "minDays": 1095,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_050025.html",
      "fetchedAt": "2026-12-15T12:05:12.322Z",
      "pairId": "us_sp500_bs",
      "group": "us_sp500",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "006075",
      "name": "博时标普500ETF联接C",
      "type": "指数型-海外股票",
      "manager": "博时基金",
      "established": "2018-06-07",
      "scaleYi": 12.43,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "暂停申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "不支持",
      "sipSupported": true,
      "dailyLimitText": "100.00元",
      "dailyLimitYuan": 100,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "---",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.6,
        "custodyPct": 0.2,
        "salesPct": 0.35,
        "opPct": 1.15
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_006075.html",
      "fetchedAt": "2026-12-15T12:05:10.174Z",
      "pairId": "us_sp500_bs",
      "group": "us_sp500",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "017641",
      "name": "摩根标普500指数(QDII)人民币A",
      "type": "指数型-海外股票",
      "manager": "摩根基金(中国)",
      "established": "2023-04-06",
      "scaleYi": 59.31,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "10.00元",
      "dailyLimitYuan": 10,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.15,
        "salesPct": 0,
        "opPct": 0.65
      },
      "purchaseTiers": [
        {
          "label": "小于50万元",
          "minYuan": 0,
          "maxYuan": 499999.99,
          "currentRatePct": 0.1,
          "currentFixedYuan": null,
          "originalRatePct": 1,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于50万元，小于100万元",
          "minYuan": 500000,
          "maxYuan": 999999.99,
          "currentRatePct": 0.06,
          "currentFixedYuan": null,
          "originalRatePct": 0.6,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.02,
          "currentFixedYuan": null,
          "originalRatePct": 0.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于365天",
          "minDays": 7,
          "maxDays": 364,
          "ratePct": 0.5
        },
        {
          "label": "大于等于365天，小于730天",
          "minDays": 365,
          "maxDays": 729,
          "ratePct": 0.25
        },
        {
          "label": "大于等于730天",
          "minDays": 730,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_017641.html",
      "fetchedAt": "2026-12-15T12:05:10.294Z",
      "pairId": "us_sp500_mg",
      "group": "us_sp500",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "019305",
      "name": "摩根标普500指数(QDII)人民币C",
      "type": "指数型-海外股票",
      "manager": "摩根基金(中国)",
      "established": "2023-09-01",
      "scaleYi": 19.88,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "10.00元",
      "dailyLimitYuan": 10,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.15,
        "salesPct": 0.3,
        "opPct": 0.95
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_019305.html",
      "fetchedAt": "2026-12-15T12:05:10.395Z",
      "pairId": "us_sp500_mg",
      "group": "us_sp500",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "161125",
      "name": "易方达标普500指数人民币A",
      "type": "指数型-海外股票",
      "manager": "易方达基金",
      "established": "2016-12-02",
      "scaleYi": 15.26,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "暂停申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "不支持",
      "sipSupported": true,
      "dailyLimitText": "10.00元",
      "dailyLimitYuan": 10,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "---",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.8,
        "custodyPct": 0.2,
        "salesPct": 0,
        "opPct": 1
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.1,
          "currentFixedYuan": null,
          "originalRatePct": 1,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于200万元",
          "minYuan": 1000000,
          "maxYuan": 1999999.99,
          "currentRatePct": 0.06,
          "currentFixedYuan": null,
          "originalRatePct": 0.6,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于200万元，小于500万元",
          "minYuan": 2000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.03,
          "currentFixedYuan": null,
          "originalRatePct": 0.3,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于等于364天",
          "minDays": 7,
          "maxDays": 364,
          "ratePct": 0.5
        },
        {
          "label": "大于等于365天，小于等于729天",
          "minDays": 365,
          "maxDays": 729,
          "ratePct": 0.25
        },
        {
          "label": "大于等于730天",
          "minDays": 730,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_161125.html",
      "fetchedAt": "2026-12-15T12:05:10.463Z",
      "pairId": "us_sp500_efund",
      "group": "us_sp500",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "012860",
      "name": "易方达标普500指数人民币C",
      "type": "指数型-海外股票",
      "manager": "易方达基金",
      "established": "2021-07-19",
      "scaleYi": 1.15,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "暂停申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "不支持",
      "sipSupported": true,
      "dailyLimitText": "10.00元",
      "dailyLimitYuan": 10,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "---",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.8,
        "custodyPct": 0.2,
        "salesPct": 0.35,
        "opPct": 1.35
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_012860.html",
      "fetchedAt": "2026-12-15T12:05:11.888Z",
      "pairId": "us_sp500_efund",
      "group": "us_sp500",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "270042",
      "name": "广发纳斯达克100ETF联接人民币(QDII)A",
      "type": "指数型-海外股票",
      "manager": "广发基金",
      "established": "2012-08-15",
      "scaleYi": 122.81,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "5.00元",
      "dailyLimitYuan": 5,
      "minPurchaseText": "2.00元",
      "minPurchaseYuan": 2,
      "minSipText": "2.00元",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.8,
        "custodyPct": 0.2,
        "salesPct": 0,
        "opPct": 1
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.13,
          "currentFixedYuan": null,
          "originalRatePct": 1.3,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.07,
          "currentFixedYuan": null,
          "originalRatePct": 0.7,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元，小于1000万元",
          "minYuan": 5000000,
          "maxYuan": 9999999.99,
          "currentRatePct": 0.02,
          "currentFixedYuan": null,
          "originalRatePct": 0.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于1000万元",
          "minYuan": 10000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于1年",
          "minDays": 7,
          "maxDays": 364,
          "ratePct": 0.5
        },
        {
          "label": "大于等于1年，小于2年",
          "minDays": 365,
          "maxDays": 729,
          "ratePct": 0.3
        },
        {
          "label": "大于等于2年",
          "minDays": 730,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_270042.html",
      "fetchedAt": "2026-12-15T12:05:12.140Z",
      "pairId": "us_ndx_gf",
      "group": "us_ndx",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "006479",
      "name": "广发纳斯达克100ETF联接人民币(QDII)C",
      "type": "指数型-海外股票",
      "manager": "广发基金",
      "established": "2018-10-25",
      "scaleYi": 64.63,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "5.00元",
      "dailyLimitYuan": 5,
      "minPurchaseText": "2.00元",
      "minPurchaseYuan": 2,
      "minSipText": "2.00元",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.8,
        "custodyPct": 0.2,
        "salesPct": 0.2,
        "opPct": 1.2
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_006479.html",
      "fetchedAt": "2026-12-15T12:05:11.880Z",
      "pairId": "us_ndx_gf",
      "group": "us_ndx",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "019172",
      "name": "摩根纳斯达克100指数(QDII)人民币A",
      "type": "指数型-海外股票",
      "manager": "摩根基金(中国)",
      "established": "2023-09-25",
      "scaleYi": 32.03,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "10.00元",
      "dailyLimitYuan": 10,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.1,
        "salesPct": 0,
        "opPct": 0.6
      },
      "purchaseTiers": [
        {
          "label": "小于50万元",
          "minYuan": 0,
          "maxYuan": 499999.99,
          "currentRatePct": 0.1,
          "currentFixedYuan": null,
          "originalRatePct": 1,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于50万元，小于100万元",
          "minYuan": 500000,
          "maxYuan": 999999.99,
          "currentRatePct": 0.06,
          "currentFixedYuan": null,
          "originalRatePct": 0.6,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于500万元",
          "minYuan": 1000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.02,
          "currentFixedYuan": null,
          "originalRatePct": 0.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_019172.html",
      "fetchedAt": "2026-12-15T12:05:11.941Z",
      "pairId": "us_ndx_mg",
      "group": "us_ndx",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "019173",
      "name": "摩根纳斯达克100指数(QDII)人民币C",
      "type": "指数型-海外股票",
      "manager": "摩根基金(中国)",
      "established": "2023-09-25",
      "scaleYi": 11.09,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "10.00元",
      "dailyLimitYuan": 10,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.1,
        "salesPct": 0.3,
        "opPct": 0.9
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_019173.html",
      "fetchedAt": "2026-12-15T12:05:12.096Z",
      "pairId": "us_ndx_mg",
      "group": "us_ndx",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "016452",
      "name": "南方纳斯达克100指数发起(QDII)A",
      "type": "指数型-海外股票",
      "manager": "南方基金",
      "established": "2022-11-29",
      "scaleYi": 67.32,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "10.00元",
      "dailyLimitYuan": 10,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.15,
        "salesPct": 0,
        "opPct": 0.65
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.12,
          "currentFixedYuan": null,
          "originalRatePct": 1.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于200万元",
          "minYuan": 1000000,
          "maxYuan": 1999999.99,
          "currentRatePct": 0.08,
          "currentFixedYuan": null,
          "originalRatePct": 0.8,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于200万元，小于500万元",
          "minYuan": 2000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.04,
          "currentFixedYuan": null,
          "originalRatePct": 0.4,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_016452.html",
      "fetchedAt": "2026-12-15T12:05:12.002Z",
      "pairId": "us_ndx_nf",
      "group": "us_ndx",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "016453",
      "name": "南方纳斯达克100指数发起(QDII)C",
      "type": "指数型-海外股票",
      "manager": "南方基金",
      "established": "2022-11-29",
      "scaleYi": 46.49,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "10.00元",
      "dailyLimitYuan": 10,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+2",
      "confirmSell": "T+2",
      "fees": {
        "mgmtPct": 0.5,
        "custodyPct": 0.15,
        "salesPct": 0.1,
        "opPct": 0.75
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_016453.html",
      "fetchedAt": "2026-12-15T12:05:12.050Z",
      "pairId": "us_ndx_nf",
      "group": "us_ndx",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "003358",
      "name": "易方达中债7-10年期国开行债券指数A",
      "type": "指数型-固收",
      "manager": "易方达基金",
      "established": "2016-09-27",
      "scaleYi": 40.47,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.06,
          "currentFixedYuan": null,
          "originalRatePct": 0.6,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于200万元",
          "minYuan": 1000000,
          "maxYuan": 1999999.99,
          "currentRatePct": 0.04,
          "currentFixedYuan": null,
          "originalRatePct": 0.4,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于200万元，小于500万元",
          "minYuan": 2000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.02,
          "currentFixedYuan": null,
          "originalRatePct": 0.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于等于364天",
          "minDays": 7,
          "maxDays": 364,
          "ratePct": 0.1
        },
        {
          "label": "大于等于365天，小于等于729天",
          "minDays": 365,
          "maxDays": 729,
          "ratePct": 0.05
        },
        {
          "label": "大于等于730天",
          "minDays": 730,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_003358.html",
      "fetchedAt": "2026-12-15T12:05:12.059Z",
      "pairId": "bond_rate_efund",
      "group": "bond_rate",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "009803",
      "name": "易方达中债7-10年期国开行债券指数C",
      "type": "指数型-固收",
      "manager": "易方达基金",
      "established": "2020-07-07",
      "scaleYi": 46.04,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0.1,
        "opPct": 0.3
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于等于6天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天",
          "minDays": 7,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_009803.html",
      "fetchedAt": "2026-12-15T12:05:12.836Z",
      "pairId": "bond_rate_efund",
      "group": "bond_rate",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "004672",
      "name": "华夏短债债券A",
      "type": "债券型-中短债",
      "manager": "华夏基金",
      "established": "2017-12-06",
      "scaleYi": 37.74,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.3,
        "custodyPct": 0.1,
        "salesPct": 0,
        "opPct": 0.4
      },
      "purchaseTiers": [
        {
          "label": "小于50万元",
          "minYuan": 0,
          "maxYuan": 499999.99,
          "currentRatePct": 0.03,
          "currentFixedYuan": null,
          "originalRatePct": 0.3,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于50万元，小于200万元",
          "minYuan": 500000,
          "maxYuan": 1999999.99,
          "currentRatePct": 0.02,
          "currentFixedYuan": null,
          "originalRatePct": 0.2,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于200万元，小于500万元",
          "minYuan": 2000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.01,
          "currentFixedYuan": null,
          "originalRatePct": 0.1,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于30天",
          "minDays": 7,
          "maxDays": 29,
          "ratePct": 0.1
        },
        {
          "label": "大于等于30天",
          "minDays": 30,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_004672.html",
      "fetchedAt": "2026-12-15T12:05:12.259Z",
      "pairId": "bond_short_hx",
      "group": "bond_short",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "004673",
      "name": "华夏短债债券C",
      "type": "债券型-中短债",
      "manager": "华夏基金",
      "established": "2017-12-06",
      "scaleYi": 17.87,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.3,
        "custodyPct": 0.1,
        "salesPct": 0.1,
        "opPct": 0.5
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于30天",
          "minDays": 7,
          "maxDays": 29,
          "ratePct": 0.1
        },
        {
          "label": "大于等于30天",
          "minDays": 30,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_004673.html",
      "fetchedAt": "2026-12-15T12:05:12.310Z",
      "pairId": "bond_short_hx",
      "group": "bond_short",
      "shareClass": "C",
      "catalogNote": ""
    },
    {
      "code": "014430",
      "name": "南方中证同业存单AAA指数7天持有A",
      "type": "指数型-固收",
      "manager": "南方基金",
      "established": "2021-12-20",
      "scaleYi": 76.62,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "限大额",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "500.00万元",
      "dailyLimitYuan": 5000000,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.2,
        "custodyPct": 0.05,
        "salesPct": 0.2,
        "opPct": 0.45
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "---",
          "minDays": 0,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_014430.html",
      "fetchedAt": "2026-12-15T12:05:13.118Z",
      "pairId": "cash_cd_nf",
      "group": "cash",
      "shareClass": "A",
      "catalogNote": "7 天持有期：7 天内不可赎回"
    },
    {
      "code": "000198",
      "name": "天弘余额宝货币",
      "type": "货币型-普通货币",
      "manager": "天弘基金",
      "established": "2013-05-29",
      "scaleYi": 6451.36,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "不支持",
      "sipSupported": true,
      "dailyLimitText": "—",
      "dailyLimitYuan": null,
      "minPurchaseText": "—",
      "minPurchaseYuan": null,
      "minSipText": "—",
      "confirmBuy": "",
      "confirmSell": "",
      "fees": {
        "mgmtPct": 0.3,
        "custodyPct": 0.07,
        "salesPct": 0.25,
        "opPct": 0.62
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "本基金不收取赎回费用。",
          "minDays": 0,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "强制赎回费等特殊条款以基金合同为准",
      "platformNote": "天天基金未代销/无代销数据；限额与费率以实际销售平台（如支付宝、银行）为准",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_000198.html",
      "fetchedAt": "2026-12-15T12:05:13.577Z",
      "pairId": "cash_yeb",
      "group": "cash",
      "shareClass": "货币",
      "catalogNote": ""
    },
    {
      "code": "008142",
      "name": "工银黄金ETF联接A",
      "type": "指数型-其他",
      "manager": "工银瑞信基金",
      "established": "2020-05-21",
      "scaleYi": 19.54,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0,
        "opPct": 0.2
      },
      "purchaseTiers": [
        {
          "label": "小于100万元",
          "minYuan": 0,
          "maxYuan": 999999.99,
          "currentRatePct": 0.05,
          "currentFixedYuan": null,
          "originalRatePct": 0.5,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于100万元，小于300万元",
          "minYuan": 1000000,
          "maxYuan": 2999999.99,
          "currentRatePct": 0.03,
          "currentFixedYuan": null,
          "originalRatePct": 0.3,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于300万元，小于500万元",
          "minYuan": 3000000,
          "maxYuan": 4999999.99,
          "currentRatePct": 0.01,
          "currentFixedYuan": null,
          "originalRatePct": 0.1,
          "originalFixedYuan": null
        },
        {
          "label": "大于等于500万元",
          "minYuan": 5000000,
          "maxYuan": null,
          "currentRatePct": null,
          "currentFixedYuan": 1000,
          "originalRatePct": null,
          "originalFixedYuan": 1000
        }
      ],
      "purchaseHasDiscount": true,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于1年",
          "minDays": 7,
          "maxDays": 364,
          "ratePct": 0.1
        },
        {
          "label": "大于等于1年",
          "minDays": 365,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_008142.html",
      "fetchedAt": "2026-12-15T12:05:14.007Z",
      "pairId": "gold_icbc",
      "group": "gold",
      "shareClass": "A",
      "catalogNote": ""
    },
    {
      "code": "008143",
      "name": "工银黄金ETF联接C",
      "type": "指数型-其他",
      "manager": "工银瑞信基金",
      "established": "2020-05-21",
      "scaleYi": 13.76,
      "scaleDate": "2026-09-30",
      "purchaseStatus": "开放申购",
      "redeemStatus": "开放赎回",
      "sipStatus": "支持",
      "sipSupported": true,
      "dailyLimitText": "无限额",
      "dailyLimitYuan": null,
      "minPurchaseText": "10.00元",
      "minPurchaseYuan": 10,
      "minSipText": "10.00元",
      "confirmBuy": "T+1",
      "confirmSell": "T+1",
      "fees": {
        "mgmtPct": 0.15,
        "custodyPct": 0.05,
        "salesPct": 0.35,
        "opPct": 0.55
      },
      "purchaseTiers": [
        {
          "label": "---",
          "minYuan": 0,
          "maxYuan": null,
          "currentRatePct": 0,
          "currentFixedYuan": null,
          "originalRatePct": 0,
          "originalFixedYuan": null
        }
      ],
      "purchaseHasDiscount": false,
      "redeemTiers": [
        {
          "label": "小于7天",
          "minDays": 0,
          "maxDays": 6,
          "ratePct": 1.5
        },
        {
          "label": "大于等于7天，小于30天",
          "minDays": 7,
          "maxDays": 29,
          "ratePct": 0.1
        },
        {
          "label": "大于等于30天",
          "minDays": 30,
          "maxDays": null,
          "ratePct": 0
        }
      ],
      "specialRedeemNote": "",
      "platformNote": "",
      "sourceUrl": "https://fundf10.eastmoney.com/jjfl_008143.html",
      "fetchedAt": "2026-12-15T12:05:12.499Z",
      "pairId": "gold_icbc",
      "group": "gold",
      "shareClass": "C",
      "catalogNote": ""
    }
  ],
  "valuations": [
    {
      "code": "000300.SH",
      "name": "沪深300",
      "category": "A股宽基",
      "role": "A股核心宽基",
      "historyNote": "",
      "pe": 13.33,
      "pePct": 62.8,
      "pb": 1.36,
      "pbPct": 30.4,
      "dividendYield": 3.09,
      "erp": 6,
      "erpPct": 81.3,
      "erpRatio": 5,
      "erpRatioPct": 99.4,
      "close": 3991.33,
      "ytd": -13.79,
      "rawLabel": "中性",
      "updateDate": "2026-12-15",
      "insufficientHistory": false,
      "historyStart": "",
      "detailLevel": "中性",
      "sourceStatusText": "从近10年看，沪深300指数估值中，比历史上62.77%的时间都要贵，可以均衡配置"
    },
    {
      "code": "000905.SH",
      "name": "中证500",
      "category": "A股宽基",
      "role": "A股中盘",
      "historyNote": "",
      "pe": 26.18,
      "pePct": 47.9,
      "pb": 1.91,
      "pbPct": 50.5,
      "dividendYield": 1.78,
      "erp": 2.32,
      "erpPct": 95.6,
      "erpRatio": 2.54,
      "erpRatioPct": 99.9,
      "close": 6556.75,
      "ytd": -12.17,
      "rawLabel": "中性",
      "updateDate": "2026-12-15",
      "insufficientHistory": false,
      "historyStart": "",
      "detailLevel": "中性",
      "sourceStatusText": "从近10年看，中证500指数估值中，比历史上47.94%的时间都要贵，可以均衡配置"
    },
    {
      "code": "000852.SH",
      "name": "中证1000",
      "category": "A股宽基",
      "role": "A股小盘",
      "historyNote": "",
      "pe": 36.25,
      "pePct": 30.9,
      "pb": 1.94,
      "pbPct": 11.8,
      "dividendYield": 1.34,
      "erp": 1.26,
      "erpPct": 98.7,
      "erpRatio": 1.84,
      "erpRatioPct": 99.8,
      "close": 6195.61,
      "ytd": -18.43,
      "rawLabel": "中性",
      "updateDate": "2026-12-15",
      "insufficientHistory": false,
      "historyStart": "",
      "detailLevel": "中性",
      "sourceStatusText": "从近10年看，中证1000指数估值中，比历史上30.89%的时间都要贵，可以均衡配置"
    },
    {
      "code": "000922.CSI",
      "name": "中证红利",
      "category": "A股策略",
      "role": "高股息/价值",
      "historyNote": "",
      "pe": 8.94,
      "pePct": 84,
      "pb": 0.86,
      "pbPct": 54.8,
      "dividendYield": 4.58,
      "erp": 9.68,
      "erpPct": 33.2,
      "erpRatio": 7.45,
      "erpRatioPct": 94.8,
      "close": 5606.22,
      "ytd": 1.86,
      "rawLabel": "较高",
      "updateDate": "2026-12-15",
      "insufficientHistory": false,
      "historyStart": "",
      "detailLevel": "较高",
      "sourceStatusText": "从近10年看，中证红利指数估值高，比历史上84.01%的时间都要贵，可以少配"
    },
    {
      "code": "HSI.HI",
      "name": "恒生指数",
      "category": "港股",
      "role": "港股大盘",
      "historyNote": "",
      "pe": 9.89,
      "pePct": 34.9,
      "pb": 1.21,
      "pbPct": 74.8,
      "dividendYield": 4.02,
      "erp": 8.61,
      "erpPct": 85.6,
      "erpRatio": 6.73,
      "erpRatioPct": 99.4,
      "close": 22126.36,
      "ytd": -13.67,
      "rawLabel": "中性",
      "updateDate": "2026-12-15",
      "insufficientHistory": false,
      "historyStart": "",
      "detailLevel": "中性",
      "sourceStatusText": "从近10年看，恒生指数指数估值中，比历史上34.87%的时间都要贵，可以均衡配置"
    },
    {
      "code": "HSTECH.HI",
      "name": "恒生科技",
      "category": "港股",
      "role": "港股科技",
      "historyNote": "指数 2020-07 发布，历史分位仅约 5-6 年，分位参考性弱于 10 年数据",
      "pe": 17.12,
      "pePct": 2.9,
      "pb": 2.41,
      "pbPct": 21.8,
      "dividendYield": 1.59,
      "erp": 4.34,
      "erpPct": 99.1,
      "erpRatio": 3.89,
      "erpRatioPct": 99.9,
      "close": 3596.52,
      "ytd": -34.8,
      "rawLabel": "极低",
      "updateDate": "2026-12-15",
      "insufficientHistory": true,
      "historyStart": "2020-07-27",
      "detailLevel": "极低",
      "sourceStatusText": "从近10年看，恒生科技指数指数估值极低，比历史上2.85%的时间都要贵，可以多配"
    },
    {
      "code": "SPX.GI",
      "name": "标普500",
      "category": "美股",
      "role": "美股大盘",
      "historyNote": "",
      "pe": 21.75,
      "pePct": 17.7,
      "pb": 5.08,
      "pbPct": 91.1,
      "dividendYield": 1.15,
      "erp": -0.26,
      "erpPct": 25.9,
      "erpRatio": 0.95,
      "erpRatioPct": 26.4,
      "close": 6984.58,
      "ytd": 2.03,
      "rawLabel": "较低",
      "updateDate": "2026-12-14",
      "insufficientHistory": false,
      "historyStart": "",
      "detailLevel": "较低",
      "sourceStatusText": "从近10年看，标普500指数估值低，比历史上17.73%的时间都要贵，可以多配"
    },
    {
      "code": "NDX.GI",
      "name": "纳斯达克100",
      "category": "美股",
      "role": "美股科技",
      "historyNote": "",
      "pe": 24.49,
      "pePct": 9.6,
      "pb": 9.54,
      "pbPct": 88.1,
      "dividendYield": 0.55,
      "erp": -0.78,
      "erpPct": 33.7,
      "erpRatio": 0.84,
      "erpRatioPct": 34.2,
      "close": 25951.63,
      "ytd": 2.78,
      "rawLabel": "极低",
      "updateDate": "2026-12-14",
      "insufficientHistory": false,
      "historyStart": "",
      "detailLevel": "极低",
      "sourceStatusText": "从近10年看，纳斯达克100指数估值极低，比历史上9.63%的时间都要贵，可以多配"
    }
  ],
  "macro": {
    "date": "2026-12-15",
    "china2y": 1.0778,
    "china5y": 1.238,
    "china10y": 1.501,
    "china30y": 1.938,
    "chinaSpread10_2": 0.4232,
    "us2y": null,
    "us5y": null,
    "us10y": null,
    "us30y": null,
    "usSpread10_2": null
  }
};
