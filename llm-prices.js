window.LLM_PRICES = {
  "components": {
    "input": "输入",
    "cache_write": "缓存写入",
    "cache_write_5min": "写入(5min)",
    "cache_write_30min": "写入(30min)",
    "cache_write_1h": "写入(1h)",
    "cache_hit": "缓存命中",
    "output": "输出"
  },
  "weights_baseline": {
    "//": "基准权重 1:30:0.2。输入侧分量（input / cache_write*）统一对 1 比较；高于基准标黄、低于标绿，偏离原因在厂商 weights_notes 中按分量声明（good=绿、warn=黄）",
    "input": 1,
    "cache_hit": 30,
    "output": 0.2
  },
  "channels": {
    "//": "api = 该渠道自己发布的机器可读端点，与 source 同源，用于监测变动（是否含价格因渠道而异，ollama/commandcode 端点仅含模型列表）；外部聚合（models.dev 等）放顶层 api_refs，只作比对。同一个源不要两处都放。",
    "usd": { "label": "美元官方", "kind": "usd" },
    "cny": { "label": "人民币官方", "kind": "cny" },
    "opencode": { "label": "OpenCode", "kind": "usd",
      "source": "https://opencode.ai/docs/zh-cn/go/#%E4%BD%BF%E7%94%A8%E9%99%90%E5%88%B6" },
    "ollama": { "label": "Ollama", "kind": "usd",
      "source": "https://ollama.com/pricing",
      "api": "https://ollama.com/v1/models" },
    "commandcode": { "label": "Command Code", "kind": "usd",
      "source": "https://commandcode.ai/docs/resources/pricing-limits",
      "api": "https://api.commandcode.ai/provider/v1/models" },
    "glm_coding_points": { "label": "GLM 积分", "kind": "point",
      "source": "https://docs.bigmodel.cn/cn/coding-plan/overview",
      "note": "官方以抵扣系数计费（每 10000 tokens 积分消耗），此处统一标准折算为每 1M tokens 积分消耗" },
    "bailian_credits": { "label": "百炼积分", "kind": "point",
      "source": "https://help.aliyun.com/zh/model-studio/model-pricing",
      "note": "按 1 积分 = ¥0.01 推算的经验值，未经官方证实" },
    "mimo_credits": { "label": "MiMo Credit", "kind": "point",
      "source": "https://mimo.mi.com/docs/zh-CN/tokenplan/Token%20Plan/subscription",
      "note": "官方按每 token 计算积分消耗，此处统一标准折算为每 1M tokens 积分消耗" },
    "ark_afp": { "label": "AFP 积分", "kind": "point",
      "source": "https://www.volcengine.com/docs/82379/2516283",
      "note": "官方以抵扣系数计费（每 10000 tokens 积分消耗），此处统一标准折算为每 1M tokens 积分消耗。缓存命中无优惠，和输入统一计费。" }
  },
  "api_refs": {
    "//": "以下均为外部聚合来源（非定价方自建 api），仅维护时供比对发现变动，实际定价以各渠道 source 页面或其自建 api 为准。以下仅比对美元，人民币渠道暂无公开 JSON API。",
    "models_dev": { "label": "models.dev 全模型价目", "url": "https://models.dev/api.json" },
    "openrouter": { "label": "OpenRouter 模型与价格", "url": "https://openrouter.ai/api/v1/models" }
  },
  "usd_to_cny": 6.66,
  "updated": "2026.12.22",
  "filter_defaults": {
    "models": [
      "Fable 5.2",
      "Opus 5.5",
      "Sonnet 5.5",
      "GPT 6.3 Astra",
      "GPT 6.2 Sol",
      "Grok 4.7",
      "Gemini 4 Carbon",
      "Gemini 4 Neon",
      "Gemini Helium",
      "GLM-5.4",
      "Kimi K3.1 Pro",
      "Kimi K3.2 Flash",
      "DeepSeek V4.1 Flash",
      "Qwen 4 Max",
      "MiniMax M4",
      "MiniMax M3.1 Flash",
      "MiMo-V2.6-Pro",
      "MiMo-V2.6-Flash"
    ],
    "channels": [
      "reseller:Packy",
      "sub:Kimi 老会员",
      "sub:GLM Coding Plan",
      "sub:MiMo Token Plan",
      "sub:百炼 Token Plan",
      "sub:OpenCode Go",
      "sub:Ollama Cloud",
      "sub:Gemini 订阅"
    ]
  },
  "billing_types": {
    "floating_quota": { "label": "浮动额度",
      "desc": "额度以标价金额计，但用量为非官方估算，仅作参考" },
    "per_model_floating_quota": { "label": "区分模型浮动额度",
      "desc": "额度以标价金额计，各模型额度不同，但用量为非官方实测估算，仅作参考" },
    "unified_quota": { "label": "统一额度",
      "desc": "额度以金额计且为准确值，所有模型共用同一额度" },
    "per_model_quota": { "label": "区分模型额度",
      "desc": "额度以金额计且为准确值，但各模型额度不同，需逐一换算" },
    "unified_points": { "label": "统一积分",
      "desc": "积分计费，与各模型原价有固定等比关系" },
    "per_model_points": { "label": "区分模型积分",
      "desc": "积分计费，与原价不等比且各模型比例不同，折算比只能给区间" },
    "paygo": { "label": "按量计费",
      "desc": "无月费、无额度，按实际 token 用量结算" }
  },
  "subscriptions": {
    "Claude 订阅": {
      "currency": "USD",
      "type": "money_quota",
      "billing": "per_model_floating_quota",
      "plans": {
        "Pro": {
          "fee": 20,
          "quota_5h_by_model": { "Opus 5.5": 35.34, "Sonnet 5.5": 37.23 },
          "quota_weekly_by_model": { "Opus 5.5": 271.85, "Sonnet 5.5": 286.38 }
        },
        "Max": {
          "fee": 100,
          "quota_5h_by_model": { "Fable 5.2": 37.19, "Fable 5.1": 76.38, "Opus 5.5": 171.75, "Sonnet 5.5": 177.57 },
          "quota_weekly_by_model": { "Fable 5.2": 361.1, "Fable 5.1": 293.77, "Opus 5.5": 1320, "Sonnet 5.5": 1365.92 }
        },
        "Ultra": {
          "fee": 200,
          "quota_weekly_by_model": { "Fable 5.2": 704.9, "Fable 5.1": 573.46, "Opus 5.5": 2706, "Sonnet 5.5": 2891.31 }
        }
      },
      "models": [
        "Fable 5.2",
        "Fable 5.1",
        "Fable 5",
        "Opus 5.5",
        "Opus 5",
        "Sonnet 5.5",
        "Sonnet 5",
        "Haiku 5.5",
        "Haiku 4.5"
      ],
      "notes": [
        {"kind": "warn", "label": "额度来源", "text": "ModelDial 实测与公开样本（2026-12-12），第三方数据，非官方公布。", "link": "https://modeldial.com/subscriptions", "hover": "额度来自 ModelDial 实测，非官方公布"},
        {"kind": "warn", "label": "封号", "text": "你买不到。"}
      ],
      "source": "https://claude.com/pricing"
    },
    "ChatGPT 订阅": {
      "currency": "USD",
      "type": "money_quota",
      "billing": "per_model_floating_quota",
      "plans": {
        "Plus": {
          "fee": 20,
          "quota_5h_by_model": {
            "GPT 6.3 Astra": 16,
            "GPT 6.2 Sol": 8.8,
            "GPT 6.2 Astra": 7.86,
            "GPT 6.1 Sol": 7.8,
            "GPT 6.1 Terra": 7.8,
            "GPT 6 Astra": 11,
            "GPT 6 Sol": 11,
            "GPT 5.6 Sol": 14.4
          },
          "quota_weekly_by_model": {
            "GPT 6.3 Astra": 98.8,
            "GPT 6.2 Sol": 52.8,
            "GPT 6.2 Astra": 47.14,
            "GPT 6.1 Sol": 46.8,
            "GPT 6.1 Terra": 46.8,
            "GPT 6 Astra": 66,
            "GPT 6 Sol": 66,
            "GPT 5.6 Sol": 86.4
          }
        },
        "Pro 100": {
          "fee": 100,
          "quota_weekly_by_model": {
            "GPT 6.3 Astra": 1000.78,
            "GPT 6.2 Sol": 534.83,
            "GPT 6.2 Astra": 477.53,
            "GPT 6.1 Sol": 480.92,
            "GPT 6.1 Terra": 480.92,
            "GPT 6 Astra": 668.54,
            "GPT 6 Sol": 664.34,
            "GPT 5.6 Sol": 939.95
          }
        },
        "Pro 200": {
          "fee": 200,
          "quota_weekly_by_model": {
            "GPT 6.3 Astra": 2001.56,
            "GPT 6.2 Sol": 1069.66,
            "GPT 6.2 Astra": 955.05,
            "GPT 6.1 Sol": 961.85,
            "GPT 6.1 Terra": 961.85,
            "GPT 6 Astra": 1337.08,
            "GPT 6 Sol": 1328.68,
            "GPT 5.6 Sol": 1879.89
          }
        },
        "Pro 500": {
          "fee": 500,
          "quota_weekly_by_model": {
            "GPT 6.3 Astra": 4805.27,
            "GPT 6.2 Sol": 2568,
            "GPT 6.2 Astra": 2292.86,
            "GPT 6.1 Sol": 2486,
            "GPT 6.1 Terra": 2486,
            "GPT 6 Astra": 3210,
            "GPT 6 Sol": 3425.92,
            "GPT 5.6 Sol": 4847.17
          }
        }
      },
      "models": [
        "GPT 6.3 Astra",
        "GPT 6.2 Astra",
        "GPT 6.2 Sol",
        "GPT 6.1 Sol",
        "GPT 6.1 Terra",
        "GPT 6 Astra",
        "GPT 6 Sol",
        "GPT 6 Luna",
        "GPT 5.6 Sol",
        "GPT 5.6 Terra",
        "GPT 5.6 Luna"
      ],
      "notes": [
        {"kind": "warn", "label": "额度来源", "text": "ModelDial 实测与公开样本（2026-12-12），第三方数据，非官方公布；2026-11-26 官方计量修复后，6.2 Sol 下调 20%、6.2 Astra 下调 28.6%。", "link": "https://modeldial.com/subscriptions", "hover": "额度来自 ModelDial 实测，非官方公布"}
      ],
      "source": "https://chatgpt.com/zh-Hans-CN/pricing/"
    },
    "Grok 订阅": {
      "currency": "USD",
      "type": "money_quota",
      "billing": "floating_quota",
      "plans": {
        "SuperGrok Heavy": {
          "fee": 300,
          "quota_weekly_by_model": { "Grok 4.7": 1342 }
        }
      },
      "models": [
        "Grok 4.7"
      ],
      "notes": [
        {"kind": "warn", "label": "额度来源", "text": "额度来自网络来源，非官方公布。", "hover": "额度来自网络来源，非官方公布"}
      ],
      "source": "https://x.ai/pricing"
    },
    "Gemini 订阅": {
      "currency": "USD",
      "type": "money_quota",
      "billing": "per_model_floating_quota",
      "plans": {
        "Pro": {
          "fee": 19.99,
          "quota_5h_by_model": { "Gemini 4 Carbon": 10, "Gemini 4 Neon": 30, "Gemini Helium": 30, "Gemini 4 Hydrogen": 30 },
          "quota_weekly_by_model": { "Gemini 4 Carbon": 40, "Gemini 4 Neon": 120, "Gemini Helium": 120, "Gemini 4 Hydrogen": 120 }
        },
        "Ultra 5x": {
          "fee": 99.99,
          "quota_5h_by_model": { "Gemini 4 Carbon": 50, "Gemini 4 Neon": 150, "Gemini Helium": 150, "Gemini 4 Hydrogen": 150 },
          "quota_weekly_by_model": { "Gemini 4 Carbon": 200, "Gemini 4 Neon": 600, "Gemini Helium": 600, "Gemini 4 Hydrogen": 600 }
        },
        "Ultra 20x": {
          "fee": 199.99,
          "quota_5h_by_model": { "Gemini 4 Carbon": 200, "Gemini 4 Neon": 600, "Gemini Helium": 600, "Gemini 4 Hydrogen": 600 },
          "quota_weekly_by_model": { "Gemini 4 Carbon": 800, "Gemini 4 Neon": 2400, "Gemini Helium": 2400, "Gemini 4 Hydrogen": 2400 }
        }
      },
      "models": [
        "Gemini 4 Carbon",
        "Gemini 4 Neon",
        "Gemini Helium",
        "Gemini 4 Hydrogen",
        "Gemini 4 Argon"
      ],
      "notes": [
        {"kind": "warn", "label": "额度来源", "text": "额度来自网络来源，非官方公布。", "hover": "额度来自网络来源，非官方公布"}
      ],
      "source": "https://one.google.com/about/ai-premium"
    },
    "Kimi 老会员": {
      "currency": "CNY",
      "type": "money_quota",
      "billing": "floating_quota",
      "plans": {
        "Moderato": {
          "fee": 99,
          "quota_5h": 22,
          "quota_weekly": 110,
          "quota_monthly": 550,
          "excluded_models": ["Kimi K3.1 Pro Highspeed"]
        },
        "Allegretto": {
          "fee": 199,
          "quota_5h": 130,
          "quota_weekly": 650,
          "quota_monthly": 2700
        },
        "Allegro": {
          "fee": 699,
          "quota_5h": 325,
          "quota_weekly": 1625,
          "quota_monthly": 6750
        }
      },
      "models": [
        "Kimi K3.2 Flash",
        "Kimi K3.1 Pro",
        "Kimi K3.1 Pro Highspeed",
        "Kimi K3",
        "Kimi K2.8 Preview",
        "Kimi K2.7 Code",
        "Kimi K2.6"
      ],
      "notes": [
        {"kind": "info", "label": "额度来源", "text": "Moderato 和 Allegretto 额度来自 2026 年 7~10 月个人 Kimi 订阅用量反推，Allegro 为合理外推。社区反馈额度可能不一致，未经官方验证。", "hover": "额度来自个人用量反推，未经官方验证"},
        {"kind": "warn", "label": "特殊限制", "text": "Moderato 可用 K3 但仅 256K 上下文，可用 K3.1 Pro 1M 但 5 小时限额不足以跑完单次任务，且无 Highspeed。"}
      ],
      "priceOverrideNotes": {
        "Kimi K2.8 Preview": "API 未上线，¥ 官方价为按 K2.7 Code 同价的估算值"
      },
      "source": "https://www.kimi.com/help/membership/membership-pricing"
    },
    "Kimi 新会员": {
      "currency": "CNY",
      "type": "money_quota",
      "billing": "floating_quota",
      "plans": {
        "Plus": { "fee": 99, "excluded_models": ["Kimi K3.1 Pro Highspeed"] },
        "Pro": { "fee": 199 },
        "Max": { "fee": 699 },
        "Ultra": { "fee": 1399 }
      },
      "models": [
        "Kimi K3.2 Flash",
        "Kimi K3.1 Pro",
        "Kimi K3.1 Pro Highspeed",
        "Kimi K3",
        "Kimi K2.8 Preview",
        "Kimi K2.7 Code",
        "Kimi K2.6"
      ],
      "notes": [
        {"kind": "warn", "label": "额度未知", "text": "新套餐相比老套餐额度大幅下降，且具体额度未知。"}
      ],
      "source": "https://www.kimi.com/help/membership/membership-pricing"
    },
    "GLM Coding Plan": {
      "currency": "CNY",
      "type": "points",
      "billing": "per_model_points",
      "points_channel": "glm_coding_points",
      "plans": {
        "Lite": {
          "fee": 118,
          "quota_5h": 2000,
          "quota_weekly": 10000
        },
        "Pro": {
          "fee": 538,
          "quota_5h": 12000,
          "quota_weekly": 60000
        },
        "Max": {
          "fee": 1078,
          "quota_5h": 28000,
          "quota_weekly": 140000
        }
      },
      "models": [
        "GLM-5.4",
        "GLM-5.3",
        "GLM-5.3-Flash"
      ],
      "notes": [
        {"kind": "good", "label": "积分透明", "text": "官方明确了积分用量与消耗倍率。"},
        {"kind": "good", "label": "特殊优惠", "text": "在 ZCode 里使用时，积分消耗为 0.67 倍（即等效额度增加 50%）。"}
      ],
      "source": "https://docs.bigmodel.cn/cn/coding-plan/overview#%E7%94%A8%E9%87%8F%E8%AF%B4%E6%98%8E"
    },
    "MiMo Token Plan": {
      "currency": "CNY",
      "type": "points",
      "billing": "unified_points",
      "points_channel": "mimo_credits",
      "plans": {
        "Lite": {
          "fee": 39,
          "quota_monthly": 4100000000
        },
        "Standard": {
          "fee": 99,
          "quota_monthly": 11000000000
        },
        "Pro": {
          "fee": 329,
          "quota_monthly": 38000000000
        },
        "Max": {
          "fee": 659,
          "quota_monthly": 82000000000
        }
      },
      "models": [
        "MiMo-V2.6-Pro",
        "MiMo-V2.6-Flash",
        "MiMo-V2.5-Pro",
        "MiMo-V2.5"
      ],
      "notes": [
        {"kind": "good", "label": "积分透明", "text": "官方明确了积分用量与消耗倍率。"}
      ],
      "source": "https://mimo.mi.com/docs/zh-CN/tokenplan/Token%20Plan/subscription"
    },
    "百炼 Token Plan": {
      "currency": "CNY",
      "type": "points",
      "billing": "per_model_points",
      "points_channel": "bailian_credits",
      "plans": {
        "Lite": {
          "fee": 39,
          "quota_monthly": 20000
        },
        "Essential": {
          "fee": 79,
          "quota_monthly": 45000
        },
        "Standard": {
          "fee": 139,
          "quota_monthly": 80000
        },
        "Pro": {
          "fee": 312,
          "quota_monthly": 200000
        }
      },
      "models": [
        "Qwen 4 Max",
        "Qwen 3.8 Max",
        "Qwen 3.8 Flash",
        "Qwen 3.7 Max",
        "Qwen 3.7 Plus",
        "DeepSeek V4 Pro",
        "DeepSeek V4 Flash",
        "DeepSeek V4.1 Flash",
        "GLM-5.3",
        "GLM-5.2"
      ],
      "notes": [
        {"kind": "info", "label": "换算来源", "text": "积分与人民币的换算关系，来自早期 Qwen 3.6 Plus 消耗示例反推。", "link": "https://www.aliyunbaike.com/tokenplan/"},
        {"kind": "warn", "label": "私有部署", "text": "阿里云私有部署的 DeepSeek 模型速度显著较慢、新版本上线不及时、缓存命中计费较高，无性价比。"}
      ],
      "source": "https://bailian.console.aliyun.com/cn-beijing/?tab=doc#/doc/?type=model&url=3028856"
    },
    "火山 Agent Plan": {
      "currency": "CNY",
      "type": "points",
      "billing": "per_model_points",
      "points_channel": "ark_afp",
      "plans": {
        "Small": {
          "fee": 40,
          "quota_5h": 2000,
          "quota_weekly": 7000,
          "quota_monthly": 20000,
          "excluded_models": ["Kimi K3"]
        },
        "Medium": {
          "fee": 200,
          "quota_5h": 10000,
          "quota_weekly": 35000,
          "quota_monthly": 100000
        },
        "Large": {
          "fee": 500,
          "quota_5h": 25000,
          "quota_weekly": 87500,
          "quota_monthly": 250000
        },
        "Max": {
          "fee": 1000,
          "quota_5h": 50000,
          "quota_weekly": 175000,
          "quota_monthly": 500000
        }
      },
      "models": [
        "Doubao Seed 2.0 Mini",
        "Doubao Seed 2.1 Lite",
        "DeepSeek V4 Flash",
        "GLM-5.3-Flash",
        "Doubao Seed 2.1 Pro",
        "Doubao Seed Evolving",
        "GLM-5.4",
        "GLM-5.3",
        "Kimi K2.8 Preview",
        "DeepSeek V4 Pro",
        "DeepSeek V4.1 Flash",
        "DeepSeek V4.1 Flash Economy",
        "Kimi K3",
        "Kimi K3.1 Pro"
      ],
      "notes": [
        {"kind": "warn", "label": "不适合编程任务", "text": "无缓存命中优惠，所有输入统一计费。高级别订阅的编程性价比不如原价 API，低级别订阅 5 小时限额不足以完成编程任务。"},
        {"kind": "crit", "label": "言论审查", "text": "抱歉，您的问题我无法识别。"}
      ],
      "source": "https://www.volcengine.com/docs/82379/2366394"
    },
    "OpenCode Go": {
      "currency": "USD",
      "type": "money_quota",
      "billing": "per_model_quota",
      "price_channel": "opencode",
      "plans": {
        "Go": {
          "fee": 10,
          "quota_5h": 12,
          "quota_weekly": 30,
          "quota_monthly": 60,
          "quota_monthly_by_model": {
            "Grok 4.7": 15,
            "Grok 4.6": 15,
            "GPT 5.6 Luna": 15,
            "GLM-5.4": 15,
            "GLM-5.3-Flash": 60,
            "GLM-5.3": 15,
            "GLM-5.2": 60,
            "Kimi K3": 15,
            "Kimi K2.7 Code": 60,
            "Kimi K2.6": 60,
            "MiniMax M4": 15,
            "MiniMax M3.1 Flash": 20,
            "MiniMax M3": 60,
            "MiniMax M2.7": 60,
            "Qwen 4 Max": 15,
            "Qwen 3.8 Max": 15,
            "Qwen 3.8 Flash": 30,
            "Qwen 3.7 Plus": 60,
            "DeepSeek V4 Pro": 15,
            "DeepSeek V4.1 Flash": 60,
            "DeepSeek V4 Flash": 30,
            "DeepSeek V4 Flash Vision Exp": 15,
            "MiMo-V2.6-Flash": 60,
            "MiMo-V2.6-Pro": 15,
            "MiMo-V2.5": 60,
            "MiMo-V2.5-Pro": 15,
            "LongCat-2.0": 60,
            "Muse Spark 1.3 Contributor": 60,
            "Muse Spark 1.2 Contributor": 60,
            "Hy4": 30,
            "Hy3": 60,
            "GPT 6 Luna": 15, "Gemini 4 Argon": 60, "Haiku 5.5": 15
          }
        },
        "Go Plus": {
          "fee": 40,
          "quota_5h": 48,
          "quota_weekly": 120,
          "quota_monthly": 240,
          "quota_monthly_by_model": {
            "GLM-5.4": 60, "GLM-5.3-Flash": 180, "GLM-5.3": 120, "GLM-5.2": 180, "Kimi K3": 60,
            "Kimi K2.7 Code": 180, "Kimi K2.6": 240, "LongCat-2.0": 240,
            "MiMo-V2.6-Flash": 120, "MiMo-V2.6-Pro": 60, "MiMo-V2.5": 120, "MiMo-V2.5-Pro": 60,
            "MiniMax M4": 60, "MiniMax M3.1 Flash": 80, "MiniMax M3": 180, "MiniMax M2.7": 240,
            "Muse Spark 1.3 Contributor": 120, "Muse Spark 1.2 Contributor": 120,
            "Qwen 4 Max": 60, "Qwen 3.8 Max": 60, "Qwen 3.8 Flash": 90, "Qwen 3.7 Plus": 180,
            "DeepSeek V4.1 Flash": 120, "DeepSeek V4 Pro": 60, "DeepSeek V4 Flash": 120,
            "DeepSeek V4 Flash Vision Exp": 60, "Hy4": 120, "Hy3": 240,
            "Grok 4.7": 60, "Grok 4.6": 60, "GPT 6 Luna": 60, "GPT 5.6 Luna": 60,
            "Gemini 4 Argon": 240, "Haiku 5.5": 60
          }
        }
      },
      "models": [
        "Grok 4.7",
        "Grok 4.6",
        "GPT 5.6 Luna",
        "GLM-5.4",
        "GLM-5.3-Flash",
        "GLM-5.3",
        "GLM-5.2",
        "Kimi K3",
        "Kimi K2.7 Code",
        "Kimi K2.6",
        "MiniMax M4",
        "MiniMax M3.1 Flash",
        "MiniMax M3",
        "MiniMax M2.7",
        "Qwen 4 Max",
        "Qwen 3.8 Max",
        "Qwen 3.8 Flash",
        "Qwen 3.7 Plus",
        "DeepSeek V4 Pro",
        "DeepSeek V4.1 Flash",
        "DeepSeek V4 Flash",
        "DeepSeek V4 Flash Vision Exp",
        "MiMo-V2.6-Flash",
        "MiMo-V2.6-Pro",
        "MiMo-V2.5",
        "MiMo-V2.5-Pro",
        "LongCat-2.0",
        "Muse Spark 1.3 Contributor",
        "Muse Spark 1.2 Contributor",
        "Hy4",
        "Hy3",
        "GPT 6 Luna",
        "Haiku 5.5",
        "Gemini 4 Argon",
        "LongCat 2.5 Preview Free"
      ],
      "notes": [
        {"kind": "crit", "label": "降智", "text": "DeepSeek V4.1 Flash 与官方版本相比降智严重，出现各种幻觉、事实性错误、睁眼说瞎话，疑似经过过度量化。", "link": "https://weibo.com/1880890480/RktVmzUA5"},
        {"kind": "warn", "label": "出尔反尔", "text": "曾在未通告的情况下，大幅降低 DeepSeek 额度（从 $120 降至 $15），后续恢复的所谓永久 $60 未必可靠。"},
        {"kind": "good", "label": "额度透明", "text": "官方明确了额度倍率。"},
        {"kind": "good", "label": "尝鲜", "text": "新发布的模型与官方同步上线，且有许多测试模型可抢先体验。"}
      ],
      "priceOverrideNotes": {
        "DeepSeek V4.1 Flash": "降智：DeepSeek V4.1 Flash 与官方版本智力严重不符，疑似经过过度量化（2026.9.30 实测）。"
      },
      "source": "https://opencode.ai/docs/zh-cn/go/"
    },
    "Ollama Cloud": {
      "currency": "USD",
      "type": "money_quota",
      "billing": "per_model_quota",
      "price_channel": "ollama",
      "plans": {
        "Pro": {
          "fee": 20,
          "quota_monthly": 60
        },
        "Max": {
          "fee": 100,
          "quota_monthly": 300
        }
      },
      "models": [
        "DeepSeek V4 Pro",
        "DeepSeek V4.1 Flash",
        "Kimi K3",
        "Kimi K3.1 Pro",
        "Kimi K2.7 Code",
        "Kimi K2.6",
        "GLM-5.4",
        "GLM-5.3",
        "GLM-5.3-Flash",
        "GLM-5.2",
        "MiniMax M3.1 Flash",
        "MiniMax M3",
        "MiniMax M2.7"
      ],
      "notes": [
        {"kind": "good", "label": "额度透明", "text": "官方明确了额度倍率。"},
        {"kind": "good", "label": "DeepSeek 白天谷价", "text": "Ollama 自部署 DeepSeek 采用全球峰谷时段，谷时刚好为中国白天（2:00 ~ 20:00）。"},
        {"kind": "info", "label": "私有部署", "text": "DeepSeek 为私有部署，新模型上线较官方延迟 1-2 天，但仍比百炼及时。"}
      ],
      "source": "https://ollama.com/blog/transparent-pricing"
    },
    "Command Code": {
      "currency": "USD",
      "type": "money_quota",
      "billing": "per_model_quota",
      "price_channel": "commandcode",
      "plans": {
        "Go": {
          "fee": 1,
          "quota_5h": 2,
          "quota_weekly": 5,
          "quota_monthly": 10,
          "excluded_models": [
            "Sonnet 5",
            "Haiku 5.5",
            "Haiku 4.5",
            "GPT 6.1 Sol",
            "GPT 6 Sol",
            "GPT 5.6 Terra",
            "GPT 5.6 Sol",
            "Grok 4.7",
            "Grok 4.6",
            "Gemini 3.8 Flash",
            "Gemini Helium",
            "Gemini 4 Argon",
            "Gemini 4 Carbon",
            "Gemini 4 Neon",
            "Sonnet 5.5",
            "GPT 6 Astra",
            "GPT 6.1 Terra"
          ],
          "quota_monthly_by_model": {
            "GPT 6 Luna": 6, "GPT 5.6 Luna": 6, "Grok 4.5": 6,
            "GLM-5.4": 6, "GLM-5.3": 10, "GLM-5.3-Flash": 10, "GLM-5.2": 10, "GLM-5.1": 6,
            "Kimi K3": 8, "Kimi K3.1 Pro": 6, "Kimi K2.7 Code": 9, "Kimi K2.6": 6,
            "DeepSeek V4.1 Flash": 10, "DeepSeek V4 Pro": 6, "DeepSeek V4 Flash": 6,
            "DeepSeek V4 Flash Vision Exp": 6,
            "Qwen 3.8 Max": 7, "Qwen 3.8 Flash": 6, "Qwen 3.7 Max": 10, "Qwen 3.7 Plus": 10,
            "Qwen 3.6 Plus": 10, "Qwen 3.7 Flash": 6, "Hy4": 6, "Hy3": 10,
            "MiniMax M4": 6, "MiniMax M3.1 Flash": 6, "MiniMax M3": 8, "MiniMax M2.7": 6, "MiniMax M2.5": 6,
            "MiMo-V2.6-Pro": 6, "MiMo-V2.6-Flash": 6, "MiMo-V2.5-Pro": 6, "MiMo-V2.5": 6,
            "LongCat-2.0": 10, "Muse Spark 1.3 Contributor": 6, "Muse Spark 1.2 Contributor": 6
          }
        },
        "GOAT": {
          "fee": 10,
          "quota_5h": 20,
          "quota_weekly": 50,
          "quota_monthly": 100,
          "quota_monthly_by_model": {
            "GPT 5.6 Sol": 20,
            "GLM-5.2": 70,
            "GLM-5.4": 15,
            "Hy3": 70,
            "Kimi K2.7 Code": 60,
            "DeepSeek V4 Flash": 60,
            "DeepSeek V4.1 Flash": 100,
            "LongCat-2.0": 50,
            "MiniMax M4": 20,
            "MiniMax M3.1 Flash": 20,
            "MiniMax M3": 47,
            "GLM-5.3-Flash": 100,
            "Gemini 3.8 Flash": 40,
            "Gemini Helium": 15,
            "Qwen 3.7 Max": 33,
            "Qwen 3.7 Plus": 33,
            "Qwen 3.6 Plus": 33,
            "MiMo-V2.5": 30,
            "GPT 5.6 Luna": 20,
            "GPT 6 Luna": 20,
            "Qwen 3.8 Max": 20,
            "Qwen 3.8 Flash": 20,
            "DeepSeek V4 Pro": 20,
            "MiMo-V2.5-Pro": 20,
            "MiMo-V2.6-Pro": 20,
            "MiMo-V2.6-Flash": 20,
            "GLM-5.3": 20,
            "Kimi K3": 20,
            "Kimi K3.1 Pro": 20,
            "Grok 4.7": [
              20,
              { "value": 35, "from": "2026-09-21", "until": "2026-09-27" }
            ],
            "Grok 4.6": 20,
            "Grok 4.5": 20,
            "Hy4": 20,
            "Muse Spark 1.3 Contributor": 20,
            "Muse Spark 1.2 Contributor": 20,
            "Kimi K2.6": 20,
            "GLM-5.1": 20,
            "MiniMax M2.7": 20,
            "MiniMax M2.5": 20,
            "Sonnet 5.5": 10,
            "Qwen 3.7 Flash": 20,
            "DeepSeek V4 Flash Vision Exp": 20
          },
          "excluded_models": [
            "Sonnet 5",
            "Haiku 5.5",
            "Haiku 4.5",
            "GPT 6.1 Sol",
            "GPT 6 Sol",
            "GPT 5.6 Terra",
            "GPT 6 Astra",
            "GPT 6.1 Terra",
            "Gemini 4 Argon",
            "Gemini 4 Carbon",
            "Gemini 4 Neon"
          ]
        },
        "Pro": {
          "fee": 20,
          "quota_5h": 22,
          "quota_weekly": 55,
          "quota_monthly": 110,
          "quota_monthly_by_model": {
            "GPT 6.1 Terra": 20,
            "GPT 5.6 Sol": 80,
            "GLM-5.2": 80,
            "GLM-5.4": 25,
            "Hy3": 80,
            "Kimi K2.7 Code": 70,
            "DeepSeek V4 Flash": 70,
            "DeepSeek V4.1 Flash": 110,
            "LongCat-2.0": 60,
            "MiniMax M4": 30,
            "MiniMax M3.1 Flash": 30,
            "MiniMax M3": 57,
            "GLM-5.3-Flash": 110,
            "Gemini 3.8 Flash": 50,
            "Gemini Helium": 25,
            "Gemini 4 Argon": 20,
            "Gemini 4 Carbon": 30,
            "Gemini 4 Neon": 20,
            "Qwen 3.7 Max": 43,
            "Qwen 3.7 Plus": 43,
            "Qwen 3.6 Plus": 43,
            "MiMo-V2.5": 40,
            "GPT 5.6 Luna": 30,
            "GPT 6 Luna": 30,
            "Qwen 3.8 Max": 30,
            "Qwen 3.8 Flash": 30,
            "DeepSeek V4 Pro": 30,
            "MiMo-V2.5-Pro": 30,
            "MiMo-V2.6-Pro": 30,
            "MiMo-V2.6-Flash": 30,
            "GLM-5.3": 30,
            "Kimi K3": 30,
            "Kimi K3.1 Pro": 30,
            "Grok 4.7": [
              30,
              { "value": 45, "from": "2026-09-21", "until": "2026-09-27" }
            ],
            "Grok 4.6": 30,
            "Grok 4.5": 30,
            "Hy4": 30,
            "Muse Spark 1.3 Contributor": 30,
            "Muse Spark 1.2 Contributor": 30,
            "Kimi K2.6": 30,
            "GLM-5.1": 30,
            "MiniMax M2.7": 30,
            "MiniMax M2.5": 30,
            "Sonnet 5": 20,
            "Haiku 5.5": 30,
            "Haiku 4.5": 20,
            "GPT 6 Sol": 20,
            "GPT 5.6 Terra": 20,
            "Sonnet 5.5": 20,
            "Qwen 3.7 Flash": 30,
            "DeepSeek V4 Flash Vision Exp": 30
          },
          "excluded_models": ["GPT 6 Astra", "GPT 6.1 Sol"]
        },
        "Max 10×": {
          "fee": 100,
          "quota_5h": 45,
          "quota_weekly": 90,
          "quota_monthly": 150,
          "quota_monthly_by_model": {
            "GPT 6.1 Terra": 100,
            "GPT 5.6 Sol": 150,
            "GLM-5.2": 150,
            "GLM-5.4": 150,
            "Hy3": 150,
            "Kimi K2.7 Code": 150,
            "DeepSeek V4 Flash": 150,
            "DeepSeek V4.1 Flash": 150,
            "LongCat-2.0": 150,
            "MiniMax M4": 150,
            "MiniMax M3.1 Flash": 150,
            "MiniMax M3": 150,
            "GLM-5.3-Flash": 150,
            "Gemini 3.8 Flash": 150,
            "Gemini Helium": 150,
            "Gemini 4 Argon": 100,
            "Gemini 4 Carbon": 100,
            "Gemini 4 Neon": 100,
            "Qwen 3.7 Max": 150,
            "Qwen 3.7 Plus": 150,
            "Qwen 3.6 Plus": 150,
            "MiMo-V2.5": 150,
            "GPT 5.6 Luna": 150,
            "GPT 6 Luna": 150,
            "Qwen 3.8 Max": 150,
            "Qwen 3.8 Flash": 150,
            "DeepSeek V4 Pro": 150,
            "MiMo-V2.5-Pro": 150,
            "MiMo-V2.6-Pro": 150,
            "MiMo-V2.6-Flash": 150,
            "GLM-5.3": 150,
            "Kimi K3": 150,
            "Kimi K3.1 Pro": 150,
            "Grok 4.7": 150,
            "Grok 4.6": 150,
            "Grok 4.5": 150,
            "Hy4": 150,
            "Muse Spark 1.3 Contributor": 150,
            "Muse Spark 1.2 Contributor": 150,
            "Kimi K2.6": 150,
            "GLM-5.1": 150,
            "MiniMax M2.7": 150,
            "MiniMax M2.5": 150,
            "Sonnet 5": 100,
            "Haiku 5.5": 100,
            "Haiku 4.5": 100,
            "GPT 6 Sol": 100,
            "GPT 6.1 Sol": 100,
            "GPT 5.6 Terra": 100,
            "Sonnet 5.5": 100,
            "GPT 6 Astra": 100,
            "Qwen 3.7 Flash": 150,
            "DeepSeek V4 Flash Vision Exp": 150
          }
        },
        "Max 20×": {
          "fee": 200,
          "quota_5h": 90,
          "quota_weekly": 180,
          "quota_monthly": 300,
          "quota_monthly_by_model": {
            "GPT 6.1 Terra": 200,
            "GPT 5.6 Sol": 300,
            "GLM-5.2": 300,
            "GLM-5.4": 300,
            "Hy3": 300,
            "Kimi K2.7 Code": 300,
            "DeepSeek V4 Flash": 300,
            "DeepSeek V4.1 Flash": 300,
            "LongCat-2.0": 300,
            "MiniMax M4": 300,
            "MiniMax M3.1 Flash": 300,
            "MiniMax M3": 300,
            "GLM-5.3-Flash": 300,
            "Gemini 3.8 Flash": 300,
            "Gemini Helium": 300,
            "Gemini 4 Argon": 200,
            "Gemini 4 Carbon": 200,
            "Gemini 4 Neon": 200,
            "Qwen 3.7 Max": 300,
            "Qwen 3.7 Plus": 300,
            "Qwen 3.6 Plus": 300,
            "MiMo-V2.5": 300,
            "GPT 5.6 Luna": 300,
            "GPT 6 Luna": 300,
            "Qwen 3.8 Max": 300,
            "Qwen 3.8 Flash": 300,
            "DeepSeek V4 Pro": 300,
            "MiMo-V2.5-Pro": 300,
            "MiMo-V2.6-Pro": 300,
            "MiMo-V2.6-Flash": 300,
            "GLM-5.3": 300,
            "Kimi K3": 300,
            "Kimi K3.1 Pro": 300,
            "Grok 4.7": 300,
            "Grok 4.6": 300,
            "Grok 4.5": 300,
            "Hy4": 300,
            "Muse Spark 1.3 Contributor": 300,
            "Muse Spark 1.2 Contributor": 300,
            "Kimi K2.6": 300,
            "GLM-5.1": 300,
            "MiniMax M2.7": 300,
            "MiniMax M2.5": 300,
            "Sonnet 5": 200,
            "Haiku 5.5": 200,
            "Haiku 4.5": 200,
            "GPT 6 Sol": 200,
            "GPT 6.1 Sol": 200,
            "GPT 5.6 Terra": 200,
            "Sonnet 5.5": 200,
            "GPT 6 Astra": 200,
            "Qwen 3.7 Flash": 300,
            "DeepSeek V4 Flash Vision Exp": 300
          }
        }
      },
      "models": [
        "Sonnet 5",
        "Haiku 5.5",
        "Haiku 4.5",
        "GPT 6.1 Sol",
        "GPT 6.1 Terra",
        "GPT 6 Sol",
        "GPT 6 Luna",
        "GPT 5.6 Sol",
        "GPT 5.6 Terra",
        "GPT 5.6 Luna",
        "Grok 4.7",
        "Grok 4.6",
        "Grok 4.5",
        "Gemini 3.8 Flash",
        "Gemini Helium",
        "Gemini 4 Argon",
        "Gemini 4 Carbon",
        "Gemini 4 Neon",
        "GLM-5.4",
        "GLM-5.3",
        "GLM-5.3-Flash",
        "GLM-5.2",
        "GLM-5.1",
        "Kimi K3",
        "Kimi K3.1 Pro",
        "Kimi K2.7 Code",
        "Kimi K2.6",
        "DeepSeek V4.1 Flash",
        "DeepSeek V4 Pro",
        "DeepSeek V4 Flash",
        "Qwen 3.8 Max",
        "Qwen 3.8 Flash",
        "Qwen 3.7 Max",
        "Qwen 3.7 Plus",
        "Qwen 3.6 Plus",
        "Hy4",
        "Hy3",
        "MiniMax M4",
        "MiniMax M3.1 Flash",
        "MiniMax M3",
        "MiniMax M2.7",
        "MiniMax M2.5",
        "MiMo-V2.6-Pro",
        "MiMo-V2.6-Flash",
        "MiMo-V2.5-Pro",
        "MiMo-V2.5",
        "LongCat-2.0",
        "Muse Spark 1.3 Contributor",
        "Muse Spark 1.2 Contributor",
        "Sonnet 5.5",
        "GPT 6 Astra",
        "Qwen 3.7 Flash",
        "DeepSeek V4 Flash Vision Exp"
      ],
      "notes": [
        {"kind": "warn", "label": "不支持 API 调用", "text": "仅在 Command Code 中使用，如果需要在其他软件中使用，需要自行使用特殊手段反代。"}
      ],
      "source": "https://commandcode.ai/docs/resources/pricing-limits"
    }
  },
  "resellers": {
    "Packy": {
      "currency": "CNY",
      "source": "https://www.packyapi.com/pricing",
      "homepage": "https://www.packyapi.com/register?aff=7Mul",
      "api": "https://www.packyapi.com/api/pricing",
      "notes": [],
      "groups": {
        "packy_cc_sale": { "label": "cc-sale" },
        "packy_codex_sale": { "label": "codex-sale",
          "note": "OpenAI 风控会对识别到的中转站账号进行降智" },
        "packy_grok_sale": { "label": "grok-sale",
          "note": "缓存可能不生效，实际花费高于此折算价" },
        "packy_gemini_slb": { "label": "gemini-slb" },
        "packy_glm_sale": { "label": "glm-sale" },
        "packy_zai_officially": { "label": "zai-officially" },
        "packy_bailian": { "label": "bailian" },
        "packy_deepseek_sale": { "label": "deepseek-sale" },
        "packy_kimi_sale": { "label": "kimi-sale" }
      }
    }
  },
  "providers": {
    "Anthropic": {
      "weights": {
        "cache_write_5min": 1.6,
        "cache_hit": 30,
        "output": 0.2
      },
      "weights_note": "来自个人使用 CC Switch 实测",
      "weights_notes": {
        "cache_write_5min": { "kind": "warn", "text": "Claude 缓存只有 5 分钟，极易导致缓存过期重建，实测写入占比显著高于基准。" }
      },
      "hit_rate": {
        "estimated": false,
        "stats": { "cache_write": 74444000, "cache_hit": 1381493000, "output": 10455000 }
      },
      "models": {
        "Fable 5.2": {
          "default": {
            "commandcode": { "input": 8, "cache_write_5min": 10, "cache_hit": 0.2, "output": 40 },
            "usd": {
              "input": 8,
              "cache_write_5min": 10,
              "cache_write_1h": 16,
              "cache_hit": 0.2,
              "output": 40
            },
            "packy_cc_sale": { "input": 6.4, "cache_write_5min": 8, "cache_hit": 0.16, "output": 32 }
          }
        },
        "Opus 5.5": {
          "default": {
            "commandcode": { "input": 4, "cache_write_5min": 5, "cache_hit": 0.2, "output": 20 },
            "usd": {
              "input": 4,
              "cache_write_5min": 5,
              "cache_write_1h": 8,
              "cache_hit": 0.2,
              "output": 20
            },
            "packy_cc_sale": { "input": 3.2, "cache_write_5min": 4, "cache_hit": 0.16, "output": 16 }
          }
        },
        "Sonnet 5.5": {
          "default": {
            "commandcode": { "input": 2, "cache_write_5min": 2.5, "cache_hit": 0.2, "output": 10 },
            "usd": { "input": 2, "cache_write_5min": 2.5, "cache_write_1h": 4, "cache_hit": 0.1, "output": 10 },
            "packy_cc_sale": { "input": 1.6, "cache_write_5min": 2, "cache_hit": 0.08, "output": 8 }
          }
        },
        "Haiku 5.5": {
          "≤100K": {
            "usd": {
              "input": 0.1,
              "cache_write_5min": 0.125,
              "cache_write_1h": 0.2,
              "cache_hit": 0.01,
              "output": 0.5
            },
            "commandcode": { "input": 0.1, "cache_write_5min": 0.125, "cache_hit": 0.01, "output": 0.5 },
            "opencode": { "input": 0.1, "cache_write_5min": 0.125, "cache_hit": 0.01, "output": 0.5 }
          },
          ">100K": {
            "usd": {
              "input": 0.5,
              "cache_write_5min": 0.625,
              "cache_write_1h": 1,
              "cache_hit": 0.05,
              "output": 2.5
            },
            "commandcode": { "input": 0.5, "cache_write_5min": 0.625, "cache_hit": 0.05, "output": 2.5 },
            "opencode": { "input": 0.5, "cache_write_5min": 0.625, "cache_hit": 0.05, "output": 2.5 }
          }
        },
        "Fable 5.1": {
          "default": {
            "commandcode": { "input": 10, "cache_write_5min": 12.5, "cache_hit": 0.25, "output": 50 },
            "usd": {
              "input": 10,
              "cache_write_5min": 12.5,
              "cache_write_1h": 20,
              "cache_hit": 0.25,
              "output": 50
            }
          }
        },
        "Fable 5": {
          "default": {
            "commandcode": { "input": 10, "cache_write_5min": 12.5, "cache_hit": 1, "output": 50 },
            "usd": {
              "input": 10,
              "cache_write_5min": 12.5,
              "cache_write_1h": 20,
              "cache_hit": 1,
              "output": 50
            }
          }
        },
        "Opus 5": {
          "default": {
            "commandcode": { "input": 5, "cache_write_5min": 6.25, "cache_hit": 0.5, "output": 25 },
            "usd": {
              "input": 5,
              "cache_write_5min": 6.25,
              "cache_write_1h": 10,
              "cache_hit": 0.5,
              "output": 25
            },
            "packy_cc_sale": { "input": 4, "cache_write_5min": 5, "cache_hit": 0.4, "output": 20 }
          }
        },
        "Sonnet 5": {
          "default": {
            "commandcode": { "input": 2, "cache_write_5min": 2.5, "cache_hit": 0.2, "output": 10 },
            "usd": {
              "input": 2,
              "cache_write_5min": 2.5,
              "cache_write_1h": 4,
              "cache_hit": 0.2,
              "output": 10
            },
            "packy_cc_sale": { "input": 1.6, "cache_write_5min": 2, "cache_hit": 0.16, "output": 8 }
          }
        },
        "Haiku 4.5": {
          "default": {
            "commandcode": { "input": 1, "cache_write_5min": 1.25, "cache_hit": 0.1, "output": 5 },
            "usd": {
              "input": 1,
              "cache_write_5min": 1.25,
              "cache_write_1h": 2,
              "cache_hit": 0.1,
              "output": 5
            },
            "packy_cc_sale": { "input": 0.8, "cache_write_5min": 1, "cache_hit": 0.08, "output": 4 }
          }
        }
      },
      "sources": {
        "usd": "https://platform.claude.com/docs/zh-CN/about-claude/pricing"
      }
    },
    "OpenAI": {
      "weights": {
        "cache_write_30min": 1,
        "cache_hit": 30,
        "output": 0.1
      },
      "weights_note": "来自个人使用 Codex 实测 (2026.11)",
      "weights_notes": {
        "output": { "kind": "good", "text": "雷霆不思考，输出使用量较低。" }
      },
      "hit_rate": {
        "estimated": false,
        "stats": { "cache_write": 23622664, "cache_hit": 679233778, "output": 2104264 }
      },
      "models": {
        "GPT 6.3 Astra": {
          "≤272K": {
            "commandcode": { "input": 8, "cache_write_30min": 10, "cache_hit": 0.4, "output": 40 },
            "usd": {
              "input": 8,
              "cache_write_30min": 10,
              "cache_hit": 0.4,
              "output": 40
            }
          },
          ">272K": {
            "commandcode": { "input": 16, "cache_write_30min": 20, "cache_hit": 0.8, "output": 60 },
            "usd": {
              "input": 16,
              "cache_write_30min": 20,
              "cache_hit": 0.8,
              "output": 60
            }
          }
        },
        "GPT 6.2 Astra": {
          "≤272K": {
            "commandcode": { "input": 8, "cache_write_30min": 10, "cache_hit": 0.4, "output": 40 },
            "usd": {
              "input": 8,
              "cache_write_30min": 10,
              "cache_hit": 0.4,
              "output": 40
            }
          },
          ">272K": {
            "commandcode": { "input": 16, "cache_write_30min": 20, "cache_hit": 0.8, "output": 60 },
            "usd": {
              "input": 16,
              "cache_write_30min": 20,
              "cache_hit": 0.8,
              "output": 60
            }
          },
          "default": {
            "packy_codex_sale": { "input": 2.4, "cache_write_30min": 3, "cache_hit": 0.12, "output": 12 }
          }
        },
        "GPT 6.2 Sol": {
          "≤272K": {
            "commandcode": { "input": 2, "cache_write_30min": 2.5, "cache_hit": 0.1, "output": 10 },
            "usd": {
              "input": 2,
              "cache_write_30min": 2.5,
              "cache_hit": 0.1,
              "output": 10
            }
          },
          ">272K": {
            "commandcode": { "input": 4, "cache_write_30min": 5, "cache_hit": 0.2, "output": 15 },
            "usd": {
              "input": 4,
              "cache_write_30min": 5,
              "cache_hit": 0.2,
              "output": 15
            }
          },
          "default": {
            "packy_codex_sale": { "input": 0.6, "cache_write_30min": 0.75, "cache_hit": 0.03, "output": 3 }
          }
        },
        "GPT 6 Astra": {
          "≤272K": {
            "commandcode": { "input": 10, "cache_write_30min": 12.5, "cache_hit": 1, "output": 50 },
            "usd": {
              "input": 10,
              "cache_write_30min": 12.5,
              "cache_hit": 1,
              "output": 50
            }
          },
          ">272K": {
            "commandcode": { "input": 20, "cache_write_30min": 25, "cache_hit": 2, "output": 75 },
            "usd": {
              "input": 20,
              "cache_write_30min": 25,
              "cache_hit": 2,
              "output": 75
            }
          },
          "default": {
            "packy_codex_sale": { "input": 3, "cache_write_30min": 3.75, "cache_hit": 0.3, "output": 15 }
          }
        },
        "GPT 6.1 Sol": {
          "≤272K": {
            "commandcode": { "input": 2, "cache_write_30min": 2.5, "cache_hit": 0.1, "output": 10 },
            "usd": {
              "input": 2,
              "cache_write_30min": 2.5,
              "cache_hit": 0.1,
              "output": 10
            }
          },
          ">272K": {
            "commandcode": { "input": 4, "cache_write_30min": 5, "cache_hit": 0.2, "output": 15 },
            "usd": {
              "input": 4,
              "cache_write_30min": 5,
              "cache_hit": 0.2,
              "output": 15
            }
          },
          "default": {
            "packy_codex_sale": { "input": 0.6, "cache_write_30min": 0.75, "cache_hit": 0.03, "output": 3 }
          }
        },
        "GPT 6.1 Terra": {
          "≤272K": {
            "commandcode": { "input": 1, "cache_write_30min": 1.25, "cache_hit": 0.05, "output": 5 },
            "usd": {
              "input": 1,
              "cache_write_30min": 1.25,
              "cache_hit": 0.05,
              "output": 5
            }
          },
          ">272K": {
            "commandcode": { "input": 2, "cache_write_30min": 2.5, "cache_hit": 0.1, "output": 7.5 },
            "usd": {
              "input": 2,
              "cache_write_30min": 2.5,
              "cache_hit": 0.1,
              "output": 7.5
            }
          },
          "default": {
            "packy_codex_sale": { "input": 0.3, "cache_write_30min": 0.375, "cache_hit": 0.015, "output": 1.5 }
          }
        },
        "GPT 6 Sol": {
          "≤272K": {
            "commandcode": { "input": 2, "cache_write_30min": 2.5, "cache_hit": 0.2, "output": 10 },
            "usd": {
              "input": 2,
              "cache_write_30min": 2.5,
              "cache_hit": 0.2,
              "output": 10
            },
            "packy_codex_sale": {
              "input": 0.6,
              "cache_write_30min": 0.75,
              "cache_hit": 0.06,
              "output": 3
            }
          },
          ">272K": {
            "commandcode": { "input": 4, "cache_write_30min": 5, "cache_hit": 0.4, "output": 15 },
            "usd": {
              "input": 4,
              "cache_write_30min": 5,
              "cache_hit": 0.4,
              "output": 15
            },
            "packy_codex_sale": {
              "input": 1.2,
              "cache_write_30min": 1.5,
              "cache_hit": 0.12,
              "output": 4.5
            }
          }
        },
        "GPT 6 Luna": {
          "≤272K": {
            "commandcode": { "input": 0.1, "cache_write_30min": 0.125, "cache_hit": 0.01, "output": 0.5 },
            "usd": {
              "input": 0.1,
              "cache_write_30min": 0.125,
              "cache_hit": 0.01,
              "output": 0.5
            },
            "opencode": { "input": 0.1, "cache_write_30min": 0.125, "cache_hit": 0.01, "output": 0.5 }
          },
          ">272K": {
            "commandcode": { "input": 0.2, "cache_write_30min": 0.25, "cache_hit": 0.02, "output": 0.75 },
            "usd": {
              "input": 0.2,
              "cache_write_30min": 0.25,
              "cache_hit": 0.02,
              "output": 0.75
            },
            "opencode": { "input": 0.2, "cache_write_30min": 0.25, "cache_hit": 0.02, "output": 0.75 }
          }
        },
        "GPT 5.6 Sol": {
          "≤272K": {
            "commandcode": { "input": 5, "cache_write_30min": 6.25, "cache_hit": 0.5, "output": 30 },
            "usd": {
              "input": 4,
              "cache_write_30min": 5,
              "cache_hit": 0.4,
              "output": 20
            },
            "packy_codex_sale": {
              "input": 1.2,
              "cache_write_30min": 1.5,
              "cache_hit": 0.12,
              "output": 6
            }
          },
          ">272K": {
            "commandcode": { "input": 10, "cache_write_30min": 12.5, "cache_hit": 1, "output": 45 },
            "usd": {
              "input": 8,
              "cache_write_30min": 10,
              "cache_hit": 0.8,
              "output": 30
            },
            "packy_codex_sale": {
              "input": 2.4,
              "cache_write_30min": 3,
              "cache_hit": 0.24,
              "output": 9
            }
          }
        },
        "GPT 5.6 Terra": {
          "≤272K": {
            "commandcode": { "input": 2, "cache_write_30min": 2.5, "cache_hit": 0.2, "output": 12 },
            "usd": {
              "input": 2,
              "cache_write_30min": 2.5,
              "cache_hit": 0.2,
              "output": 12
            }
          },
          ">272K": {
            "commandcode": { "input": 4, "cache_write_30min": 5, "cache_hit": 0.4, "output": 18 },
            "usd": {
              "input": 4,
              "cache_write_30min": 5,
              "cache_hit": 0.4,
              "output": 18
            }
          }
        },
        "GPT 5.6 Luna": {
          "≤272K": {
            "commandcode": { "input": 0.2, "cache_write_30min": 0.25, "cache_hit": 0.02, "output": 1.2 },
            "usd": {
              "input": 0.2,
              "cache_write_30min": 0.25,
              "cache_hit": 0.02,
              "output": 1.2
            },
            "opencode": {
              "input": 0.2,
              "cache_write_30min": 0.25,
              "cache_hit": 0.02,
              "output": 1.2
            }
          },
          ">272K": {
            "commandcode": { "input": 0.4, "cache_write_30min": 0.5, "cache_hit": 0.04, "output": 1.8 },
            "usd": {
              "input": 0.4,
              "cache_write_30min": 0.5,
              "cache_hit": 0.04,
              "output": 1.8
            },
            "opencode": {
              "input": 0.4,
              "cache_write_30min": 0.5,
              "cache_hit": 0.04,
              "output": 1.8
            }
          }
        }
      },
      "sources": {
        "usd": "https://developers.openai.com/api/docs/pricing"
      }
    },
    "xAI": {
      "weights": {
        "input": 1,
        "cache_hit": 30,
        "output": 0.2
      },
      "weights_note": "估算值，未经实测",
      "hit_rate": { "estimated": true },
      "models": {
        "Grok 4.7": {
          "≤200K": {
            "commandcode": [
              { "input": 2, "cache_hit": 0.5, "output": 6 },
              { "input": 1.2, "cache_hit": 0.3, "output": 3.6, "from": "2026-09-21", "until": "2026-09-27" }
            ],
            "usd": {
              "input": 2,
              "cache_hit": 0.5,
              "output": 6
            },
            "opencode": {
              "input": 2,
              "cache_hit": 0.5,
              "output": 6
            },
            "packy_grok_sale": {
              "input": 0.6,
              "cache_hit": 0.15,
              "output": 1.8
            }
          },
          ">200K": {
            "commandcode": [
              { "input": 4, "cache_hit": 1, "output": 12 },
              { "input": 2.4, "cache_hit": 0.6, "output": 7.2, "from": "2026-09-21", "until": "2026-09-27" }
            ],
            "usd": {
              "input": 4,
              "cache_hit": 1,
              "output": 12
            },
            "opencode": {
              "input": 4,
              "cache_hit": 1,
              "output": 12
            },
            "packy_grok_sale": {
              "input": 1.2,
              "cache_hit": 0.3,
              "output": 3.6
            }
          }
        },
        "Grok 4.6": {
          "≤200K": {
            "commandcode": { "input": 2, "cache_hit": 0.5, "output": 6 },
            "usd": {
              "input": 2,
              "cache_hit": 0.5,
              "output": 6
            },
            "opencode": {
              "input": 2,
              "cache_hit": 0.5,
              "output": 6
            },
            "packy_grok_sale": { "input": 0.6, "cache_hit": 0.15, "output": 1.8 }
          },
          ">200K": {
            "commandcode": { "input": 4, "cache_hit": 1, "output": 12 },
            "usd": {
              "input": 4,
              "cache_hit": 1,
              "output": 12
            },
            "opencode": {
              "input": 4,
              "cache_hit": 1,
              "output": 12
            },
            "packy_grok_sale": { "input": 1.2, "cache_hit": 0.3, "output": 3.6 }
          }
        },
        "Grok 4.5": {
          "≤200K": {
            "commandcode": { "input": 2, "cache_hit": 0.5, "output": 6 },
            "usd": {
              "input": 2,
              "cache_hit": 0.3,
              "output": 6
            },
            "packy_grok_sale": {
              "input": 0.6,
              "cache_hit": 0.15,
              "output": 1.8
            }
          },
          ">200K": {
            "commandcode": { "input": 2, "cache_hit": 0.5, "output": 6 },
            "usd": {
              "input": 4,
              "cache_hit": 0.6,
              "output": 12
            },
            "packy_grok_sale": {
              "input": 1.2,
              "cache_hit": 0.3,
              "output": 3.6
            }
          }
        }
      },
      "sources": {
        "usd": "https://docs.x.ai/developers/pricing"
      }
    },
    "Google": {
      "weights": {
        "input": 5,
        "cache_hit": 26,
        "output": 0.2
      },
      "weights_note": "来自个人使用 Antigravity 实测 (2026.11)",
      "weights_notes": {
        "input": { "kind": "warn", "text": "Antigravity 的缓存命中极差，可能会在 Google 优化后缓解" }
      },
      "hit_rate": {
        "estimated": false,
        "stats": { "cache_write": 20542396, "cache_hit": 106412879, "output": 1027222 }
      },
      "models": {
        "Gemini Helium": {
          "default": {
            "usd": { "input": 1.5, "cache_hit": 0.075, "output": 7.5 },
            "commandcode": { "input": 1.5, "cache_hit": 0.075, "output": 7.5 }
          }
        },
        "Gemini 4 Carbon": {
          "default": [
            {
              "usd": { "input": 2, "cache_hit": 0.1, "output": 10 },
              "commandcode": { "input": 2, "cache_hit": 0.1, "output": 10 },
              "until": "2026-11-30"
            },
            {
              "usd": { "input": 4, "cache_hit": 0.2, "output": 20 },
              "commandcode": { "input": 4, "cache_hit": 0.2, "output": 20 },
              "from": "2026-12-01"
            }
          ]
        },
        "Gemini 4 Neon": {
          "default": {
            "usd": { "input": 3, "cache_hit": 0.15, "output": 15 },
            "commandcode": { "input": 3, "cache_hit": 0.15, "output": 15 }
          }
        },
        "Gemini 4 Hydrogen": {
          "default": {
            "usd": { "input": 1.5, "cache_hit": 0.075, "output": 7.5 }
          }
        },
        "Gemini 4 Argon": {
          "default": [
            {
              "usd": { "input": 2, "cache_hit": 0.1, "output": 10 },
              "commandcode": { "input": 2, "cache_hit": 0.1, "output": 10 },
              "opencode": { "input": 4, "cache_hit": 0.2, "output": 20 },
              "packy_gemini_slb": { "input": 6, "cache_hit": 0.3, "output": 30 },
              "until": "2026-11-30"
            },
            {
              "usd": { "input": 4, "cache_hit": 0.2, "output": 20 },
              "commandcode": { "input": 4, "cache_hit": 0.2, "output": 20 },
              "opencode": { "input": 4, "cache_hit": 0.2, "output": 20 },
              "packy_gemini_slb": { "input": 6, "cache_hit": 0.3, "output": 30 },
              "from": "2026-12-01"
            }
          ]
        },
        "Gemini 3.8 Flash": {
          "default": [
            {
              "commandcode": { "input": 1.5, "cache_hit": 0.15, "output": 7.5 },
              "usd": {
                "input": 0.75,
                "cache_hit": 0.075,
                "output": 3.75
              },
              "packy_gemini_slb": {
                "input": 2.25,
                "cache_hit": 0.225,
                "output": 11.25
              },
              "until": "2026-12-31"
            },
            {
              "commandcode": { "input": 1.5, "cache_hit": 0.15, "output": 7.5 },
              "usd": {
                "input": 1.5,
                "cache_hit": 0.15,
                "output": 7.5
              },
              "packy_gemini_slb": {
                "input": 2.25,
                "cache_hit": 0.225,
                "output": 11.25
              },
              "from": "2027-01-01"
            }
          ]
        }
      },
      "sources": {
        "usd": "https://ai.google.dev/gemini-api/docs/pricing"
      }
    },
    "智谱": {
      "weights": {
        "input": 0.8,
        "cache_hit": 30,
        "output": 0.2
      },
      "weights_note": "来自个人使用 ZCode 实测 (2026.9)",
      "weights_notes": {
        "input": { "kind": "good", "text": "GLM 搭配 ZCode 缓存命中有优化，写入较少。" }
      },
      "hit_rate": {
        "estimated": false,
        "stats": { "cache_write": 4253548, "cache_hit": 152231866, "output": 690581 }
      },
      "models": {
        "GLM-5.4": {
          "default": {
            "commandcode": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "opencode": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "ollama": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "usd": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "cny": { "input": 8, "cache_hit": 2, "output": 28 },
            "glm_coding_points": {
              "input": 460,
              "cache_hit": 110,
              "output": 1600
            },
            "packy_zai_officially": { "input": 7.2, "cache_hit": 1.8, "output": 25.2 },
            "ark_afp": [
              { "input": 450, "cache_hit": 450, "output": 450 },
              { "input": 360, "cache_hit": 360, "output": 360, "until": "2026-12-07" }
            ]
          },
          "非高峰时段": {
            "glm_coding_points": {
              "input": 230,
              "cache_hit": 55,
              "output": 800
            }
          }
        },
        "GLM-5.3": {
          "default": {
            "commandcode": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "opencode": {
              "input": 1.4,
              "cache_hit": 0.26,
              "output": 4.4
            },
            "ollama": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "usd": {
              "input": 1.4,
              "cache_hit": 0.26,
              "output": 4.4
            },
            "cny": {
              "input": 8,
              "cache_hit": 2,
              "output": 28
            },
            "bailian_credits": {
              "input": 800,
              "cache_hit": 200,
              "output": 2800
            },
            "glm_coding_points": {
              "input": 690,
              "cache_hit": 170,
              "output": 2400
            },
            "ark_afp": { "input": 450, "cache_hit": 450, "output": 450 },
            "packy_glm_sale": { "input": 4, "cache_hit": 1, "output": 14 }
          },
          "非高峰时段": {
            "glm_coding_points": {
              "input": 345,
              "cache_hit": 85,
              "output": 1200
            }
          }
        },
        "GLM-5.3-Flash": {
          "default": {
            "commandcode": { "input": 0.15, "cache_hit": 0.03, "output": 0.5 },
            "opencode": {
              "input": 0.15,
              "cache_hit": 0.03,
              "output": 0.5
            },
            "ollama": { "input": 0.15, "cache_hit": 0.03, "output": 0.5 },
            "usd": {
              "input": 0.15,
              "cache_hit": 0.03,
              "output": 0.5
            },
            "cny": {
              "input": 0.8,
              "cache_hit": 0.23,
              "output": 2.8
            },
            "glm_coding_points": {
              "input": 230,
              "cache_hit": 56,
              "output": 800
            },
            "ark_afp": { "input": 50, "cache_hit": 50, "output": 50 },
            "packy_glm_sale": { "input": 0.4, "cache_hit": 0.115, "output": 1.4 }
          },
          "非高峰时段": {
            "glm_coding_points": {
              "input": 115,
              "cache_hit": 28,
              "output": 400
            }
          }
        },
        "GLM-5.2": {
          "default": {
            "commandcode": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "opencode": {
              "input": 1.4,
              "cache_hit": 0.26,
              "output": 4.4
            },
            "ollama": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "usd": {
              "input": 1.4,
              "cache_hit": 0.26,
              "output": 4.4
            },
            "cny": {
              "input": 8,
              "cache_hit": 2,
              "output": 28
            },
            "bailian_credits": {
              "input": 800,
              "cache_hit": 200,
              "output": 2800
            },
            "packy_glm_sale": { "input": 4, "cache_hit": 1, "output": 14 }
          }
        },
        "GLM-5.1": {
          "≤32K": {
            "commandcode": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "usd": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "cny": { "input": 6, "cache_hit": 1.3, "output": 24 }
          },
          ">32K": {
            "commandcode": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "usd": { "input": 1.4, "cache_hit": 0.26, "output": 4.4 },
            "cny": { "input": 8, "cache_hit": 2, "output": 28 }
          }
        }
      },
      "sources": {
        "usd": "https://docs.z.ai/guides/overview/pricing",
        "cny": "https://bigmodel.cn/pricing"
      },
      "conditionNotes": {
        "非高峰时段": "订阅 Coding Plan 非高峰时段内积分消耗为 50%（高峰时段为北京时间每周一至周五的 14:00～18:00）"
      }
    },
    "月之暗面": {
      "weights": {
        "input": 0.8,
        "cache_hit": 30,
        "output": 0.2
      },
      "weights_note": "来自个人使用 Kimi Code 实测 (2026.7~10)",
      "weights_notes": {
        "input": { "kind": "good", "text": "Kimi 搭配 Kimi Code 缓存命中有优化，写入较少。" }
      },
      "hit_rate": {
        "estimated": false,
        "stats": { "cache_write": 46175031, "cache_hit": 1701238549, "output": 8950506 }
      },
      "models": {
        "Kimi K3.2 Flash": {
          "default": {
            "cny": {
              "input": 2,
              "cache_write_5min": 2,
              "cache_write_1h": 4,
              "cache_hit": 0.04,
              "output": 8
            }
          }
        },
        "Kimi K3.1 Pro": {
          "default": {
            "usd": {
              "input": 2,
              "cache_write_5min": 2,
              "cache_write_1h": 4,
              "cache_hit": 0.2,
              "output": 10
            },
            "cny": {
              "input": 13,
              "cache_write_5min": 13,
              "cache_write_1h": 26,
              "cache_hit": 1.3,
              "output": 68
            },
            "packy_kimi_sale": { "input": 6.5, "cache_write_5min": 6.5, "cache_hit": 0.65, "output": 34 },
            "ollama": { "input": 2, "cache_hit": 0.2, "output": 10 },
            "commandcode": { "input": 2, "cache_hit": 0.2, "output": 10 },
            "ark_afp": [
              { "input": 700, "cache_hit": 700, "output": 700 },
              { "input": 350, "cache_hit": 350, "output": 350, "from": "2026-10-24", "until": "2027-01-31" }
            ]
          }
        },
        "Kimi K3.1 Pro Highspeed": {
          "default": {
            "usd": {
              "input": 4,
              "cache_write_5min": 4,
              "cache_write_1h": 8,
              "cache_hit": 0.2,
              "output": 20
            },
            "cny": {
              "input": 26,
              "cache_write_5min": 26,
              "cache_write_1h": 52,
              "cache_hit": 1.3,
              "output": 136
            }
          }
        },
        "Kimi K3": {
          "default": {
            "commandcode": { "input": 3, "cache_hit": 0.3, "output": 15 },
            "opencode": {
              "input": 3,
              "cache_hit": 0.3,
              "output": 15
            },
            "ollama": { "input": 3, "cache_hit": 0.3, "output": 15 },
            "usd": {
              "input": 3,
              "cache_write_5min": 3,
              "cache_write_1h": 6,
              "cache_hit": 0.3,
              "output": 15
            },
            "cny": {
              "input": 20,
              "cache_write_5min": 20,
              "cache_write_1h": 40,
              "cache_hit": 2,
              "output": 100
            },
            "packy_kimi_sale": { "input": 10, "cache_write_5min": 10, "cache_hit": 1, "output": 50 },
            "ark_afp": { "input": 1000, "cache_hit": 1000, "output": 1000 }
          }
        },
        "Kimi K2.8 Preview": {
          "default": {
            "cny": {
              "input": 6.5,
              "cache_hit": 1.3,
              "output": 27
            },
            "ark_afp": { "input": 480, "cache_hit": 480, "output": 480 }
          }
        },
        "Kimi K2.7 Code": {
          "default": {
            "commandcode": { "input": 0.95, "cache_hit": 0.19, "output": 4 },
            "opencode": {
              "input": 0.95,
              "cache_hit": 0.19,
              "output": 4
            },
            "ollama": { "input": 0.95, "cache_hit": 0.19, "output": 4 },
            "usd": {
              "input": 0.95,
              "cache_hit": 0.19,
              "output": 4
            },
            "cny": {
              "input": 6.5,
              "cache_hit": 1.3,
              "output": 27
            }
          }
        },
        "Kimi K2.6": {
          "default": {
            "commandcode": { "input": 0.95, "cache_hit": 0.16, "output": 4 },
            "opencode": {
              "input": 0.95,
              "cache_hit": 0.16,
              "output": 4
            },
            "ollama": { "input": 0.95, "cache_hit": 0.16, "output": 4 },
            "usd": {
              "input": 0.95,
              "cache_hit": 0.16,
              "output": 4
            },
            "cny": {
              "input": 6.5,
              "cache_hit": 1.1,
              "output": 27
            }
          }
        }
      },
      "sources": {
        "usd": "https://platform.moonshot.ai/docs/pricing/chat",
        "cny": "https://platform.kimi.com/docs/pricing/chat"
      }
    },
    "深度求索": {
      "weights": {
        "input": 0.25,
        "cache_hit": 50,
        "output": 0.2
      },
      "weights_note": "来自个人使用 DeepSeek Harness 实测",
      "weights_notes": {
        "input": { "kind": "good", "text": "DeepSeek 缓存技术先进，长时间不过期" },
        "cache_hit": { "kind": "warn", "text": "DeepSeek 倾向于频繁穷举试错来确保任务完成，调用次数较多，使得缓存使用量较多。" }
      },
      "hit_rate": {
        "estimated": false,
        "stats": { "cache_write": 5486228, "cache_hit": 687694560, "output": 3375739 }
      },
      "models": {
        "DeepSeek V4.1 Flash": {
          "标准价格": {
            "commandcode": { "input": 0.3, "cache_hit": 0.006, "output": 1.2 },
            "opencode": {
              "input": 0.30,
              "cache_hit": 0.006,
              "output": 1.20
            },
            "ollama": { "input": 0.30, "cache_hit": 0.006, "output": 1.20 },
            "usd": {
              "input": 0.3,
              "cache_hit": 0.006,
              "output": 1.2
            },
            "cny": {
              "input": 2,
              "cache_hit": 0.04,
              "output": 8
            },
            "bailian_credits": {
              "input": 200,
              "cache_hit": 20,
              "output": 800
            },
            "ark_afp": [
              { "input": 250, "cache_hit": 250, "output": 250 },
              { "input": 75, "cache_hit": 75, "output": 75, "until": "2027-01-31" }
            ],
            "packy_deepseek_sale": { "input": 0.8, "cache_hit": 0.016, "output": 3.2 }
          },
          "梁文谷": {
            "commandcode": { "input": 0.15, "cache_hit": 0.003, "output": 0.6 },
            "opencode": {
              "input": 0.15,
              "cache_hit": 0.003,
              "output": 0.60
            },
            "usd": {
              "input": 0.15,
              "cache_hit": 0.003,
              "output": 0.6
            },
            "cny": {
              "input": 1,
              "cache_hit": 0.02,
              "output": 4
            },
            "packy_deepseek_sale": { "input": 0.4, "cache_hit": 0.008, "output": 1.6 }
          },
          "Ollama 谷时": {
            "ollama": { "input": 0.15, "cache_hit": 0.003, "output": 0.60 }
          },
          "百炼夜间五折": {
            "bailian_credits": {
              "input": 100,
              "cache_hit": 10,
              "output": 400
            }
          }
        },
        "DeepSeek V4.1 Flash Economy": {
          "default": {
            "ark_afp": { "input": 100, "cache_hit": 100, "output": 100 }
          }
        },
        "DeepSeek V4 Pro": {
          "标准价格": {
            "commandcode": { "input": 1.32, "cache_hit": 0.044, "output": 3.96 },
            "opencode": {
              "input": 1.32,
              "cache_hit": 0.044,
              "output": 3.96
            },
            "ollama": { "input": 1.32, "cache_hit": 0.044, "output": 3.96 },
            "usd": {
              "input": 1.32,
              "cache_hit": 0.044,
              "output": 3.96
            },
            "cny": {
              "input": 9,
              "cache_hit": 0.3,
              "output": 27
            },
            "bailian_credits": {
              "input": 900,
              "cache_hit": 90,
              "output": 2700
            },
            "ark_afp": { "input": 550, "cache_hit": 550, "output": 550 },
            "packy_deepseek_sale": { "input": 4.5, "cache_hit": 0.15, "output": 13.5 }
          },
          "梁文谷": {
            "commandcode": { "input": 0.66, "cache_hit": 0.022, "output": 1.98 },
            "opencode": {
              "input": 0.66,
              "cache_hit": 0.022,
              "output": 1.98
            },
            "usd": {
              "input": 0.66,
              "cache_hit": 0.022,
              "output": 1.98
            },
            "cny": {
              "input": 4.5,
              "cache_hit": 0.15,
              "output": 13.5
            },
            "packy_deepseek_sale": { "input": 2.25, "cache_hit": 0.075, "output": 6.75 }
          },
          "Ollama 谷时": {
            "ollama": { "input": 0.66, "cache_hit": 0.022, "output": 1.98 }
          },
          "百炼夜间五折": {
            "bailian_credits": {
              "input": 450,
              "cache_hit": 45,
              "output": 1350
            }
          }
        },
        "DeepSeek V4 Flash": {
          "标准价格": {
            "commandcode": { "input": 0.3, "cache_hit": 0.006, "output": 1.2 },
            "opencode": { "input": 0.3, "cache_hit": 0.006, "output": 1.2 },
            "cny": [
              { "input": 3, "cache_hit": 0.1, "output": 9, "until": "2026-09-10" }
            ],
            "bailian_credits": {
              "input": 300,
              "cache_hit": 30,
              "output": 900
            },
            "ark_afp": { "input": 50, "cache_hit": 50, "output": 50 },
            "packy_deepseek_sale": { "input": 1, "cache_hit": 0.02, "output": 4 }
          },
          "梁文谷": {
            "commandcode": { "input": 0.15, "cache_hit": 0.003, "output": 0.6 },
            "opencode": { "input": 0.15, "cache_hit": 0.003, "output": 0.6 },
            "packy_deepseek_sale": { "input": 0.5, "cache_hit": 0.01, "output": 2 }
          },
          "百炼夜间五折": {
            "bailian_credits": {
              "input": 150,
              "cache_hit": 15,
              "output": 450
            }
          }
        },
        "DeepSeek V4 Flash Vision Exp": {
          "标准价格": {
            "commandcode": { "input": 0.3, "cache_hit": 0.006, "output": 1.2 },
            "opencode": { "input": 0.3, "cache_hit": 0.006, "output": 1.2 }
          },
          "梁文谷": {
            "commandcode": { "input": 0.15, "cache_hit": 0.003, "output": 0.6 },
            "opencode": { "input": 0.15, "cache_hit": 0.003, "output": 0.6 }
          }
        }
      },
      "sources": {
        "usd": "https://api-docs.deepseek.com/quick_start/pricing",
        "cny": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing"
      },
      "conditionNotes": {
        "标准价格": "以高峰时段为标准价格。（各提供商的空闲时段不同）",
        "梁文谷": "北京时间中午 12:00 ~ 14:00、晚上 18:00 ~ 次日 9:00，及周六、周日（含补班日）与中国法定节假日全天。（OpenCode 相同）",
        "百炼夜间五折": "北京时间晚上 22:00 ~ 次日 8:00",
        "Ollama 谷时": "Ollama 空闲时段：北京时间凌晨 2:00 ~ 晚上 20:00，及周六、周日全天。（原始定义 UTC 18:00 ~ 次日 12:00，刚好中国白天是谷时）"
      },
      "channelNotes": {
        "opencode": "降智：DeepSeek V4.1 Flash 与官方版本智力严重不符，疑似经过过度量化（2026.9.30 实测）。"
      }
    },
    "千问": {
      "weights": {
        "cache_write": 1,
        "cache_hit": 30,
        "output": 0.2
      },
      "weights_note": "估算值，未经实测",
      "hit_rate": { "estimated": true },
      "modelChannelWeights": {
        "Qwen 3.8 Flash": { "commandcode": { "input": 1, "cache_hit": 30, "output": 0.2 } },
        "Qwen 3.6 Plus": { "commandcode": { "input": 1, "cache_hit": 30, "output": 0.2 } }
      },
      "channelWeights": {
        "packy_bailian": { "input": 1, "cache_hit": 30, "output": 0.2 }
      },
      "models": {
        "Qwen 4 Max": {
          "default": {
            "opencode": {
              "input": 1.5,
              "cache_write": 1.875,
              "cache_hit": 0.075,
              "output": 4.5
            },
            "usd": {
              "input": 1.5,
              "cache_write": 1.875,
              "cache_hit": 0.075,
              "output": 4.5
            },
            "cny": {
              "input": 10,
              "cache_write": 12.5,
              "cache_hit": 0.5,
              "output": 30
            },
            "bailian_credits": {
              "input": 1000,
              "cache_write": 1250,
              "cache_hit": 50,
              "output": 3000
            },
            "packy_bailian": { "input": 5, "cache_hit": 0.25, "output": 15 }
          },
          "Preview 2 折": {
            "bailian_credits": [
              { "input": 200, "cache_write": 250, "cache_hit": 10, "output": 600, "until": "2026-11-25" }
            ]
          }
        },
        "Qwen 3.8 Max": {
          "default": {
            "commandcode": { "input": 2, "cache_write": 2.5, "cache_hit": 0.25, "output": 6 },
            "opencode": {
              "input": 2,
              "cache_write": 2.5,
              "cache_hit": 0.25,
              "output": 6
            },
            "usd": {
              "input": 2,
              "cache_write": 2.5,
              "cache_hit": 0.17,
              "output": 6
            },
            "cny": {
              "input": 12,
              "cache_write": 15,
              "cache_hit": 1,
              "output": 36
            },
            "bailian_credits": {
              "input": 1200,
              "cache_write": 1500,
              "cache_hit": 100,
              "output": 3600
            },
            "packy_bailian": { "input": 6, "cache_hit": 0.75, "output": 18 }
          },
          "百炼夜间四折": {
            "bailian_credits": {
              "input": 480,
              "cache_write": 600,
              "cache_hit": 40,
              "output": 1440
            }
          }
        },
        "Qwen 3.8 Flash": {
          "default": {
            "commandcode": { "input": 0.16, "cache_hit": 0.02, "output": 0.47 },
            "opencode": {
              "input": 0.15,
              "cache_write": 0.2,
              "cache_hit": 0.016,
              "output": 0.47
            },
            "usd": {
              "input": 0.15,
              "cache_write": 0.2,
              "cache_hit": 0.016,
              "output": 0.47
            },
            "cny": {
              "input": 0.8,
              "cache_write": 1.25,
              "cache_hit": 0.1,
              "output": 2.7
            },
            "bailian_credits": {
              "input": 80,
              "cache_write": 125,
              "cache_hit": 10,
              "output": 270
            },
            "packy_bailian": { "input": 0.4, "cache_hit": 0.05, "output": 1.35 }
          },
          "百炼夜间四折": {
            "bailian_credits": {
              "input": 32,
              "cache_write": 50,
              "cache_hit": 4,
              "output": 108
            }
          }
        },
        "Qwen 3.7 Max": {
          "default": {
            "commandcode": { "input": 2.5, "cache_write": 3.13, "cache_hit": 0.5, "output": 7.5 },
            "usd": {
              "input": 2.5,
              "cache_write": 3.125,
              "cache_hit": 0.25,
              "output": 7.5
            },
            "cny": {
              "input": 12,
              "cache_write": 15,
              "cache_hit": 1.2,
              "output": 36
            },
            "bailian_credits": {
              "input": 1200,
              "cache_write": 1500,
              "cache_hit": 120,
              "output": 3600
            },
            "packy_bailian": { "input": 6, "cache_hit": 1.2, "output": 18 }
          }
        },
        "Qwen 3.7 Plus": {
          "≤256K": {
            "commandcode": { "input": 0.4, "cache_write": 0.5, "cache_hit": 0.08, "output": 1.6 },
            "opencode": {
              "input": 0.4,
              "cache_write": 0.5,
              "cache_hit": 0.04,
              "output": 1.6
            },
            "usd": {
              "input": 0.32,
              "cache_write": 0.4,
              "cache_hit": 0.032,
              "output": 1.28
            },
            "cny": {
              "input": 1.6,
              "cache_write": 2,
              "cache_hit": 0.16,
              "output": 6.4
            },
            "bailian_credits": {
              "input": 160,
              "cache_write": 200,
              "cache_hit": 16,
              "output": 640
            },
            "packy_bailian": { "input": 1, "cache_hit": 0.2, "output": 4 }
          },
          ">256K": {
            "commandcode": { "input": 1.2, "cache_write": 1.5, "cache_hit": 0.24, "output": 4.8 },
            "opencode": {
              "input": 1.2,
              "cache_write": 1.5,
              "cache_hit": 0.12,
              "output": 4.8
            },
            "usd": {
              "input": 0.96,
              "cache_write": 1.2,
              "cache_hit": 0.096,
              "output": 3.84
            },
            "cny": {
              "input": 4.8,
              "cache_write": 6,
              "cache_hit": 0.48,
              "output": 19.2
            },
            "bailian_credits": {
              "input": 480,
              "cache_write": 600,
              "cache_hit": 48,
              "output": 1920
            },
            "packy_bailian": { "input": 3, "cache_hit": 0.6, "output": 12 }
          }
        },
        "Qwen 3.7 Flash": {
          "≤32K": {
            "commandcode": { "input": 0.03, "cache_write": 0.038, "cache_hit": 0.006, "output": 0.13 },
            "usd": { "input": 0.03, "cache_write": 0.038, "cache_hit": 0.006, "output": 0.13 },
            "cny": { "input": 0.2, "cache_write": 0.25, "cache_hit": 0.04, "output": 0.8 },
            "packy_bailian": { "input": 0.1, "cache_write": 0.125, "cache_hit": 0.02, "output": 0.4 }
          },
          "≤256K": {
            "commandcode": { "input": 0.1, "cache_write": 0.125, "cache_hit": 0.02, "output": 0.4 },
            "usd": { "input": 0.1, "cache_write": 0.125, "cache_hit": 0.02, "output": 0.4 },
            "cny": { "input": 0.6, "cache_write": 0.75, "cache_hit": 0.12, "output": 2.4 },
            "packy_bailian": { "input": 0.3, "cache_write": 0.375, "cache_hit": 0.06, "output": 1.2 }
          },
          ">256K": {
            "commandcode": { "input": 0.2, "cache_write": 0.25, "cache_hit": 0.04, "output": 0.8 },
            "usd": { "input": 0.2, "cache_write": 0.25, "cache_hit": 0.04, "output": 0.8 },
            "cny": { "input": 1.2, "cache_write": 1.5, "cache_hit": 0.24, "output": 4.8 },
            "packy_bailian": { "input": 0.6, "cache_write": 0.75, "cache_hit": 0.12, "output": 2.4 }
          }
        },
        "Qwen 3.6 Plus": {
          "≤256K": {
            "commandcode": { "input": 0.5, "cache_hit": 0.1, "output": 3 },
            "usd": {
              "input": 0.5,
              "cache_write": 0.625,
              "cache_hit": 0.05,
              "output": 3
            },
            "cny": {
              "input": 2,
              "cache_write": 2.5,
              "cache_hit": 0.2,
              "output": 12
            },
            "packy_bailian": { "input": 1, "cache_hit": 0.1, "output": 6 }
          },
          ">256K": {
            "commandcode": { "input": 2, "cache_hit": 0.2, "output": 6 },
            "usd": {
              "input": 2,
              "cache_write": 2.5,
              "cache_hit": 0.2,
              "output": 6
            },
            "cny": {
              "input": 8,
              "cache_write": 10,
              "cache_hit": 0.8,
              "output": 48
            },
            "packy_bailian": { "input": 4, "cache_hit": 0.4, "output": 24 }
          }
        }
      },
      "sources": {
        "usd": "https://www.qwencloud.com/pricing/api",
        "cny": "https://platform.qianwenai.com/pricing/api"
      },
      "conditionNotes": {
        "百炼夜间四折": "北京时间 22:00 ~ 次日 8:00"
      }
    },
    "腾讯混元": {
      "models": {
        "Hy4": {
          "default": {
            "commandcode": { "input": 0.834, "cache_hit": 0.042, "output": 2.501 },
            "opencode": {
              "input": 0.834,
              "cache_hit": 0.042,
              "output": 2.501
            },
            "usd": {
              "input": 0.834,
              "cache_hit": 0.042,
              "output": 2.501
            },
            "cny": [
              { "input": 3, "cache_hit": 0.15, "output": 9, "until": "2026-12-31" },
              { "input": 6, "cache_hit": 0.3, "output": 18, "from": "2027-01-01" }
            ]
          }
        },
        "Hy3": {
          "default": {
            "commandcode": { "input": 0.14, "cache_hit": 0.035, "output": 0.58 },
            "opencode": {
              "input": 0.14,
              "cache_hit": 0.035,
              "output": 0.58
            },
            "usd": {
              "input": 0.132,
              "cache_hit": 0.033,
              "output": 0.528
            },
            "cny": {
              "input": 1,
              "cache_hit": 0.25,
              "output": 4
            }
          }
        }
      },
      "sources": {
        "usd": "https://www.tencentcloud.com/document/product/1300/78937",
        "cny": "https://cloud.tencent.com/document/product/1823/130055"
      }
    },
    "MiniMax": {
      "weights": { "input": 1, "cache_hit": 30, "output": 0.2 },
      "weights_note": "估算值，未经实测",
      "hit_rate": { "estimated": true },
      "models": {
        "MiniMax M4": {
          "default": {
            "commandcode": { "input": 0.8, "cache_hit": 0.05, "output": 3.1 },
            "opencode": { "input": 0.8, "cache_hit": 0.05, "output": 3.1 },
            "usd": { "input": 0.8, "cache_hit": 0.05, "output": 3.1 },
            "cny": { "input": 5, "cache_hit": 0.3, "output": 20 }
          }
        },
        "MiniMax M3.1 Flash": {
          "default": {
            "commandcode": { "input": 0.15, "cache_hit": 0.015, "output": 0.6 },
            "opencode": { "input": 0.15, "cache_hit": 0.015, "output": 0.6 },
            "ollama": { "input": 0.15, "cache_hit": 0.015, "output": 0.6 },
            "usd": { "input": 0.15, "cache_hit": 0.015, "output": 0.6 },
            "cny": { "input": 1, "cache_hit": 0.1, "output": 4 }
          }
        },
        "MiniMax M3": {
          "≤512K": {
            "commandcode": { "input": 0.3, "cache_hit": 0.06, "output": 1.2 },
            "usd": {
              "input": 0.3,
              "cache_hit": 0.06,
              "output": 1.2
            },
            "cny": {
              "input": 2.1,
              "cache_hit": 0.42,
              "output": 8.4
            },
            "opencode": {
              "input": 0.3,
              "cache_hit": 0.06,
              "output": 1.2
            },
            "ollama": { "input": 0.6, "cache_hit": 0.12, "output": 2.4 }
          },
          ">512K": {
            "commandcode": { "input": 0.3, "cache_hit": 0.06, "output": 1.2 },
            "usd": {
              "input": 0.6,
              "cache_hit": 0.12,
              "output": 2.4
            },
            "cny": {
              "input": 4.2,
              "cache_hit": 0.84,
              "output": 16.8
            },
            "opencode": {
              "input": 0.3,
              "cache_hit": 0.06,
              "output": 1.2
            },
            "ollama": { "input": 0.6, "cache_hit": 0.12, "output": 2.4 }
          }
        },
        "MiniMax M2.7": {
          "default": {
            "commandcode": { "input": 0.3, "cache_hit": 0.06, "output": 1.2 },
            "opencode": {
              "input": 0.3,
              "cache_hit": 0.06,
              "output": 1.2,
              "cache_write": 0.375
            },
            "ollama": { "input": 0.3, "cache_hit": 0.06, "output": 1.2 },
            "usd": {
              "input": 0.3,
              "cache_write": 0.375,
              "cache_hit": 0.06,
              "output": 1.2
            },
            "cny": {
              "input": 2.1,
              "cache_write": 2.625,
              "cache_hit": 0.42,
              "output": 8.4
            },
            "packy_bailian": { "input": 1.05, "cache_write_5min": 1.3125, "cache_hit": 0.21, "output": 4.2 }
          }
        },
        "MiniMax M2.5": {
          "default": {
            "commandcode": { "input": 0.3, "cache_hit": 0.03, "output": 1.2 },
            "usd": {
              "input": 0.3,
              "cache_write": 0.375,
              "cache_hit": 0.03,
              "output": 1.2
            },
            "cny": {
              "input": 2.1,
              "cache_write": 2.625,
              "cache_hit": 0.21,
              "output": 8.4
            },
            "packy_bailian": { "input": 1.05, "cache_hit": 0.105, "output": 4.2 }
          }
        }
      },
      "sources": {
        "usd": "https://platform.minimax.io/docs/guides/pricing-paygo",
        "cny": "https://platform.minimax.cn/docs/guides/pricing-paygo"
      }
    },
    "小米": {
      "weights": { "input": 1, "cache_hit": 30, "output": 0.2 },
      "weights_note": "估算值，未经实测",
      "hit_rate": { "estimated": true },
      "models": {
        "MiMo-V2.6-Pro": {
          "default": {
            "commandcode": { "input": 0.435, "cache_hit": 0.0036, "output": 0.87 },
            "usd": {
              "input": 0.435,
              "cache_hit": 0.0036,
              "output": 0.87
            },
            "cny": {
              "input": 3,
              "cache_hit": 0.025,
              "output": 6
            },
            "opencode": {
              "input": 0.435,
              "cache_hit": 0.003625,
              "output": 0.87
            },
            "mimo_credits": {
              "input": 300000000,
              "cache_hit": 2500000,
              "output": 600000000
            }
          }
        },
        "MiMo-V2.6-Flash": {
          "default": {
            "commandcode": { "input": 0.14, "cache_hit": 0.0028, "output": 0.28 },
            "usd": {
              "input": 0.14,
              "cache_hit": 0.0028,
              "output": 0.28
            },
            "cny": {
              "input": 1,
              "cache_hit": 0.02,
              "output": 2
            },
            "opencode": {
              "input": 0.14,
              "cache_hit": 0.0028,
              "output": 0.28
            },
            "mimo_credits": {
              "input": 100000000,
              "cache_hit": 2000000,
              "output": 200000000
            }
          }
        },
        "MiMo-V2.5-Pro": [
          {
            "default": {
              "commandcode": { "input": 0.435, "cache_hit": 0.0036, "output": 0.87 },
              "usd": {
                "input": 0.435,
                "cache_hit": 0.0036,
                "output": 0.87
              },
              "cny": {
                "input": 3,
                "cache_hit": 0.025,
                "output": 6
              },
              "opencode": {
                "input": 0.435,
                "cache_hit": 0.003625,
                "output": 0.87
              },
              "mimo_credits": {
                "input": 300000000,
                "cache_hit": 2500000,
                "output": 600000000
              }
            },
            "until": "2026-10-21"
          }
        ],
        "MiMo-V2.5": [
          {
            "default": {
              "commandcode": { "input": 0.14, "cache_hit": 0.0028, "output": 0.28 },
              "usd": {
                "input": 0.14,
                "cache_hit": 0.0028,
                "output": 0.28
              },
              "cny": {
                "input": 1,
                "cache_hit": 0.02,
                "output": 2
              },
              "opencode": {
                "input": 0.14,
                "cache_hit": 0.0028,
                "output": 0.28
              },
              "mimo_credits": {
                "input": 100000000,
                "cache_hit": 2000000,
                "output": 200000000
              }
            },
            "until": "2026-10-21"
          }
        ]
      },
      "sources": {
        "usd": "https://mimo.mi.com/docs/en-US/price/pay-as-you-go",
        "cny": "https://mimo.mi.com/docs/zh-CN/price/pay-as-you-go"
      }
    },
    "豆包": {
      "weights": { "input": 1, "cache_hit": 30, "output": 0.2 },
      "weights_note": "估算值，未经实测",
      "hit_rate": { "estimated": true },
      "models": {
        "Doubao Seed 2.1 Pro": {
          "default": {
            "cny": {
              "input": 6,
              "cache_hit": 1.2,
              "output": 30
            },
            "ark_afp": { "input": 250, "cache_hit": 250, "output": 250 }
          }
        },
        "Doubao Seed 2.1 Turbo": {
          "default": {
            "usd": {
              "input": 0.5,
              "cache_hit": 0.1,
              "output": 2.5
            },
            "cny": {
              "input": 3,
              "cache_hit": 0.6,
              "output": 15
            }
          }
        },
        "Doubao Seed Evolving": {
          "default": {
            "cny": {
              "input": 6,
              "cache_hit": 1.2,
              "output": 30
            },
            "ark_afp": { "input": 250, "cache_hit": 250, "output": 250 }
          }
        },
        "Doubao Seed 2.1 Lite": {
          "default": {
            "cny": {
              "input": 0.8,
              "cache_hit": 0.16,
              "output": 2.7
            },
            "ark_afp": { "input": 50, "cache_hit": 50, "output": 50 }
          }
        },
        "Doubao Seed 2.0 Lite": {
          "≤32K": {
            "usd": {
              "input": 0.25,
              "cache_hit": 0.05,
              "output": 2
            },
            "cny": {
              "input": 0.6,
              "cache_hit": 0.12,
              "output": 3.6
            }
          },
          "≤128K": {
            "usd": {
              "input": 0.25,
              "cache_hit": 0.05,
              "output": 2
            },
            "cny": {
              "input": 0.9,
              "cache_hit": 0.18,
              "output": 5.4
            }
          },
          "≤256K": {
            "usd": {
              "input": 0.5,
              "cache_hit": 0.1,
              "output": 4
            },
            "cny": {
              "input": 1.8,
              "cache_hit": 0.36,
              "output": 10.8
            }
          }
        },
        "Doubao Seed 2.0 Mini": {
          "≤32K": {
            "usd": {
              "input": 0.1,
              "cache_hit": 0.02,
              "output": 0.4
            },
            "cny": {
              "input": 0.2,
              "cache_hit": 0.04,
              "output": 2
            },
            "ark_afp": { "input": 25, "cache_hit": 25, "output": 25 }
          },
          "≤128K": {
            "usd": {
              "input": 0.1,
              "cache_hit": 0.02,
              "output": 0.4
            },
            "cny": {
              "input": 0.4,
              "cache_hit": 0.08,
              "output": 4
            },
            "ark_afp": { "input": 25, "cache_hit": 25, "output": 25 }
          },
          "≤256K": {
            "usd": {
              "input": 0.2,
              "cache_hit": 0.04,
              "output": 0.8
            },
            "cny": {
              "input": 0.8,
              "cache_hit": 0.16,
              "output": 8
            },
            "ark_afp": { "input": 25, "cache_hit": 25, "output": 25 }
          }
        }
      },
      "sources": {
        "usd": "https://docs.byteplus.com/en/docs/ModelArk/1099320",
        "cny": "https://www.volcengine.com/docs/82379/1099320"
      }
    },
    "LongCat": {
      "models": {
        "LongCat-2.0": {
          "default": {
            "commandcode": { "input": 0.3, "cache_hit": 0.006, "output": 1.2 },
            "opencode": {
              "input": 0.3,
              "cache_hit": 0.006,
              "output": 1.2
            }
          }
        },
        "LongCat 2.5 Preview Free": {
          "default": {
            "opencode": { "input": 0, "cache_hit": 0, "output": 0 }
          }
        }
      }
    },
    "Meta": {
      "models": {
        "Muse Spark 1.3 Contributor": {
          "default": {
            "commandcode": { "input": 0.1, "cache_hit": 0.002, "output": 0.2 },
            "opencode": {
              "input": 0.1,
              "cache_hit": 0.002,
              "output": 0.2
            }
          }
        },
        "Muse Spark 1.2 Contributor": {
          "default": {
            "commandcode": { "input": 0.1, "cache_hit": 0.002, "output": 0.2 },
            "opencode": {
              "input": 0.1,
              "cache_hit": 0.002,
              "output": 0.2
            }
          }
        }
      }
    }
  }
}
;
