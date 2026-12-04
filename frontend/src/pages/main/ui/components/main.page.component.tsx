import { TSubscriptionPagePlatformKey } from '@remnawave/subscription-page-types'
import { Image } from '@mantine/core'

import {
    InstallationGuideConnector,
    RawKeysWidget,
    SubscriptionInfoCardsWidget,
    SubscriptionInfoCollapsedWidget,
    SubscriptionInfoExpandedWidget,
    SubscriptionLinkWidget
} from '@widgets/main'
import { useAppConfig, useAppConfigStoreActions, useCurrentLang } from '@entities/app-config-store'
import { useSubscription } from '@entities/subscription-info-store'
import { LanguagePicker } from '@shared/ui/language-picker/language-picker.shared'
import { getLocalizedText } from '@shared/utils/config-parser'
import { CherryLogo, Page } from '@shared/ui'

import classes from './main.page.module.css'

interface IMainPageComponentProps {
    isMobile: boolean
    platform: TSubscriptionPagePlatformKey | undefined
}

const SUBSCRIPTION_INFO_BLOCK_RENDERERS = {
    cards: SubscriptionInfoCardsWidget,
    collapsed: SubscriptionInfoCollapsedWidget,
    expanded: SubscriptionInfoExpandedWidget,
    hidden: null
} as const

export const MainPageComponent = ({ isMobile, platform }: IMainPageComponentProps) => {
    const config = useAppConfig()
    const currentLang = useCurrentLang()
    const { setLanguage } = useAppConfigStoreActions()
    const subscription = useSubscription()

    const brandName = config.brandingSettings.title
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
    const SubscriptionInfoBlockRenderer =
        SUBSCRIPTION_INFO_BLOCK_RENDERERS[config.uiConfig.subscriptionInfoBlockType]
    const guideHeader = getLocalizedText(
        config.baseTranslations.installationGuideHeader,
        currentLang
    )

    return (
        <Page>
            <div className={classes.pageFrame}>
                <header className={classes.topbar}>
                    <div className={classes.brandBlock}>
                        <div className={classes.brand}>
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
                            {brandName ? (
                                <span className={classes.brandTitle}>{brandName}</span>
                            ) : null}
                        </div>
                    </div>

                    <div className={classes.topActions}>
                        <SubscriptionLinkWidget
                            hideGetLink={config.baseSettings.hideGetLinkButton}
                            supportUrl={config.brandingSettings.supportUrl || ''}
                        />
                        <LanguagePicker
                            currentLang={currentLang}
                            locales={config.locales}
                            onLanguageChange={setLanguage}
                        />
                    </div>
                </header>

                <div className={classes.shell}>
                    {SubscriptionInfoBlockRenderer ? (
                        <div className={classes.subscriptionInfo}>
                            <SubscriptionInfoBlockRenderer isMobile={isMobile} />
                        </div>
                    ) : null}

                    {atLeastOnePlatformApp && (
                        <div className={classes.guide}>
                            {guideHeader ? (
                                <h1 className={classes.introTitle}>{guideHeader}</h1>
                            ) : null}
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
                    <footer className={classes.metaFooter}>
                        {config.baseSettings.metaDescription}
                    </footer>
                ) : null}
            </div>
        </Page>
    )
}
