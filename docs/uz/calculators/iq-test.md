# IQ testi

[English](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/en/calculators/iq-test.md) · [Русский](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/ru/calculators/iq-test.md) · [Español](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/es/calculators/iq-test.md) · [Українська](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uk/calculators/iq-test.md) · [Қазақша](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/kk/calculators/iq-test.md) · [O‘zbekcha](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uz/calculators/iq-test.md)

[← O‘zbekcha](../CALCULATORS.md)

`iq-test` · [NutriFit](https://nutrifit.health/uz/calculators/iq-test)

21–22 matritsali topshiriq, to‘qqiz variant va IQning sonli bahosi. Bepul, ro‘yxatdan o‘tishsiz, manbalar va tushuntirish bilan.

## Qanday o‘tiladi

1. Ikkita mashqni bajaring. Elementni bosish uni shaklga qo‘shadi; yana bosish olib tashlaydi.
2. Satr va ustunlardagi qoidalarni izlang. Istalgancha element tanlang. Oldingi javoblarga qaytish mumkin.
3. Javoblarni ko‘rib chiqib, urinishni yakunlang. IQ soni bilan birga oraliq va to‘g‘ri javoblar soni ko‘rsatiladi.

Taxminan 30 daqiqa ajrating. Qat’iy vaqt chegarasi yo‘q: dastlabki kalibrlash ham vaqt cheklovisiz o‘tkazilgan.

PDF natija va barcha topshiriqlarni, sizning va to‘g‘ri javoblarni o‘z ichiga oladi. Yuklashda urinish ma’lumotlari fayl yaratish uchun serverga yuboriladi, akkauntda saqlanmaydi.

Bu yerda saqlangan javoblar va muallif kalitlari ko‘rsatilgan. Bu fikrlash jarayoni yoki bosish tarixi emas, urinishning yakuniy ko‘rinishi. To‘g‘ri javoblarni ko‘rish o‘rganishga yordam beradi. Tanish topshiriqlarni qayta yechish endi mustaqil IQ bahosi bo‘lmaydi.

## Usul va formula

OMIBning asl matritsalari, javob kalitlari va qiyinlik parametrlaridan foydalanamiz (Koch va hammualliflar, 2022). Javob 20 elementdan tuziladi; faqat to‘liq moslik hisoblanadi. 2PL modeli aynan qaysi topshiriqlar yechilganini hisobga oladi; EAP barcha javoblardan qobiliyatni baholaydi. IQ Exact algoritmi TypeScriptda yozilib, to‘qqizta asl to‘plamga moslashtirildi. Sakkiz variantda 22 topshiriq, bittasida 21: mualliflar 7-topshiriqni modeldan chiqarishgan, shu sababli u baholanmaydi.

```text
P(to‘g‘ri javob | θ) = 1 / (1 + exp(−a × (θ − b)))
IQ = 100 + 15 × EAP(θ)
95% oralig‘i = IQ ± 1,96 × 15 × SD(θ | javoblar)
```

## Cheklovlar

Kalibrlash: Germaniyadagi tibbiyot universitetlariga 2561 abituriyent, o‘rtacha yosh taxminan 19, nazoratsiz va vaqt cheklovisiz. Bu aholi uchun vakillik normasi emas. Yoshga qarab tuzatish yo‘q. Qisqa test intellektning barcha qismlarini emas, matritsali mulohazani (Gf) baholaydi. Hisobni to‘qqiz to‘plamga kengaytirish — bizning moslashtirishimiz, alohida standartlashtirish emas.

Bu yerda IQ soni — OMIBning dastlabki namunasiga nisbatan taxminiy indeks. U psixologning to‘liq baholashini almashtirmaydi, tashxis emas va insonning qobiliyati yoki qadrini belgilamaydi.

Bu test shakllarni ko‘rib idrok etishni talab qiladi. Yorliqlar va klaviatura boshqaruvi ko‘zi ojizlar uchun moslashtirilgan baholash usulini almashtirmaydi.

## Manbalar

- [Koch, Spinath, Greiff & Becker (2022): Development and Validation of the Open Matrices Item Bank](https://doi.org/10.3390/jintelligence10030041)
- [OMIB — GPLv3](https://osf.io/4km79/)
- [IQ Exact — MIT, EAP](https://github.com/iqexact/iq-exact-scoring/blob/2cf7f9e7a25d64706ae55ba36a2d865604e5035f/METHOD.md)

OMIB: Koch, Spinath, Greiff va Becker, 2022. Matritsalar va kalitlar GPLv3; SVG o‘zgartirilmagan. Asl materiallar va o‘girilgan JSON quyida mavjud. IQ Exact hisoblash namunasi MIT litsenziyasida. Litsenziya sotib olish yoki natija uchun to‘lash kerak emas; ochiq litsenziya shartlari saqlangan.

## Testni joylashtirish

```sh
npm install @nutrifit/widgets@^1.1.0
```

### React

```tsx
'use client';
import { IqTestFrame } from '@nutrifit/widgets';

export function IqTest() {
  return <IqTestFrame locale="uz" theme="auto" />;
}
```

`<CalculatorFrame calculator="iq-test" locale="uz" />` · `<WidgetFrame widget="iq-test" locale="uz" />`

### JavaScript

```html
<div data-nutrifit-widget="iq-test" data-locale="uz" data-theme="auto"></div>
<script src="https://nutrifit.health/widgets/v1/embed.js" defer></script>
```

### iframe

```html
<iframe
  src="https://nutrifit.health/embed/calculators/iq-test?lang=uz&theme=auto"
  title="IQ testi" loading="lazy" referrerpolicy="no-referrer"
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
  style="width:100%;height:1000px;border:0"
></iframe>
```

npm adapteri hosted testni yuklaydi. Ushbu versiyadagi PDF tahlili uchun yangilangan NutriFit frontend va backend joylashtirilishi kerak.
