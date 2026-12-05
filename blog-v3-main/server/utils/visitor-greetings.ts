// Original blessings inspired by local landscapes and culture, not quotations.
// Each provincial entry expands to five stored messages; only one is sent to the browser.
const provinceRows = [
	['11', '北京', '胡同里的晨光|故宫的红墙|颐和园的清风|京剧的余韵|景山的晚霞'],
	['12', '天津', '海河的晚风|古文化街的灯火|相声里的笑意|杨柳青的年画|津门的晨光'],
	['13', '河北', '燕赵的长风|承德的山色|正定古城的灯火|山海关的朝阳|白洋淀的荷香'],
	['14', '山西', '平遥古城的灯火|云冈的千年光影|汾河的清风|晋祠的流水|太行山的朝霞'],
	['15', '内蒙古', '草原上的长风|马头琴的悠扬|敖包旁的星光|呼伦湖的碧波|毡房里的茶香'],
	['21', '辽宁', '辽河的晨光|盛京的红墙|大连的海风|辽南皮影的光彩|千山的松涛'],
	['22', '吉林', '长白山的晴雪|松花江的雾凇|延边的歌声|查干湖的冬阳|林海间的清风'],
	['23', '黑龙江', '冰城的流光|黑土地的稻香|松花江的晚风|北国林海的晨曦|漠河的星空'],
	['31', '上海', '黄浦江的晚风|石库门的晨光|豫园的春色|海派爵士的旋律|梧桐街巷的暖阳'],
	['32', '江苏', '苏州园林的花影|秦淮河的灯火|扬州的春风|昆曲的婉转|太湖的烟波'],
	['33', '浙江', '西湖的清风|龙井的茶香|乌镇的桨声|越剧的柔婉|钱塘的潮声'],
	['34', '安徽', '黄山的云海|徽州的月色|宣纸上的墨香|黄梅戏的清韵|巢湖的晚风'],
	['35', '福建', '武夷山的茶香|鼓浪屿的琴声|土楼里的灯火|闽南的燕尾屋脊|泉州古港的海风'],
	['36', '江西', '庐山的云雾|瓷都的窑火|滕王阁的晚霞|婺源的花海|鄱阳湖的清波'],
	['37', '山东', '泰山的朝阳|齐鲁的书香|青岛的海风|潍坊的纸鸢|趵突泉的清流'],
	['41', '河南', '洛阳的牡丹|嵩山的晨钟|汴梁的灯火|豫剧的悠扬|黄河的长风'],
	['42', '湖北', '黄鹤楼的晴川|东湖的春色|楚辞的芳草|武当山的云霞|汉江的晚风'],
	['43', '湖南', '湘江的晚风|洞庭湖的月色|张家界的云海|湘绣的锦色|岳麓书院的书香'],
	['44', '广东', '岭南的木棉|广府早茶的暖意|粤剧的清韵|潮州工夫茶的香气|珠江的晚风'],
	['45', '广西', '漓江的碧水|桂林的山色|壮乡的歌声|北海的海风|龙脊梯田的金光'],
	['46', '海南', '椰林的海风|天涯的晴空|黎锦的彩线|五指山的晨曦|琼州的潮声'],
	['50', '重庆', '山城的灯火|两江的晚风|火锅的暖意|巴渝的竹枝歌|缙云山的晨光'],
	['51', '四川', '蜀锦的华彩|成都的茶香|川剧的神采|峨眉的云海|都江堰的清流'],
	['52', '贵州', '苗绣的彩线|侗寨的大歌|黄果树的飞瀑|梵净山的云霞|黔山的清风'],
	['53', '云南', '苍山的晴雪|洱海的月光|普洱的茶香|傣乡的泼水祝福|丽江古城的灯火'],
	['54', '西藏', '雪域的晴空|格桑花的明艳|雅鲁藏布的流水|高原的星光|扎西德勒的祝愿'],
	['61', '陕西', '长安的月色|秦腔的高昂|华山的朝霞|关中的麦香|大雁塔旁的晚风'],
	['62', '甘肃', '敦煌的飞天彩绘|河西走廊的星光|黄河边的晚风|祁连山的晴雪|陇原的花儿歌声'],
	['63', '青海', '青海湖的碧波|祁连的草原|茶卡的天空倒影|河湟的花儿歌声|昆仑的晴雪'],
	['64', '宁夏', '贺兰山的朝霞|塞上江南的稻香|沙湖的水光|黄河的清风|六盘山的绿意'],
	['65', '新疆', '天山的晴雪|伊犁的花海|吐鲁番的葡萄香|木卡姆的旋律|喀什古城的晨光'],
	['71', '台湾', '阿里山的晨光|日月潭的清波|鹿港的巷陌灯火|东方美人茶的清香|宝岛的海风'],
	['81', '香港', '维港的灯火|太平山的晚风|粤曲的余韵|茶餐厅的暖意|狮子山的晨光'],
	['82', '澳门', '濠江的晚风|大三巴的光影|葡式街巷的彩色|妈阁的海潮|莲花盛开的清香'],
] as const

