import { getLanguageInfo, TSubscriptionPageLanguageCode } from '@remnawave/subscription-page-types'
import { ActionIcon, Menu, Text, useDirection } from '@mantine/core'
import { IconLanguage } from '@tabler/icons-react'
import { useEffect } from 'react'

import { vibrate } from '@shared/utils/vibrate'

import classes from './language-picker.module.css'

interface IProps {
    currentLang: TSubscriptionPageLanguageCode
    locales: TSubscriptionPageLanguageCode[]
    onLanguageChange: (lang: TSubscriptionPageLanguageCode) => void
}

export function LanguagePicker(props: IProps) {
    const { locales, currentLang, onLanguageChange } = props

    const { toggleDirection, dir } = useDirection()

    useEffect(() => {
        if (currentLang === 'fa' && dir === 'ltr') {
            toggleDirection()
        }
        if (currentLang !== 'fa' && dir === 'rtl') {
            toggleDirection()
        }
    }, [currentLang, dir, toggleDirection])

    if (locales.length === 1) return null

    const items = locales.map((item) => {
        const localeInfo = getLanguageInfo(item)
        if (!localeInfo) return null
        return (
            <Menu.Item
                key={item}
                leftSection={<Text>{localeInfo.emoji}</Text>}
                onClick={() => {
                    vibrate('doubleTap')
                    onLanguageChange(item)
                }}
            >
                {localeInfo.nativeName}
            </Menu.Item>
        )
    })

    return (
        <Menu position="bottom-end" width={160} withArrow={false} withinPortal>
            <Menu.Target>
                <ActionIcon
                    aria-label="Language"
                    className={classes.trigger}
                    color="gray"
                    radius="md"
                    size="lg"
                    variant="transparent"
                >
                    <IconLanguage size={20} />
                </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown className={classes.dropdown} mah={250}>
                {items}
            </Menu.Dropdown>
        </Menu>
    )
}
