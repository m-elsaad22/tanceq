# ركن التطور — إدارة المواقع حسب الدولة

لوحة مركزية لإدارة كل تثبيتات ووردبريس الخاصة بـ **ركن التطور** على
[rukn-eltatawer.com](https://www.rukn-eltatawer.com/) — تثبيت لكل دولة — مع
التنقل السريع بين لوحات التحكم.

## الدول المضمّنة

| الدولة | الرابط |
| --- | --- |
| الإمارات | https://www.rukn-eltatawer.com/ |
| قطر | https://www.rukn-eltatawer.com/qa |
| السعودية | https://www.rukn-eltatawer.com/sa |
| عُمان | https://www.rukn-eltatawer.com/om |
| البحرين | https://www.rukn-eltatawer.com/bh |
| الكويت | https://www.rukn-eltatawer.com/kw |
| مصر | https://www.rukn-eltatawer.com/eg |
| العراق | https://www.rukn-eltatawer.com/iq |
| لبنان | https://www.rukn-eltatawer.com/lb |
| الأردن | https://www.rukn-eltatawer.com/jo |
| سوريا | https://www.rukn-eltatawer.com/sy |

## ماذا تفعل؟

- فتح لوحة تحكم ووردبريس لأي دولة بضغطة واحدة
- التبديل السريع بين الدول من أعلى الصفحة
- اختصارات لأقسام الإدارة (مقالات، صفحات، إضافات، تحديثات…)
- فحص حالة كل موقع
- إضافة دول جديدة عند الحاجة

## التشغيل

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000)

## ملاحظات

- البيانات تُحفظ محلياً في `data/sites.json`
- حذف دولة من اللوحة لا يحذف موقع ووردبريس نفسه
- مسار الإدارة الافتراضي لكل دولة هو `/wp-admin` تحت رابط الدولة