export const provinces = Object.fromEntries(provinceRows.map(([code, name, motifs]) => {
	const [a, b, c, d, e] = motifs.split('|')
	return [code, { name, messages: [
		`愿${a}伴你启程，所行皆坦途。`,
		`借一缕${b}，愿你心有暖意，日日安然。`,
		`把${c}送给你，愿忙碌之余总有小欢喜。`,
		`愿你的日子如${d}，有滋有味，自在从容。`,
		`遥寄${e}，愿你所盼皆有回响，所遇皆是美好。`,
	] }]
}))

// One original, locally inspired blessing per country; ISO alpha-2 keys.
const countryMotifs = `
AF|巴米扬山谷的晨光
AL|阿尔巴尼亚山城的歌声
DZ|撒哈拉的星光
AD|比利牛斯山谷的清风
AO|安哥拉森巴舞的节拍
AG|安提瓜港湾的海风
AR|探戈的旋律
AM|亚美尼亚杜杜克笛的悠扬
AU|南十字星下的海风
AT|维也纳的圆舞曲
AZ|阿塞拜疆地毯的锦色
BS|巴哈马的碧海
BH|巴林珍珠的光泽
BD|孟加拉河畔的诗意
BB|巴巴多斯的海岛歌声
BY|白俄罗斯亚麻的温柔
BE|布鲁日的钟声
BZ|伯利兹珊瑚海的波光
BJ|贝宁织物的彩色
BT|不丹山谷的晴光
BO|安第斯排箫的旋律
BA|莫斯塔尔桥畔的清风
BW|奥卡万戈的晨曦
BR|巴西桑巴的热情
BN|文莱水村的晚霞
BG|保加利亚玫瑰的芬芳
BF|布基纳法索的鼓乐
BI|布隆迪王鼓的回响
CV|佛得角莫尔纳的旋律
KH|吴哥的晨光
CM|喀麦隆马科萨的节拍
CA|加拿大枫林的秋光
CF|中非森林的晨曦
TD|乍得湖畔的清风
CL|智利葡萄园的暖阳
CO|哥伦比亚咖啡的醇香
KM|科摩罗依兰的花香
CG|刚果河畔的鼓点
CD|刚果伦巴的旋律
CR|哥斯达黎加雨林的绿意
CI|科特迪瓦可可的醇香
HR|杜布罗夫尼克的海风
CU|古巴松乐的旋律
CY|塞浦路斯橄榄树的清荫
CZ|布拉格的钟声
DK|丹麦烛光里的温暖
DJ|吉布提海湾的晨光
DM|多米尼克雨林的清泉
DO|梅伦格舞曲的轻快
EC|厄瓜多尔赤道上的阳光
EG|尼罗河的晚风
SV|萨尔瓦多靛蓝织物的色彩
GQ|赤道几内亚海岸的暖风
ER|阿斯马拉街巷的晨光
EE|爱沙尼亚合唱的和声
SZ|斯威士兰编织的纹彩
ET|埃塞俄比亚咖啡仪式的暖香
FJ|斐济布拉问候的热情
FI|芬兰桑拿后的舒畅
FR|法国街角面包房的暖香
GA|加蓬森林的绿意
GM|冈比亚科拉琴的清音
GE|格鲁吉亚复调歌声的和鸣
DE|德国冬日集市的灯火
GH|加纳肯特布的锦色
GR|爱琴海的蔚蓝
GD|格林纳达肉豆蔻的香气
GT|危地马拉织锦的色彩
GN|几内亚巴拉丰的清音
GW|几内亚比绍群岛的海风
GY|圭亚那凯厄图尔瀑布的水光
HT|海地绘画的明亮色彩
HN|洪都拉斯科潘古城的晨光
HU|布达佩斯多瑙河的晚风
IS|冰岛极光的绚丽
IN|印度排灯节的灯火
ID|印度尼西亚蜡染的锦色
IR|波斯诗歌里的花园
IQ|两河流域的椰枣香
IE|爱尔兰竖琴的清音
IL|橄榄山的晨光
IT|意大利广场的琴声
JM|牙买加雷鬼的节拍
JP|日本樱花季的春风
JO|佩特拉的玫瑰色晨光
KZ|哈萨克冬不拉的旋律
KE|肯尼亚高原的晨曦
KI|基里巴斯海上的朝阳
KP|朝鲜半岛阿里郎的悠扬
KR|韩国韩屋檐下的暖阳
KW|科威特海湾的晚风
KG|吉尔吉斯毡毯的锦色
LA|琅勃拉邦的晨光
LV|拉脱维亚歌会的和声
LB|黎巴嫩雪松的清香
LS|莱索托山间的晴光
LR|利比里亚海岸的朝阳
LY|利比亚绿洲的清风
LI|列支敦士登山谷的绿意
LT|立陶宛琥珀的暖光
LU|卢森堡古堡的晨曦
MG|马达加斯加猴面包树下的晚霞
MW|马拉维湖畔的清风
MY|马来西亚峇迪的锦色
MV|马尔代夫海面的星光
ML|马里科拉琴的弦音
MT|马耳他石巷的暖阳
MH|马绍尔群岛的海风
MR|毛里塔尼亚沙漠茶的暖意
MU|毛里求斯塞卡舞的节拍
MX|墨西哥街头乐队的欢歌
FM|密克罗尼西亚星航传统的星光
MD|摩尔多瓦葡萄园的秋光
MC|摩纳哥港湾的波光
MN|蒙古长调的悠扬
ME|黑山海湾的晨光
MA|摩洛哥薄荷茶的清香
MZ|莫桑比克木琴的清音
MM|缅甸蒲甘的晨曦
NA|纳米布沙海的霞光
NR|瑙鲁海岛的暖风
NP|尼泊尔喜马拉雅的晨光
NL|荷兰郁金香的春色
NZ|新西兰毛利问候的暖意
NI|尼加拉瓜湖畔的晚风
NE|尼日尔河的夕照
NG|尼日利亚阿迪雷布的靛蓝
MK|奥赫里德湖的清波
NO|挪威峡湾的晨光
OM|阿曼乳香的悠远
PK|巴基斯坦彩绘车艺的明艳
PW|帕劳碧海的澄澈
PS|巴勒斯坦刺绣的锦色
PA|巴拿马莫拉织艺的色彩
PG|巴布亚新几内亚庆典的歌声
PY|巴拉圭竖琴的清音
PE|秘鲁安第斯山间的笛声
PH|菲律宾节庆彩灯的暖光
PL|波兰肖邦琴曲的诗意
PT|葡萄牙蓝白瓷砖的光彩
QA|卡塔尔海湾的晨风
RO|罗马尼亚彩绘蛋的春色
RU|俄罗斯白桦林的清风
RW|卢旺达千丘的绿意
KN|圣基茨和尼维斯海岛的阳光
LC|圣卢西亚爵士的旋律
VC|圣文森特和格林纳丁斯的海风
WS|萨摩亚歌舞的欢欣
SM|圣马力诺山城的晴光
ST|圣多美和普林西比可可的香气
SA|阿拉伯咖啡的暖香
SN|塞内加尔特兰加待客的暖意
RS|塞尔维亚科洛舞的欢快
SC|塞舌尔海岸的晨光
SL|塞拉利昂海湾的晚霞
SG|新加坡兰花的芬芳
SK|斯洛伐克山村木屋的暖意
SI|斯洛文尼亚布莱德湖的晨光
SB|所罗门群岛排箫的清音
SO|索马里诗歌的韵律
ZA|南非彩虹般的歌声
SS|南苏丹尼罗河畔的晨曦
ES|西班牙吉他的弦音
LK|斯里兰卡锡兰茶的清香
SD|苏丹努比亚古迹的晨光
SR|苏里南多彩节庆的欢声
SE|瑞典咖啡时光的闲适
CH|瑞士阿尔卑斯的晴雪
SY|大马士革茉莉的花香
TJ|塔吉克帕米尔的晨曦
TZ|坦桑尼亚廷加廷加画的色彩
TH|泰国水灯节的微光
TL|东帝汶泰斯织物的锦色
TG|多哥织布的彩纹
TO|汤加合唱的和声
TT|特立尼达和多巴哥钢鼓的清音
TN|突尼斯蓝白小镇的海风
TR|土耳其红茶的暖意
TM|土库曼地毯的锦色
TV|图瓦卢海边的歌声
UG|乌干达湖畔的晨光
UA|乌克兰刺绣衫的锦色
AE|阿联酋椰枣与咖啡的暖香
GB|英伦午后红茶的暖意
US|新奥尔良爵士的自在
UY|乌拉圭马黛茶的清香
UZ|撒马尔罕蓝色穹顶的流光
VU|瓦努阿图沙画的纹彩
VA|梵蒂冈长廊的艺术光影
VE|委内瑞拉霍罗波的旋律
VN|越南会安灯笼的暖光
YE|也门摩卡咖啡的醇香
ZM|赞比西河瀑布的虹光
ZW|津巴布韦拇指琴的清音
`.trim()

