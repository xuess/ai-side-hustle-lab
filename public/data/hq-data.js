/* 自动生成：scripts/build-hq-data.mjs；源数据为 src/data/directions.ts 与 src/data/plan.ts */
window.HQ_DATA = {
  "generatedAt": "2026-12-15T12:05:14.698Z",
  "families": [
    {
      "id": "video",
      "label": "AI 视频",
      "en": "VIDEO",
      "desc": "口播、广告片、无脸频道、数字人。",
      "color": "var(--lime)"
    },
    {
      "id": "visual",
      "label": "AI 图像",
      "en": "VISUAL",
      "desc": "电商图、肖像、老照片、品牌视觉。",
      "color": "var(--orange)"
    },
    {
      "id": "service",
      "label": "AI 服务",
      "en": "SERVICE",
      "desc": "客服、自动化、内容代运营、Agent。",
      "color": "var(--sky)"
    },
    {
      "id": "coach",
      "label": "AI 指导",
      "en": "COACH",
      "desc": "陪跑、内训、1v1 教练。",
      "color": "var(--pink)"
    },
    {
      "id": "invest",
      "label": "AI 投研",
      "en": "RESEARCH",
      "desc": "投研内容、财报分析、行业研究。",
      "color": "var(--violet)"
    },
    {
      "id": "product",
      "label": "AI 产品",
      "en": "PRODUCT",
      "desc": "模板、数字产品、跨境 listing。",
      "color": "var(--amber)"
    }
  ],
  "directions": [
    {
      "id": "video-avatar",
      "index": 1,
      "name": "AI 数字人 / 口播短视频代运营",
      "family": "video",
      "tagline": "老板不用出镜，也能每天发一条。",
      "oneLiner": "为本地商家、专家、课程老师做 AI 口播和数字人短视频，包月 12-20 条，含选题、脚本、封面、发布。",
      "cost": {
        "min": 0,
        "max": 1500,
        "note": "主要是工具订阅和样片，不需要设备。",
        "items": [
          {
            "label": "AI 视频 / 数字人订阅",
            "amount": "¥0-600"
          },
          {
            "label": "配音 / 剪辑工具",
            "amount": "¥0-300"
          },
          {
            "label": "样片 / 道具",
            "amount": "¥0-300"
          },
          {
            "label": "备用金",
            "amount": "¥0-300"
          }
        ]
      },
      "pricing": {
        "model": "月度内容包 + 单条定制",
        "range": "¥1,500-4,000 / 月 / 客户；单条 ¥100-300",
        "note": "首月可 5 折换案例；不承诺播放量和成交。"
      },
      "firstSale": {
        "min": 2,
        "max": 4
      },
      "monthly": {
        "min": 3000,
        "max": 12000
      },
      "hours": "每周 8-15 小时",
      "scores": {
        "speed": 4,
        "ticket": 3,
        "leverage": 3,
        "moat": 3,
        "ease": 3,
        "social": 5
      },
      "deliverables": [
        "12-20 条视频",
        "选题与脚本",
        "封面",
        "发布",
        "月度数据复盘"
      ],
      "channels": [
        "本地商家群",
        "美团/点评商家",
        "小红书同城",
        "抖音同城",
        "异业合作（摄影/代运营/供应链）"
      ],
      "risks": [
        "平台对 AI 生成内容有标识要求，提前看清规则。",
        "使用老板肖像/声音要书面授权。",
        "客户要“爆款”，你要把预期拉回“稳定交付 + 可测试”。"
      ],
      "kill": "30 家触达 < 3 家愿意看样片：换行业或换人群，不要加预算。",
      "compliance": "AI 生成内容按平台要求标识；使用老板肖像/声音需书面授权；不承诺流量和销量；遵守广告法。",
      "fit": {
        "traits": [
          "video",
          "people",
          "sales",
          "local",
          "writing"
        ],
        "aiLevel": 2,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 8,
        "remote": false
      }
    },
    {
      "id": "service-local",
      "index": 2,
      "name": "AI 本地商家内容代运营",
      "family": "service",
      "tagline": "一个老板，一个月，12 条能发的内容。",
      "oneLiner": "为餐饮、美业、宠物、教培等本地商家做 AI 图文 + 短视频 + 评价回复，按月收费。",
      "cost": {
        "min": 300,
        "max": 1500,
        "note": "主要是拍摄道具、素材和交通。",
        "items": [
          {
            "label": "拍摄道具 / 背景",
            "amount": "¥0-500"
          },
          {
            "label": "剪辑 / 设计工具",
            "amount": "¥0-300"
          },
          {
            "label": "交通 / 探店",
            "amount": "¥0-500"
          },
          {
            "label": "备用金",
            "amount": "¥0-200"
          }
        ]
      },
      "pricing": {
        "model": "轻量月包",
        "range": "¥1,500-4,000 / 月 / 客户；单条 ¥100-300",
        "note": "只承诺交付数量和修改次数，不承诺爆款和涨粉。"
      },
      "firstSale": {
        "min": 2,
        "max": 4
      },
      "monthly": {
        "min": 3000,
        "max": 10000
      },
      "hours": "每周 8-12 小时",
      "scores": {
        "speed": 4,
        "ticket": 3,
        "leverage": 3,
        "moat": 3,
        "ease": 4,
        "social": 5
      },
      "deliverables": [
        "12 条图文或 4 条短视频",
        "封面与标题",
        "评论回复模板",
        "月度数据复盘"
      ],
      "channels": [
        "小红书同城",
        "抖音本地",
        "商家群",
        "扫街",
        "异业合作"
      ],
      "risks": [
        "无限改稿：报价单写死修改次数。",
        "账号归属客户，做起来后可能被替换。用流程和案例建立壁垒。",
        "老板要“爆款”，你要把预期拉回“稳定交付 + 可测试”。"
      ],
      "kill": "30 家触达 < 3 家愿意看样片：换行业或换渠道。",
      "compliance": "遵守广告法；不刷评；AI 生成内容按平台要求标识；账号归属与授权写清。",
      "fit": {
        "traits": [
          "video",
          "people",
          "writing",
          "sales",
          "local"
        ],
        "aiLevel": 2,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 8,
        "remote": false
      }
    },
    {
      "id": "visual-ecom",
      "index": 3,
      "name": "AI 电商视觉包",
      "family": "visual",
      "tagline": "让产品图先赢一半。",
      "oneLiner": "为淘宝、拼多多、独立站、跨境卖家做主图、详情页、场景图、模特图和广告图。",
      "cost": {
        "min": 300,
        "max": 1500,
        "note": "主要是图像工具、样片和素材。",
        "items": [
          {
            "label": "AI 图像订阅",
            "amount": "¥100-500"
          },
          {
            "label": "修图 / 排版工具",
            "amount": "¥0-300"
          },
          {
            "label": "样片 / 素材",
            "amount": "¥0-400"
          },
          {
            "label": "备用金",
            "amount": "¥0-300"
          }
        ]
      },
      "pricing": {
        "model": "按张 / 按套 / 月包",
        "range": "¥50-300 / 张；套餐 ¥800-3,000；月包 ¥2,000-6,000",
        "note": "修改 2 次；跨境/多尺寸另计。"
      },
      "firstSale": {
        "min": 1,
        "max": 3
      },
      "monthly": {
        "min": 2000,
        "max": 10000
      },
      "hours": "每周 6-12 小时",
      "scores": {
        "speed": 4,
        "ticket": 3,
        "leverage": 3,
        "moat": 2,
        "ease": 3,
        "social": 4
      },
      "deliverables": [
        "主图 / 详情页 / 场景图 / 模特图",
        "尺寸适配",
        "2 次修改"
      ],
      "channels": [
        "闲鱼",
        "拼多多商家群",
        "跨境卖家群",
        "小红书",
        "代运营合作"
      ],
      "risks": [
        "侵权：品牌、模特、素材",
        "平台图规",
        "色差/产品失真",
        "客户审美分歧"
      ],
      "kill": "20 个卖家 < 5 个试单：换品类或换渠道。",
      "compliance": "不使用未授权品牌/模特/素材；不虚假宣传；按平台图片规范交付。",
      "fit": {
        "traits": [
          "visual",
          "product",
          "sales"
        ],
        "aiLevel": 2,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 6,
        "remote": true
      }
    },
    {
      "id": "coach-cohort",
      "index": 4,
      "name": "AI 工具实战陪跑营",
      "family": "coach",
      "tagline": "不教 100 个工具，只带你做出 1 个结果。",
      "oneLiner": "7-30 天小班陪跑：做出第一条 AI 视频、第一个 AI 客服、第一份 AI 投研报告。",
      "cost": {
        "min": 0,
        "max": 1000,
        "note": "主要是会议、资料和小范围推广。",
        "items": [
          {
            "label": "会议 / 社群工具",
            "amount": "¥0-300"
          },
          {
            "label": "资料 / 模板",
            "amount": "¥0-300"
          },
          {
            "label": "小范围推广",
            "amount": "¥0-400"
          }
        ]
      },
      "pricing": {
        "model": "小班门票 / 企业内训",
        "range": "¥99-999 / 人；20-30 人/期；企业 ¥2,000-8,000 / 场",
        "note": "先卖 10 个名额再写课；卖不动说明主题不够具体。"
      },
      "firstSale": {
        "min": 3,
        "max": 6
      },
      "monthly": {
        "min": 3000,
        "max": 15000
      },
      "hours": "每周 6-12 小时",
      "scores": {
        "speed": 3,
        "ticket": 3,
        "leverage": 4,
        "moat": 3,
        "ease": 2,
        "social": 5
      },
      "deliverables": [
        "4 次直播",
        "作业点评",
        "模板包",
        "结营展示",
        "30 天答疑"
      ],
      "channels": [
        "小红书",
        "公众号",
        "即刻",
        "社群",
        "前同事",
        "合作方"
      ],
      "risks": [
        "交付重：先做 10-15 人",
        "退款/差评：明确“不保证结果”",
        "学员差异大：设置门槛"
      ],
      "kill": "预售 2 周 < 5 人：主题或信任不够，先做免费分享验证。",
      "compliance": "不承诺收入/结果；明确交付与退款规则；遵守广告法。",
      "fit": {
        "traits": [
          "teaching",
          "people",
          "writing"
        ],
        "aiLevel": 2,
        "onCamera": "any",
        "capital": "low",
        "inventory": false,
        "minHours": 6,
        "remote": true
      }
    },
    {
      "id": "invest-research",
      "index": 5,
      "name": "AI 财报 / 行业研究助手",
      "family": "invest",
      "tagline": "把 3 天的行业研究，压到 3 小时。",
      "oneLiner": "为小基金、咨询公司、企业战略/出海团队做 AI 辅助的财报摘要、竞品分析、行业地图和尽调资料包。",
      "cost": {
        "min": 500,
        "max": 2000,
        "note": "主要是模型、数据源和交付设计。",
        "items": [
          {
            "label": "模型 / 数据 API",
            "amount": "¥200-800"
          },
          {
            "label": "数据源 / 报告",
            "amount": "¥0-500"
          },
          {
            "label": "设计 / 交付",
            "amount": "¥0-400"
          },
          {
            "label": "备用金",
            "amount": "¥0-300"
          }
        ]
      },
      "pricing": {
        "model": "项目 + 月度维护",
        "range": "¥2,000-10,000 / 项目；¥1,000-3,000 / 月",
        "note": "先做 1 份样本报告，再签项目；不构成投资建议。"
      },
      "firstSale": {
        "min": 3,
        "max": 6
      },
      "monthly": {
        "min": 4000,
        "max": 15000
      },
      "hours": "每周 8-15 小时",
      "scores": {
        "speed": 3,
        "ticket": 4,
        "leverage": 4,
        "moat": 4,
        "ease": 2,
        "social": 3
      },
      "deliverables": [
        "财报摘要",
        "竞品表",
        "行业地图",
        "来源清单",
        "1 页纸结论"
      ],
      "channels": [
        "小基金/咨询",
        "企业战略/出海团队",
        "LinkedIn",
        "行业社群",
        "前同事"
      ],
      "risks": [
        "数据错误",
        "保密",
        "合规",
        "客户预期"
      ],
      "kill": "20 个机构 < 3 个试单：换行业或换交付物。",
      "compliance": "只用公开/授权数据；签保密协议；不构成投资建议；标注来源；遵守证券/数据法规。",
      "fit": {
        "traits": [
          "research",
          "writing",
          "investing",
          "tech"
        ],
        "aiLevel": 3,
        "onCamera": "no",
        "capital": "mid",
        "inventory": false,
        "minHours": 8,
        "remote": true
      }
    },
    {
      "id": "product-templates",
      "index": 6,
      "name": "AI 数字产品 / 模板商店",
      "family": "product",
      "tagline": "把一次做对的工作流，卖给 100 个人。",
      "oneLiner": "卖 AI 提示词包、工作流模板、Notion/飞书模板、视频/图像预设、行业 SOP。",
      "cost": {
        "min": 0,
        "max": 500,
        "note": "你现有的文件和工具就是生产资料。",
        "items": [
          {
            "label": "设计/排版工具",
            "amount": "¥0-200"
          },
          {
            "label": "网盘/自动发货",
            "amount": "¥0-100"
          },
          {
            "label": "样品/素材",
            "amount": "¥0-200"
          }
        ]
      },
      "pricing": {
        "model": "单份 / 套装 / 定制",
        "range": "¥19-199 / 份；¥49-299 / 套；定制 ¥500-2,000",
        "note": "低价引流，高价定制；不要只卖“资料包”，要卖“结果”。"
      },
      "firstSale": {
        "min": 1,
        "max": 3
      },
      "monthly": {
        "min": 1000,
        "max": 8000
      },
      "hours": "每周 3-8 小时",
      "scores": {
        "speed": 4,
        "ticket": 2,
        "leverage": 5,
        "moat": 2,
        "ease": 5,
        "social": 2
      },
      "deliverables": [
        "模板文件",
        "使用说明",
        "10 分钟演示视频",
        "更新权限"
      ],
      "channels": [
        "闲鱼",
        "拼多多",
        "小红书",
        "行业群",
        "公众号",
        "Gumroad"
      ],
      "risks": [
        "盗版",
        "同质化",
        "平台规则",
        "低客单"
      ],
      "kill": "上架 2 周没有自然咨询：换品类或换平台。",
      "compliance": "原创/授权素材；不卖盗版；遵守平台虚拟商品规则。",
      "fit": {
        "traits": [
          "product",
          "writing",
          "creative"
        ],
        "aiLevel": 2,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 3,
        "remote": true
      }
    },
    {
      "id": "video-ad",
      "index": 7,
      "name": "AI 广告片 / 产品视频",
      "family": "video",
      "tagline": "把一张产品图，变成 15 秒能投的广告。",
      "oneLiner": "为电商品牌和独立站做 AI 产品视频、场景图、模特图和 15-30 秒投放素材。",
      "cost": {
        "min": 500,
        "max": 2000,
        "note": "主要是视频/图像工具和样片。",
        "items": [
          {
            "label": "AI 视频/图像订阅",
            "amount": "¥200-800"
          },
          {
            "label": "样片/素材",
            "amount": "¥100-500"
          },
          {
            "label": "设计/剪辑",
            "amount": "¥0-400"
          },
          {
            "label": "备用金",
            "amount": "¥0-300"
          }
        ]
      },
      "pricing": {
        "model": "按条 / 月包 / 加急",
        "range": "¥300-1,500 / 条；¥2,000-6,000 / 月；加急 +30%",
        "note": "按投放素材数量报价，不按“创意”无限改。"
      },
      "firstSale": {
        "min": 2,
        "max": 4
      },
      "monthly": {
        "min": 3000,
        "max": 12000
      },
      "hours": "每周 8-15 小时",
      "scores": {
        "speed": 3,
        "ticket": 3,
        "leverage": 3,
        "moat": 3,
        "ease": 2,
        "social": 4
      },
      "deliverables": [
        "15-30 秒视频",
        "场景图",
        "模特图",
        "字幕",
        "尺寸适配"
      ],
      "channels": [
        "电商群",
        "跨境群",
        "小红书",
        "代运营",
        "广告投放服务商"
      ],
      "risks": [
        "版权/商标",
        "产品失真",
        "广告审核",
        "客户要“爆款”"
      ],
      "kill": "20 个卖家 < 3 个试单：换品类或换渠道。",
      "compliance": "不伪造产品效果；不使用未授权品牌/模特；遵守广告法；AI 生成内容按平台要求标识。",
      "fit": {
        "traits": [
          "visual",
          "video",
          "sales",
          "product"
        ],
        "aiLevel": 2,
        "onCamera": "no",
        "capital": "mid",
        "inventory": false,
        "minHours": 8,
        "remote": true
      }
    },
    {
      "id": "service-cs",
      "index": 8,
      "name": "AI 客服 / 销售线索自动化",
      "family": "service",
      "tagline": "让每一条咨询，都有人回。",
      "oneLiner": "为本地商家、电商、教育机构搭 AI 客服、自动报价、线索跟进和预约提醒。",
      "cost": {
        "min": 0,
        "max": 1500,
        "note": "主要是 Agent、模型和测试账号。",
        "items": [
          {
            "label": "Agent/自动化订阅",
            "amount": "¥0-500"
          },
          {
            "label": "模型 API",
            "amount": "¥0-300"
          },
          {
            "label": "测试账号",
            "amount": "¥0-300"
          },
          {
            "label": "备用金",
            "amount": "¥0-400"
          }
        ]
      },
      "pricing": {
        "model": "搭建 + 月度维护",
        "range": "搭建 ¥2,000-8,000；维护 ¥800-3,000 / 月",
        "note": "先卖 599-999 元诊断，再升级项目。"
      },
      "firstSale": {
        "min": 2,
        "max": 5
      },
      "monthly": {
        "min": 3000,
        "max": 15000
      },
      "hours": "每周 8-15 小时",
      "scores": {
        "speed": 4,
        "ticket": 4,
        "leverage": 4,
        "moat": 4,
        "ease": 3,
        "social": 4
      },
      "deliverables": [
        "流程图",
        "知识库",
        "自动回复/报价",
        "人工兜底",
        "周报"
      ],
      "channels": [
        "本地商家群",
        "电商群",
        "教育机构",
        "企微私信",
        "前同事"
      ],
      "risks": [
        "需求蔓延",
        "数据泄露",
        "答错",
        "工具涨价"
      ],
      "kill": "20 家 < 3 家看 demo：换行业或换流程。",
      "compliance": "客户数据授权/脱敏；人工兜底；不承诺 100% 准确；遵守行业与平台规定。",
      "fit": {
        "traits": [
          "tech",
          "sales",
          "people"
        ],
        "aiLevel": 3,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 8,
        "remote": false
      }
    },
    {
      "id": "visual-portrait",
      "index": 9,
      "name": "AI 宠物 / 家庭肖像 + 实体礼物",
      "family": "visual",
      "tagline": "把一张照片，变成会被保存的礼物。",
      "oneLiner": "AI 宠物/家庭插画、纪念相册、婚礼请柬、个性化绘本，数字文件 + 实体打印。",
      "cost": {
        "min": 300,
        "max": 1500,
        "note": "主要是工具、样片和包装。",
        "items": [
          {
            "label": "AI 工具",
            "amount": "¥100-500"
          },
          {
            "label": "样片打印",
            "amount": "¥100-600"
          },
          {
            "label": "包装/快递",
            "amount": "¥100-400"
          }
        ]
      },
      "pricing": {
        "model": "按件 / 加急 / 实体升级",
        "range": "¥49-399 / 件；相册 ¥299-999；加急 +30%",
        "note": "数字文件是基础，实体相册/相框能把客单价拉高。"
      },
      "firstSale": {
        "min": 1,
        "max": 2
      },
      "monthly": {
        "min": 2000,
        "max": 8000
      },
      "hours": "每周 5-10 小时",
      "scores": {
        "speed": 5,
        "ticket": 2,
        "leverage": 3,
        "moat": 2,
        "ease": 4,
        "social": 3
      },
      "deliverables": [
        "高清文件",
        "打印版",
        "2 次修改",
        "授权说明"
      ],
      "channels": [
        "小红书",
        "闲鱼",
        "抖音",
        "朋友圈",
        "宠物店/照相馆"
      ],
      "risks": [
        "肖像权",
        "风格同质化",
        "客户审美分歧",
        "打印色差"
      ],
      "kill": "20 条内容 < 5 个咨询：换风格或换人群。",
      "compliance": "客户素材授权；AI 辅助创作说明；不擅自商用他人肖像。",
      "fit": {
        "traits": [
          "visual",
          "creative",
          "writing"
        ],
        "aiLevel": 2,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 5,
        "remote": true
      }
    },
    {
      "id": "coach-enterprise",
      "index": 10,
      "name": "企业 AI 内训 / 工作坊",
      "family": "coach",
      "tagline": "把 AI 从“老板焦虑”变成“员工会用”。",
      "oneLiner": "为本地企业、agency、传统团队做 2-4 小时 AI 工作坊：场景盘点、工具实操、SOP 落地。",
      "cost": {
        "min": 500,
        "max": 2000,
        "note": "主要是课件、演示账号和交通。",
        "items": [
          {
            "label": "课件/设计",
            "amount": "¥0-500"
          },
          {
            "label": "演示账号/工具",
            "amount": "¥0-500"
          },
          {
            "label": "交通/物料",
            "amount": "¥0-500"
          },
          {
            "label": "备用金",
            "amount": "¥0-500"
          }
        ]
      },
      "pricing": {
        "model": "单场 / 系列课",
        "range": "¥2,000-8,000 / 场；系列课 ¥8,000-30,000",
        "note": "先做 1 场试讲，再谈系列；不承诺具体提效数字。"
      },
      "firstSale": {
        "min": 3,
        "max": 6
      },
      "monthly": {
        "min": 4000,
        "max": 20000
      },
      "hours": "每周 6-12 小时",
      "scores": {
        "speed": 3,
        "ticket": 4,
        "leverage": 4,
        "moat": 4,
        "ease": 2,
        "social": 4
      },
      "deliverables": [
        "2-4 小时工作坊",
        "课件",
        "练习",
        "SOP",
        "30 天答疑"
      ],
      "channels": [
        "HR 群",
        "本地商会",
        "创业社群",
        "培训机构",
        "前同事"
      ],
      "risks": [
        "决策慢",
        "预算",
        "讲师竞争",
        "内容同质化"
      ],
      "kill": "20 个 HR < 2 个试讲：换行业或换切入场景。",
      "compliance": "不泄露企业数据；不承诺具体提效数字；签合同/开发票。",
      "fit": {
        "traits": [
          "teaching",
          "people",
          "industry"
        ],
        "aiLevel": 3,
        "onCamera": "yes",
        "capital": "mid",
        "inventory": false,
        "minHours": 6,
        "remote": false
      }
    },
    {
      "id": "invest-newsletter",
      "index": 11,
      "name": "AI 辅助投研 Newsletter",
      "family": "invest",
      "tagline": "不荐股，只帮一群人看懂一家公司。",
      "oneLiner": "选一个窄领域（美股 SaaS、A 股消费、跨境出海），用 AI 做财报摘要、行业地图、公司对比，做付费订阅/赞助。",
      "cost": {
        "min": 0,
        "max": 500,
        "note": "几乎零成本，最大投入是持续研究的时间。",
        "items": [
          {
            "label": "研究工具",
            "amount": "¥0-200"
          },
          {
            "label": "数据源",
            "amount": "¥0-200"
          },
          {
            "label": "设计/发布",
            "amount": "¥0-100"
          }
        ]
      },
      "pricing": {
        "model": "免费 + 付费 + 赞助",
        "range": "付费 ¥29-199 / 月；赞助 ¥500-5,000 / 期；年度社群 ¥299-999",
        "note": "前期不要收费，先验证打开率和转发率；不荐股。"
      },
      "firstSale": {
        "min": 8,
        "max": 20
      },
      "monthly": {
        "min": 0,
        "max": 8000
      },
      "hours": "每周 6-12 小时",
      "scores": {
        "speed": 1,
        "ticket": 2,
        "leverage": 5,
        "moat": 4,
        "ease": 3,
        "social": 2
      },
      "deliverables": [
        "每周 1 期",
        "5 条精选",
        "1 个深度分析",
        "来源清单"
      ],
      "channels": [
        "公众号",
        "小报童",
        "Substack",
        "即刻",
        "行业群",
        "LinkedIn"
      ],
      "risks": [
        "合规/荐股",
        "数据错误",
        "市场波动",
        "增长慢"
      ],
      "kill": "8 期打开率 < 25%：换主题或换人群。",
      "compliance": "不构成投资建议；不荐股；披露持仓；数据来源可核验；遵守证券/自媒体法规。",
      "fit": {
        "traits": [
          "research",
          "writing",
          "investing"
        ],
        "aiLevel": 3,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 6,
        "remote": true
      }
    },
    {
      "id": "product-crossborder",
      "index": 12,
      "name": "AI 跨境电商 listing / 本地化",
      "family": "product",
      "tagline": "把一款产品，讲到 5 个国家的买家都懂。",
      "oneLiner": "为跨境卖家做 AI 多语言 listing、产品图、广告文案、客服话术和市场调研。",
      "cost": {
        "min": 300,
        "max": 1500,
        "note": "主要是工具、样片和平台资料。",
        "items": [
          {
            "label": "翻译/文案工具",
            "amount": "¥0-300"
          },
          {
            "label": "图像工具",
            "amount": "¥100-500"
          },
          {
            "label": "平台/样品",
            "amount": "¥0-400"
          },
          {
            "label": "备用金",
            "amount": "¥0-300"
          }
        ]
      },
      "pricing": {
        "model": "月包 / 单条 listing",
        "range": "¥500-3,000 / 月 / 客户；单条 ¥100-500；套餐 ¥2,000-6,000",
        "note": "按平台/语种/SKU 报价，修改 2 次。"
      },
      "firstSale": {
        "min": 2,
        "max": 4
      },
      "monthly": {
        "min": 3000,
        "max": 12000
      },
      "hours": "每周 8-12 小时",
      "scores": {
        "speed": 3,
        "ticket": 3,
        "leverage": 3,
        "moat": 3,
        "ease": 3,
        "social": 4
      },
      "deliverables": [
        "listing",
        "关键词",
        "产品图",
        "广告文案",
        "客服话术"
      ],
      "channels": [
        "跨境卖家群",
        "电商圈",
        "小红书",
        "LinkedIn",
        "代运营"
      ],
      "risks": [
        "平台封号",
        "侵权",
        "翻译错误",
        "文化不适"
      ],
      "kill": "20 个卖家 < 3 个试单：换平台或换品类。",
      "compliance": "遵守平台规则；不侵权商标/专利；遵守广告法；保护数据/隐私。",
      "fit": {
        "traits": [
          "writing",
          "product",
          "sales"
        ],
        "aiLevel": 2,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 8,
        "remote": true
      }
    },
    {
      "id": "video-faceless",
      "index": 13,
      "name": "无脸频道（YouTube / TikTok / 视频号）",
      "family": "video",
      "tagline": "不露脸，做一个能持续更新的垂直频道。",
      "oneLiner": "选一个窄主题，用 AI 脚本/配音/画面批量做 3-8 分钟视频，靠广告、联盟、赞助变现。",
      "cost": {
        "min": 0,
        "max": 1000,
        "note": "主要是工具和素材，不需要设备。",
        "items": [
          {
            "label": "AI 工具",
            "amount": "¥0-400"
          },
          {
            "label": "素材/音乐",
            "amount": "¥0-300"
          },
          {
            "label": "剪辑",
            "amount": "¥0-200"
          },
          {
            "label": "备用金",
            "amount": "¥0-100"
          }
        ]
      },
      "pricing": {
        "model": "平台广告 / 联盟 / 赞助",
        "range": "前期 ¥0；6-12 个月后 ¥1,000-20,000 / 月",
        "note": "这是内容资产，不是首单型副业；前 3 个月可能没有收入。"
      },
      "firstSale": {
        "min": 8,
        "max": 24
      },
      "monthly": {
        "min": 0,
        "max": 10000
      },
      "hours": "每周 6-12 小时",
      "scores": {
        "speed": 1,
        "ticket": 2,
        "leverage": 5,
        "moat": 3,
        "ease": 3,
        "social": 1
      },
      "deliverables": [
        "3-8 分钟视频",
        "脚本",
        "配音",
        "字幕",
        "缩略图"
      ],
      "channels": [
        "YouTube",
        "TikTok",
        "视频号",
        "B站",
        "小红书"
      ],
      "risks": [
        "平台政策",
        "AI 内容限流",
        "版权",
        "变现慢",
        "前期无收入"
      ],
      "kill": "30 条视频 < 1 万播放/无推荐：换主题或换平台。",
      "compliance": "使用可商用素材/音乐；AI 生成内容按平台要求标识；不搬运、不造谣；事实核查。",
      "fit": {
        "traits": [
          "video",
          "writing",
          "research"
        ],
        "aiLevel": 2,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 6,
        "remote": true
      }
    },
    {
      "id": "service-agent",
      "index": 14,
      "name": "AI 工作流 / Agent 搭建",
      "family": "service",
      "tagline": "把重复劳动，变成一条自动跑的流程。",
      "oneLiner": "为 agency、小团队、一人公司搭内容生产、报表、招聘筛选、数据整理、客服等 AI 工作流。",
      "cost": {
        "min": 0,
        "max": 2000,
        "note": "主要是 Agent、API 和测试部署。",
        "items": [
          {
            "label": "Agent/自动化订阅",
            "amount": "¥0-800"
          },
          {
            "label": "API",
            "amount": "¥0-500"
          },
          {
            "label": "测试/部署",
            "amount": "¥0-400"
          },
          {
            "label": "备用金",
            "amount": "¥0-300"
          }
        ]
      },
      "pricing": {
        "model": "项目 + 月度维护",
        "range": "¥3,000-15,000 / 项目；¥1,000-4,000 / 月",
        "note": "先卖诊断，再报项目；范围写死。"
      },
      "firstSale": {
        "min": 3,
        "max": 6
      },
      "monthly": {
        "min": 4000,
        "max": 20000
      },
      "hours": "每周 8-15 小时",
      "scores": {
        "speed": 3,
        "ticket": 4,
        "leverage": 5,
        "moat": 4,
        "ease": 2,
        "social": 4
      },
      "deliverables": [
        "流程图",
        "Agent/自动化",
        "权限设置",
        "SOP",
        "7 天陪跑"
      ],
      "channels": [
        "agency",
        "创业社群",
        "一人公司社群",
        "前同事",
        "LinkedIn"
      ],
      "risks": [
        "范围蔓延",
        "API 成本",
        "数据安全",
        "工具变化"
      ],
      "kill": "20 个团队 < 3 个诊断：换流程或换人群。",
      "compliance": "数据授权；权限最小化；人工复核；不处理未授权敏感数据。",
      "fit": {
        "traits": [
          "tech",
          "product",
          "sales"
        ],
        "aiLevel": 4,
        "onCamera": "no",
        "capital": "mid",
        "inventory": false,
        "minHours": 8,
        "remote": true
      }
    },
    {
      "id": "visual-restore",
      "index": 15,
      "name": "AI 老照片修复 + 家族故事",
      "family": "visual",
      "tagline": "修复一张照片，也修复一段家族记忆。",
      "oneLiner": "老照片修复、上色、动态化，加上家人访谈/文字，做成一本家族小书或纪念视频。",
      "cost": {
        "min": 200,
        "max": 1000,
        "note": "主要是修复工具、打印和包装。",
        "items": [
          {
            "label": "修复/图像工具",
            "amount": "¥100-400"
          },
          {
            "label": "打印/相册",
            "amount": "¥100-400"
          },
          {
            "label": "快递/包装",
            "amount": "¥0-200"
          }
        ]
      },
      "pricing": {
        "model": "按张 / 家族小书 / 纪念视频",
        "range": "¥99-499 / 张；小书 ¥499-1,999；视频 ¥299-999",
        "note": "先做数字修复，再升级实体/访谈。"
      },
      "firstSale": {
        "min": 1,
        "max": 3
      },
      "monthly": {
        "min": 2000,
        "max": 8000
      },
      "hours": "每周 5-10 小时",
      "scores": {
        "speed": 4,
        "ticket": 3,
        "leverage": 3,
        "moat": 3,
        "ease": 4,
        "social": 3
      },
      "deliverables": [
        "修复图",
        "家族小书/视频",
        "访谈记录",
        "2 次修改"
      ],
      "channels": [
        "小红书",
        "朋友圈",
        "社区",
        "照相馆",
        "养老机构"
      ],
      "risks": [
        "隐私",
        "素材丢失",
        "长辈表达",
        "交付周期"
      ],
      "kill": "3 个亲友单后无转介绍：换渠道或换产品。",
      "compliance": "家庭素材授权；备份；不公开客户隐私；AI 修复说明。",
      "fit": {
        "traits": [
          "visual",
          "writing",
          "people"
        ],
        "aiLevel": 1,
        "onCamera": "no",
        "capital": "low",
        "inventory": false,
        "minHours": 5,
        "remote": false
      }
    },
    {
      "id": "coach-1v1",
      "index": 16,
      "name": "1v1 AI 教练 / 职业转型",
      "family": "coach",
      "tagline": "帮你把“想用 AI”变成“已经用上”。",
      "oneLiner": "为职场人/自由职业者做 1v1 AI 教练：选场景、搭工作流、做作品、改简历/接单。",
      "cost": {
        "min": 0,
        "max": 500,
        "note": "几乎零成本，主要是会议和资料。",
        "items": [
          {
            "label": "会议/资料",
            "amount": "¥0-200"
          },
          {
            "label": "工具订阅",
            "amount": "¥0-200"
          },
          {
            "label": "推广",
            "amount": "¥0-100"
          }
        ]
      },
      "pricing": {
        "model": "单次 / 4 次陪跑",
        "range": "¥199-399 / 次；¥999-2,999 / 4 次",
        "note": "先做 3 个免费案例，再收费；不承诺收入/offer。"
      },
      "firstSale": {
        "min": 2,
        "max": 4
      },
      "monthly": {
        "min": 3000,
        "max": 10000
      },
      "hours": "每周 5-10 小时",
      "scores": {
        "speed": 4,
        "ticket": 3,
        "leverage": 3,
        "moat": 3,
        "ease": 3,
        "social": 5
      },
      "deliverables": [
        "诊断",
        "学习计划",
        "作品",
        "复盘",
        "30 天答疑"
      ],
      "channels": [
        "小红书",
        "即刻",
        "脉脉",
        "前同事",
        "社群"
      ],
      "risks": [
        "结果不可控",
        "情绪劳动",
        "退款"
      ],
      "kill": "10 条内容 < 20 个咨询：换人群或换结果。",
      "compliance": "不承诺收入/offer；明确服务边界；保护隐私。",
      "fit": {
        "traits": [
          "teaching",
          "people",
          "writing"
        ],
        "aiLevel": 2,
        "onCamera": "any",
        "capital": "low",
        "inventory": false,
        "minHours": 5,
        "remote": true
      }
    }
  ],
  "plans": {
    "video-avatar": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个行业，做 3 条不同风格的样片，找 10 个老板看。",
        "tasks": [
          {
            "id": "video-avatar-p1-1",
            "text": "写下你的“一句话交付”：为本地商家、专家、课程老师做 AI 口播和数字人短视频，包月 12-20 条，含选题、脚本、封面、发布。"
          },
          {
            "id": "video-avatar-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "video-avatar-p1-3",
            "text": "做一个最小样品：选行业 + 3 条样片。"
          },
          {
            "id": "video-avatar-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥1,500-4,000 / 月 / 客户；单条 ¥100-300。"
          },
          {
            "id": "video-avatar-p1-5",
            "text": "准备工具栈：脚本：ChatGPT / 豆包 / DeepSeek、数字人：HeyGen / 腾讯智影 / 硅基智能、配音：ElevenLabs / 剪映。"
          },
          {
            "id": "video-avatar-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "卖 1 个 5 折首月包，交付 12 条，换案例和数据。",
        "tasks": [
          {
            "id": "video-avatar-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "video-avatar-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "video-avatar-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "video-avatar-p2-4",
            "text": "首单只承诺 2-4 周内能交付的范围。"
          },
          {
            "id": "video-avatar-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "video-avatar-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "整理 1 个前后对比，涨价 20%，请客户转介绍。",
        "tasks": [
          {
            "id": "video-avatar-p3-1",
            "text": "首单交付：12-20 条视频、选题与脚本、封面。"
          },
          {
            "id": "video-avatar-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "video-avatar-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "video-avatar-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "video-avatar-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "video-avatar-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "签 2 个月度客户，把选题/脚本/剪辑做成模板库。",
        "tasks": [
          {
            "id": "video-avatar-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "video-avatar-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "video-avatar-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "video-avatar-p4-4",
            "text": "决定加码还是换方向，对照止损线：30 家触达 < 3 家愿意看样片：换行业或换人群，不要加预算。"
          },
          {
            "id": "video-avatar-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "video-avatar-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "service-local": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个行业，做 3 条样片，带“账号诊断”上门。",
        "tasks": [
          {
            "id": "service-local-p1-1",
            "text": "写下你的“一句话交付”：为餐饮、美业、宠物、教培等本地商家做 AI 图文 + 短视频 + 评价回复，按月收费。"
          },
          {
            "id": "service-local-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "service-local-p1-3",
            "text": "做一个最小样品：选行业 + 3 条样片。"
          },
          {
            "id": "service-local-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥1,500-4,000 / 月 / 客户；单条 ¥100-300。"
          },
          {
            "id": "service-local-p1-5",
            "text": "准备工具栈：文案：ChatGPT / 豆包、图像：即梦 / Canva、视频：剪映 / CapCut。"
          },
          {
            "id": "service-local-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "扫街/私信 30 家，卖 1 个 5 折首月包。",
        "tasks": [
          {
            "id": "service-local-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "service-local-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "service-local-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "service-local-p2-4",
            "text": "首单只承诺 2-4 周内能交付的范围。"
          },
          {
            "id": "service-local-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "service-local-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "交付 12 条，收数据，做 1 页纸复盘。",
        "tasks": [
          {
            "id": "service-local-p3-1",
            "text": "首单交付：12 条图文或 4 条短视频、封面与标题、评论回复模板。"
          },
          {
            "id": "service-local-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "service-local-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "service-local-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "service-local-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "service-local-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "签 2 个月度客户，涨价 20%，做行业模板。",
        "tasks": [
          {
            "id": "service-local-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "service-local-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "service-local-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "service-local-p4-4",
            "text": "决定加码还是换方向，对照止损线：30 家触达 < 3 家愿意看样片：换行业或换渠道。"
          },
          {
            "id": "service-local-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "service-local-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "visual-ecom": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个品类，做 10 张 before/after 样图。",
        "tasks": [
          {
            "id": "visual-ecom-p1-1",
            "text": "写下你的“一句话交付”：为淘宝、拼多多、独立站、跨境卖家做主图、详情页、场景图、模特图和广告图。"
          },
          {
            "id": "visual-ecom-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "visual-ecom-p1-3",
            "text": "做一个最小样品：选品类。"
          },
          {
            "id": "visual-ecom-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥50-300 / 张；套餐 ¥800-3,000；月包 ¥2,000-6,000。"
          },
          {
            "id": "visual-ecom-p1-5",
            "text": "准备工具栈：图像：Midjourney / Flux / 即梦 / 美图、修图：Photoshop / Canva、排版：Figma / Canva。"
          },
          {
            "id": "visual-ecom-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "找 20 个卖家，卖 5 张试单。",
        "tasks": [
          {
            "id": "visual-ecom-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "visual-ecom-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "visual-ecom-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "visual-ecom-p2-4",
            "text": "首单只承诺 1-3 周内能交付的范围。"
          },
          {
            "id": "visual-ecom-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "visual-ecom-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "按点击/转化反馈优化，做月包。",
        "tasks": [
          {
            "id": "visual-ecom-p3-1",
            "text": "首单交付：主图 / 详情页 / 场景图 / 模特图、尺寸适配、2 次修改。"
          },
          {
            "id": "visual-ecom-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "visual-ecom-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "visual-ecom-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "visual-ecom-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "visual-ecom-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "签 3 个卖家，做品类模板。",
        "tasks": [
          {
            "id": "visual-ecom-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "visual-ecom-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "visual-ecom-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "visual-ecom-p4-4",
            "text": "决定加码还是换方向，对照止损线：20 个卖家 < 5 个试单：换品类或换渠道。"
          },
          {
            "id": "visual-ecom-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "visual-ecom-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "coach-cohort": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "定 1 个可展示成果，预售 10 个名额。",
        "tasks": [
          {
            "id": "coach-cohort-p1-1",
            "text": "写下你的“一句话交付”：7-30 天小班陪跑：做出第一条 AI 视频、第一个 AI 客服、第一份 AI 投研报告。"
          },
          {
            "id": "coach-cohort-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "coach-cohort-p1-3",
            "text": "做一个最小样品：定一个可展示成果。"
          },
          {
            "id": "coach-cohort-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥99-999 / 人；20-30 人/期；企业 ¥2,000-8,000 / 场。"
          },
          {
            "id": "coach-cohort-p1-5",
            "text": "准备工具栈：会议：腾讯会议 / 飞书、社群：微信群 / 知识星球、内容：Notion / 飞书。"
          },
          {
            "id": "coach-cohort-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "4 次直播 + 3 个作业，交付第一期。",
        "tasks": [
          {
            "id": "coach-cohort-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "coach-cohort-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "coach-cohort-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "coach-cohort-p2-4",
            "text": "首单只承诺 3-6 周内能交付的范围。"
          },
          {
            "id": "coach-cohort-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "coach-cohort-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "收学员案例，涨价 20%。",
        "tasks": [
          {
            "id": "coach-cohort-p3-1",
            "text": "首单交付：4 次直播、作业点评、模板包。"
          },
          {
            "id": "coach-cohort-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "coach-cohort-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "coach-cohort-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "coach-cohort-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "coach-cohort-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "开第二期/企业版，做 SOP。",
        "tasks": [
          {
            "id": "coach-cohort-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "coach-cohort-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "coach-cohort-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "coach-cohort-p4-4",
            "text": "决定加码还是换方向，对照止损线：预售 2 周 < 5 人：主题或信任不够，先做免费分享验证。"
          },
          {
            "id": "coach-cohort-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "coach-cohort-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "invest-research": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个行业，做 1 份 10 页样本报告。",
        "tasks": [
          {
            "id": "invest-research-p1-1",
            "text": "写下你的“一句话交付”：为小基金、咨询公司、企业战略/出海团队做 AI 辅助的财报摘要、竞品分析、行业地图和尽调资料包。"
          },
          {
            "id": "invest-research-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "invest-research-p1-3",
            "text": "做一个最小样品：选一个行业。"
          },
          {
            "id": "invest-research-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥2,000-10,000 / 项目；¥1,000-3,000 / 月。"
          },
          {
            "id": "invest-research-p1-5",
            "text": "准备工具栈：研究：ChatGPT / Claude / Perplexity、数据：Excel / Python、工商信息：企查查 / 天眼查。"
          },
          {
            "id": "invest-research-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "找 20 个小机构/咨询，卖试单。",
        "tasks": [
          {
            "id": "invest-research-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "invest-research-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "invest-research-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "invest-research-p2-4",
            "text": "首单只承诺 3-6 周内能交付的范围。"
          },
          {
            "id": "invest-research-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "invest-research-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "交付 2 单，收反馈，做行业模板。",
        "tasks": [
          {
            "id": "invest-research-p3-1",
            "text": "首单交付：财报摘要、竞品表、行业地图。"
          },
          {
            "id": "invest-research-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "invest-research-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "invest-research-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "invest-research-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "invest-research-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "签月包，扩展到 2-3 个行业。",
        "tasks": [
          {
            "id": "invest-research-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "invest-research-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "invest-research-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "invest-research-p4-4",
            "text": "决定加码还是换方向，对照止损线：20 个机构 < 3 个试单：换行业或换交付物。"
          },
          {
            "id": "invest-research-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "invest-research-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "product-templates": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个你每周都在做的重复任务。",
        "tasks": [
          {
            "id": "product-templates-p1-1",
            "text": "写下你的“一句话交付”：卖 AI 提示词包、工作流模板、Notion/飞书模板、视频/图像预设、行业 SOP。"
          },
          {
            "id": "product-templates-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "product-templates-p1-3",
            "text": "做一个最小样品：选一个重复任务。"
          },
          {
            "id": "product-templates-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥19-199 / 份；¥49-299 / 套；定制 ¥500-2,000。"
          },
          {
            "id": "product-templates-p1-5",
            "text": "准备工具栈：制作：Notion / 飞书 / Canva、销售：闲鱼 / 小红书 / 小报童 / Gumroad、交付：网盘 / 自动发货。"
          },
          {
            "id": "product-templates-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "做 1 套模板，免费给 20 个同行试用。",
        "tasks": [
          {
            "id": "product-templates-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "product-templates-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "product-templates-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "product-templates-p2-4",
            "text": "首单只承诺 1-3 周内能交付的范围。"
          },
          {
            "id": "product-templates-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "product-templates-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "上架 2 个平台，收反馈，迭代一版。",
        "tasks": [
          {
            "id": "product-templates-p3-1",
            "text": "首单交付：模板文件、使用说明、10 分钟演示视频。"
          },
          {
            "id": "product-templates-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "product-templates-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "product-templates-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "product-templates-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "product-templates-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "做套装/涨价/接定制。",
        "tasks": [
          {
            "id": "product-templates-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "product-templates-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "product-templates-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "product-templates-p4-4",
            "text": "决定加码还是换方向，对照止损线：上架 2 周没有自然咨询：换品类或换平台。"
          },
          {
            "id": "product-templates-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "product-templates-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "video-ad": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个品类，做 3 组 before/after。",
        "tasks": [
          {
            "id": "video-ad-p1-1",
            "text": "写下你的“一句话交付”：为电商品牌和独立站做 AI 产品视频、场景图、模特图和 15-30 秒投放素材。"
          },
          {
            "id": "video-ad-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "video-ad-p1-3",
            "text": "做一个最小样品：选品类。"
          },
          {
            "id": "video-ad-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥300-1,500 / 条；¥2,000-6,000 / 月；加急 +30%。"
          },
          {
            "id": "video-ad-p1-5",
            "text": "准备工具栈：图像：Midjourney / Flux / 即梦、视频：可灵 / Runway / Pika、修图：Photoshop / Canva。"
          },
          {
            "id": "video-ad-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "找 20 个电商卖家，卖 3 条试单。",
        "tasks": [
          {
            "id": "video-ad-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "video-ad-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "video-ad-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "video-ad-p2-4",
            "text": "首单只承诺 2-4 周内能交付的范围。"
          },
          {
            "id": "video-ad-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "video-ad-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "按投放数据优化，做月度素材包。",
        "tasks": [
          {
            "id": "video-ad-p3-1",
            "text": "首单交付：15-30 秒视频、场景图、模特图。"
          },
          {
            "id": "video-ad-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "video-ad-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "video-ad-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "video-ad-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "video-ad-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "签 2 个品牌，做行业模板。",
        "tasks": [
          {
            "id": "video-ad-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "video-ad-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "video-ad-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "video-ad-p4-4",
            "text": "决定加码还是换方向，对照止损线：20 个卖家 < 3 个试单：换品类或换渠道。"
          },
          {
            "id": "video-ad-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "video-ad-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "service-cs": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个行业，做 1 个 3 分钟 demo。",
        "tasks": [
          {
            "id": "service-cs-p1-1",
            "text": "写下你的“一句话交付”：为本地商家、电商、教育机构搭 AI 客服、自动报价、线索跟进和预约提醒。"
          },
          {
            "id": "service-cs-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "service-cs-p1-3",
            "text": "做一个最小样品：选行业 + 1 个流程。"
          },
          {
            "id": "service-cs-p1-4",
            "text": "定一个“试单价”和“正价”，参考：搭建 ¥2,000-8,000；维护 ¥800-3,000 / 月。"
          },
          {
            "id": "service-cs-p1-5",
            "text": "准备工具栈：Agent：Coze / Dify、自动化：n8n / Make / 企微、知识库：飞书 / Notion。"
          },
          {
            "id": "service-cs-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "找 20 家，卖 599-999 元诊断。",
        "tasks": [
          {
            "id": "service-cs-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "service-cs-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "service-cs-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "service-cs-p2-4",
            "text": "首单只承诺 2-5 周内能交付的范围。"
          },
          {
            "id": "service-cs-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "service-cs-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "交付 1 个流程，收维护费。",
        "tasks": [
          {
            "id": "service-cs-p3-1",
            "text": "首单交付：流程图、知识库、自动回复/报价。"
          },
          {
            "id": "service-cs-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "service-cs-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "service-cs-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "service-cs-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "service-cs-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "复制到 3 个客户，做行业模板。",
        "tasks": [
          {
            "id": "service-cs-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "service-cs-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "service-cs-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "service-cs-p4-4",
            "text": "决定加码还是换方向，对照止损线：20 家 < 3 家看 demo：换行业或换流程。"
          },
          {
            "id": "service-cs-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "service-cs-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "visual-portrait": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "定 1 个风格，做 20 张同风格样片。",
        "tasks": [
          {
            "id": "visual-portrait-p1-1",
            "text": "写下你的“一句话交付”：AI 宠物/家庭插画、纪念相册、婚礼请柬、个性化绘本，数字文件 + 实体打印。"
          },
          {
            "id": "visual-portrait-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "visual-portrait-p1-3",
            "text": "做一个最小样品：选风格 + 品类。"
          },
          {
            "id": "visual-portrait-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥49-399 / 件；相册 ¥299-999；加急 +30%。"
          },
          {
            "id": "visual-portrait-p1-5",
            "text": "准备工具栈：图像：Midjourney / Flux / 美图 / Remini、排版：Canva / Photoshop、打印：淘宝 / 本地印刷。"
          },
          {
            "id": "visual-portrait-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "小红书/闲鱼发 before/after，接 5 单。",
        "tasks": [
          {
            "id": "visual-portrait-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "visual-portrait-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "visual-portrait-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "visual-portrait-p2-4",
            "text": "首单只承诺 1-2 周内能交付的范围。"
          },
          {
            "id": "visual-portrait-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "visual-portrait-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "加实体相册/相框，提客单。",
        "tasks": [
          {
            "id": "visual-portrait-p3-1",
            "text": "首单交付：高清文件、打印版、2 次修改。"
          },
          {
            "id": "visual-portrait-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "visual-portrait-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "visual-portrait-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "visual-portrait-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "visual-portrait-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "节日预售，做模板和渠道合作。",
        "tasks": [
          {
            "id": "visual-portrait-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "visual-portrait-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "visual-portrait-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "visual-portrait-p4-4",
            "text": "决定加码还是换方向，对照止损线：20 条内容 < 5 个咨询：换风格或换人群。"
          },
          {
            "id": "visual-portrait-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "visual-portrait-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "coach-enterprise": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个行业，做 3 个真实案例。",
        "tasks": [
          {
            "id": "coach-enterprise-p1-1",
            "text": "写下你的“一句话交付”：为本地企业、agency、传统团队做 2-4 小时 AI 工作坊：场景盘点、工具实操、SOP 落地。"
          },
          {
            "id": "coach-enterprise-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "coach-enterprise-p1-3",
            "text": "做一个最小样品：选行业。"
          },
          {
            "id": "coach-enterprise-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥2,000-8,000 / 场；系列课 ¥8,000-30,000。"
          },
          {
            "id": "coach-enterprise-p1-5",
            "text": "准备工具栈：演示：Keynote / Canva、实操：ChatGPT / 豆包 / 剪映 / Coze、资料：Notion / 飞书。"
          },
          {
            "id": "coach-enterprise-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "找 20 个 HR/老板，卖 1 场试讲。",
        "tasks": [
          {
            "id": "coach-enterprise-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "coach-enterprise-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "coach-enterprise-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "coach-enterprise-p2-4",
            "text": "首单只承诺 3-6 周内能交付的范围。"
          },
          {
            "id": "coach-enterprise-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "coach-enterprise-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "交付 3 场，收反馈。",
        "tasks": [
          {
            "id": "coach-enterprise-p3-1",
            "text": "首单交付：2-4 小时工作坊、课件、练习。"
          },
          {
            "id": "coach-enterprise-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "coach-enterprise-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "coach-enterprise-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "coach-enterprise-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "coach-enterprise-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "做行业标准课，涨价/系列化。",
        "tasks": [
          {
            "id": "coach-enterprise-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "coach-enterprise-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "coach-enterprise-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "coach-enterprise-p4-4",
            "text": "决定加码还是换方向，对照止损线：20 个 HR < 2 个试讲：换行业或换切入场景。"
          },
          {
            "id": "coach-enterprise-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "coach-enterprise-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "invest-newsletter": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个窄领域，写 3 期样刊。",
        "tasks": [
          {
            "id": "invest-newsletter-p1-1",
            "text": "写下你的“一句话交付”：选一个窄领域（美股 SaaS、A 股消费、跨境出海），用 AI 做财报摘要、行业地图、公司对比，做付费订阅/赞助。"
          },
          {
            "id": "invest-newsletter-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "invest-newsletter-p1-3",
            "text": "做一个最小样品：选窄领域。"
          },
          {
            "id": "invest-newsletter-p1-4",
            "text": "定一个“试单价”和“正价”，参考：付费 ¥29-199 / 月；赞助 ¥500-5,000 / 期；年度社群 ¥299-999。"
          },
          {
            "id": "invest-newsletter-p1-5",
            "text": "准备工具栈：研究：ChatGPT / Claude / Perplexity、数据：Excel / Python / 同花顺 / Wind、发布：小报童 / Substack / 公众号。"
          },
          {
            "id": "invest-newsletter-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "访谈 10 个目标读者，开订阅。",
        "tasks": [
          {
            "id": "invest-newsletter-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "invest-newsletter-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "invest-newsletter-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "invest-newsletter-p2-4",
            "text": "首单只承诺 8-20 周内能交付的范围。"
          },
          {
            "id": "invest-newsletter-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "invest-newsletter-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "每周固定更新，做 1 份深度报告。",
        "tasks": [
          {
            "id": "invest-newsletter-p3-1",
            "text": "首单交付：每周 1 期、5 条精选、1 个深度分析。"
          },
          {
            "id": "invest-newsletter-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "invest-newsletter-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "invest-newsletter-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "invest-newsletter-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "invest-newsletter-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "接赞助/付费社群，验证收入。",
        "tasks": [
          {
            "id": "invest-newsletter-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "invest-newsletter-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "invest-newsletter-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "invest-newsletter-p4-4",
            "text": "决定加码还是换方向，对照止损线：8 期打开率 < 25%：换主题或换人群。"
          },
          {
            "id": "invest-newsletter-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "invest-newsletter-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "product-crossborder": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个平台/品类，做 3 个 listing 样本。",
        "tasks": [
          {
            "id": "product-crossborder-p1-1",
            "text": "写下你的“一句话交付”：为跨境卖家做 AI 多语言 listing、产品图、广告文案、客服话术和市场调研。"
          },
          {
            "id": "product-crossborder-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "product-crossborder-p1-3",
            "text": "做一个最小样品：选平台/品类。"
          },
          {
            "id": "product-crossborder-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥500-3,000 / 月 / 客户；单条 ¥100-500；套餐 ¥2,000-6,000。"
          },
          {
            "id": "product-crossborder-p1-5",
            "text": "准备工具栈：文案：ChatGPT / Claude / DeepL、图像：Flux / 即梦 / Canva、平台：Amazon / Shopee / TikTok Shop / 独立站。"
          },
          {
            "id": "product-crossborder-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "找 20 个卖家，卖试单。",
        "tasks": [
          {
            "id": "product-crossborder-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "product-crossborder-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "product-crossborder-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "product-crossborder-p2-4",
            "text": "首单只承诺 2-4 周内能交付的范围。"
          },
          {
            "id": "product-crossborder-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "product-crossborder-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "按转化优化，做月包。",
        "tasks": [
          {
            "id": "product-crossborder-p3-1",
            "text": "首单交付：listing、关键词、产品图。"
          },
          {
            "id": "product-crossborder-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "product-crossborder-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "product-crossborder-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "product-crossborder-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "product-crossborder-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "签 2-3 个卖家，扩展语种/平台。",
        "tasks": [
          {
            "id": "product-crossborder-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "product-crossborder-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "product-crossborder-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "product-crossborder-p4-4",
            "text": "决定加码还是换方向，对照止损线：20 个卖家 < 3 个试单：换平台或换品类。"
          },
          {
            "id": "product-crossborder-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "product-crossborder-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "video-faceless": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个窄主题，做 5 条样片。",
        "tasks": [
          {
            "id": "video-faceless-p1-1",
            "text": "写下你的“一句话交付”：选一个窄主题，用 AI 脚本/配音/画面批量做 3-8 分钟视频，靠广告、联盟、赞助变现。"
          },
          {
            "id": "video-faceless-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "video-faceless-p1-3",
            "text": "做一个最小样品：选窄主题。"
          },
          {
            "id": "video-faceless-p1-4",
            "text": "定一个“试单价”和“正价”，参考：前期 ¥0；6-12 个月后 ¥1,000-20,000 / 月。"
          },
          {
            "id": "video-faceless-p1-5",
            "text": "准备工具栈：脚本：ChatGPT / Claude、配音：ElevenLabs / 剪映、画面：即梦 / 可灵 / Runway / Pexels。"
          },
          {
            "id": "video-faceless-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "日更/隔日更，测 3 个选题方向。",
        "tasks": [
          {
            "id": "video-faceless-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "video-faceless-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "video-faceless-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "video-faceless-p2-4",
            "text": "首单只承诺 8-24 周内能交付的范围。"
          },
          {
            "id": "video-faceless-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "video-faceless-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "保留 1 个有数据的方向，优化前 3 秒。",
        "tasks": [
          {
            "id": "video-faceless-p3-1",
            "text": "首单交付：3-8 分钟视频、脚本、配音。"
          },
          {
            "id": "video-faceless-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "video-faceless-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "video-faceless-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "video-faceless-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "video-faceless-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "申请变现/接联盟，做 30 条内容库。",
        "tasks": [
          {
            "id": "video-faceless-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "video-faceless-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "video-faceless-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "video-faceless-p4-4",
            "text": "决定加码还是换方向，对照止损线：30 条视频 < 1 万播放/无推荐：换主题或换平台。"
          },
          {
            "id": "video-faceless-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "video-faceless-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "service-agent": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "选 1 个流程，做 1 个可跑的 demo。",
        "tasks": [
          {
            "id": "service-agent-p1-1",
            "text": "写下你的“一句话交付”：为 agency、小团队、一人公司搭内容生产、报表、招聘筛选、数据整理、客服等 AI 工作流。"
          },
          {
            "id": "service-agent-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "service-agent-p1-3",
            "text": "做一个最小样品：选一个流程。"
          },
          {
            "id": "service-agent-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥3,000-15,000 / 项目；¥1,000-4,000 / 月。"
          },
          {
            "id": "service-agent-p1-5",
            "text": "准备工具栈：Agent：Coze / Dify、自动化：n8n / Make / Zapier、表格：飞书 / Notion / Airtable。"
          },
          {
            "id": "service-agent-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "找 20 个团队，卖诊断。",
        "tasks": [
          {
            "id": "service-agent-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "service-agent-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "service-agent-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "service-agent-p2-4",
            "text": "首单只承诺 3-6 周内能交付的范围。"
          },
          {
            "id": "service-agent-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "service-agent-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "交付 1 个流程，收维护费。",
        "tasks": [
          {
            "id": "service-agent-p3-1",
            "text": "首单交付：流程图、Agent/自动化、权限设置。"
          },
          {
            "id": "service-agent-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "service-agent-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "service-agent-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "service-agent-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "service-agent-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "做行业模板，复制到 3 个客户。",
        "tasks": [
          {
            "id": "service-agent-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "service-agent-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "service-agent-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "service-agent-p4-4",
            "text": "决定加码还是换方向，对照止损线：20 个团队 < 3 个诊断：换流程或换人群。"
          },
          {
            "id": "service-agent-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "service-agent-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "visual-restore": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "给自己家做 1 本样书/纪念视频。",
        "tasks": [
          {
            "id": "visual-restore-p1-1",
            "text": "写下你的“一句话交付”：老照片修复、上色、动态化，加上家人访谈/文字，做成一本家族小书或纪念视频。"
          },
          {
            "id": "visual-restore-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "visual-restore-p1-3",
            "text": "做一个最小样品：自家样书。"
          },
          {
            "id": "visual-restore-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥99-499 / 张；小书 ¥499-1,999；视频 ¥299-999。"
          },
          {
            "id": "visual-restore-p1-5",
            "text": "准备工具栈：修复：Remini / 美图 / Photoshop、动态：即梦 / 可灵 / Runway、排版：Canva。"
          },
          {
            "id": "visual-restore-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "发 before/after，接 3 个亲友单。",
        "tasks": [
          {
            "id": "visual-restore-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "visual-restore-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "visual-restore-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "visual-restore-p2-4",
            "text": "首单只承诺 1-3 周内能交付的范围。"
          },
          {
            "id": "visual-restore-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "visual-restore-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "加访谈/视频，提客单。",
        "tasks": [
          {
            "id": "visual-restore-p3-1",
            "text": "首单交付：修复图、家族小书/视频、访谈记录。"
          },
          {
            "id": "visual-restore-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "visual-restore-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "visual-restore-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "visual-restore-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "visual-restore-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "和照相馆/社区/养老机构合作。",
        "tasks": [
          {
            "id": "visual-restore-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "visual-restore-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "visual-restore-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "visual-restore-p4-4",
            "text": "决定加码还是换方向，对照止损线：3 个亲友单后无转介绍：换渠道或换产品。"
          },
          {
            "id": "visual-restore-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "visual-restore-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ],
    "coach-1v1": [
      {
        "id": "p1",
        "label": "验证需求",
        "range": "第 1-2 周",
        "goal": "定 1 个结果，免费做 3 个案例。",
        "tasks": [
          {
            "id": "coach-1v1-p1-1",
            "text": "写下你的“一句话交付”：为职场人/自由职业者做 1v1 AI 教练：选场景、搭工作流、做作品、改简历/接单。"
          },
          {
            "id": "coach-1v1-p1-2",
            "text": "列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。"
          },
          {
            "id": "coach-1v1-p1-3",
            "text": "做一个最小样品：定一个结果。"
          },
          {
            "id": "coach-1v1-p1-4",
            "text": "定一个“试单价”和“正价”，参考：¥199-399 / 次；¥999-2,999 / 4 次。"
          },
          {
            "id": "coach-1v1-p1-5",
            "text": "准备工具栈：会议：腾讯会议 / 飞书、计划：Notion / 飞书、AI：ChatGPT / 豆包 / 剪映。"
          },
          {
            "id": "coach-1v1-p1-6",
            "text": "发 3 条内容，公开记录你正在做的 AI 实验。"
          }
        ]
      },
      {
        "id": "p2",
        "label": "首单交付",
        "range": "第 3-4 周",
        "goal": "卖 5 个付费套餐。",
        "tasks": [
          {
            "id": "coach-1v1-p2-1",
            "text": "每天触达 5 个人，用脚本库，不群发。"
          },
          {
            "id": "coach-1v1-p2-2",
            "text": "给 10 个人一次 15 分钟免费诊断：限时，不免费交付。"
          },
          {
            "id": "coach-1v1-p2-3",
            "text": "争取 3 个意向，其中至少 1 个付定金。"
          },
          {
            "id": "coach-1v1-p2-4",
            "text": "首单只承诺 2-4 周内能交付的范围。"
          },
          {
            "id": "coach-1v1-p2-5",
            "text": "收到定金后，先确认验收标准、AI 使用边界和合规授权。"
          },
          {
            "id": "coach-1v1-p2-6",
            "text": "记录每次拒绝的理由，周末复盘一次。"
          }
        ]
      },
      {
        "id": "p3",
        "label": "案例放大",
        "range": "第 5-8 周",
        "goal": "收反馈，做作品集。",
        "tasks": [
          {
            "id": "coach-1v1-p3-1",
            "text": "首单交付：诊断、学习计划、作品。"
          },
          {
            "id": "coach-1v1-p3-2",
            "text": "超出预期 10%，但不要无限加需求。"
          },
          {
            "id": "coach-1v1-p3-3",
            "text": "收 1 条文字评价 + 1 个可公开的前后对比。"
          },
          {
            "id": "coach-1v1-p3-4",
            "text": "把报价提高 20-30%，更新介绍页/商品页。"
          },
          {
            "id": "coach-1v1-p3-5",
            "text": "请首单客户转介绍 1 个人。"
          },
          {
            "id": "coach-1v1-p3-6",
            "text": "把交付流程写成 SOP，记录实际耗时和 AI 工具成本。"
          }
        ]
      },
      {
        "id": "p4",
        "label": "系统化",
        "range": "第 9-12 周",
        "goal": "涨价/做小组版/企业版。",
        "tasks": [
          {
            "id": "coach-1v1-p4-1",
            "text": "目标：2 个复购或转介绍客户。"
          },
          {
            "id": "coach-1v1-p4-2",
            "text": "设计一个月度/套餐产品，降低每次销售的成本。"
          },
          {
            "id": "coach-1v1-p4-3",
            "text": "算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。"
          },
          {
            "id": "coach-1v1-p4-4",
            "text": "决定加码还是换方向，对照止损线：10 条内容 < 20 个咨询：换人群或换结果。"
          },
          {
            "id": "coach-1v1-p4-5",
            "text": "写下下一个 90 天实验，只保留一个核心指标。"
          },
          {
            "id": "coach-1v1-p4-6",
            "text": "复盘 AI 工具账单和合规风险，砍掉不用的订阅。"
          }
        ]
      }
    ]
  }
};
