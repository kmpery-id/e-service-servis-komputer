import{n as z,c as Z,a as ee,D as ae}from"./better-sqlite3-DbeCL8OG.js";var h=null;function xe(E){try{return crypto.getRandomValues(new Uint8Array(E))}catch{}try{return z.randomBytes(E)}catch{}if(!h)throw Error("Neither WebCryptoAPI nor a crypto module is available. Use bcrypt.setRandomFallback to set an alternative");return h(E)}function Ee(E){h=E}function X(E,t){if(E=E||M,typeof E!="number")throw Error("Illegal arguments: "+typeof E+", "+typeof t);E<4?E=4:E>31&&(E=31);var c=[];return c.push("$2b$"),E<10&&c.push("0"),c.push(E.toString()),c.push("$"),c.push(U(xe(O),O)),c.join("")}function H(E,t,c){if(typeof t=="function"&&(c=t,t=void 0),typeof E=="function"&&(c=E,E=void 0),typeof E>"u")E=M;else if(typeof E!="number")throw Error("illegal arguments: "+typeof E);function r(a){u(function(){try{a(null,X(E))}catch(e){a(e)}})}if(c){if(typeof c!="function")throw Error("Illegal callback: "+typeof c);r(c)}else return new Promise(function(a,e){r(function(x,d){if(x){e(x);return}a(d)})})}function Y(E,t){if(typeof t>"u"&&(t=M),typeof t=="number"&&(t=X(t)),typeof E!="string"||typeof t!="string")throw Error("Illegal arguments: "+typeof E+", "+typeof t);return y(E,t)}function V(E,t,c,r){function a(e){typeof E=="string"&&typeof t=="number"?H(t,function(x,d){y(E,d,e,r)}):typeof E=="string"&&typeof t=="string"?y(E,t,e,r):u(e.bind(this,Error("Illegal arguments: "+typeof E+", "+typeof t)))}if(c){if(typeof c!="function")throw Error("Illegal callback: "+typeof c);a(c)}else return new Promise(function(e,x){a(function(d,i){if(d){x(d);return}e(i)})})}function k(E,t){for(var c=E.length^t.length,r=0;r<E.length;++r)c|=E.charCodeAt(r)^t.charCodeAt(r);return c===0}function te(E,t){if(typeof E!="string"||typeof t!="string")throw Error("Illegal arguments: "+typeof E+", "+typeof t);return t.length!==60?!1:k(Y(E,t.substring(0,t.length-31)),t)}function ce(E,t,c,r){function a(e){if(typeof E!="string"||typeof t!="string"){u(e.bind(this,Error("Illegal arguments: "+typeof E+", "+typeof t)));return}if(t.length!==60){u(e.bind(this,null,!1));return}V(E,t.substring(0,29),function(x,d){x?e(x):e(null,k(d,t))},r)}if(c){if(typeof c!="function")throw Error("Illegal callback: "+typeof c);a(c)}else return new Promise(function(e,x){a(function(d,i){if(d){x(d);return}e(i)})})}function re(E){if(typeof E!="string")throw Error("Illegal arguments: "+typeof E);return parseInt(E.split("$")[2],10)}function ie(E){if(typeof E!="string")throw Error("Illegal arguments: "+typeof E);if(E.length!==60)throw Error("Illegal hash length: "+E.length+" != 60");return E.substring(0,29)}function fe(E){if(typeof E!="string")throw Error("Illegal arguments: "+typeof E);return q(E)>72}var u=typeof setImmediate=="function"?setImmediate:typeof scheduler=="object"&&typeof scheduler.postTask=="function"?scheduler.postTask.bind(scheduler):setTimeout;function q(E){for(var t=0,c=0,r=0;r<E.length;++r)c=E.charCodeAt(r),c<128?t+=1:c<2048?t+=2:(c&64512)===55296&&(E.charCodeAt(r+1)&64512)===56320?(++r,t+=4):t+=3;return t}function de(E){for(var t=0,c,r,a=new Array(q(E)),e=0,x=E.length;e<x;++e)c=E.charCodeAt(e),c<128?a[t++]=c:c<2048?(a[t++]=c>>6|192,a[t++]=c&63|128):(c&64512)===55296&&((r=E.charCodeAt(e+1))&64512)===56320?(c=65536+((c&1023)<<10)+(r&1023),++e,a[t++]=c>>18|240,a[t++]=c>>12&63|128,a[t++]=c>>6&63|128,a[t++]=c&63|128):(a[t++]=c>>12|224,a[t++]=c>>6&63|128,a[t++]=c&63|128);return a}var I="./ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),R=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,54,55,56,57,58,59,60,61,62,63,-1,-1,-1,-1,-1,-1,-1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,-1,-1,-1,-1,-1,-1,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,-1,-1,-1,-1,-1];function U(E,t){var c=0,r=[],a,e;if(t<=0||t>E.length)throw Error("Illegal len: "+t);for(;c<t;){if(a=E[c++]&255,r.push(I[a>>2&63]),a=(a&3)<<4,c>=t){r.push(I[a&63]);break}if(e=E[c++]&255,a|=e>>4&15,r.push(I[a&63]),a=(e&15)<<2,c>=t){r.push(I[a&63]);break}e=E[c++]&255,a|=e>>6&3,r.push(I[a&63]),r.push(I[e&63])}return r.join("")}function Q(E,t){var c=0,r=E.length,a=0,e=[],x,d,i,T,f,s;if(t<=0)throw Error("Illegal len: "+t);for(;c<r-1&&a<t&&(s=E.charCodeAt(c++),x=s<R.length?R[s]:-1,s=E.charCodeAt(c++),d=s<R.length?R[s]:-1,!(x==-1||d==-1||(f=x<<2>>>0,f|=(d&48)>>4,e.push(String.fromCharCode(f)),++a>=t||c>=r)||(s=E.charCodeAt(c++),i=s<R.length?R[s]:-1,i==-1)||(f=(d&15)<<4>>>0,f|=(i&60)>>2,e.push(String.fromCharCode(f)),++a>=t||c>=r)));)s=E.charCodeAt(c++),T=s<R.length?R[s]:-1,f=(i&3)<<6>>>0,f|=T,e.push(String.fromCharCode(f)),++a;var o=[];for(c=0;c<a;c++)o.push(e[c].charCodeAt(0));return o}var O=16,M=10,Te=16,se=100,G=[608135816,2242054355,320440878,57701188,2752067618,698298832,137296536,3964562569,1160258022,953160567,3193202383,887688300,3232508343,3380367581,1065670069,3041331479,2450970073,2306472731],P=[3509652390,2564797868,805139163,3491422135,3101798381,1780907670,3128725573,4046225305,614570311,3012652279,134345442,2240740374,1667834072,1901547113,2757295779,4103290238,227898511,1921955416,1904987480,2182433518,2069144605,3260701109,2620446009,720527379,3318853667,677414384,3393288472,3101374703,2390351024,1614419982,1822297739,2954791486,3608508353,3174124327,2024746970,1432378464,3864339955,2857741204,1464375394,1676153920,1439316330,715854006,3033291828,289532110,2706671279,2087905683,3018724369,1668267050,732546397,1947742710,3462151702,2609353502,2950085171,1814351708,2050118529,680887927,999245976,1800124847,3300911131,1713906067,1641548236,4213287313,1216130144,1575780402,4018429277,3917837745,3693486850,3949271944,596196993,3549867205,258830323,2213823033,772490370,2760122372,1774776394,2652871518,566650946,4142492826,1728879713,2882767088,1783734482,3629395816,2517608232,2874225571,1861159788,326777828,3124490320,2130389656,2716951837,967770486,1724537150,2185432712,2364442137,1164943284,2105845187,998989502,3765401048,2244026483,1075463327,1455516326,1322494562,910128902,469688178,1117454909,936433444,3490320968,3675253459,1240580251,122909385,2157517691,634681816,4142456567,3825094682,3061402683,2540495037,79693498,3249098678,1084186820,1583128258,426386531,1761308591,1047286709,322548459,995290223,1845252383,2603652396,3431023940,2942221577,3202600964,3727903485,1712269319,422464435,3234572375,1170764815,3523960633,3117677531,1434042557,442511882,3600875718,1076654713,1738483198,4213154764,2393238008,3677496056,1014306527,4251020053,793779912,2902807211,842905082,4246964064,1395751752,1040244610,2656851899,3396308128,445077038,3742853595,3577915638,679411651,2892444358,2354009459,1767581616,3150600392,3791627101,3102740896,284835224,4246832056,1258075500,768725851,2589189241,3069724005,3532540348,1274779536,3789419226,2764799539,1660621633,3471099624,4011903706,913787905,3497959166,737222580,2514213453,2928710040,3937242737,1804850592,3499020752,2949064160,2386320175,2390070455,2415321851,4061277028,2290661394,2416832540,1336762016,1754252060,3520065937,3014181293,791618072,3188594551,3933548030,2332172193,3852520463,3043980520,413987798,3465142937,3030929376,4245938359,2093235073,3534596313,375366246,2157278981,2479649556,555357303,3870105701,2008414854,3344188149,4221384143,3956125452,2067696032,3594591187,2921233993,2428461,544322398,577241275,1471733935,610547355,4027169054,1432588573,1507829418,2025931657,3646575487,545086370,48609733,2200306550,1653985193,298326376,1316178497,3007786442,2064951626,458293330,2589141269,3591329599,3164325604,727753846,2179363840,146436021,1461446943,4069977195,705550613,3059967265,3887724982,4281599278,3313849956,1404054877,2845806497,146425753,1854211946,1266315497,3048417604,3681880366,3289982499,290971e4,1235738493,2632868024,2414719590,3970600049,1771706367,1449415276,3266420449,422970021,1963543593,2690192192,3826793022,1062508698,1531092325,1804592342,2583117782,2714934279,4024971509,1294809318,4028980673,1289560198,2221992742,1669523910,35572830,157838143,1052438473,1016535060,1802137761,1753167236,1386275462,3080475397,2857371447,1040679964,2145300060,2390574316,1461121720,2956646967,4031777805,4028374788,33600511,2920084762,1018524850,629373528,3691585981,3515945977,2091462646,2486323059,586499841,988145025,935516892,3367335476,2599673255,2839830854,265290510,3972581182,2759138881,3795373465,1005194799,847297441,406762289,1314163512,1332590856,1866599683,4127851711,750260880,613907577,1450815602,3165620655,3734664991,3650291728,3012275730,3704569646,1427272223,778793252,1343938022,2676280711,2052605720,1946737175,3164576444,3914038668,3967478842,3682934266,1661551462,3294938066,4011595847,840292616,3712170807,616741398,312560963,711312465,1351876610,322626781,1910503582,271666773,2175563734,1594956187,70604529,3617834859,1007753275,1495573769,4069517037,2549218298,2663038764,504708206,2263041392,3941167025,2249088522,1514023603,1998579484,1312622330,694541497,2582060303,2151582166,1382467621,776784248,2618340202,3323268794,2497899128,2784771155,503983604,4076293799,907881277,423175695,432175456,1378068232,4145222326,3954048622,3938656102,3820766613,2793130115,2977904593,26017576,3274890735,3194772133,1700274565,1756076034,4006520079,3677328699,720338349,1533947780,354530856,688349552,3973924725,1637815568,332179504,3949051286,53804574,2852348879,3044236432,1282449977,3583942155,3416972820,4006381244,1617046695,2628476075,3002303598,1686838959,431878346,2686675385,1700445008,1080580658,1009431731,832498133,3223435511,2605976345,2271191193,2516031870,1648197032,4164389018,2548247927,300782431,375919233,238389289,3353747414,2531188641,2019080857,1475708069,455242339,2609103871,448939670,3451063019,1395535956,2413381860,1841049896,1491858159,885456874,4264095073,4001119347,1565136089,3898914787,1108368660,540939232,1173283510,2745871338,3681308437,4207628240,3343053890,4016749493,1699691293,1103962373,3625875870,2256883143,3830138730,1031889488,3479347698,1535977030,4236805024,3251091107,2132092099,1774941330,1199868427,1452454533,157007616,2904115357,342012276,595725824,1480756522,206960106,497939518,591360097,863170706,2375253569,3596610801,1814182875,2094937945,3421402208,1082520231,3463918190,2785509508,435703966,3908032597,1641649973,2842273706,3305899714,1510255612,2148256476,2655287854,3276092548,4258621189,236887753,3681803219,274041037,1734335097,3815195456,3317970021,1899903192,1026095262,4050517792,356393447,2410691914,3873677099,3682840055,3913112168,2491498743,4132185628,2489919796,1091903735,1979897079,3170134830,3567386728,3557303409,857797738,1136121015,1342202287,507115054,2535736646,337727348,3213592640,1301675037,2528481711,1895095763,1721773893,3216771564,62756741,2142006736,835421444,2531993523,1442658625,3659876326,2882144922,676362277,1392781812,170690266,3921047035,1759253602,3611846912,1745797284,664899054,1329594018,3901205900,3045908486,2062866102,2865634940,3543621612,3464012697,1080764994,553557557,3656615353,3996768171,991055499,499776247,1265440854,648242737,3940784050,980351604,3713745714,1749149687,3396870395,4211799374,3640570775,1161844396,3125318951,1431517754,545492359,4268468663,3499529547,1437099964,2702547544,3433638243,2581715763,2787789398,1060185593,1593081372,2418618748,4260947970,69676912,2159744348,86519011,2512459080,3838209314,1220612927,3339683548,133810670,1090789135,1078426020,1569222167,845107691,3583754449,4072456591,1091646820,628848692,1613405280,3757631651,526609435,236106946,48312990,2942717905,3402727701,1797494240,859738849,992217954,4005476642,2243076622,3870952857,3732016268,765654824,3490871365,2511836413,1685915746,3888969200,1414112111,2273134842,3281911079,4080962846,172450625,2569994100,980381355,4109958455,2819808352,2716589560,2568741196,3681446669,3329971472,1835478071,660984891,3704678404,4045999559,3422617507,3040415634,1762651403,1719377915,3470491036,2693910283,3642056355,3138596744,1364962596,2073328063,1983633131,926494387,3423689081,2150032023,4096667949,1749200295,3328846651,309677260,2016342300,1779581495,3079819751,111262694,1274766160,443224088,298511866,1025883608,3806446537,1145181785,168956806,3641502830,3584813610,1689216846,3666258015,3200248200,1692713982,2646376535,4042768518,1618508792,1610833997,3523052358,4130873264,2001055236,3610705100,2202168115,4028541809,2961195399,1006657119,2006996926,3186142756,1430667929,3210227297,1314452623,4074634658,4101304120,2273951170,1399257539,3367210612,3027628629,1190975929,2062231137,2333990788,2221543033,2438960610,1181637006,548689776,2362791313,3372408396,3104550113,3145860560,296247880,1970579870,3078560182,3769228297,1714227617,3291629107,3898220290,166772364,1251581989,493813264,448347421,195405023,2709975567,677966185,3703036547,1463355134,2715995803,1338867538,1343315457,2802222074,2684532164,233230375,2599980071,2000651841,3277868038,1638401717,4028070440,3237316320,6314154,819756386,300326615,590932579,1405279636,3267499572,3150704214,2428286686,3959192993,3461946742,1862657033,1266418056,963775037,2089974820,2263052895,1917689273,448879540,3550394620,3981727096,150775221,3627908307,1303187396,508620638,2975983352,2726630617,1817252668,1876281319,1457606340,908771278,3720792119,3617206836,2455994898,1729034894,1080033504,976866871,3556439503,2881648439,1522871579,1555064734,1336096578,3548522304,2579274686,3574697629,3205460757,3593280638,3338716283,3079412587,564236357,2993598910,1781952180,1464380207,3163844217,3332601554,1699332808,1393555694,1183702653,3581086237,1288719814,691649499,2847557200,2895455976,3193889540,2717570544,1781354906,1676643554,2592534050,3230253752,1126444790,2770207658,2633158820,2210423226,2615765581,2414155088,3127139286,673620729,2805611233,1269405062,4015350505,3341807571,4149409754,1057255273,2012875353,2162469141,2276492801,2601117357,993977747,3918593370,2654263191,753973209,36408145,2530585658,25011837,3520020182,2088578344,530523599,2918365339,1524020338,1518925132,3760827505,3759777254,1202760957,3985898139,3906192525,674977740,4174734889,2031300136,2019492241,3983892565,4153806404,3822280332,352677332,2297720250,60907813,90501309,3286998549,1016092578,2535922412,2839152426,457141659,509813237,4120667899,652014361,1966332200,2975202805,55981186,2327461051,676427537,3255491064,2882294119,3433927263,1307055953,942726286,933058658,2468411793,3933900994,4215176142,1361170020,2001714738,2830558078,3274259782,1222529897,1679025792,2729314320,3714953764,1770335741,151462246,3013232138,1682292957,1483529935,471910574,1539241949,458788160,3436315007,1807016891,3718408830,978976581,1043663428,3165965781,1927990952,4200891579,2372276910,3208408903,3533431907,1412390302,2931980059,4132332400,1947078029,3881505623,4168226417,2941484381,1077988104,1320477388,886195818,18198404,3786409e3,2509781533,112762804,3463356488,1866414978,891333506,18488651,661792760,1628790961,3885187036,3141171499,876946877,2693282273,1372485963,791857591,2686433993,3759982718,3167212022,3472953795,2716379847,445679433,3561995674,3504004811,3574258232,54117162,3331405415,2381918588,3769707343,4154350007,1140177722,4074052095,668550556,3214352940,367459370,261225585,2610173221,4209349473,3468074219,3265815641,314222801,3066103646,3808782860,282218597,3406013506,3773591054,379116347,1285071038,846784868,2669647154,3771962079,3550491691,2305946142,453669953,1268987020,3317592352,3279303384,3744833421,2610507566,3859509063,266596637,3847019092,517658769,3462560207,3443424879,370717030,4247526661,2224018117,4143653529,4112773975,2788324899,2477274417,1456262402,2901442914,1517677493,1846949527,2295493580,3734397586,2176403920,1280348187,1908823572,3871786941,846861322,1172426758,3287448474,3383383037,1655181056,3139813346,901632758,1897031941,2986607138,3066810236,3447102507,1393639104,373351379,950779232,625454576,3124240540,4148612726,2007998917,544563296,2244738638,2330496472,2058025392,1291430526,424198748,50039436,29584100,3605783033,2429876329,2791104160,1057563949,3255363231,3075367218,3463963227,1469046755,985887462],W=[1332899944,1700884034,1701343084,1684370003,1668446532,1869963892];function v(E,t,c,r){var a,e=E[t],x=E[t+1];return e^=c[0],a=r[e>>>24],a+=r[256|e>>16&255],a^=r[512|e>>8&255],a+=r[768|e&255],x^=a^c[1],a=r[x>>>24],a+=r[256|x>>16&255],a^=r[512|x>>8&255],a+=r[768|x&255],e^=a^c[2],a=r[e>>>24],a+=r[256|e>>16&255],a^=r[512|e>>8&255],a+=r[768|e&255],x^=a^c[3],a=r[x>>>24],a+=r[256|x>>16&255],a^=r[512|x>>8&255],a+=r[768|x&255],e^=a^c[4],a=r[e>>>24],a+=r[256|e>>16&255],a^=r[512|e>>8&255],a+=r[768|e&255],x^=a^c[5],a=r[x>>>24],a+=r[256|x>>16&255],a^=r[512|x>>8&255],a+=r[768|x&255],e^=a^c[6],a=r[e>>>24],a+=r[256|e>>16&255],a^=r[512|e>>8&255],a+=r[768|e&255],x^=a^c[7],a=r[x>>>24],a+=r[256|x>>16&255],a^=r[512|x>>8&255],a+=r[768|x&255],e^=a^c[8],a=r[e>>>24],a+=r[256|e>>16&255],a^=r[512|e>>8&255],a+=r[768|e&255],x^=a^c[9],a=r[x>>>24],a+=r[256|x>>16&255],a^=r[512|x>>8&255],a+=r[768|x&255],e^=a^c[10],a=r[e>>>24],a+=r[256|e>>16&255],a^=r[512|e>>8&255],a+=r[768|e&255],x^=a^c[11],a=r[x>>>24],a+=r[256|x>>16&255],a^=r[512|x>>8&255],a+=r[768|x&255],e^=a^c[12],a=r[e>>>24],a+=r[256|e>>16&255],a^=r[512|e>>8&255],a+=r[768|e&255],x^=a^c[13],a=r[x>>>24],a+=r[256|x>>16&255],a^=r[512|x>>8&255],a+=r[768|x&255],e^=a^c[14],a=r[e>>>24],a+=r[256|e>>16&255],a^=r[512|e>>8&255],a+=r[768|e&255],x^=a^c[15],a=r[x>>>24],a+=r[256|x>>16&255],a^=r[512|x>>8&255],a+=r[768|x&255],e^=a^c[16],E[t]=x^c[Te+1],E[t+1]=e,E}function A(E,t){for(var c=0,r=0;c<4;++c)r=r<<8|E[t]&255,t=(t+1)%E.length;return{key:r,offp:t}}function K(E,t,c){for(var r=0,a=[0,0],e=t.length,x=c.length,d,i=0;i<e;i++)d=A(E,r),r=d.offp,t[i]=t[i]^d.key;for(i=0;i<e;i+=2)a=v(a,0,t,c),t[i]=a[0],t[i+1]=a[1];for(i=0;i<x;i+=2)a=v(a,0,t,c),c[i]=a[0],c[i+1]=a[1]}function ne(E,t,c,r){for(var a=0,e=[0,0],x=c.length,d=r.length,i,T=0;T<x;T++)i=A(t,a),a=i.offp,c[T]=c[T]^i.key;for(a=0,T=0;T<x;T+=2)i=A(E,a),a=i.offp,e[0]^=i.key,i=A(E,a),a=i.offp,e[1]^=i.key,e=v(e,0,c,r),c[T]=e[0],c[T+1]=e[1];for(T=0;T<d;T+=2)i=A(E,a),a=i.offp,e[0]^=i.key,i=A(E,a),a=i.offp,e[1]^=i.key,e=v(e,0,c,r),r[T]=e[0],r[T+1]=e[1]}function B(E,t,c,r,a){var e=W.slice(),x=e.length,d;if(c<4||c>31)if(d=Error("Illegal number of rounds (4-31): "+c),r){u(r.bind(this,d));return}else throw d;if(t.length!==O)if(d=Error("Illegal salt length: "+t.length+" != "+O),r){u(r.bind(this,d));return}else throw d;c=1<<c>>>0;var i,T,f=0,s;typeof Int32Array=="function"?(i=new Int32Array(G),T=new Int32Array(P)):(i=G.slice(),T=P.slice()),ne(t,E,i,T);function o(){if(a&&a(f/c),f<c)for(var b=Date.now();f<c&&(f=f+1,K(E,i,T),K(t,i,T),!(Date.now()-b>se)););else{for(f=0;f<64;f++)for(s=0;s<x>>1;s++)v(e,s<<1,i,T);var n=[];for(f=0;f<x;f++)n.push((e[f]>>24&255)>>>0),n.push((e[f]>>16&255)>>>0),n.push((e[f]>>8&255)>>>0),n.push((e[f]&255)>>>0);if(r){r(null,n);return}else return n}r&&u(o)}if(typeof r<"u")o();else for(var _;;)if(typeof(_=o())<"u")return _||[]}function y(E,t,c,r){var a;if(typeof E!="string"||typeof t!="string")if(a=Error("Invalid string / salt: Not a string"),c){u(c.bind(this,a));return}else throw a;var e,x;if(t.charAt(0)!=="$"||t.charAt(1)!=="2")if(a=Error("Invalid salt version: "+t.substring(0,2)),c){u(c.bind(this,a));return}else throw a;if(t.charAt(2)==="$")e="\0",x=3;else{if(e=t.charAt(2),e!=="a"&&e!=="b"&&e!=="y"||t.charAt(3)!=="$")if(a=Error("Invalid salt revision: "+t.substring(2,4)),c){u(c.bind(this,a));return}else throw a;x=4}if(t.charAt(x+2)>"$")if(a=Error("Missing salt rounds"),c){u(c.bind(this,a));return}else throw a;var d=parseInt(t.substring(x,x+1),10)*10,i=parseInt(t.substring(x+1,x+2),10),T=d+i,f=t.substring(x+3,x+25);E+=e>="a"?"\0":"";var s=de(E),o=Q(f,O);function _(b){var n=[];return n.push("$2"),e>="a"&&n.push(e),n.push("$"),T<10&&n.push("0"),n.push(T.toString()),n.push("$"),n.push(U(o,o.length)),n.push(U(b,W.length*4-1)),n.join("")}if(typeof c>"u")return _(B(s,o,T));B(s,o,T,function(b,n){b?c(b,null):c(null,_(n))},r)}function oe(E,t){return U(E,t)}function Ne(E,t){return Q(E,t)}const Me={setRandomFallback:Ee,genSaltSync:X,genSalt:H,hashSync:Y,hash:V,compareSync:te,compare:ce,getRounds:re,getSalt:ie,truncates:fe,encodeBase64:oe,decodeBase64:Ne},be={name:"Servis Komputer Demo",phone:"+6281200000000",email:"demo@contoh.id",website:"contoh.id",address:"Jl. Contoh No. 1, Makassar"};function m(E){let t=3735928559,c=1103547991;for(let r=0;r<E.length;r++){const a=E.charCodeAt(r);t=Math.imul(t^a,2654435761),c=Math.imul(c^a,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(c^c>>>13,3266489909),c=Math.imul(c^c>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),(c>>>0).toString(16).padStart(8,"0")+(t>>>0).toString(16).padStart(8,"0")}const _e={createHmac:(E,t)=>{let c="";const r={update(a){return c+=String(a),r},digest(){return m(t+"|"+c)+m(c+"|"+t)}};return r},createHash:E=>{let t="";const c={update(r){return t+=String(r),c},digest(){return m(t)+m(t+"#")}};return c},randomUUID:()=>crypto.randomUUID(),randomBytes:E=>globalThis.Buffer.from(crypto.getRandomValues(new Uint8Array(E))),timingSafeEqual:(E,t)=>E.length===t.length&&E.every((c,r)=>c===t[r])};function g(){const E=Z();return E.exec("CREATE TABLE IF NOT EXISTS __demo_files (path TEXT PRIMARY KEY, data BLOB)"),E}function p(E){const t=g().prepare("SELECT data FROM __demo_files WHERE path = ?");t.bind([String(E)]);const c=t.step()?t.get()[0]:null;return t.free(),c}const S={mkdirSync:()=>{},existsSync:E=>String(E).includes("business-profile")||p(E)!==null,writeFileSync:(E,t)=>{const c=typeof t=="string"?new TextEncoder().encode(t):new Uint8Array(t);g().run("INSERT OR REPLACE INTO __demo_files (path, data) VALUES (?, ?)",[String(E),c])},rmSync:E=>{g().run("DELETE FROM __demo_files WHERE path = ?",[String(E)])},unlinkSync:E=>S.rmSync(E),readFileSync:(E,t)=>{if(String(E).includes("business-profile")){const r=JSON.stringify(be);return t?r:new TextEncoder().encode(r)}const c=p(E)??new Uint8Array;return t?new TextDecoder().decode(c):c},createReadStream:E=>p(E)??new Uint8Array,statSync:E=>({size:p(E)?.length??0,isFile:()=>!0})},ue={readFile:async E=>S.readFileSync(E),writeFile:async(E,t)=>S.writeFileSync(E,t)},Le=E=>String(E).replace(/^file:\/\//,""),Re=()=>({}),Ie=()=>"demo",Ae=()=>"/",j={...S,..._e,promises:ue,fileURLToPath:Le,networkInterfaces:Re,hostname:Ie,homedir:Ae};var D,w;function le(){if(w)return D;w=1;function E(a){if(typeof a!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(a))}function t(a,e){for(var x="",d=0,i=-1,T=0,f,s=0;s<=a.length;++s){if(s<a.length)f=a.charCodeAt(s);else{if(f===47)break;f=47}if(f===47){if(!(i===s-1||T===1))if(i!==s-1&&T===2){if(x.length<2||d!==2||x.charCodeAt(x.length-1)!==46||x.charCodeAt(x.length-2)!==46){if(x.length>2){var o=x.lastIndexOf("/");if(o!==x.length-1){o===-1?(x="",d=0):(x=x.slice(0,o),d=x.length-1-x.lastIndexOf("/")),i=s,T=0;continue}}else if(x.length===2||x.length===1){x="",d=0,i=s,T=0;continue}}e&&(x.length>0?x+="/..":x="..",d=2)}else x.length>0?x+="/"+a.slice(i+1,s):x=a.slice(i+1,s),d=s-i-1;i=s,T=0}else f===46&&T!==-1?++T:T=-1}return x}function c(a,e){var x=e.dir||e.root,d=e.base||(e.name||"")+(e.ext||"");return x?x===e.root?x+d:x+a+d:d}var r={resolve:function(){for(var e="",x=!1,d,i=arguments.length-1;i>=-1&&!x;i--){var T;i>=0?T=arguments[i]:(d===void 0&&(d=process.cwd()),T=d),E(T),T.length!==0&&(e=T+"/"+e,x=T.charCodeAt(0)===47)}return e=t(e,!x),x?e.length>0?"/"+e:"/":e.length>0?e:"."},normalize:function(e){if(E(e),e.length===0)return".";var x=e.charCodeAt(0)===47,d=e.charCodeAt(e.length-1)===47;return e=t(e,!x),e.length===0&&!x&&(e="."),e.length>0&&d&&(e+="/"),x?"/"+e:e},isAbsolute:function(e){return E(e),e.length>0&&e.charCodeAt(0)===47},join:function(){if(arguments.length===0)return".";for(var e,x=0;x<arguments.length;++x){var d=arguments[x];E(d),d.length>0&&(e===void 0?e=d:e+="/"+d)}return e===void 0?".":r.normalize(e)},relative:function(e,x){if(E(e),E(x),e===x||(e=r.resolve(e),x=r.resolve(x),e===x))return"";for(var d=1;d<e.length&&e.charCodeAt(d)===47;++d);for(var i=e.length,T=i-d,f=1;f<x.length&&x.charCodeAt(f)===47;++f);for(var s=x.length,o=s-f,_=T<o?T:o,b=-1,n=0;n<=_;++n){if(n===_){if(o>_){if(x.charCodeAt(f+n)===47)return x.slice(f+n+1);if(n===0)return x.slice(f+n)}else T>_&&(e.charCodeAt(d+n)===47?b=n:n===0&&(b=0));break}var F=e.charCodeAt(d+n),$=x.charCodeAt(f+n);if(F!==$)break;F===47&&(b=n)}var l="";for(n=d+b+1;n<=i;++n)(n===i||e.charCodeAt(n)===47)&&(l.length===0?l+="..":l+="/..");return l.length>0?l+x.slice(f+b):(f+=b,x.charCodeAt(f)===47&&++f,x.slice(f))},_makeLong:function(e){return e},dirname:function(e){if(E(e),e.length===0)return".";for(var x=e.charCodeAt(0),d=x===47,i=-1,T=!0,f=e.length-1;f>=1;--f)if(x=e.charCodeAt(f),x===47){if(!T){i=f;break}}else T=!1;return i===-1?d?"/":".":d&&i===1?"//":e.slice(0,i)},basename:function(e,x){if(x!==void 0&&typeof x!="string")throw new TypeError('"ext" argument must be a string');E(e);var d=0,i=-1,T=!0,f;if(x!==void 0&&x.length>0&&x.length<=e.length){if(x.length===e.length&&x===e)return"";var s=x.length-1,o=-1;for(f=e.length-1;f>=0;--f){var _=e.charCodeAt(f);if(_===47){if(!T){d=f+1;break}}else o===-1&&(T=!1,o=f+1),s>=0&&(_===x.charCodeAt(s)?--s===-1&&(i=f):(s=-1,i=o))}return d===i?i=o:i===-1&&(i=e.length),e.slice(d,i)}else{for(f=e.length-1;f>=0;--f)if(e.charCodeAt(f)===47){if(!T){d=f+1;break}}else i===-1&&(T=!1,i=f+1);return i===-1?"":e.slice(d,i)}},extname:function(e){E(e);for(var x=-1,d=0,i=-1,T=!0,f=0,s=e.length-1;s>=0;--s){var o=e.charCodeAt(s);if(o===47){if(!T){d=s+1;break}continue}i===-1&&(T=!1,i=s+1),o===46?x===-1?x=s:f!==1&&(f=1):x!==-1&&(f=-1)}return x===-1||i===-1||f===0||f===1&&x===i-1&&x===d+1?"":e.slice(x,i)},format:function(e){if(e===null||typeof e!="object")throw new TypeError('The "pathObject" argument must be of type Object. Received type '+typeof e);return c("/",e)},parse:function(e){E(e);var x={root:"",dir:"",base:"",ext:"",name:""};if(e.length===0)return x;var d=e.charCodeAt(0),i=d===47,T;i?(x.root="/",T=1):T=0;for(var f=-1,s=0,o=-1,_=!0,b=e.length-1,n=0;b>=T;--b){if(d=e.charCodeAt(b),d===47){if(!_){s=b+1;break}continue}o===-1&&(_=!1,o=b+1),d===46?f===-1?f=b:n!==1&&(n=1):f!==-1&&(n=-1)}return f===-1||o===-1||n===0||n===1&&f===o-1&&f===s+1?o!==-1&&(s===0&&i?x.base=x.name=e.slice(1,o):x.base=x.name=e.slice(s,o)):(s===0&&i?(x.name=e.slice(1,f),x.base=e.slice(1,o)):(x.name=e.slice(s,f),x.base=e.slice(s,o)),x.ext=e.slice(f,o)),s>0?x.dir=e.slice(0,s-1):i&&(x.dir="/"),x},sep:"/",delimiter:":",win32:null,posix:null};return r.posix=r,D=r,D}var Ce=le();const C=ee(Ce);var L={};const J={port:Number(L.PORT||3031),host:L.HOST||"127.0.0.1",databasePath:L.DATABASE_PATH||C.join(process.cwd(),"data","e-service.db"),uploadPath:L.UPLOAD_PATH||C.join(C.dirname(L.DATABASE_PATH||C.join(process.cwd(),"data","e-service.db")),"uploads"),sessionSecret:L.SESSION_SECRET||"development-session-secret-change-me",appBaseUrl:L.APP_BASE_URL||"http://127.0.0.1:5177",cookieSecure:L.COOKIE_SECURE==="true",cookieSameSite:L.COOKIE_SAME_SITE||"lax"};j.mkdirSync(C.dirname(J.databasePath),{recursive:!0});const N=new ae(J.databasePath);N.pragma("journal_mode = WAL");N.pragma("foreign_keys = ON");function Fe(){N.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      username TEXT NOT NULL UNIQUE,
      email TEXT UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('ADMIN_SERVICE', 'TEKNISI')),
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      normalized_phone TEXT NOT NULL,
      address TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_customers_name ON customers(name);
    CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(normalized_phone);

    CREATE TABLE IF NOT EXISTS devices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
      device_type TEXT NOT NULL,
      brand TEXT NOT NULL,
      model TEXT NOT NULL,
      serial_number TEXT,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_devices_customer ON devices(customer_id);
    CREATE INDEX IF NOT EXISTS idx_devices_serial ON devices(serial_number);

    CREATE TABLE IF NOT EXISTS service_counters (
      year INTEGER PRIMARY KEY,
      last_number INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_code TEXT NOT NULL UNIQUE,
      public_token TEXT NOT NULL,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
      device_id INTEGER NOT NULL REFERENCES devices(id) ON DELETE RESTRICT,
      service_type TEXT NOT NULL DEFAULT 'Service Umum',
      technician_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      complaint TEXT NOT NULL,
      condition_received TEXT NOT NULL,
      accessories TEXT,
      status TEXT NOT NULL CHECK (status IN (
        'MASUK', 'DICEK', 'MENUNGGU_REVIEW_ADMIN', 'MENUNGGU_PERSETUJUAN',
        'PROSES', 'MENUNGGU_SPAREPART', 'SELESAI', 'MENUNGGU_DIAMBIL',
        'DIAMBIL', 'DITOLAK_PELANGGAN', 'DIBATALKAN', 'CLAIM_GARANSI'
      )),
      estimated_cost INTEGER NOT NULL DEFAULT 0 CHECK (estimated_cost >= 0),
      estimated_completion TEXT,
      received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      completed_at TEXT,
      picked_up_at TEXT,
      created_by INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_services_code ON services(service_code);
    CREATE INDEX IF NOT EXISTS idx_services_customer ON services(customer_id);
    CREATE INDEX IF NOT EXISTS idx_services_device ON services(device_id);
    CREATE INDEX IF NOT EXISTS idx_services_technician ON services(technician_id);
    CREATE INDEX IF NOT EXISTS idx_services_status ON services(status);
    CREATE INDEX IF NOT EXISTS idx_services_received ON services(received_at);

    CREATE TABLE IF NOT EXISTS diagnoses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      technician_id INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
      diagnosis TEXT NOT NULL,
      damage_found TEXT,
      recommended_action TEXT,
      technician_note TEXT,
      submission_status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (submission_status IN ('DRAFT', 'SUBMITTED', 'REVIEWED')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      submitted_at TEXT,
      reviewed_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_diagnoses_service ON diagnoses(service_id);
    CREATE INDEX IF NOT EXISTS idx_diagnoses_technician ON diagnoses(technician_id);

    CREATE TABLE IF NOT EXISTS service_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      diagnosis_id INTEGER REFERENCES diagnoses(id) ON DELETE SET NULL,
      item_type TEXT NOT NULL CHECK (item_type IN ('COMPONENT', 'SERVICE')),
      item_name TEXT NOT NULL,
      description TEXT,
      qty INTEGER NOT NULL CHECK (qty > 0),
      unit_price INTEGER CHECK (unit_price IS NULL OR unit_price >= 0),
      subtotal INTEGER CHECK (subtotal IS NULL OR subtotal >= 0),
      created_by_role TEXT NOT NULL CHECK (created_by_role IN ('ADMIN_SERVICE', 'TEKNISI')),
      approval_status TEXT NOT NULL DEFAULT 'PENDING' CHECK (approval_status IN ('PENDING', 'APPROVED', 'REJECTED', 'REVISION_REQUESTED')),
      is_locked INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CHECK (
        (item_type = 'COMPONENT' AND unit_price IS NULL AND subtotal IS NULL)
        OR
        (item_type = 'SERVICE' AND unit_price IS NOT NULL AND subtotal IS NOT NULL AND subtotal = qty * unit_price)
      )
    );
    CREATE INDEX IF NOT EXISTS idx_service_items_service ON service_items(service_id);
    CREATE INDEX IF NOT EXISTS idx_service_items_diagnosis ON service_items(diagnosis_id);

    CREATE TABLE IF NOT EXISTS customer_approvals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      approval_code TEXT,
      status TEXT NOT NULL CHECK (status IN ('APPROVED', 'REJECTED', 'REVISION_REQUESTED')),
      note TEXT,
      proposal_snapshot_json TEXT,
      total_service_cost_snapshot INTEGER NOT NULL DEFAULT 0,
      confirmed_by INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
      confirmation_source TEXT NOT NULL DEFAULT 'ADMIN' CHECK (confirmation_source IN ('ADMIN', 'CUSTOMER_TRACKING')),
      confirmed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_approvals_service ON customer_approvals(service_id);

    CREATE TABLE IF NOT EXISTS customer_approval_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      approval_id INTEGER NOT NULL REFERENCES customer_approvals(id) ON DELETE CASCADE,
      service_item_id INTEGER NOT NULL REFERENCES service_items(id) ON DELETE RESTRICT,
      item_type_snapshot TEXT NOT NULL CHECK (item_type_snapshot IN ('COMPONENT', 'SERVICE')),
      item_name_snapshot TEXT NOT NULL,
      qty_snapshot INTEGER NOT NULL,
      description_snapshot TEXT,
      unit_price_snapshot INTEGER,
      subtotal_snapshot INTEGER,
      decision TEXT NOT NULL CHECK (decision IN ('APPROVED', 'REJECTED', 'REVISION_REQUESTED')),
      CHECK (
        (item_type_snapshot = 'COMPONENT' AND unit_price_snapshot IS NULL AND subtotal_snapshot IS NULL)
        OR
        (item_type_snapshot = 'SERVICE' AND unit_price_snapshot IS NOT NULL AND subtotal_snapshot IS NOT NULL)
      )
    );

    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      amount INTEGER NOT NULL CHECK (amount > 0),
      payment_type TEXT NOT NULL CHECK (payment_type IN ('DP', 'PAYMENT', 'FINAL_PAYMENT', 'REFUND')),
      payment_method TEXT NOT NULL CHECK (payment_method IN ('CASH', 'TRANSFER', 'QRIS')),
      note TEXT,
      received_by INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
      paid_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_payments_service ON payments(service_id);
    CREATE INDEX IF NOT EXISTS idx_payments_paid_at ON payments(paid_at);

    CREATE TABLE IF NOT EXISTS service_status_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      status TEXT NOT NULL,
      note TEXT,
      duration_minutes INTEGER CHECK (duration_minutes IS NULL OR duration_minutes > 0),
      changed_by INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_status_history_service ON service_status_history(service_id);

    CREATE TABLE IF NOT EXISTS service_activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      activity_type TEXT NOT NULL CHECK (activity_type IN ('INTAKE', 'WORK_PROGRESS', 'HANDOVER')),
      note TEXT NOT NULL,
      duration_minutes INTEGER CHECK (duration_minutes IS NULL OR duration_minutes > 0),
      created_by INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_service_activities_service ON service_activities(service_id);

    CREATE TABLE IF NOT EXISTS service_activity_photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      activity_id INTEGER NOT NULL REFERENCES service_activities(id) ON DELETE CASCADE,
      stored_name TEXT NOT NULL UNIQUE,
      original_name TEXT,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      public_token TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_service_activity_photos_activity ON service_activity_photos(activity_id);
    CREATE INDEX IF NOT EXISTS idx_service_activity_photos_token ON service_activity_photos(public_token);

    CREATE TABLE IF NOT EXISTS service_reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL UNIQUE REFERENCES services(id) ON DELETE CASCADE,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      resolution TEXT CHECK (resolution IS NULL OR resolution IN ('RESOLVED', 'PARTIAL', 'UNRESOLVED')),
      admin_service TEXT CHECK (admin_service IS NULL OR admin_service IN ('GOOD', 'FAIR', 'POOR')),
      comment TEXT,
      technician_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_service_reviews_created ON service_reviews(created_at);
  `),ye(),ge(),me(),he(),pe(),Ue(),De(),Se(),ve()}function Ge(){return Oe(18)}function Oe(E){const t="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",c=j.randomBytes(E);return Array.from(c,r=>t[r%t.length]).join("")}function ve(){if(!N.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'service_items'").get()?.sql?.includes("'SPAREPART'"))return;const t=N.prepare("SELECT COUNT(*) AS count FROM service_items").get().count,c=N.prepare("SELECT COUNT(*) AS count FROM customer_approval_items").get().count;if(t>0||c>0)throw new Error("Schema service_items lama masih berisi data. Migrasi otomatis dihentikan agar histori approval/item tidak hilang.");N.exec(`
    DROP TABLE IF EXISTS customer_approval_items;
    DROP TABLE IF EXISTS service_items;
    DROP TABLE IF EXISTS customer_approvals;

    CREATE TABLE service_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      diagnosis_id INTEGER REFERENCES diagnoses(id) ON DELETE SET NULL,
      item_type TEXT NOT NULL CHECK (item_type IN ('COMPONENT', 'SERVICE')),
      item_name TEXT NOT NULL,
      description TEXT,
      qty INTEGER NOT NULL CHECK (qty > 0),
      unit_price INTEGER CHECK (unit_price IS NULL OR unit_price >= 0),
      subtotal INTEGER CHECK (subtotal IS NULL OR subtotal >= 0),
      created_by_role TEXT NOT NULL CHECK (created_by_role IN ('ADMIN_SERVICE', 'TEKNISI')),
      approval_status TEXT NOT NULL DEFAULT 'PENDING' CHECK (approval_status IN ('PENDING', 'APPROVED', 'REJECTED', 'REVISION_REQUESTED')),
      is_locked INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CHECK (
        (item_type = 'COMPONENT' AND unit_price IS NULL AND subtotal IS NULL)
        OR
        (item_type = 'SERVICE' AND unit_price IS NOT NULL AND subtotal IS NOT NULL AND subtotal = qty * unit_price)
      )
    );
    CREATE INDEX IF NOT EXISTS idx_service_items_service ON service_items(service_id);
    CREATE INDEX IF NOT EXISTS idx_service_items_diagnosis ON service_items(diagnosis_id);

    CREATE TABLE customer_approvals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      approval_code TEXT,
      status TEXT NOT NULL CHECK (status IN ('APPROVED', 'REJECTED', 'REVISION_REQUESTED')),
      note TEXT,
      total_service_cost_snapshot INTEGER NOT NULL DEFAULT 0,
      confirmed_by INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
      confirmation_source TEXT NOT NULL DEFAULT 'ADMIN' CHECK (confirmation_source IN ('ADMIN', 'CUSTOMER_TRACKING')),
      confirmed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_approvals_service ON customer_approvals(service_id);

    CREATE TABLE customer_approval_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      approval_id INTEGER NOT NULL REFERENCES customer_approvals(id) ON DELETE CASCADE,
      service_item_id INTEGER NOT NULL REFERENCES service_items(id) ON DELETE RESTRICT,
      item_type_snapshot TEXT NOT NULL CHECK (item_type_snapshot IN ('COMPONENT', 'SERVICE')),
      item_name_snapshot TEXT NOT NULL,
      qty_snapshot INTEGER NOT NULL,
      description_snapshot TEXT,
      unit_price_snapshot INTEGER,
      subtotal_snapshot INTEGER,
      decision TEXT NOT NULL CHECK (decision IN ('APPROVED', 'REJECTED', 'REVISION_REQUESTED')),
      CHECK (
        (item_type_snapshot = 'COMPONENT' AND unit_price_snapshot IS NULL AND subtotal_snapshot IS NULL)
        OR
        (item_type_snapshot = 'SERVICE' AND unit_price_snapshot IS NOT NULL AND subtotal_snapshot IS NOT NULL)
      )
    );
  `)}function me(){N.prepare("PRAGMA table_info(services)").all().some(t=>t.name==="service_type")||N.prepare("ALTER TABLE services ADD COLUMN service_type TEXT NOT NULL DEFAULT 'Service Umum'").run()}function pe(){N.prepare("PRAGMA table_info(services)").all().some(t=>t.name==="estimated_cost")||N.prepare("ALTER TABLE services ADD COLUMN estimated_cost INTEGER NOT NULL DEFAULT 0 CHECK (estimated_cost >= 0)").run()}function Ue(){N.prepare("PRAGMA table_info(service_activities)").all().some(t=>t.name==="duration_minutes")||N.prepare("ALTER TABLE service_activities ADD COLUMN duration_minutes INTEGER CHECK (duration_minutes IS NULL OR duration_minutes > 0)").run()}function Se(){const E=N.prepare("PRAGMA table_info(service_reviews)").all();E.some(t=>t.name==="resolution")||N.prepare("ALTER TABLE service_reviews ADD COLUMN resolution TEXT CHECK (resolution IS NULL OR resolution IN ('RESOLVED', 'PARTIAL', 'UNRESOLVED'))").run(),E.some(t=>t.name==="admin_service")||N.prepare("ALTER TABLE service_reviews ADD COLUMN admin_service TEXT CHECK (admin_service IS NULL OR admin_service IN ('GOOD', 'FAIR', 'POOR'))").run()}function De(){N.prepare("PRAGMA table_info(service_status_history)").all().some(t=>t.name==="duration_minutes")||N.prepare("ALTER TABLE service_status_history ADD COLUMN duration_minutes INTEGER CHECK (duration_minutes IS NULL OR duration_minutes > 0)").run()}function he(){N.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'services'").get()?.sql?.includes("'CLAIM_GARANSI'")||N.exec(`
    PRAGMA foreign_keys = OFF;
    CREATE TABLE services_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_code TEXT NOT NULL UNIQUE,
      public_token TEXT NOT NULL,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
      device_id INTEGER NOT NULL REFERENCES devices(id) ON DELETE RESTRICT,
      service_type TEXT NOT NULL DEFAULT 'Service Umum',
      technician_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      complaint TEXT NOT NULL,
      condition_received TEXT NOT NULL,
      accessories TEXT,
      status TEXT NOT NULL CHECK (status IN (
        'MASUK', 'DICEK', 'MENUNGGU_REVIEW_ADMIN', 'MENUNGGU_PERSETUJUAN',
        'PROSES', 'MENUNGGU_SPAREPART', 'SELESAI', 'MENUNGGU_DIAMBIL',
        'DIAMBIL', 'DITOLAK_PELANGGAN', 'DIBATALKAN', 'CLAIM_GARANSI'
      )),
      estimated_cost INTEGER NOT NULL DEFAULT 0 CHECK (estimated_cost >= 0),
      estimated_completion TEXT,
      received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      completed_at TEXT,
      picked_up_at TEXT,
      created_by INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    INSERT INTO services_new (
      id, service_code, public_token, customer_id, device_id, service_type, technician_id,
      complaint, condition_received, accessories, status, estimated_completion, received_at,
      completed_at, picked_up_at, created_by, created_at, updated_at
    )
    SELECT
      id, service_code, public_token, customer_id, device_id, COALESCE(service_type, 'Service Umum'), technician_id,
      complaint, condition_received, accessories, status, estimated_completion, received_at,
      completed_at, picked_up_at, created_by, created_at, updated_at
    FROM services;
    DROP TABLE services;
    ALTER TABLE services_new RENAME TO services;
    CREATE INDEX IF NOT EXISTS idx_services_code ON services(service_code);
    CREATE INDEX IF NOT EXISTS idx_services_customer ON services(customer_id);
    CREATE INDEX IF NOT EXISTS idx_services_device ON services(device_id);
    CREATE INDEX IF NOT EXISTS idx_services_technician ON services(technician_id);
    CREATE INDEX IF NOT EXISTS idx_services_status ON services(status);
    CREATE INDEX IF NOT EXISTS idx_services_received ON services(received_at);
    PRAGMA foreign_keys = ON;
  `)}function ye(){N.prepare("PRAGMA table_info(customer_approvals)").all().some(t=>t.name==="proposal_snapshot_json")||N.prepare("ALTER TABLE customer_approvals ADD COLUMN proposal_snapshot_json TEXT").run()}function ge(){N.prepare("PRAGMA table_info(customer_approvals)").all().some(t=>t.name==="confirmation_source")||N.prepare("ALTER TABLE customer_approvals ADD COLUMN confirmation_source TEXT NOT NULL DEFAULT 'ADMIN' CHECK (confirmation_source IN ('ADMIN', 'CUSTOMER_TRACKING'))").run()}export{Me as b,N as d,J as e,j as f,Ge as g,Fe as m,C as p};
