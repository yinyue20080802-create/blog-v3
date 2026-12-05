/* eslint-disable test/no-import-node-test -- Use the existing Node test runner. */
import assert from 'node:assert/strict'
import test from 'node:test'
import { countryMessages, createVisitorGreeting, provinces } from '../server/utils/visitor-greetings'

test('all 34 provincial regions contain five distinct blessings', () => {
	assert.equal(Object.keys(provinces).length, 34)
	for (const province of Object.values(provinces)) {
		assert.equal(new Set(province.messages).size, 5)
		assert.ok(province.messages.every(message => message.length > 10 && !message.includes('undefined')))
	}
	for (let i = 0; i < 5; i++) {
		const greeting = createVisitorGreeting('CN', 'CN-41', 'Luohe', () => i / 5)
		assert.equal(greeting.location, '中国 河南')
		assert.equal(greeting.message, provinces['41']!.messages[i])
	}
})

test('municipalities and HK/MO/TW use domestic blessings without duplicate city names', () => {
	assert.equal(createVisitorGreeting('CN', '11', 'Beijing').location, '中国 北京')
	assert.equal(createVisitorGreeting('CN', '41', 'Zhengzhou').location, '中国 河南')
	assert.equal(createVisitorGreeting('CN', '', 'Luohe').location, '中国')
	for (const [country, code] of [['HK', '81'], ['MO', '82'], ['TW', '71']]) {
		const greeting = createVisitorGreeting(country!, '', '', () => 0)
		assert.equal(greeting.location, `中国 ${provinces[code!]!.name}`)
		assert.equal(greeting.message, provinces[code!]!.messages[0])
	}
})

test('foreign visitors get a fixed country blessing and missing location stays neutral', () => {
	assert.equal(Object.keys(countryMessages).length, 194)
	assert.equal(createVisitorGreeting('JP', '13', 'Tokyo', () => 0).message, countryMessages.JP)
	assert.equal(createVisitorGreeting('JP', '13', 'Tokyo', () => 0.9).message, countryMessages.JP)
	assert.equal(createVisitorGreeting('', '', '').located, false)
	assert.equal(createVisitorGreeting('ZZ', '', '').located, false)
	assert.equal(createVisitorGreeting('CN', '', '').location, '中国')
})
