import { render } from 'preact'
import { LocationProvider, Router, Route } from 'preact-iso'
import { Suspense } from 'preact/compat'


import { Home } from './pages/Home/index'
import { LoginPage } from './pages/Login/index'
import { UserPage } from './pages/Dash/User'
import { RegisterPage } from './pages/Register/index'
import { LinkList } from './pages/Dash/Links'
import { DomainsPage } from './pages/Dash/Domains'
import { SetupRouter } from './pages/Setup/index'
import { NotFound } from './pages/_404'


import './style.scss'

import { ConfigContextProvider } from './context/ConfigContext'
import { LoginContextProvider } from './context/LoginContext.js'
import { ApiContextProvider } from './context/ApiContext'
import { ProviderComposer } from './components/ProviderComposer.js'
import { DomainContextProvider } from './context/DomainContext.js'
import { DomainRepositoryContextProvider } from './context/DomainRepositoryContext.js'
import { ThemeContextProvider } from './context/ThemeContext.js'

const providers = [
	ThemeContextProvider,
	ConfigContextProvider,
	LoginContextProvider,
	ApiContextProvider,
	DomainContextProvider,
	DomainRepositoryContextProvider,
	// Must wrap all providers that call useLocation() — ProviderComposer
	// nests later entries outermost, so LocationProvider goes last.
	LocationProvider,
]

export function App() {
	return (
		<ProviderComposer providers={providers}>
			<Suspense fallback={<div>Loading...</div>}>
				<Router>
					<Route path="/" component={Home} />
					<Route path="/dash/login" component={LoginPage} />
					<Route path="/dash/me" component={UserPage} />
					<Route path="/dash/register" component={RegisterPage} />
					<Route path="/dash/links" component={LinkList} />
					<Route path="/dash/domains" component={DomainsPage} />
					<Route path="/setup" component={SetupRouter} />
					<Route path="/setup/*" component={SetupRouter} />
					<Route default component={NotFound} />
				</Router>
			</Suspense>
		</ProviderComposer>
	)
}

render(<App />, document.getElementById('app'))
