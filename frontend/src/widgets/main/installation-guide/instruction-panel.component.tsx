import {
    TSubscriptionPageAppConfig,
    TSubscriptionPageButtonConfig,
    TSubscriptionPageLanguageCode
} from '@remnawave/subscription-page-types'
import { ButtonVariant } from '@mantine/core'
import { IconInfoCircle, IconSend, IconX } from '@tabler/icons-react'

import { getLocalizedText } from '@shared/utils/config-parser'
import { PageCopy } from '@shared/constants/page-copy'
import { useTranslation } from '@shared/hooks'

import classes from './installation-guide.module.css'

function StepDescription({
    description,
    lang,
    textClassName
}: {
    description: TSubscriptionPageAppConfig['blocks'][number]['description']
    lang: TSubscriptionPageLanguageCode
    textClassName: string
}) {
    const html = getLocalizedText(description, lang).trim()
    if (!html) return null
    return <p className={textClassName} dangerouslySetInnerHTML={{ __html: html }} />
}

interface IProps {
    app: TSubscriptionPageAppConfig
    copy: PageCopy
    getIcon: (iconKey: string) => string | undefined
    onClose?: () => void
    renderBlockButtons: (
        buttons: TSubscriptionPageButtonConfig[],
        variant: ButtonVariant
    ) => React.ReactNode
    supportUrl: string
}

export const InstructionPanel = ({
    app,
    copy,
    getIcon,
    onClose,
    renderBlockButtons,
    supportUrl
}: IProps) => {
    const { currentLang } = useTranslation()
    const icon = app.svgIconKey ? getIcon(app.svgIconKey) : undefined

    return (
        <aside
            aria-label={app.name}
            className={classes.panel}
            id="installation-guide-panel"
        >
            <div className={classes.panelHeader}>
                <div className={classes.panelIcon}>
                    {icon ? (
                        <span dangerouslySetInnerHTML={{ __html: icon }} />
                    ) : (
                        <span>{app.name.slice(0, 1)}</span>
                    )}
                </div>
                <div className={classes.panelHeading}>
                    <h2 className={classes.panelTitle}>{app.name}</h2>
                    <p className={classes.panelSubtitle}>{copy.guideTitle}</p>
                </div>
                {onClose && (
                    <button
                        aria-label={copy.closeGuide}
                        className={classes.panelClose}
                        onClick={onClose}
                        type="button"
                    >
                        <IconX size={18} />
                    </button>
                )}
            </div>

            <div className={classes.panelScroll}>
                <ol className={classes.steps}>
                    {app.blocks.map((block, index) => (
                        <li className={classes.step} key={`${app.name}-${index}`}>
                            <div className={classes.stepHead}>
                                <span className={classes.stepIndex}>{index + 1}</span>
                                <h3
                                    className={classes.stepTitle}
                                    dangerouslySetInnerHTML={{
                                        __html: getLocalizedText(block.title, currentLang)
                                    }}
                                />
                            </div>
                            <div className={classes.stepBody}>
                                <StepDescription
                                    description={block.description}
                                    lang={currentLang}
                                    textClassName={classes.stepText}
                                />
                                {block.buttons.length > 0 && (
                                    <div className={classes.stepActions}>
                                        {renderBlockButtons(block.buttons, 'light')}
                                    </div>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>

                <div className={classes.panelNote}>
                    <IconInfoCircle className={classes.panelNoteIcon} size={18} />
                    <p className={classes.panelNoteText}>
                        {copy.guideHintBefore}
                        {supportUrl !== '' ? (
                            <>
                                <a
                                    className={classes.panelSupport}
                                    href={supportUrl}
                                    rel="noopener noreferrer"
                                    target="_blank"
                                >
                                    <IconSend aria-hidden size={12} stroke={2} />
                                    {copy.guideHintLink}
                                </a>{copy.guideHintAfter}
                            </>
                        ) : (
                            `${copy.guideHintLink}${copy.guideHintAfter}`
                        )}
                    </p>
                </div>
            </div>
        </aside>
    )
}
