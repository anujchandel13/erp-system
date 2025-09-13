import I18n from 'i18n-nodejs';

const translate = (lang: any) => {
  const config = {
    lang: lang ?? 'en',
    langFile: '../../src/helpers/locale.json',
  };

  return new I18n(config.lang, config.langFile);
};

export { translate };
