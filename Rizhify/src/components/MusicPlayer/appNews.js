import packageMetadata from '../../../package.json'

export const CURRENT_APP_VERSION = packageMetadata.version

const appNews = [
  {
    id: 'beta-1.0',
    version: 'Бета 1.0',
    date: '2026-11-29',
    dateLabel: '29 ноября 2026',
    title: 'Доступна бета-версия Ryzhify',
    message: 'В бета-версии 1.0 пока нет онлайн-каталога и поиска музыки в интернете. Добавляйте MP3-файлы с устройства или выберите папку; треки хранятся локально в браузере сайта или установленного приложения.',
  },
]

export default appNews
