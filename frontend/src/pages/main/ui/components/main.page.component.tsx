import {
    TSubscriptionPageLanguageCode,
    TSubscriptionPagePlatformKey
} from '@remnawave/subscription-page-types'
import { Image } from '@mantine/core'
import dayjs from 'dayjs'

import { getPageCopy } from '@shared/constants/page-copy'
import { InstallationGuideConnector, RawKeysWidget, SubscriptionLinkWidget } from '@widgets/main'
import { useAppConfig, useAppConfigStoreActions, useCurrentLang } from '@entities/app-config-store'
import { useSubscription } from '@entities/subscription-info-store'
import { LanguagePicker } from '@shared/ui/language-picker/language-picker.shared'
import { formatDate } from '@shared/utils/config-parser'
import { CherryLogo, Page } from '@shared/ui'

import classes from './main.page.module.css'

const COMPACT_DATE_LOCALES: Partial<Record<TSubscriptionPageLanguageCode, string>> = {
    en: 'en-US',
    ru: 'ru-RU',
    zh: 'zh-CN',
    fa: 'fa-IR',
    fr: 'fr-FR'
}

function formatCompactDate(
    dateStr: Date | string,
    currentLang: TSubscriptionPageLanguageCode
): string {
    const locale = COMPACT_DATE_LOCALES[currentLang] ?? currentLang
    return new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    })
        .format(new Date(dateStr))
        .replace(/\s*г\.?$/u, '')
}

interface IMainPageComponentProps {
    isMobile: boolean
    platform: TSubscriptionPagePlatformKey | undefined
}

export const MainPageComponent = ({ isMobile, platform }: IMainPageComponentProps) => {
    const config = useAppConfig()
    const currentLang = useCurrentLang()
    const { setLanguage } = useAppConfigStoreActions()
    const subscription = useSubscription()
    const copy = getPageCopy(currentLang)

    let hasCustomLogo = !!config.brandingSettings.logoUrl

    if (hasCustomLogo && config.brandingSettings.logoUrl.includes('docs.rw')) {
        hasCustomLogo = false
    }

    const hasPlatformApps: Record<TSubscriptionPagePlatformKey, boolean> = {
        ios: Boolean(config.platforms.ios?.apps.length),
        android: Boolean(config.platforms.android?.apps.length),
        linux: Boolean(config.platforms.linux?.apps.length),
        macos: Boolean(config.platforms.macos?.apps.length),
        windows: Boolean(config.platforms.windows?.apps.length),
        androidTV: Boolean(config.platforms.androidTV?.apps.length),
        appleTV: Boolean(config.platforms.appleTV?.apps.length)
    }

    const atLeastOnePlatformApp = Object.values(hasPlatformApps).some((value) => value)
    const showSubscriptionMeta = config.uiConfig.subscriptionInfoBlockType !== 'hidden'
    const { user } = subscription

    const expiresLabel = formatDate(user.expiresAt, currentLang, config.baseTranslations)
    const forever = dayjs(user.expiresAt).year() === 2099
    const compactDate = formatCompactDate(user.expiresAt, currentLang)

    let statusText = copy.disabled
    let statusTextCompact = copy.disabledCompact
    if (user.userStatus === 'ACTIVE') {
        statusText = forever ? copy.activeIndefinitely : `${copy.activeUntil} ${expiresLabel}`
        statusTextCompact = forever
            ? copy.activeIndefinitelyCompact
            : `${copy.activeUntilCompact} ${compactDate}`
    } else if (user.userStatus === 'EXPIRED') {
        statusText = forever ? copy.expiredOn : `${copy.expiredOn} ${expiresLabel}`
        statusTextCompact = forever
            ? copy.expiredOnCompact
            : `${copy.expiredOnCompact} ${compactDate}`
    } else if (user.userStatus === 'LIMITED') {
        statusText = copy.limited
        statusTextCompact = copy.limitedCompact
    }

    return (
        <Page>
            <div className={classes.pageFrame}>
                <header className={classes.topbar}>
                    <div className={classes.brandBlock}>
                        <div className={classes.brand} aria-label={config.brandingSettings.title}>
                            {hasCustomLogo ? (
                                <Image
                                    alt=""
                                    fit="contain"
                                    src={config.brandingSettings.logoUrl}
                                    style={{ width: 32, height: 32, flexShrink: 0 }}
                                />
                            ) : (
                                <CherryLogo size={32} />
                            )}
                        </div>

                        {showSubscriptionMeta && (
                            <div
                                aria-label={statusText}
                                className={classes.statusLine}
                                title={statusText}
                            >
                                <span className={classes.statusDot} data-status={user.userStatus} />
                                <span aria-hidden className={classes.statusText}>
                                    {statusText}
                                </span>
                                <span aria-hidden className={classes.statusTextCompact}>
                                    {statusTextCompact}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className={classes.topActions}>
                        <SubscriptionLinkWidget
                            hideGetLink={config.baseSettings.hideGetLinkButton}
                            supportUrl=""
                        />
                        <LanguagePicker
                            currentLang={currentLang}
                            locales={config.locales}
                            onLanguageChange={setLanguage}
                        />
                    </div>
                </header>

                <div className={classes.shell}>
                    <div className={classes.intro}>
                        <h1 className={classes.introTitle}>{copy.yourSubscription}</h1>
                        <p className={classes.introSubtitle}>{copy.subtitle}</p>
                    </div>

                    {atLeastOnePlatformApp && (
                        <div className={classes.guide}>
                            <InstallationGuideConnector
                                hasPlatformApps={hasPlatformApps}
                                platform={platform}
                            />
                        </div>
                    )}

                    {subscription.links.length > 0 && (
                        <div className={classes.keys}>
                            <RawKeysWidget isMobile={isMobile} />
                        </div>
                    )}
                </div>

                {config.baseSettings.metaDescription ? (
                    <footer className={classes.metaFooter}>{config.baseSettings.metaDescription}</footer>
                ) : null}
            </div>
        </Page>
    )
}
