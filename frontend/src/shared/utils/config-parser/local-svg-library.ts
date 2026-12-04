/**
 * Bundled SVG icons from frontend/public/assets/icons.
 * Preferred over panel svgLibrary so production matches the repo assets.
 */
const iconModules = import.meta.glob('../../../../public/assets/icons/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true
}) as Record<string, string>

function keyFromPath(modulePath: string): string {
    const file = modulePath.split('/').pop() ?? modulePath
    return file.replace(/\.svg$/i, '')
}

export const localSvgLibrary: Record<string, string> = Object.fromEntries(
    Object.entries(iconModules).map(([modulePath, svg]) => [keyFromPath(modulePath), svg.trim()])
)
