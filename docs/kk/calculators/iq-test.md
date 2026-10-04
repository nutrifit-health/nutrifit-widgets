# IQ тесті

[English](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/en/calculators/iq-test.md) · [Русский](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/ru/calculators/iq-test.md) · [Español](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/es/calculators/iq-test.md) · [Українська](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uk/calculators/iq-test.md) · [Қазақша](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/kk/calculators/iq-test.md) · [O‘zbekcha](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uz/calculators/iq-test.md)

[← Қазақша](../CALCULATORS.md)

`iq-test` · [NutriFit](https://nutrifit.health/kk/calculators/iq-test)

21–22 матрицалық тапсырма, тоғыз нұсқа және IQ сандық бағасы. Тегін, тіркелусіз, дереккөздер мен түсіндірмесі бар.

## Қалай өтуге болады

1. Екі жаттығуды орындаңыз. Элементті басу оны пішінге қосады; қайта басу алып тастайды.
2. Жолдар мен бағандардағы ережелерді іздеңіз. Қажет элементтерді таңдаңыз. Бұрынғы жауаптарға оралуға болады.
3. Жауаптарды шолып, әрекетті аяқтаңыз. IQ санымен бірге аралық және дұрыс жауап саны көрсетіледі.

Шамамен 30 минут бөліңіз. Қатаң уақыт шектеуі жоқ: бастапқы калибрлеу де уақыт шектеусіз жүргізілген.

PDF нәтиже мен барлық тапсырманы, сіздің және дұрыс жауаптарды қамтиды. Жүктеу кезінде әрекет деректері файл жасау үшін серверге жіберіледі, аккаунтта сақталмайды.

Мұнда сақталған жауаптар мен авторлық кілттер көрсетілген. Бұл ойлау барысы немесе басу тарихы емес, әрекеттің қорытындысы. Дұрыс жауаптарды көру үйренуге көмектеседі. Таныс тапсырмаларды қайта шешу тәуелсіз IQ бағасы болмайды.

## Әдіс пен формула

OMIB бастапқы матрицаларын, жауап кілттерін және қиындық параметрлерін қолданамыз (Koch және әріптестері, 2022). Жауап 20 элементтен құралады; тек толық сәйкестік есептеледі. 2PL моделі нақты қай тапсырмалар шешілгенін ескереді; EAP барлық жауаптардан қабілетті бағалайды. IQ Exact алгоритмі TypeScript тілінде іске асырылып, тоғыз авторлық жинаққа бейімделді. Сегіз нұсқада 22 тапсырма, біреуінде 21: авторлар 7-тапсырманы модельден шығарған, сондықтан ол бағаланбайды.

```text
P(дұрыс жауап | θ) = 1 / (1 + exp(−a × (θ − b)))
IQ = 100 + 15 × EAP(θ)
95% аралық = IQ ± 1,96 × 15 × SD(θ | жауаптар)
```

## Шектеулер

Калибрлеу: Германиядағы медициналық университеттерге түскісі келген 2561 адам, орташа жасы шамамен 19, бақылаусыз және уақыт шектеусіз. Бұл халықтың репрезентативті нормасы емес. Жасқа қарай түзету жоқ. Қысқа тест интеллектінің барлық бөлігін емес, матрицалық пайымдауды (Gf) бағалайды. Есептеуді тоғыз жинаққа кеңейту — біздің бейімдеуіміз, жеке стандарттау емес.

Мұндағы IQ саны — OMIB бастапқы таңдамасына қатысты болжамды индекс. Ол психологтың толық бағалауын алмастырмайды, диагноз емес және адамның қабілеті не құндылығын анықтамайды.

Бұл тест пішіндерді көру арқылы қабылдауды талап етеді. Белгілер мен пернетақтамен басқару зағип адамдарға бейімделген әдістемені алмастырмайды.

## Дереккөздер

- [Koch, Spinath, Greiff & Becker (2022): Development and Validation of the Open Matrices Item Bank](https://doi.org/10.3390/jintelligence10030041)
- [OMIB — GPLv3](https://osf.io/4km79/)
- [IQ Exact — MIT, EAP](https://github.com/iqexact/iq-exact-scoring/blob/2cf7f9e7a25d64706ae55ba36a2d865604e5035f/METHOD.md)

OMIB: Koch, Spinath, Greiff және Becker, 2022. Матрицалар мен кілттер — GPLv3; SVG өзгертілмеген. Авторлық материалдар мен түрлендірілген JSON төменде қолжетімді. IQ Exact есептеу референсі — MIT. Лицензия сатып алу және нәтиже үшін төлеу қажет емес; ашық лицензия шарттары сақталған.

## Тестті ендіру

```sh
npm install @nutrifit/widgets@^1.1.0
```

### React

```tsx
'use client';
import { IqTestFrame } from '@nutrifit/widgets';

export function IqTest() {
  return <IqTestFrame locale="kk" theme="auto" />;
}
```

`<CalculatorFrame calculator="iq-test" locale="kk" />` · `<WidgetFrame widget="iq-test" locale="kk" />`

### JavaScript

```html
<div data-nutrifit-widget="iq-test" data-locale="kk" data-theme="auto"></div>
<script src="https://nutrifit.health/widgets/v1/embed.js" defer></script>
```

### iframe

```html
<iframe
  src="https://nutrifit.health/embed/calculators/iq-test?lang=kk&theme=auto"
  title="IQ тесті" loading="lazy" referrerpolicy="no-referrer"
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
  style="width:100%;height:1000px;border:0"
></iframe>
```

npm адаптері hosted тестін жүктейді. Бұл шығарылымның PDF талдауы үшін жаңартылған NutriFit frontend пен backend орналастырылуы керек.
