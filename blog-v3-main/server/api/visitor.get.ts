import { createVisitorGreeting } from '../utils/visitor-greetings'

export default defineEventHandler((event) => {
	// Never share a visitor's location through a CDN or prerendered response.
	setResponseHeader(event, 'Cache-Control', 'private, no-store')
	setResponseHeader(event, 'Vercel-CDN-Cache-Control', 'no-store')
	const read = (name: string) => {
		const value = getHeader(event, name) || ''
		try {
			// eslint-disable-next-line no-control-regex -- discard control characters from edge headers
			return decodeURIComponent(value).replace(/[\u0000-\u001F\u007F]/g, '').slice(0, 100)
		}
		catch {
			return ''
		}
	}
	return createVisitorGreeting(
		read('x-vercel-ip-country').toUpperCase(),
		read('x-vercel-ip-country-region'),
		read('x-vercel-ip-city'),
	)
})
