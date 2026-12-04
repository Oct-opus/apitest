// 数据模块：由上传的 brands/models/plans JSON 生成
const DATA = {
  brands: [
  {
    "id": 1,
    "name": "智谱",
    "code": "智谱",
    "counts": {
      "plans": 5,
      "token_packages": 6,
      "points_packages": 0,
      "models": 3,
      "promos": 0,
      "coupons": 0
    },
    "price_range": {
      "plan_month_min": 118.0,
      "plan_month_max": 7176.0
    }
  },
  {
    "id": 2,
    "name": "阿里",
    "code": "阿里",
    "counts": {
      "plans": 7,
      "token_packages": 0,
      "points_packages": 0,
      "models": 10,
      "promos": 4,
      "coupons": 6
    },
    "price_range": {
      "plan_month_min": 39.0,
      "plan_month_max": 1398.0
    }
  },
  {
    "id": 3,
    "name": "字节",
    "code": "字节",
    "counts": {
      "plans": 10,
      "token_packages": 0,
      "points_packages": 0,
      "models": 2,
      "promos": 0,
      "coupons": 0
    },
    "price_range": {
      "plan_month_min": 40.0,
      "plan_month_max": 3000.0
    }
  },
  {
    "id": 4,
    "name": "月之暗面",
    "code": "月之暗面",
    "counts": {
      "plans": 6,
      "token_packages": 0,
      "points_packages": 0,
      "models": 3,
      "promos": 0,
      "coupons": 0
    },
    "price_range": {
      "plan_month_min": 49.0,
      "plan_month_max": 1399.0
    }
  },
  {
    "id": 5,
    "name": "deepseek",
    "code": "deepseek",
    "counts": {
      "plans": 0,
      "token_packages": 0,
      "points_packages": 0,
      "models": 2,
      "promos": 0,
      "coupons": 0
    },
    "price_range": {
      "plan_month_min": null,
      "plan_month_max": null
    }
  },
  {
    "id": 6,
    "name": "阶跃星辰",
    "code": "阶跃星辰",
    "counts": {
      "plans": 3,
      "token_packages": 0,
      "points_packages": 0,
      "models": 3,
      "promos": 0,
      "coupons": 0
    },
    "price_range": {
      "plan_month_min": 99.0,
      "plan_month_max": 399.0
    }
  },
  {
    "id": 7,
    "name": "minimax",
    "code": "minimax",
    "counts": {
      "plans": 3,
      "token_packages": 0,
      "points_packages": 3,
      "models": 3,
      "promos": 0,
      "coupons": 0
    },
    "price_range": {
      "plan_month_min": 49.0,
      "plan_month_max": 469.0
    }
  },
  {
    "id": 8,
    "name": "腾讯",
    "code": "腾讯",
    "counts": {
      "plans": 9,
      "token_packages": 1,
      "points_packages": 0,
      "models": 2,
      "promos": 0,
      "coupons": 0
    },
    "price_range": {
      "plan_month_min": 28.0,
      "plan_month_max": 599.0
    }
  }
],
  models: [
  {
    "id": 1,
    "brand_code": "智谱",
    "brand_name": "智谱",
    "model_name": "GLM-5.3",
    "series_name": "GLM",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 8.0,
        "output": 28.0,
        "cache_hit": 2.0,
        "cache_storage": 0.0,
        "cache_write_5min": 8.0,
        "cache_write_1h": null,
        "note": "缓存存储限时免费"
      }
    ],
    "promo": []
  },
  {
    "id": 2,
    "brand_code": "智谱",
    "brand_name": "智谱",
    "model_name": "GLM-5.3-Flash",
    "series_name": "GLM",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 0.8,
        "output": 2.8,
        "cache_hit": 0.23,
        "cache_storage": 0.0,
        "cache_write_5min": 0.8,
        "cache_write_1h": null,
        "note": "缓存存储限时免费"
      }
    ],
    "promo": []
  },
  {
    "id": 3,
    "brand_code": "智谱",
    "brand_name": "智谱",
    "model_name": "GLM-5.3-FlashX",
    "series_name": "GLM",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 2.0,
        "output": 7.0,
        "cache_hit": 0.57,
        "cache_storage": 0.0,
        "cache_write_5min": 2.0,
        "cache_write_1h": null,
        "note": "缓存存储限时免费"
      }
    ],
    "promo": []
  },
  {
    "id": 4,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen4-max",
    "series_name": "Qwen",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 10.0,
        "output": 30.0,
        "cache_hit": 0.5,
        "cache_storage": 0.0,
        "cache_write_5min": 12.5,
        "cache_write_1h": 20.0,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 5,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.8-max",
    "series_name": "Qwen",
    "cache_mode": "隐式",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 12.0,
        "output": 36.0,
        "cache_hit": 1.5,
        "cache_storage": 0.0,
        "cache_write_5min": 15.0,
        "cache_write_1h": null,
        "note": "原表未解释定义；仅缓存命中价与显式不同"
      }
    ],
    "promo": []
  },
  {
    "id": 6,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.8-max",
    "series_name": "Qwen",
    "cache_mode": "显式",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 12.0,
        "output": 36.0,
        "cache_hit": 1.0,
        "cache_storage": 0.0,
        "cache_write_5min": 15.0,
        "cache_write_1h": null,
        "note": "原表未解释定义；仅缓存命中价与隐式不同"
      }
    ],
    "promo": []
  },
  {
    "id": 7,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.8-flash",
    "series_name": "Qwen",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 0.8,
        "output": 2.7,
        "cache_hit": 0.1,
        "cache_storage": 0.0,
        "cache_write_5min": 1.25,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 8,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.7-max",
    "series_name": "Qwen",
    "cache_mode": "隐式",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 12.0,
        "output": 36.0,
        "cache_hit": 2.4,
        "cache_storage": 0.0,
        "cache_write_5min": 15.0,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 9,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.7-plus",
    "series_name": "Qwen",
    "cache_mode": "隐式",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": "输入<=256k",
        "time_slot": null,
        "input": 2.0,
        "output": 8.0,
        "cache_hit": 0.4,
        "cache_storage": 0.0,
        "cache_write_5min": 2.5,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      },
      {
        "input_range": "256k<输入<=1m",
        "time_slot": null,
        "input": 6.0,
        "output": 24.0,
        "cache_hit": 1.2,
        "cache_storage": 0.0,
        "cache_write_5min": 7.5,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": [
      {
        "input_range": "输入<=256k",
        "time_slot": null,
        "input": 1.6,
        "output": 6.4,
        "cache_hit": 0.32,
        "cache_storage": 0.0,
        "cache_write_5min": 2.0,
        "cache_write_1h": null,
        "promo_label": "限时活动价",
        "promo_start": null,
        "promo_end": null,
        "remark": "仅优惠展示"
      },
      {
        "input_range": "256k<输入<=1m",
        "time_slot": null,
        "input": 4.8,
        "output": 19.2,
        "cache_hit": 0.96,
        "cache_storage": 0.0,
        "cache_write_5min": 6.0,
        "cache_write_1h": null,
        "promo_label": "限时活动价",
        "promo_start": null,
        "promo_end": null,
        "remark": "仅优惠展示"
      }
    ]
  },
  {
    "id": 10,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.7-flash",
    "series_name": "Qwen",
    "cache_mode": "隐式",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": "输入<=32k",
        "time_slot": null,
        "input": 0.2,
        "output": 0.8,
        "cache_hit": 0.04,
        "cache_storage": 0.0,
        "cache_write_5min": 0.25,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      },
      {
        "input_range": "32k<输入<=256k",
        "time_slot": null,
        "input": 0.6,
        "output": 2.4,
        "cache_hit": 0.12,
        "cache_storage": 0.0,
        "cache_write_5min": 0.75,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      },
      {
        "input_range": "256k<输入<=1m",
        "time_slot": null,
        "input": 1.2,
        "output": 4.8,
        "cache_hit": 0.24,
        "cache_storage": 0.0,
        "cache_write_5min": 1.5,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 26,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.7-max",
    "series_name": "Qwen",
    "cache_mode": "显式",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 12.0,
        "output": 36.0,
        "cache_hit": 1.2,
        "cache_storage": 0.0,
        "cache_write_5min": 15.0,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 27,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.7-plus",
    "series_name": "Qwen",
    "cache_mode": "显式",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": "输入<=256k",
        "time_slot": null,
        "input": 2.0,
        "output": 8.0,
        "cache_hit": 0.2,
        "cache_storage": 0.0,
        "cache_write_5min": 2.5,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      },
      {
        "input_range": "256k<输入<=1m",
        "time_slot": null,
        "input": 6.0,
        "output": 24.0,
        "cache_hit": 0.6,
        "cache_storage": 0.0,
        "cache_write_5min": 7.5,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": [
      {
        "input_range": "输入<=256k",
        "time_slot": null,
        "input": 1.6,
        "output": 6.4,
        "cache_hit": 0.16,
        "cache_storage": 0.0,
        "cache_write_5min": 2.0,
        "cache_write_1h": null,
        "promo_label": "限时活动价",
        "promo_start": null,
        "promo_end": null,
        "remark": "仅优惠展示"
      },
      {
        "input_range": "256k<输入<=1m",
        "time_slot": null,
        "input": 4.8,
        "output": 19.2,
        "cache_hit": 0.48,
        "cache_storage": 0.0,
        "cache_write_5min": 6.0,
        "cache_write_1h": null,
        "promo_label": "限时活动价",
        "promo_start": null,
        "promo_end": null,
        "remark": "仅优惠展示"
      }
    ]
  },
  {
    "id": 28,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "model_name": "qwen3.7-flash",
    "series_name": "Qwen",
    "cache_mode": "显式",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": "输入<=32k",
        "time_slot": null,
        "input": 0.2,
        "output": 0.8,
        "cache_hit": 0.02,
        "cache_storage": 0.0,
        "cache_write_5min": 0.25,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      },
      {
        "input_range": "32k<输入<=256k",
        "time_slot": null,
        "input": 0.6,
        "output": 2.4,
        "cache_hit": 0.06,
        "cache_storage": 0.0,
        "cache_write_5min": 0.75,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      },
      {
        "input_range": "256k<输入<=1m",
        "time_slot": null,
        "input": 1.2,
        "output": 4.8,
        "cache_hit": 0.12,
        "cache_storage": 0.0,
        "cache_write_5min": 1.5,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 11,
    "brand_code": "字节",
    "brand_name": "字节",
    "model_name": "doubao-seed-2.1-pro",
    "series_name": "Doubao",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 6.0,
        "output": 30.0,
        "cache_hit": 1.2,
        "cache_storage": 0.017,
        "cache_write_5min": 6.0,
        "cache_write_1h": null,
        "note": null
      }
    ],
    "promo": []
  },
  {
    "id": 12,
    "brand_code": "字节",
    "brand_name": "字节",
    "model_name": "doubao-seed-2.1-turbo",
    "series_name": "Doubao",
    "cache_mode": "",
    "context_len": "256K",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 3.0,
        "output": 15.0,
        "cache_hit": 0.6,
        "cache_storage": 0.017,
        "cache_write_5min": 3.0,
        "cache_write_1h": null,
        "note": null
      }
    ],
    "promo": []
  },
  {
    "id": 15,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "model_name": "kimi-k3.1-pro",
    "series_name": "Kimi",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 13.0,
        "output": 68.0,
        "cache_hit": 1.3,
        "cache_storage": 13.0,
        "cache_write_5min": 13.0,
        "cache_write_1h": 26.0,
        "note": null
      }
    ],
    "promo": []
  },
  {
    "id": 16,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "model_name": "kimi-k3.1-pro-highspeed",
    "series_name": "Kimi",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 26.0,
        "output": 136.0,
        "cache_hit": 1.3,
        "cache_storage": 26.0,
        "cache_write_5min": 26.0,
        "cache_write_1h": 52.0,
        "note": null
      }
    ],
    "promo": []
  },
  {
    "id": 17,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "model_name": "kimi-k3",
    "series_name": "Kimi",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 20.0,
        "output": 100.0,
        "cache_hit": 2.0,
        "cache_storage": 20.0,
        "cache_write_5min": 20.0,
        "cache_write_1h": 40.0,
        "note": null
      }
    ],
    "promo": []
  },
  {
    "id": 13,
    "brand_code": "deepseek",
    "brand_name": "deepseek",
    "model_name": "deepseek-v4-pro",
    "series_name": "DeepSeek",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": "闲时",
        "input": 4.5,
        "output": 13.5,
        "cache_hit": 0.15,
        "cache_storage": 0.0,
        "cache_write_5min": 0.0,
        "cache_write_1h": null,
        "note": "缓存写入不计费"
      },
      {
        "input_range": null,
        "time_slot": "高峰",
        "input": 9.0,
        "output": 27.0,
        "cache_hit": 0.3,
        "cache_storage": 0.0,
        "cache_write_5min": 0.0,
        "cache_write_1h": null,
        "note": "缓存写入不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 14,
    "brand_code": "deepseek",
    "brand_name": "deepseek",
    "model_name": "deepseek-flash",
    "series_name": "DeepSeek",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": "闲时",
        "input": 1.0,
        "output": 4.0,
        "cache_hit": 0.02,
        "cache_storage": 0.0,
        "cache_write_5min": 0.0,
        "cache_write_1h": null,
        "note": "缓存写入不计费"
      },
      {
        "input_range": null,
        "time_slot": "高峰",
        "input": 2.0,
        "output": 8.0,
        "cache_hit": 0.04,
        "cache_storage": 0.0,
        "cache_write_5min": 0.0,
        "cache_write_1h": null,
        "note": "缓存写入不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 20,
    "brand_code": "阶跃星辰",
    "brand_name": "阶跃星辰",
    "model_name": "step-5-preview",
    "series_name": "Step",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 7.0,
        "output": 20.0,
        "cache_hit": 0.7,
        "cache_storage": 0.0,
        "cache_write_5min": 7.0,
        "cache_write_1h": null,
        "note": null
      }
    ],
    "promo": []
  },
  {
    "id": 21,
    "brand_code": "阶跃星辰",
    "brand_name": "阶跃星辰",
    "model_name": "step-3.7-flash",
    "series_name": "Step",
    "cache_mode": "",
    "context_len": "256k",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 1.35,
        "output": 8.1,
        "cache_hit": 0.27,
        "cache_storage": 0.0,
        "cache_write_5min": 1.35,
        "cache_write_1h": null,
        "note": null
      }
    ],
    "promo": []
  },
  {
    "id": 22,
    "brand_code": "阶跃星辰",
    "brand_name": "阶跃星辰",
    "model_name": "step-3.5-flash",
    "series_name": "Step",
    "cache_mode": "",
    "context_len": "256k",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 0.7,
        "output": 2.1,
        "cache_hit": 0.14,
        "cache_storage": 0.0,
        "cache_write_5min": 0.7,
        "cache_write_1h": null,
        "note": null
      }
    ],
    "promo": []
  },
  {
    "id": 23,
    "brand_code": "minimax",
    "brand_name": "minimax",
    "model_name": "MiniMax-M3(标准)",
    "series_name": "MiniMax",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": "输入<=512k",
        "time_slot": null,
        "input": 2.1,
        "output": 8.4,
        "cache_hit": 0.42,
        "cache_storage": 0.0,
        "cache_write_5min": 2.1,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      },
      {
        "input_range": "512k<输入",
        "time_slot": null,
        "input": 4.2,
        "output": 16.8,
        "cache_hit": 0.84,
        "cache_storage": 0.0,
        "cache_write_5min": 4.2,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 24,
    "brand_code": "minimax",
    "brand_name": "minimax",
    "model_name": "MiniMax-M3(优先准入)",
    "series_name": "MiniMax",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": "输入<=512k",
        "time_slot": null,
        "input": 3.15,
        "output": 12.6,
        "cache_hit": 0.63,
        "cache_storage": 0.0,
        "cache_write_5min": 3.15,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      },
      {
        "input_range": "512k<输入",
        "time_slot": null,
        "input": 6.3,
        "output": 25.2,
        "cache_hit": 1.26,
        "cache_storage": 0.0,
        "cache_write_5min": 6.3,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 25,
    "brand_code": "minimax",
    "brand_name": "minimax",
    "model_name": "MiniMax-M3.1-Flash",
    "series_name": "MiniMax",
    "cache_mode": "",
    "context_len": "1M",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 1.0,
        "output": 4.0,
        "cache_hit": 0.1,
        "cache_storage": 0.0,
        "cache_write_5min": 1.0,
        "cache_write_1h": null,
        "note": "缓存存储不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 18,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "model_name": "Hy4",
    "series_name": "Hy",
    "cache_mode": "",
    "context_len": "256k",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 6.0,
        "output": 18.0,
        "cache_hit": 0.3,
        "cache_storage": 0.0,
        "cache_write_5min": 0.0,
        "cache_write_1h": null,
        "note": "缓存写入不计费"
      }
    ],
    "promo": []
  },
  {
    "id": 19,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "model_name": "Hy4 Flash",
    "series_name": "Hy",
    "cache_mode": "",
    "context_len": "256k",
    "pricing": [
      {
        "input_range": null,
        "time_slot": null,
        "input": 0.5,
        "output": 2.0,
        "cache_hit": 0.02,
        "cache_storage": 0.0,
        "cache_write_5min": 0.0,
        "cache_write_1h": null,
        "note": "缓存写入不计费"
      }
    ],
    "promo": []
  }
],
  plans: [
  {
    "id": 1,
    "brand_id": 1,
    "brand_code": "智谱",
    "brand_name": "智谱",
    "plan_name": "Lite",
    "plan_type": "personal",
    "credits_period": "weekly",
    "credits_value": 10000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 118.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 283.2,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 991.2,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 2,
    "brand_id": 1,
    "brand_code": "智谱",
    "brand_name": "智谱",
    "plan_name": "Pro",
    "plan_type": "personal",
    "credits_period": "weekly",
    "credits_value": 60000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 538.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 1291.2,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 4519.2,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 3,
    "brand_id": 1,
    "brand_code": "智谱",
    "brand_name": "智谱",
    "plan_name": "Max",
    "plan_type": "personal",
    "credits_period": "weekly",
    "credits_value": 140000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 1078.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 2587.2,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 9055.2,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 4,
    "brand_id": 1,
    "brand_code": "智谱",
    "brand_name": "智谱",
    "plan_name": "标准坐席",
    "plan_type": "team",
    "credits_period": "weekly",
    "credits_value": 66000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": 2,
    "remark": "2 座起售",
    "prices": [
      {
        "cycle": "month",
        "list": 598.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 538.2,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 5,
    "brand_id": 1,
    "brand_code": "智谱",
    "brand_name": "智谱",
    "plan_name": "高级坐席",
    "plan_type": "team",
    "credits_period": "weekly",
    "credits_value": 155000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": 2,
    "remark": "2 座起售",
    "prices": [
      {
        "cycle": "month",
        "list": 7176.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 6458.4,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 6,
    "brand_id": 2,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "plan_name": "Lite 套餐",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 20000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 39.0,
        "promo": 19.5,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "quarter",
        "list": 117.0,
        "promo": 110.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "year",
        "list": 468.0,
        "promo": 420.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      }
    ]
  },
  {
    "id": 7,
    "brand_id": 2,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "plan_name": "Essential 套餐",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 45000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 79.0,
        "promo": 39.5,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "quarter",
        "list": 237.0,
        "promo": 220.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "year",
        "list": 860.0,
        "promo": 860.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      }
    ]
  },
  {
    "id": 8,
    "brand_id": 2,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "plan_name": "Standard 套餐",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 80000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 139.0,
        "promo": null,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "quarter",
        "list": 417.0,
        "promo": 396.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "year",
        "list": 1510.0,
        "promo": 1510.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      }
    ]
  },
  {
    "id": 9,
    "brand_id": 2,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "plan_name": "Pro 套餐",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 200000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 312.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 900.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 3550.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 10,
    "brand_id": 2,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "plan_name": "标准坐席",
    "plan_type": "team",
    "credits_period": "monthly",
    "credits_value": 25000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 198.0,
        "promo": 150.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "quarter",
        "list": 594.0,
        "promo": null,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "year",
        "list": 2376.0,
        "promo": 1800.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      }
    ]
  },
  {
    "id": 11,
    "brand_id": 2,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "plan_name": "高级坐席",
    "plan_type": "team",
    "credits_period": "monthly",
    "credits_value": 100000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 698.0,
        "promo": 550.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "quarter",
        "list": 2094.0,
        "promo": null,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "year",
        "list": 8376.0,
        "promo": 6600.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      }
    ]
  },
  {
    "id": 12,
    "brand_id": 2,
    "brand_code": "阿里",
    "brand_name": "阿里",
    "plan_name": "尊享坐席",
    "plan_type": "team",
    "credits_period": "monthly",
    "credits_value": 250000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 1398.0,
        "promo": 1298.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "quarter",
        "list": 4194.0,
        "promo": null,
        "promo_label": null,
        "promo_end": "2026-12-31"
      },
      {
        "cycle": "year",
        "list": 16776.0,
        "promo": 15576.0,
        "promo_label": null,
        "promo_end": "2026-12-31"
      }
    ]
  },
  {
    "id": 13,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Small agent plan",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 20000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "月折扣第三个月起原价",
    "prices": [
      {
        "cycle": "month",
        "list": 40.0,
        "promo": 9.9,
        "promo_label": "月折扣第三个月起原价",
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "quarter",
        "list": 120.0,
        "promo": 59.8,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "year",
        "list": 480.0,
        "promo": 419.8,
        "promo_label": null,
        "promo_end": "2027-03-31"
      }
    ]
  },
  {
    "id": 14,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Medium agent plan",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 100000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "月折扣第三个月起原价",
    "prices": [
      {
        "cycle": "month",
        "list": 200.0,
        "promo": 49.9,
        "promo_label": "月折扣第三个月起原价",
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "quarter",
        "list": 600.0,
        "promo": 299.8,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "year",
        "list": 2400.0,
        "promo": 2099.8,
        "promo_label": null,
        "promo_end": "2027-03-31"
      }
    ]
  },
  {
    "id": 15,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Large agent plan",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 250000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 500.0,
        "promo": null,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "quarter",
        "list": 1500.0,
        "promo": 1455.0,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "year",
        "list": 6000.0,
        "promo": 5700.0,
        "promo_label": null,
        "promo_end": "2027-03-31"
      }
    ]
  },
  {
    "id": 16,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Max agent plan",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 500000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 1000.0,
        "promo": null,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "quarter",
        "list": 3000.0,
        "promo": 2910.0,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "year",
        "list": 12000.0,
        "promo": 11400.0,
        "promo_label": null,
        "promo_end": "2027-03-31"
      }
    ]
  },
  {
    "id": 17,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Lite coding plan",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": null,
    "credits_unit": "requests",
    "credits_text": "最多约1200次请求/5h；最多约9000次请求/w；最多约18000次请求/mon",
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 40.0,
        "promo": null,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "quarter",
        "list": 120.0,
        "promo": 116.4,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "year",
        "list": 480.0,
        "promo": 456.0,
        "promo_label": null,
        "promo_end": "2027-03-31"
      }
    ]
  },
  {
    "id": 18,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Pro coding plan",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": null,
    "credits_unit": "requests",
    "credits_text": "最多约6000次请求/5h；最多约45000次请求/w；最多约90000次请求/mon",
    "min_seats": null,
    "remark": null,
    "prices": [
      {
        "cycle": "month",
        "list": 200.0,
        "promo": null,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "quarter",
        "list": 600.0,
        "promo": 582.0,
        "promo_label": null,
        "promo_end": "2027-03-31"
      },
      {
        "cycle": "year",
        "list": 2400.0,
        "promo": 2280.0,
        "promo_label": null,
        "promo_end": "2027-03-31"
      }
    ]
  },
  {
    "id": 19,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Agent Plan Team Small",
    "plan_type": "team",
    "credits_period": "monthly",
    "credits_value": 40000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": 2,
    "remark": "2 座起售",
    "prices": [
      {
        "cycle": "month",
        "list": 120.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 360.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 1440.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 20,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Agent Plan Team Medium",
    "plan_type": "team",
    "credits_period": "monthly",
    "credits_value": 200000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": 2,
    "remark": "2 座起售",
    "prices": [
      {
        "cycle": "month",
        "list": 600.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 1800.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 7200.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 21,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Agent Plan Team Large",
    "plan_type": "team",
    "credits_period": "monthly",
    "credits_value": 500000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": 2,
    "remark": "2 座起售",
    "prices": [
      {
        "cycle": "month",
        "list": 1500.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 4500.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 18000.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 22,
    "brand_id": 3,
    "brand_code": "字节",
    "brand_name": "字节",
    "plan_name": "Agent Plan Team Max",
    "plan_type": "team",
    "credits_period": "monthly",
    "credits_value": 1000000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": 2,
    "remark": "2 座起售",
    "prices": [
      {
        "cycle": "month",
        "list": 3000.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 9000.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 36000.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 23,
    "brand_id": 4,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "plan_name": "Go",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 1.0,
    "credits_unit": "倍Agent额度",
    "credits_text": null,
    "min_seats": null,
    "remark": "额度无法与积分、人民币粗略换算，官方无明确说明",
    "prices": [
      {
        "cycle": "month",
        "list": 49.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 588.0,
        "promo": 468.0,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 24,
    "brand_id": 4,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "plan_name": "Plus",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 2.0,
    "credits_unit": "倍Agent额度",
    "credits_text": null,
    "min_seats": null,
    "remark": "额度无法与积分、人民币粗略换算，官方无明确说明",
    "prices": [
      {
        "cycle": "month",
        "list": 99.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 1188.0,
        "promo": 948.0,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 25,
    "brand_id": 4,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "plan_name": "Pro",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 4.0,
    "credits_unit": "倍Agent额度",
    "credits_text": null,
    "min_seats": null,
    "remark": "额度无法与积分、人民币粗略换算，官方无明确说明",
    "prices": [
      {
        "cycle": "month",
        "list": 199.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 2388.0,
        "promo": 1908.0,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 26,
    "brand_id": 4,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "plan_name": "Max",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 14.0,
    "credits_unit": "倍Agent额度",
    "credits_text": null,
    "min_seats": null,
    "remark": "额度无法与积分、人民币粗略换算，官方无明确说明",
    "prices": [
      {
        "cycle": "month",
        "list": 699.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 8388.0,
        "promo": 6708.0,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 27,
    "brand_id": 4,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "plan_name": "Ultra",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 28.0,
    "credits_unit": "倍Agent额度",
    "credits_text": null,
    "min_seats": null,
    "remark": "额度无法与积分、人民币粗略换算，官方无明确说明",
    "prices": [
      {
        "cycle": "month",
        "list": 1399.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 16788.0,
        "promo": 13428.0,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 28,
    "brand_id": 4,
    "brand_code": "月之暗面",
    "brand_name": "月之暗面",
    "plan_name": "Kimi Business",
    "plan_type": "team",
    "credits_period": null,
    "credits_value": null,
    "credits_unit": null,
    "credits_text": null,
    "min_seats": 2,
    "remark": "2 座起售",
    "prices": [
      {
        "cycle": "year",
        "list": 4200.0,
        "promo": 4200.0,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 29,
    "brand_id": 6,
    "brand_code": "阶跃星辰",
    "brand_name": "阶跃星辰",
    "plan_name": "plus",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 1600000000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "1m积分折合1人民币",
    "prices": [
      {
        "cycle": "month",
        "list": 99.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 269.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 936.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 30,
    "brand_id": 6,
    "brand_code": "阶跃星辰",
    "brand_name": "阶跃星辰",
    "plan_name": "pro",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 8000000000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "1m积分折合1人民币",
    "prices": [
      {
        "cycle": "month",
        "list": 199.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 539.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 1860.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 31,
    "brand_id": 6,
    "brand_code": "阶跃星辰",
    "brand_name": "阶跃星辰",
    "plan_name": "max",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 20000000000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "1m积分折合1人民币",
    "prices": [
      {
        "cycle": "month",
        "list": 399.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "quarter",
        "list": 1129.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 4266.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 32,
    "brand_id": 7,
    "brand_code": "minimax",
    "brand_name": "minimax",
    "plan_name": "M Plan Go",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 1.0,
    "credits_unit": "倍Agent额度",
    "credits_text": null,
    "min_seats": null,
    "remark": "优惠仅限首月",
    "prices": [
      {
        "cycle": "month",
        "list": 49.0,
        "promo": 24.5,
        "promo_label": "优惠仅限首月",
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 490.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 33,
    "brand_id": 7,
    "brand_code": "minimax",
    "brand_name": "minimax",
    "plan_name": "M Plan Explore",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 3.0,
    "credits_unit": "倍Agent额度",
    "credits_text": null,
    "min_seats": null,
    "remark": "优惠仅限首月",
    "prices": [
      {
        "cycle": "month",
        "list": 119.0,
        "promo": 59.5,
        "promo_label": "优惠仅限首月",
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 1190.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 34,
    "brand_id": 7,
    "brand_code": "minimax",
    "brand_name": "minimax",
    "plan_name": "M Plan Build",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 12.0,
    "credits_unit": "倍Agent额度",
    "credits_text": null,
    "min_seats": null,
    "remark": "优惠仅限首月",
    "prices": [
      {
        "cycle": "month",
        "list": 469.0,
        "promo": 234.5,
        "promo_label": "优惠仅限首月",
        "promo_end": null
      },
      {
        "cycle": "year",
        "list": 4690.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 35,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "通用 Token Plan – Lite",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 780.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "约 70 轮问答；不可用于 API 调用",
    "prices": [
      {
        "cycle": "month",
        "list": 39.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 36,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "通用 Token Plan – Standard",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 1980.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "约 200 轮问答；不可用于 API 调用",
    "prices": [
      {
        "cycle": "month",
        "list": 99.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 37,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "通用 Token Plan – Pro",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 5980.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "高频开发；不可用于 API 调用",
    "prices": [
      {
        "cycle": "month",
        "list": 299.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 38,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "通用 Token Plan – Max",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 11980.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "重度开发；不可用于 API 调用",
    "prices": [
      {
        "cycle": "month",
        "list": 599.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 39,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "Hy Token Plan – Lite",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 560.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "仅混元系模型；不可用于 API 调用",
    "prices": [
      {
        "cycle": "month",
        "list": 28.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 40,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "Hy Token Plan – Standard",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 1560.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "仅混元系模型；不可用于 API 调用",
    "prices": [
      {
        "cycle": "month",
        "list": 78.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 41,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "Hy Token Plan – Pro",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 4760.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "仅混元系模型；不可用于 API 调用",
    "prices": [
      {
        "cycle": "month",
        "list": 238.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 42,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "Hy Token Plan – Max",
    "plan_type": "personal",
    "credits_period": "monthly",
    "credits_value": 9360.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "仅混元系模型；不可用于 API 调用",
    "prices": [
      {
        "cycle": "month",
        "list": 468.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  },
  {
    "id": 43,
    "brand_id": 8,
    "brand_code": "腾讯",
    "brand_name": "腾讯",
    "plan_name": "企业版专业套餐",
    "plan_type": "enterprise",
    "credits_period": null,
    "credits_value": 50000.0,
    "credits_unit": "credits",
    "credits_text": null,
    "min_seats": null,
    "remark": "可自定义；>=50000 取下限 50000，>=500 取下限 500",
    "prices": [
      {
        "cycle": "month",
        "list": 500.0,
        "promo": null,
        "promo_label": null,
        "promo_end": null
      }
    ]
  }
]
};