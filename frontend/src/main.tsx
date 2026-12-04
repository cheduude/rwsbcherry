import { init } from '@plausible-analytics/tracker'
import ReactDOM from 'react-dom/client'

import { App } from './app'

init({
    // Exact domain as registered in the Plausible panel
    domain: 'nobe.cherryon.art',
    // Self-hosted Plausible events endpoint
    endpoint: 'https://anal.cherryon.art/api/event'
    // Uncomment when testing on localhost:
    // captureOnLocalhost: true
})

const root = ReactDOM.createRoot(document.getElementById('root')!)
root.render(<App />)
