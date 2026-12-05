import { cityProvinceCodes } from './visitor-cities'

// Accept numeric and alphabetic subdivision codes as well as localized names.
const regionRows = [
	['11', 'BJ', 'Beijing', '北京'],
	['12', 'TJ', 'Tianjin', '天津'],
	['13', 'HE', 'Hebei', '河北'],
	['14', 'SX', 'Shanxi', '山西'],
	['15', 'NM', 'Inner Mongolia|Nei Mongol|Neimenggu', '内蒙古'],
	['21', 'LN', 'Liaoning', '辽宁'],
	['22', 'JL', 'Jilin', '吉林'],
	['23', 'HL', 'Heilongjiang', '黑龙江'],
	['31', 'SH', 'Shanghai', '上海'],
	['32', 'JS', 'Jiangsu', '江苏'],
	['33', 'ZJ', 'Zhejiang', '浙江'],
	['34', 'AH', 'Anhui', '安徽'],
	['35', 'FJ', 'Fujian', '福建'],
	['36', 'JX', 'Jiangxi', '江西'],
	['37', 'SD', 'Shandong', '山东'],
	['41', 'HA', 'Henan', '河南'],
	['42', 'HB', 'Hubei', '湖北'],
	['43', 'HN', 'Hunan', '湖南'],
	['44', 'GD', 'Guangdong', '广东'],
	['45', 'GX', 'Guangxi|Guangxi Zhuang', '广西'],
	['46', 'HI', 'Hainan', '海南'],
	['50', 'CQ', 'Chongqing', '重庆'],
	['51', 'SC', 'Sichuan', '四川'],
	['52', 'GZ', 'Guizhou', '贵州'],
	['53', 'YN', 'Yunnan', '云南'],
	['54', 'XZ', 'Tibet|Xizang', '西藏'],
	['61', 'SN', 'Shaanxi', '陕西'],
	['62', 'GS', 'Gansu', '甘肃'],
	['63', 'QH', 'Qinghai', '青海'],
	['64', 'NX', 'Ningxia|Ningxia Hui', '宁夏'],
	['65', 'XJ', 'Xinjiang|Xinjiang Uyghur|Xinjiang Uygur', '新疆'],
	['71', 'TW', 'Taiwan', '台湾'],
	['81', 'HK', 'Hong Kong', '香港'],
	['82', 'MO', 'Macao|Macau', '澳门'],
] as const

function normalize(value: string) {
	return value.trim().toLowerCase().replace(/^cn[-_]/, '').replace(/(?:province|autonomous region|special administrative region|sar|sheng|shi)$/i, '').replace(/(?:壮族自治区|回族自治区|维吾尔自治区|特别行政区|自治区|省|市)$/, '').replace(/[\s'’._-]/g, '')
}

const regionCodes = new Map<string, string>()
for (const [code, alpha, english, chinese] of regionRows) {
	for (const alias of [code, alpha, ...english.split('|'), chinese])
		regionCodes.set(normalize(alias), code)
}

export function resolveProvinceCode(region: string, city = ''): string | undefined {
	const direct = regionCodes.get(normalize(region))
	if (direct)
		return direct
	// Full six-digit administrative codes also identify their provincial parent.
	if (/^\d{6}$/.test(region.trim()))
		return regionCodes.get(region.trim().slice(0, 2))
	// A known city can recover an absent region. Ambiguous romanizations are omitted.
	const cityKey = normalize(city)
	return cityProvinceCodes[cityKey]
}
