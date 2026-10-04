# IQ test

[English](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/en/calculators/iq-test.md) · [Русский](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/ru/calculators/iq-test.md) · [Español](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/es/calculators/iq-test.md) · [Українська](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uk/calculators/iq-test.md) · [Қазақша](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/kk/calculators/iq-test.md) · [O‘zbekcha](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uz/calculators/iq-test.md)

[← English](../CALCULATORS.md)

`iq-test` · [NutriFit](https://nutrifit.health/calculators/iq-test)

21–22 matrix tasks, nine forms and a numerical IQ estimate. Free, without registration, with sources and an explanation.

## How to use

1. Complete two practice tasks. Press an element to add it to the figure; press again to remove it.
2. Find rules across rows and columns. Select any number of elements. You can return to earlier answers.
3. Finish after reviewing your answers. The IQ number comes with an interval and the number of correct answers.

Allow about 30 minutes. There is no hard time limit: the original calibration was also untimed.

The PDF includes your result and every item, with your answers and the correct answers. Downloading sends attempt data to the server to create the file, without saving it to an account.

These are your saved answers and the authors’ keys: a final snapshot, not a record of your thoughts or clicks. Seeing the correct answers helps you learn. Solving familiar items again is no longer an independent IQ estimate.

## Method and formula

We use original OMIB matrices, answer keys and difficulty parameters (Koch et al., 2022). Build an answer from 20 elements; only an exact match earns credit. The 2PL model accounts for which tasks were solved; EAP estimates ability from the full response pattern. The IQ Exact algorithm is implemented in TypeScript and adapted to nine original sets. Eight forms contain 22 tasks and one contains 21: the authors excluded item 7 from the model, so it is not scored.

```text
P(correct | θ) = 1 / (1 + exp(−a × (θ − b)))
IQ = 100 + 15 × EAP(θ)
95% interval = IQ ± 1.96 × 15 × SD(θ | responses)
```

## Limitations

Calibration: 2,561 German medical-school applicants, mean age about 19, unproctored and untimed. This is not a representative population norm. No age adjustment is available. The short test assesses matrix reasoning (Gf), not every component of intelligence. Extending scoring to nine sets is our adaptation, not a separate standardization.

The IQ number is an approximate index relative to the original OMIB sample. It does not replace a full psychological assessment, provide a diagnosis or determine a person's abilities or worth.

This test requires visual perception of figures. Labels and keyboard controls do not replace an assessment adapted for blind users.

## Sources

- [Koch, Spinath, Greiff & Becker (2022): Development and Validation of the Open Matrices Item Bank](https://doi.org/10.3390/jintelligence10030041)
- [OMIB — GPLv3](https://osf.io/4km79/)
- [IQ Exact — MIT, EAP](https://github.com/iqexact/iq-exact-scoring/blob/2cf7f9e7a25d64706ae55ba36a2d865604e5035f/METHOD.md)

OMIB: Koch, Spinath, Greiff and Becker, 2022. Matrices and keys are GPLv3; SVGs are unchanged. Original materials and the converted JSON are available below. The IQ Exact scoring reference is MIT. No licence purchase or result payment is required; open-licence terms are preserved.

## Embed this test

```sh
npm install @nutrifit/widgets@^1.1.0
```

### React

```tsx
'use client';
import { IqTestFrame } from '@nutrifit/widgets';

export function IqTest() {
  return <IqTestFrame locale="en" theme="auto" />;
}
```

`<CalculatorFrame calculator="iq-test" locale="en" />` · `<WidgetFrame widget="iq-test" locale="en" />`

### JavaScript

```html
<div data-nutrifit-widget="iq-test" data-locale="en" data-theme="auto"></div>
<script src="https://nutrifit.health/widgets/v1/embed.js" defer></script>
```

### iframe

```html
<iframe
  src="https://nutrifit.health/embed/calculators/iq-test?lang=en&theme=auto"
  title="IQ test" loading="lazy" referrerpolicy="no-referrer"
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
  style="width:100%;height:1000px;border:0"
></iframe>
```

The npm adapter loads the hosted test. Deploy the updated NutriFit frontend and backend before using this release’s PDF review.
