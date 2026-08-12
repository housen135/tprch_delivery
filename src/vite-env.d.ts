/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 百度地图 JS API 访问密钥（lbsyun.baidu.com 申请） */
  readonly VITE_BAIDU_MAP_AK?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