export const countryMessages = Object.fromEntries(countryMotifs.split('\n').map((row) => {
	const [code, motif] = row.split('|')
	return [code!, `借${motif}送上祝福，愿你心有所爱，行有所获，日日平安。`]
}))

export interface VisitorGreeting {
	location: string
	message: string
	located: boolean
}

// Edge city names may be romanized. Translate common names without a network request;
// retain the supplied spelling for other cities instead of guessing.
const cityNames: Record<string, string> = Object.fromEntries(`
beijing|北京
tianjin|天津
shijiazhuang|石家庄
taiyuan|太原
hohhot|呼和浩特
shenyang|沈阳
changchun|长春
harbin|哈尔滨
shanghai|上海
nanjing|南京
hangzhou|杭州
hefei|合肥
fuzhou|福州
nanchang|南昌
jinan|济南
zhengzhou|郑州
wuhan|武汉
changsha|长沙
guangzhou|广州
nanning|南宁
haikou|海口
chongqing|重庆
chengdu|成都
guiyang|贵阳
kunming|昆明
lhasa|拉萨
xian|西安
lanzhou|兰州
xining|西宁
yinchuan|银川
urumqi|乌鲁木齐
taipei|台北
hongkong|香港
macau|澳门
macao|澳门
luohe|漯河
luoyang|洛阳
kaifeng|开封
shenzhen|深圳
dongguan|东莞
foshan|佛山
zhuhai|珠海
xiamen|厦门
quanzhou|泉州
suzhou|苏州
wuxi|无锡
nantong|南通
yangzhou|扬州
ningbo|宁波
wenzhou|温州
jiaxing|嘉兴
shaoxing|绍兴
qingdao|青岛
yantai|烟台
weifang|潍坊
dalian|大连
guilin|桂林
sanya|三亚
mianyang|绵阳
`.trim().split('\n').map(row => row.split('|')))

