/* 自动生成：scripts/build-data-manifest.mjs */
window.DATA_MANIFEST = {
  "generatedAt": "2026-12-15T12:05:17.165Z",
  "generatedAtBeijing": "2026-12-15 20:05:17.165（北京时间）",
  "pipeline": [
    {
      "id": "asset",
      "name": "资产配置快照",
      "command": "npm run data:refresh"
    },
    {
      "id": "hq",
      "name": "个人作战室数据",
      "command": "npm run data:hq"
    },
    {
      "id": "portfolio",
      "name": "组合尽调数据",
      "command": "npm run data:portfolio"
    },
    {
      "id": "all",
      "name": "全部数据",
      "command": "npm run data"
    }
  ],
  "files": [
    {
      "file": "asset-data.json",
      "script": "scripts/fetch-asset-data.mjs",
      "command": "npm run data:refresh",
      "description": "基金池、估值、中美国债收益率快照",
      "sizeBytes": 89543,
      "sha256": "732302516098108f19225d38b0b43ed5e83b97ba5e827d166fa8f3f06957f1c4",
      "modifiedAt": "2026-12-15T12:05:14.062Z",
      "status": "ok"
    },
    {
      "file": "asset-data.js",
      "script": "scripts/fetch-asset-data.mjs",
      "command": "npm run data:refresh",
      "description": "资产配置专题运行时加载的数据文件",
      "sizeBytes": 89668,
      "sha256": "d5a1a8eac4fc940c0f189e792762ed3e9978c7f600c05b64735076b9d27627b5",
      "modifiedAt": "2026-12-15T12:05:14.063Z",
      "status": "ok"
    },
    {
      "file": "hq-data.json",
      "script": "scripts/build-hq-data.mjs",
      "command": "npm run data:hq",
      "description": "个人作战室的方向与 90 天任务数据",
      "sizeBytes": 110549,
      "sha256": "6141ac7a6565adfff9fb37808d0c80e50ed2df10701b49637bf431607c74a850",
      "modifiedAt": "2026-12-15T12:05:14.701Z",
      "status": "ok"
    },
    {
      "file": "hq-data.js",
      "script": "scripts/build-hq-data.mjs",
      "command": "npm run data:hq",
      "description": "个人作战室运行时加载数据文件",
      "sizeBytes": 110673,
      "sha256": "a17159b777934b98ba1782e2a260bd2295f3eea92cfc00917216c58faba3e1be",
      "modifiedAt": "2026-12-15T12:05:14.701Z",
      "status": "ok"
    },
    {
      "file": "portfolio-lab-data.json",
      "script": "scripts/fetch-portfolio-lab-data.mjs",
      "command": "npm run data:portfolio",
      "description": "基金持仓披露、跟踪误差、指数暴露数据",
      "sizeBytes": 19425,
      "sha256": "63bc29ff05b1c3d3022fa0bff47c230a9be9a80e49ea4906c92401ef774bef17",
      "modifiedAt": "2026-12-15T12:05:17.005Z",
      "status": "ok"
    },
    {
      "file": "portfolio-lab-data.js",
      "script": "scripts/fetch-portfolio-lab-data.mjs",
      "command": "npm run data:portfolio",
      "description": "顾问实验室运行时加载数据文件",
      "sizeBytes": 19553,
      "sha256": "871f90278de0c5140399a77c5fe5e4431833a158526fb790c64415f80b3d2995",
      "modifiedAt": "2026-12-15T12:05:17.006Z",
      "status": "ok"
    }
  ]
};
