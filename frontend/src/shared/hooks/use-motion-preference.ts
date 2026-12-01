import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'rw-animations-disabled'

function readReduceMotion(): boolean {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === '1') return true
    if (stored === '0') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function applyReduceMotion(disabled: boolean) {
    document.documentElement.toggleAttribute('data-reduce-motion', disabled)
}

export function useMotionPreference() {
    const [animationsDisabled, setAnimationsDisabled] = useState(readReduceMotion)

    useEffect(() => {
        applyReduceMotion(animationsDisabled)
        window.localStorage.setItem(STORAGE_KEY, animationsDisabled ? '1' : '0')
    }, [animationsDisabled])

    const setDisabled = useCallback((value: boolean) => {
        setAnimationsDisabled(value)
    }, [])

    return { animationsDisabled, setAnimationsDisabled: setDisabled }
}
