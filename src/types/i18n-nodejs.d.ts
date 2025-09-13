// types/i18n-nodejs.d.ts
declare module 'i18n-nodejs' {
  class I18n {
    constructor(lang: string, langFile: string);
    translate(key: string): string;
    __(key: string, ...args: any[]): string;
  }

  export = I18n;
}
