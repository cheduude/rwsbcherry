import { TSubscriptionPageLanguageCode } from '@remnawave/subscription-page-types'

export interface PageCopy {
    activeIndefinitely: string
    activeIndefinitelyCompact: string
    activeUntil: string
    activeUntilCompact: string
    appsFor: string
    chooseOs: string
    closeGuide: string
    disabled: string
    disabledCompact: string
    expiredOn: string
    expiredOnCompact: string
    guideHintAfter: string
    guideHintBefore: string
    guideHintLink: string
    guideTitle: string
    installAndLaunch: string
    limited: string
    limitedCompact: string
    problems: string
    recommended: string
    subtitle: string
    writeSupport: string
    writeTelegram: string
    yourSubscription: string
}

const EN: PageCopy = {
    yourSubscription: 'Your subscription',
    subtitle: 'Install an app and start using it right away',
    chooseOs: 'Choose your operating system',
    appsFor: 'Available apps for',
    recommended: 'Recommended',
    installAndLaunch: 'Install and launch',
    guideTitle: 'Install and setup instructions',
    closeGuide: 'Close',
    activeUntil: 'Subscription active until',
    activeUntilCompact: 'until',
    activeIndefinitely: 'Subscription active with no expiry',
    activeIndefinitelyCompact: 'No expiry',
    expiredOn: 'Subscription expired on',
    expiredOnCompact: 'Expired',
    limited: 'Traffic limit reached',
    limitedCompact: 'Limit reached',
    disabled: 'Subscription disabled',
    disabledCompact: 'Disabled',
    problems: 'Having trouble?',
    writeTelegram: 'Message us on Telegram',
    writeSupport: 'Contact support',
    guideHintBefore: 'If the app did not open automatically, check the settings or ',
    guideHintLink: 'contact support',
    guideHintAfter: '.'
}

const COPY: Partial<Record<TSubscriptionPageLanguageCode, PageCopy>> = {
    en: EN,
    ru: {
        yourSubscription: 'Ваша подписка',
        subtitle: 'Установите приложение и начните пользоваться прямо сейчас',
        chooseOs: 'Выберите вашу операционную систему',
        appsFor: 'Доступные приложения для',
        recommended: 'Рекомендуем',
        installAndLaunch: 'Установить и Запустить',
        guideTitle: 'Инструкция по установке и настройке',
        closeGuide: 'Закрыть',
        activeUntil: 'Подписка активна до',
        activeUntilCompact: 'до',
        activeIndefinitely: 'Подписка активна бессрочно',
        activeIndefinitelyCompact: 'Бессрочно',
        expiredOn: 'Подписка истекла',
        expiredOnCompact: 'Истекла',
        limited: 'Лимит трафика исчерпан',
        limitedCompact: 'Лимит исчерпан',
        disabled: 'Подписка отключена',
        disabledCompact: 'Отключена',
        problems: 'Возникли проблемы?',
        writeTelegram: 'Написать в Telegram',
        writeSupport: 'Написать в поддержку',
        guideHintBefore:
            'Если приложение не открылось автоматически, проверьте настройки или ',
        guideHintLink: 'обратитесь в поддержку',
        guideHintAfter: '.'
    },
    zh: {
        yourSubscription: '您的订阅',
        subtitle: '安装应用并立即开始使用',
        chooseOs: '选择操作系统',
        appsFor: '可用应用',
        recommended: '推荐',
        installAndLaunch: '安装并启动',
        guideTitle: '安装和设置说明',
        closeGuide: '关闭',
        activeUntil: '订阅有效期至',
        activeUntilCompact: '至',
        activeIndefinitely: '订阅长期有效',
        activeIndefinitelyCompact: '长期有效',
        expiredOn: '订阅已过期',
        expiredOnCompact: '已过期',
        limited: '流量已用完',
        limitedCompact: '流量用尽',
        disabled: '订阅已禁用',
        disabledCompact: '已禁用',
        problems: '遇到问题？',
        writeTelegram: '通过 Telegram 联系我们',
        writeSupport: '联系支持',
        guideHintBefore: '如果应用没有自动打开，请检查设置或',
        guideHintLink: '联系支持',
        guideHintAfter: '。'
    },
    fa: {
        yourSubscription: 'اشتراک شما',
        subtitle: 'برنامه را نصب کنید و همین حالا استفاده را شروع کنید',
        chooseOs: 'سیستم‌عامل خود را انتخاب کنید',
        appsFor: 'برنامه‌های موجود برای',
        recommended: 'پیشنهادی',
        installAndLaunch: 'نصب و اجرا',
        guideTitle: 'راهنمای نصب و راه‌اندازی',
        closeGuide: 'بستن',
        activeUntil: 'اشتراک فعال تا',
        activeUntilCompact: 'تا',
        activeIndefinitely: 'اشتراک بدون تاریخ انقضا فعال است',
        activeIndefinitelyCompact: 'بدون انقضا',
        expiredOn: 'اشتراک منقضی شده',
        expiredOnCompact: 'منقضی',
        limited: 'سقف ترافیک تمام شده',
        limitedCompact: 'سقف تمام',
        disabled: 'اشتراک غیرفعال است',
        disabledCompact: 'غیرفعال',
        problems: 'مشکلی پیش آمده؟',
        writeTelegram: 'پیام در تلگرام',
        writeSupport: 'تماس با پشتیبانی',
        guideHintBefore: 'اگر برنامه به‌صورت خودکار باز نشد، تنظیمات را بررسی کنید یا ',
        guideHintLink: 'با پشتیبانی تماس بگیرید',
        guideHintAfter: '.'
    },
    fr: {
        yourSubscription: 'Votre abonnement',
        subtitle: 'Installez une application et commencez tout de suite',
        chooseOs: 'Choisissez votre système',
        appsFor: 'Applications disponibles pour',
        recommended: 'Recommandé',
        installAndLaunch: 'Installer et lancer',
        guideTitle: 'Instructions d’installation',
        closeGuide: 'Fermer',
        activeUntil: 'Abonnement actif jusqu’au',
        activeUntilCompact: 'jusqu’au',
        activeIndefinitely: 'Abonnement actif sans expiration',
        activeIndefinitelyCompact: 'Sans expiration',
        expiredOn: 'Abonnement expiré le',
        expiredOnCompact: 'Expiré',
        limited: 'Limite de trafic atteinte',
        limitedCompact: 'Limite atteinte',
        disabled: 'Abonnement désactivé',
        disabledCompact: 'Désactivé',
        problems: 'Un problème ?',
        writeTelegram: 'Écrire sur Telegram',
        writeSupport: 'Contacter le support',
        guideHintBefore:
            'Si l’application ne s’est pas ouverte automatiquement, vérifiez les réglages ou ',
        guideHintLink: 'contactez le support',
        guideHintAfter: '.'
    }
}

export function getPageCopy(lang: TSubscriptionPageLanguageCode): PageCopy {
    return COPY[lang] ?? EN
}

export function isTelegramUrl(url: string): boolean {
    return /(?:^|\.)t\.me\/|telegram\.(?:me|org)|web\.telegram\.org/i.test(url)
}
