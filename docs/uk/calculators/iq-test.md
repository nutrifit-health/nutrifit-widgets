# Тест на IQ

[English](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/en/calculators/iq-test.md) · [Русский](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/ru/calculators/iq-test.md) · [Español](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/es/calculators/iq-test.md) · [Українська](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uk/calculators/iq-test.md) · [Қазақша](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/kk/calculators/iq-test.md) · [O‘zbekcha](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uz/calculators/iq-test.md)

[← Українська](../CALCULATORS.md)

`iq-test` · [NutriFit](https://nutrifit.health/uk/calculators/iq-test)

21–22 матричні завдання, дев’ять варіантів і числова оцінка IQ. Безкоштовно, без реєстрації, із джерелами та поясненням.

## Як пройти

1. Розв’яжіть два навчальні завдання. Натисніть елемент, щоб додати його до фігури; натисніть знову, щоб прибрати.
2. Шукайте правила в рядках і стовпцях. Вибирайте будь-яку кількість елементів. Можна повернутися до попередньої відповіді.
3. Завершіть спробу після огляду відповідей. Поряд із числом IQ будуть інтервал і кількість правильних відповідей.

Виділіть близько 30 хвилин. Жорсткого обмеження часу немає: початкова калібровка теж проводилася без таймера.

PDF містить результат і всі завдання: ваші та правильні відповіді. Після натискання дані спроби передаються на сервер для створення файлу без збереження в акаунті.

Тут показано збережені відповіді й авторські ключі. Це підсумок спроби, а не запис думок або історії натискань. Перегляд правильних відповідей допомагає вчитися. Повторне розв’язання знайомих завдань уже не є незалежною оцінкою IQ.

## Методика й формула

Використовуємо початкові матриці, ключі й параметри складності OMIB (Koch та співавтори, 2022). Відповідь складається з 20 елементів і зараховується лише за повного збігу. Модель 2PL враховує, які саме завдання розв’язано; EAP оцінює здатність за всіма відповідями разом. Алгоритм IQ Exact перенесено на TypeScript та адаптовано до дев’яти авторських наборів. Вісім варіантів містять 22 завдання, один — 21: автори виключили завдання №7 з моделі, тому воно не оцінюється.

```text
P(правильної відповіді | θ) = 1 / (1 + exp(−a × (θ − b)))
IQ = 100 + 15 × EAP(θ)
95% інтервал = IQ ± 1,96 × 15 × SD(θ | відповіді)
```

## Обмеження

Калібровка: 2561 вступник до медичних вишів Німеччини, середній вік близько 19 років, без спостереження й обмеження часу. Це не репрезентативна норма для населення. Вікової корекції немає. Короткий тест оцінює міркування за матрицями (Gf), а не всі компоненти інтелекту. Перенесення розрахунку на дев’ять наборів — наша адаптація, не окрема стандартизація.

Число IQ тут — орієнтовний індекс відносно початкової вибірки OMIB. Він не замінює повного обстеження у психолога, не є діагнозом і не визначає здібності чи цінність людини.

Тест потребує зорового сприйняття фігур. Підписи й керування клавіатурою не замінюють методику, адаптовану для незрячих.

## Джерела

- [Koch, Spinath, Greiff & Becker (2022): Development and Validation of the Open Matrices Item Bank](https://doi.org/10.3390/jintelligence10030041)
- [OMIB — GPLv3](https://osf.io/4km79/)
- [IQ Exact — MIT, EAP](https://github.com/iqexact/iq-exact-scoring/blob/2cf7f9e7a25d64706ae55ba36a2d865604e5035f/METHOD.md)

OMIB: Koch, Spinath, Greiff і Becker, 2022. Матриці й ключі — GPLv3; SVG збережено без змін. Авторський комплект і перетворений JSON доступні нижче. Опис розрахунку IQ Exact — MIT. Купувати ліцензію чи платити за результат не потрібно; умови відкритих ліцензій збережено.

## Як вбудувати тест

```sh
npm install @nutrifit/widgets@^1.1.0
```

### React

```tsx
'use client';
import { IqTestFrame } from '@nutrifit/widgets';

export function IqTest() {
  return <IqTestFrame locale="uk" theme="auto" />;
}
```

`<CalculatorFrame calculator="iq-test" locale="uk" />` · `<WidgetFrame widget="iq-test" locale="uk" />`

### JavaScript

```html
<div data-nutrifit-widget="iq-test" data-locale="uk" data-theme="auto"></div>
<script src="https://nutrifit.health/widgets/v1/embed.js" defer></script>
```

### iframe

```html
<iframe
  src="https://nutrifit.health/embed/calculators/iq-test?lang=uk&theme=auto"
  title="Тест на IQ" loading="lazy" referrerpolicy="no-referrer"
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
  style="width:100%;height:1000px;border:0"
></iframe>
```

npm-адаптер завантажує hosted-тест. Для PDF-розбору цього релізу потрібен деплой оновлених frontend і backend NutriFit.
