import {
    TSubscriptionPageAppConfig,
    TSubscriptionPageButtonConfig
} from '@remnawave/subscription-page-types'
import { ButtonVariant } from '@mantine/core'
import { IconX } from '@tabler/icons-react'

import { getLocalizedText } from '@shared/utils/config-parser'
import { useTranslation } from '@shared/hooks'

import classes from './installation-guide.module.css'

function StepDescription({
    description,
    textClassName
}: {
    description: TSubscriptionPageAppConfig['blocks'][number]['description']
    textClassName: string
}) {
    const { currentLang } = useTranslation()
    const html = getLocalizedText(description, currentLang).trim()
    if (!html) return null
    return <p className={textClassName} dangerouslySetInnerHTML={{ __html: html }} />
}

interface IProps {
    app: TSubscriptionPageAppConfig
    getIcon: (iconKey: string) => string | undefined
    onClose?: () => void
    renderBlockButtons: (
        buttons: TSubscriptionPageButtonConfig[],
        variant: ButtonVariant
    ) => React.ReactNode
}

export const InstructionPanel = ({
    app,
    getIcon,
    onClose,
    renderBlockButtons
}: IProps) => {
    const { t, currentLang, baseTranslations } = useTranslation()
    const icon = app.svgIconKey ? getIcon(app.svgIconKey) : undefined
    const guideTitle = t(baseTranslations.installationGuideHeader)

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
                    {guideTitle ? <p className={classes.panelSubtitle}>{guideTitle}</p> : null}
                </div>
                {onClose && (
                    <button
                        aria-label={app.name}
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
            </div>
        </aside>
    )
}
