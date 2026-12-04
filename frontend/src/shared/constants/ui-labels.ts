import { TSubscriptionPageLanguageCode } from '@remnawave/subscription-page-types'

/** Chrome labels not present in Remnawave Subpage Builder translation keys. */
const LABELS = {
    recommended: {
        en: 'Recommended',
        ru: 'Рекомендуем',
        zh: '推荐',
        fa: 'پیشنهادی',
        fr: 'Recommandé'
    },
    devices: {
        en: 'Devices',
        ru: 'Устройства',
        zh: '设备',
        fa: 'دستگاه‌ها',
        fr: 'Appareils'
    },
    installAndLaunch: {
        en: 'Install and launch',
        ru: 'Установить и Запустить',
        zh: '安装并启动',
        fa: 'نصب و اجرا',
        fr: 'Installer et lancer'
    }
} as const

export function getUiLabel(
    key: keyof typeof LABELS,
    lang: TSubscriptionPageLanguageCode
): string {
    const labels = LABELS[key] as Record<string, string>
    return labels[lang] ?? labels.en
}
