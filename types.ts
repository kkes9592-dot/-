export enum Gender {
  Male = '男',
  Female = '女',
  Custom = 'Custom'
}

export enum Language {
  zhTW = 'zh-TW', // Traditional Chinese
  zhCN = 'zh-CN', // Simplified Chinese
  en = 'en',      // English
}

export interface UserSelection {
  gender: Gender;
  customGender?: string;
  struggle: string;
  language: Language;
}

export interface AngelResponse {
  script: string;
  imageUrl: string;
  audioBuffer: AudioBuffer | null;
}

export enum AppState {
  Selection,
  Generating,
  Playing,
  Error
}