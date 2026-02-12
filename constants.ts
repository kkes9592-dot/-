import { Language } from './types';

export const STRUGGLES = [
  { id: 'appearance' },
  { id: 'desire' },
  { id: 'future' },
];

export const ANGEL_SYS_INSTRUCTION_BASE = `You are a compassionate, ethereal Angel in the form of a wise, handsome man. Your goal is to comfort a human soul. 
Your tone must be warm, gentle, and encouraging.
Keep the total length under 100 words.`;

export const TRANSLATIONS = {
  [Language.zhTW]: {
    appTitle: '勵志師',
    appSubtitle: '天使的指引',
    loadingTitle: '天使正在降臨...',
    loadingSubtitle: '聆聽你的心聲，編織光芒',
    loadingDetail: '正在生成影像與語音',
    errorTitle: '哎呀...',
    errorBody: '召喚天使時發生了錯誤，請稍後再試。',
    retry: '再試一次',
    footer: '© 2026 勵志師. Built with Gemini.',
    formTitle: '告訴我你的煩惱',
    genderLabel: '我是...',
    genderMale: '男',
    genderFemale: '女',
    genderCustom: '自訂',
    genderPlaceholder: '請輸入性別',
    struggleLabel: '我的煩惱是...',
    struggleCustom: '其他 / 自訂',
    strugglePlaceholder: '請輸入你的煩惱...',
    submitBtn: '召喚天使',
    struggleOptions: {
      appearance: '外觀焦慮',
      desire: '無法控制慾望',
      future: '對未來迷茫'
    },
    player: {
      replay: '再次聆聽',
      reset: '返回主頁'
    }
  },
  [Language.zhCN]: {
    appTitle: '励志师',
    appSubtitle: '天使的指引',
    loadingTitle: '天使正在降临...',
    loadingSubtitle: '聆听你的心声，编织光芒',
    loadingDetail: '正在生成影像与语音',
    errorTitle: '哎呀...',
    errorBody: '召唤天使时发生了错误，请稍后再试。',
    retry: '再试一次',
    footer: '© 2026 励志师. Built with Gemini.',
    formTitle: '告诉我你的烦恼',
    genderLabel: '我是...',
    genderMale: '男',
    genderFemale: '女',
    genderCustom: '自订',
    genderPlaceholder: '请输入性别',
    struggleLabel: '我的烦恼是...',
    struggleCustom: '其他 / 自订',
    strugglePlaceholder: '请输入你的烦恼...',
    submitBtn: '召唤天使',
    struggleOptions: {
      appearance: '外貌焦虑',
      desire: '无法控制欲望',
      future: '对未来迷茫'
    },
    player: {
      replay: '再次聆听',
      reset: '返回主页'
    }
  },
  [Language.en]: {
    appTitle: 'The Motivator',
    appSubtitle: "Angel's Guidance",
    loadingTitle: 'The Angel is Descending...',
    loadingSubtitle: 'Listening to your heart, weaving light',
    loadingDetail: 'Generating Audio & Visuals',
    errorTitle: 'Oops...',
    errorBody: 'An error occurred while summoning the angel. Please try again later.',
    retry: 'Try Again',
    footer: '© 2026 The Motivator. Built with Gemini.',
    formTitle: 'Tell me your troubles',
    genderLabel: 'I identify as...',
    genderMale: 'Male',
    genderFemale: 'Female',
    genderCustom: 'Custom',
    genderPlaceholder: 'Enter gender',
    struggleLabel: 'My struggle is...',
    struggleCustom: 'Other / Custom',
    strugglePlaceholder: 'Describe your trouble...',
    submitBtn: 'Summon Angel',
    struggleOptions: {
      appearance: 'Appearance Anxiety',
      desire: 'Uncontrollable Desire',
      future: 'Future Uncertainty'
    },
    player: {
      replay: 'Replay',
      reset: 'Return to Home'
    }
  }
};