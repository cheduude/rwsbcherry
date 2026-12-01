import {
    TSubscriptionPageAppConfig,
    TSubscriptionPageButtonConfig,
    TSubscriptionPagePlatformKey
} from '@remnawave/subscription-page-types'
import { Button, ButtonVariant, Group } from '@mantine/core'
import { IconApps, IconDevices } from '@tabler/icons-react'
import { notifications } from '@mantine/notifications'
import { useClipboard, useMediaQuery } from '@mantine/hooks'
import { useEffect, useMemo, useRef, useState } from 'react'

import { constructSubscriptionUrl } from '@shared/utils/construct-subscription-url'
import { getPageCopy } from '@shared/constants/page-copy'
import { useSubscription } from '@entities/subscription-info-store'
import { getIconFromLibrary } from '@shared/utils/config-parser'
import { TemplateEngine } from '@shared/utils/template-engine'
import { useAppConfig } from '@entities/app-config-store'
import { vibrate } from '@shared/utils/vibrate'
import { useTranslation } from '@shared/hooks'

import { InstructionPanel } from './instruction-panel.component'
import classes from './installation-guide.module.css'

const PLATFORM_ORDER: TSubscriptionPagePlatformKey[] = [
    'ios',
    'linux',
    'macos',
    'android',
    'appleTV',
    'windows',
    'androidTV'
]

const MOBILE_PLATFORMS: TSubscriptionPagePlatformKey[] = ['ios', 'android']

function pickDefaultAppIndex(apps: TSubscriptionPageAppConfig[]): number {
    const featuredIndex = apps.findIndex((app) => app.featured)
    return featuredIndex >= 0 ? featuredIndex : 0
}

function isArmTarget(value: string): boolean {
    return /(?:^|[^a-z])(?:arm64|aarch64|windows[_\s-]?on[_\s-]?arm|\barm\b)(?:[^a-z]|$)/i.test(
        value
    )
}

function localizeSetupLabel(lang: string): string {
    if (lang === 'ru') return 'Установщик'
    if (lang === 'fa') return 'نصب'
    if (lang === 'fr') return 'Installateur'
    if (lang === 'zh') return '安装程序'
    return 'Setup'
}

function detectPackageMeta(value: string, lang: string): string | undefined {
    const lower = value.toLowerCase()
    if (lower.includes('.deb') || /\(\.deb\)/.test(lower)) return '.deb'
    if (lower.includes('.rpm') || /\(\.rpm\)/.test(lower)) return '.rpm'
    if (lower.includes('appimage')) return 'AppImage'
    if (lower.includes('.apk') || /\bapk\b/.test(lower)) return 'APK'
    if (lower.includes('setup') || lower.includes('установщик') || lower.includes('.exe')) {
        return localizeSetupLabel(lang)
    }
    return undefined
}

function getInstallIconKey(platform: TSubscriptionPagePlatformKey): string {
    switch (platform) {
        case 'ios':
        case 'macos':
        case 'appleTV':
            return 'AppleIcon'
        case 'android':
        case 'androidTV':
            return 'Android'
        case 'windows':
            return 'Windows'
        case 'linux':
            return 'Ubuntu'
        default:
            return 'DownloadIcon'
    }
}

function formatInstallButtonLabel(
    rawLabel: string,
    link: string,
    platformLabel: string,
    lang: string
): string {
    const source = `${rawLabel} ${link}`
    const isArm = isArmTarget(source)
    const packageMeta = detectPackageMeta(source, lang)
    const looksLikeArchPackage =
        /^(amd64|x64|x86_64|arm64|aarch64|arm)\b/i.test(rawLabel.trim()) ||
        /\((?:\.deb|\.rpm|appimage)\)/i.test(rawLabel)
    const looksLikeOsSetup =
        /^(windows|linux|macos)\b/i.test(rawLabel.trim()) ||
        /\bsetup\b|\bустановщик\b|\binstallateur\b/i.test(rawLabel)

    if (looksLikeArchPackage || looksLikeOsSetup) {
        const title = isArm ? `${platformLabel} ARM` : platformLabel
        return packageMeta ? `${title} (${packageMeta})` : title
    }

    if (isArm && !/\barm\b/i.test(rawLabel)) {
        return `${rawLabel} ARM`
    }

    if (isArm) {
        return rawLabel
            .replace(/\bon\s+ARM\b/gi, 'ARM')
            .replace(/\sна\s+ARM\b/gi, ' ARM')
            .replace(/\s{2,}/g, ' ')
            .trim()
    }

    return rawLabel
}

interface IProps {
    hasPlatformApps: Record<TSubscriptionPagePlatformKey, boolean>
    platform: TSubscriptionPagePlatformKey | undefined
}

