# Тест на IQ

[English](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/en/calculators/iq-test.md) · [Русский](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/ru/calculators/iq-test.md) · [Español](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/es/calculators/iq-test.md) · [Українська](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uk/calculators/iq-test.md) · [Қазақша](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/kk/calculators/iq-test.md) · [O‘zbekcha](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uz/calculators/iq-test.md)

[← Русский](../CALCULATORS.md)

`iq-test` · [NutriFit](https://nutrifit.health/ru/calculators/iq-test)

21–22 матричных задания, девять вариантов и числовая оценка IQ. Бесплатно, без регистрации — с источниками и объяснением результата.

## Как пройти

1. Решите два учебных задания. Нажатие добавляет элемент в фигуру; повторное нажатие убирает его.
2. Ищите правила по строкам и столбцам. Выбирайте любое число элементов. Можно вернуться к предыдущему ответу.
3. Завершите попытку после обзора ответов. Вместе с числом IQ появятся интервал и количество верных ответов.

Выделите около 30 минут. Жёсткого ограничения времени нет: исходная калибровка тоже проводилась без таймера.

PDF включает результат и все задания: ваши и правильные ответы. По нажатию данные попытки передаются на сервер для формирования файла без сохранения в аккаунте.

Здесь показаны сохранённые ответы и авторские ключи. Это итог попытки, а не запись хода мыслей или истории нажатий. Просмотр правильных ответов помогает учиться. Повторное решение знакомых заданий уже не является независимой оценкой IQ.

## Методика и формула

Используем исходные матрицы, ключи и параметры сложности OMIB (Koch и соавт., 2022). Ответ составляется из 20 элементов и засчитывается только при полном совпадении. Модель 2PL учитывает, какие именно задания решены; EAP оценивает способность по всем ответам вместе. Алгоритм IQ Exact перенесён на TypeScript и адаптирован к девяти авторским наборам. Восемь вариантов содержат 22 задания, один — 21: авторы исключили задание №7 из модели, поэтому оно не оценивается.

```text
P(верного ответа | θ) = 1 / (1 + exp(−a × (θ − b)))
IQ = 100 + 15 × EAP(θ)
95% интервал = IQ ± 1,96 × 15 × SD(θ | ответы)
```

## Ограничения

Калибровка: 2561 абитуриент медицинских вузов Германии, средний возраст около 19 лет, без наблюдения и ограничения времени. Это не репрезентативная норма для населения. Возрастной коррекции нет. Короткий тест оценивает рассуждение по матрицам (Gf), а не все компоненты интеллекта. Перенос расчёта на девять наборов — наша адаптация, не отдельная стандартизация.

Число IQ здесь — ориентировочный индекс относительно исходной выборки OMIB. Он не заменяет полноценное обследование у психолога, не служит диагнозом и не определяет способности или ценность человека.

Тест требует зрительного восприятия фигур. Подписи и клавиатурное управление не заменяют адаптированную методику для незрячих.

## Источники

- [Koch, Spinath, Greiff & Becker (2022): Development and Validation of the Open Matrices Item Bank](https://doi.org/10.3390/jintelligence10030041)
- [OMIB — GPLv3](https://osf.io/4km79/)
- [IQ Exact — MIT, EAP](https://github.com/iqexact/iq-exact-scoring/blob/2cf7f9e7a25d64706ae55ba36a2d865604e5035f/METHOD.md)

OMIB: Koch, Spinath, Greiff и Becker, 2022. Матрицы и ключи — GPLv3; SVG сохранены без изменений. Авторский комплект и преобразованный JSON доступны ниже. Описание расчёта IQ Exact — MIT. Покупка лицензии и оплата результата не нужны; условия открытых лицензий сохранены.

## Как встроить тест

```sh
npm install @nutrifit/widgets@^1.1.0
```

### React

```tsx
'use client';
import { IqTestFrame } from '@nutrifit/widgets';

export function IqTest() {
  return <IqTestFrame locale="ru" theme="auto" />;
}
```

`<CalculatorFrame calculator="iq-test" locale="ru" />` · `<WidgetFrame widget="iq-test" locale="ru" />`

### JavaScript

```html
<div data-nutrifit-widget="iq-test" data-locale="ru" data-theme="auto"></div>
<script src="https://nutrifit.health/widgets/v1/embed.js" defer></script>
```

### iframe

```html
<iframe
  src="https://nutrifit.health/embed/calculators/iq-test?lang=ru&theme=auto"
  title="Тест на IQ" loading="lazy" referrerpolicy="no-referrer"
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
  style="width:100%;height:1000px;border:0"
></iframe>
```

npm-адаптер загружает hosted-тест. Для PDF-разбора этого релиза нужен деплой обновлённых frontend и backend NutriFit.