export function createVisitorGreeting(country: string, region: string, city: string, random = Math.random): VisitorGreeting {
	const domesticRegion = ({ HK: '81', MO: '82', TW: '71' } as Record<string, string>)[country]
	const province = provinces[domesticRegion || region.replace(/^CN-/, '')]
	const domestic = country === 'CN' || !!domesticRegion
	if (domestic) {
		const name = province?.name || '中国'
		city = cityNames[city.toLowerCase().replace(/[\s'-]/g, '')] || city
		return {
			location: [name, city !== name ? city : ''].filter(Boolean).join(' '),
			message: province?.messages[Math.min(4, Math.max(0, Math.floor(random() * 5)))] || '愿山河锦绣伴你前行，心有暖阳，岁岁安康。',
			located: true,
		}
	}
	if (/^[A-Z]{2}$/.test(country) && country !== 'ZZ') {
		const name = new Intl.DisplayNames(['zh-CN'], { type: 'region' }).of(country)
		if (name && name !== country) {
			return {
				location: [name, city].filter(Boolean).join(' '),
				message: countryMessages[country] || `遥寄一份祝福到${name}，愿你三餐有味，四季安然，旅途常有好风景。`,
				located: true,
			}
		}
	}
	return { location: '', message: '无论来自何方，愿这一片月色伴你，心有暖意，所行皆安。', located: false }
}