export const InstallationGuideConnector = (props: IProps) => {
    const { hasPlatformApps, platform } = props

    const { t, currentLang, baseTranslations } = useTranslation()
    const copy = getPageCopy(currentLang)
    const isCompact = useMediaQuery('(max-width: 960px)', false, {
        getInitialValueInEffect: false
    })

    const { platforms, svgLibrary, brandingSettings } = useAppConfig()
    const { copy: copyToClipboard } = useClipboard({ timeout: 2_000 })
    const subscription = useSubscription()

    const platformAvailabilityKey = PLATFORM_ORDER.map((key) =>
        hasPlatformApps[key] ? '1' : '0'
    ).join('')

    const visiblePlatformKeys = useMemo(() => {
        const available = PLATFORM_ORDER.filter((key) => hasPlatformApps[key])
        if (!isCompact) return available

        const mobileOnly = available.filter((key) => MOBILE_PLATFORMS.includes(key))
        return mobileOnly.length > 0 ? mobileOnly : available
    }, [hasPlatformApps, isCompact, platformAvailabilityKey])

    const [selectedPlatform, setSelectedPlatform] = useState<TSubscriptionPagePlatformKey>(() => {
        if (platform && hasPlatformApps[platform]) {
            return platform
        }

        return PLATFORM_ORDER.find((key) => hasPlatformApps[key]) ?? 'ios'
    })

    const [selectedAppIndex, setSelectedAppIndex] = useState(() =>
        pickDefaultAppIndex(platforms[selectedPlatform]?.apps ?? [])
    )
    const [mobileGuideOpen, setMobileGuideOpen] = useState(false)
    const lockedScrollY = useRef(0)

    useEffect(() => {
        if (!visiblePlatformKeys.includes(selectedPlatform)) {
            const next =
                (platform && visiblePlatformKeys.includes(platform) && platform) ||
                visiblePlatformKeys[0]
            if (next) {
                setSelectedPlatform(next)
                setSelectedAppIndex(pickDefaultAppIndex(platforms[next]?.apps ?? []))
            }
        }
    }, [platform, platforms, selectedPlatform, visiblePlatformKeys])

    useEffect(() => {
        if (!isCompact) {
            setMobileGuideOpen(false)
        }
    }, [isCompact])

    useEffect(() => {
        const html = document.documentElement
        const body = document.body

        const unlock = () => {
            const shouldRestore = body.classList.contains('guide-lock') || body.style.top !== ''
            html.classList.remove('guide-lock')
            body.classList.remove('guide-lock')
            body.style.top = ''
            if (shouldRestore) {
                window.scrollTo(0, lockedScrollY.current)
            }
        }

        if (!isCompact || !mobileGuideOpen) {
            unlock()
            return
        }

        lockedScrollY.current = window.scrollY
        html.classList.add('guide-lock')
        body.classList.add('guide-lock')
        body.style.top = `-${lockedScrollY.current}px`

        return unlock
    }, [isCompact, mobileGuideOpen])

    const platformApps = platforms[selectedPlatform]?.apps ?? []
    const safeAppIndex =
        platformApps.length === 0
            ? 0
            : Math.min(selectedAppIndex, Math.max(platformApps.length - 1, 0))
    const selectedApp = platformApps[safeAppIndex] ?? platformApps[0]

    const orderedApps = platformApps
        .map((app, index) => ({ app, index }))
        .sort(
            (left, right) =>
                Number(right.app.featured) - Number(left.app.featured) || left.index - right.index
        )

    const availablePlatforms = visiblePlatformKeys.map((key) => {
        const platformConfig = platforms[key]!
        return {
            value: key,
            label: t(platformConfig.displayName),
            icon: getIconFromLibrary(platformConfig.svgIconKey, svgLibrary)
        }
    })

    const subscriptionUrl = constructSubscriptionUrl(
        window.location.href,
        subscription.user.shortUuid
    )

    const handleButtonClick = (button: TSubscriptionPageButtonConfig) => {
        let formattedUrl: string | undefined

        if (button.type === 'subscriptionLink' || button.type === 'copyButton') {
            formattedUrl = TemplateEngine.formatWithMetaInfo(button.link, {
                username: subscription.user.username,
                subscriptionUrl
            })
        }

        switch (button.type) {
            case 'copyButton': {
                if (!formattedUrl) return

                copyToClipboard(formattedUrl)
                notifications.show({
                    title: t(baseTranslations.linkCopied),
                    message: t(baseTranslations.linkCopiedToClipboard),
                    color: 'violet'
                })
                break
            }
            case 'external': {
                window.open(button.link, '_blank')
                break
            }
            case 'subscriptionLink': {
                if (!formattedUrl) return

                window.open(formattedUrl, '_blank')
                break
            }
            default:
                break
        }
    }

    const platformLabel =
        availablePlatforms.find((item) => item.value === selectedPlatform)?.label ?? selectedPlatform

    const installIconHtml = getIconFromLibrary(
        getInstallIconKey(selectedPlatform),
        svgLibrary
    )

    const renderBlockButtons = (
        buttons: TSubscriptionPageButtonConfig[],
        variant: ButtonVariant
    ) => {
        if (buttons.length === 0) return null

        return (
            <Group className={classes.stepButtonRow} gap="xs" wrap="wrap">
                {buttons.map((button, index) => {
                    const isInstallButton = button.type === 'external'
                    const rawLabel = t(button.text)
                    const label = isInstallButton
                        ? formatInstallButtonLabel(
                              rawLabel,
                              button.link,
                              platformLabel,
                              currentLang
                          )
                        : rawLabel
                    const iconHtml = isInstallButton
                        ? installIconHtml ||
                          getIconFromLibrary(button.svgIconKey, svgLibrary)
                        : getIconFromLibrary(button.svgIconKey, svgLibrary)

                    return (
                        <Button
                            className={
                                isInstallButton ? classes.installButton : classes.glassButton
                            }
                            key={`${button.type}-${index}`}
                            leftSection={
                                iconHtml ? (
                                    <span
                                        className={
                                            isInstallButton
                                                ? classes.installButtonIcon
                                                : classes.osIcon
                                        }
                                        dangerouslySetInnerHTML={{ __html: iconHtml }}
                                    />
                                ) : undefined
                            }
                            onClick={() => handleButtonClick(button)}
                            radius="md"
                            size="sm"
                            variant="subtle"
                        >
                            {label}
                        </Button>
                    )
                })}
            </Group>
        )
    }

    const selectPlatform = (value: TSubscriptionPagePlatformKey) => {
        vibrate([80])
        setSelectedPlatform(value)
        setSelectedAppIndex(pickDefaultAppIndex(platforms[value]?.apps ?? []))
        if (isCompact) setMobileGuideOpen(false)
    }

    const selectApp = (index: number) => {
        vibrate('toggle')
        setSelectedAppIndex(index)
        if (isCompact) setMobileGuideOpen(true)
    }

    const supportUrl = brandingSettings.supportUrl

    if (!selectedApp) return null

    const showPanel = !isCompact || mobileGuideOpen

    return (
        <div className={classes.workspace} data-compact={isCompact ? 'true' : undefined}>
            <div className={classes.guideColumn}>
                {availablePlatforms.length > 0 && (
                    <section className={classes.osSection}>
                        <div className={classes.sectionLabel}>
                            <IconDevices size={18} />
                            <span>{copy.chooseOs}</span>
                        </div>
                        <div
                            aria-label={copy.chooseOs}
                            className={classes.osRow}
                            role="tablist"
                        >
                            {availablePlatforms.map((item) => (
                                <button
                                    aria-selected={item.value === selectedPlatform}
                                    className={classes.osButton}
                                    key={item.value}
                                    onClick={() => selectPlatform(item.value)}
                                    role="tab"
                                    type="button"
                                >
                                    {item.icon && (
                                        <span
                                            className={classes.osIcon}
                                            dangerouslySetInnerHTML={{ __html: item.icon }}
                                        />
                                    )}
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </section>
                )}

                <section className={classes.appsSection}>
                    <div className={classes.sectionLabel}>
                        <IconApps size={18} />
                        <span>
                            {copy.appsFor} {platformLabel}
                        </span>
                    </div>
                    <div className={classes.appsGrid}>
                        {orderedApps.map(({ app, index }) => {
                            const isActive = index === safeAppIndex && (!isCompact || mobileGuideOpen)
                            const icon = app.svgIconKey
                                ? getIconFromLibrary(app.svgIconKey, svgLibrary)
                                : undefined

                            return (
                                <article
                                    className={classes.appCard}
                                    data-active={isActive ? 'true' : undefined}
                                    key={`${app.name}-${index}`}
                                >
                                    {app.featured && (
                                        <span className={classes.featured}>
                                            ★ {copy.recommended}
                                        </span>
                                    )}
                                    <div className={classes.appIdentity}>
                                        <span className={classes.appIcon}>
                                            {icon ? (
                                                <span dangerouslySetInnerHTML={{ __html: icon }} />
                                            ) : (
                                                app.name.slice(0, 1)
                                            )}
                                        </span>
                                        <span className={classes.appName}>{app.name}</span>
                                    </div>
                                    <button
                                        aria-pressed={isActive}
                                        className={classes.cta}
                                        onClick={() => selectApp(index)}
                                        type="button"
                                    >
                                        {copy.installAndLaunch} →
                                    </button>
                                </article>
                            )
                        })}
                    </div>
                </section>
            </div>

            {showPanel && (
                <>
                    {isCompact && (
                        <button
                            aria-label={copy.closeGuide}
                            className={classes.panelBackdrop}
                            onClick={() => setMobileGuideOpen(false)}
                            type="button"
                        />
                    )}
                    <InstructionPanel
                        app={selectedApp}
                        copy={copy}
                        getIcon={(iconKey) => getIconFromLibrary(iconKey, svgLibrary)}
                        onClose={isCompact ? () => setMobileGuideOpen(false) : undefined}
                        renderBlockButtons={renderBlockButtons}
                        supportUrl={supportUrl}
                    />
                </>
            )}
        </div>
    )
}
