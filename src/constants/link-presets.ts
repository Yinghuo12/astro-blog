import { LinkPreset, type NavBarLink } from '@/types/config'
import I18nKey from '@i18n/i18nKey'
import { i18n } from '@i18n/translation'

export function getLinkPresets(): { [key in LinkPreset]: NavBarLink } {
  return {
    [LinkPreset.Home]: {
      name: i18n(I18nKey.home),
      url: '/',
    },
    [LinkPreset.About]: {
      name: i18n(I18nKey.about),
      url: '/about/',
    },
    [LinkPreset.Archive]: {
      name: i18n(I18nKey.archive),
      url: '/archive/',
    },
  }
}

// 导航栏链接定义（函数形式，避免循环依赖）
export function getNavLinks() {
  return {
    home: { name: '主页', url: '/' },
    archive: {
      name: '归档',
      url: '/archive/',
    } as NavBarLink,
    my: {
      name: '我的',
      children: [
        { name: '项目', url: '/projects/' },
        { name: '日记', url: '/diary/' },
        { name: '画廊', url: '/gallery/' },
      ]
    } as NavBarLink,
    about: {
      name: '关于',
      children: [
        { name: '关于我', url: '/about/' },
        { name: '关于小站', url: '/changelog/' },
      ]
    } as NavBarLink,
    social: {
      name: '社交',
      children: [
        { name: '朋友', url: '/friends/' },
        { name: '留言板', url: '/message-board/' },
      ]
    } as NavBarLink,
    sites: {
      name: '网址导航',
      url: '/links/',
    } as NavBarLink,
    others: {
      name: '其他',
      url: '/others/',
    } as NavBarLink,
  }
}
