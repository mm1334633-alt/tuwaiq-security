// ✏️ كل أرقام ونصوص الفيديو هنا — الأرقام الحالية افتراضية ويجب استبدالها بالأرقام المعتمدة قبل النشر.
// المجاميع والنسب تُحسب تلقائيًا من أرقام المدن.
const DATA = {
  company:'شركة المياه الوطنية', dept:'إدارة الأمن الصناعي', sector:'بالقطاع الغربي', year:'2026',
  cities:{
    jed:{ name:'جدة',         unit:'وحدة أعمال جدة',          ic:'anchor',       sites:300, patrols:38200, cams:6400, permits:185000, guards:640 },
    mak:{ name:'مكة المكرمة', unit:'وحدة أعمال مكة المكرمة',   ic:'mosque',       sites:180, patrols:29500, cams:4100, permits:140000, guards:520 },
    tai:{ name:'الطائف',      unit:'وحدة أعمال الطائف',        ic:'flower-tulip', sites:120, patrols:14300, cams:1900, permits:55000,  guards:240 },
  },
  kpi:{ compliance:98.6, response:[9.6,8.9,8.1,7.4,6.8,6.3,5.9,5.4,5.1,4.7,4.4,4.2], coverage:99.2, closed:96.4, drills:[14,16,18,20,22,24,26,28,30,33,36,45], uptime:99.7 },
  hajj:{ guards:850, tanks:48, cams:4100, patrols:29500, permits:140000 },   // tanks: مواقع الخزانات المحروسة في الحج
  permits:{ approved:371400, seconds:18, monthly:[24,26,27,29,34,46,31,29,31,33,34,36] }, // بالآلاف ومجموعها إجمالي التصاريح
  types:[ // مجموعها يجب أن يساوي إجمالي المواقع
    ['factory','210','محطة تشغيل','treat07'], ['database','165','خزانًا استراتيجيًا','g_walk'], ['warehouse','90','مستودعًا','warehouse'],
    ['headset','75','غرفة تحكم','g_room'], ['traffic-cone','60','موقعًا ميدانيًا','g_patrol'] ],
  index:[58,61,63,68,70,74,77,80,85,88,93,98],
};
