import { GetSubscriptionInfoByShortUuidCommand } from '@remnawave/backend-contract'

type SubscriptionUser = GetSubscriptionInfoByShortUuidCommand.Response['response']['user']

export type SubscriptionUserWithDevices = SubscriptionUser & {
    devicesLimit?: number | null
    devicesUsed?: number | null
}

export function getDeviceUsageLabel(user: SubscriptionUser): string | null {
    const withDevices = user as SubscriptionUserWithDevices
    if (typeof withDevices.devicesUsed !== 'number') {
        return null
    }

    const used = withDevices.devicesUsed
    const limit = withDevices.devicesLimit

    if (limit === null || typeof limit === 'undefined') {
        return String(used)
    }

    if (limit === 0) {
        return `${used} / ∞`
    }

    return `${used} / ${limit}`
}
