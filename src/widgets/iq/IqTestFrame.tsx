'use client';

import { WidgetFrame } from '../../react/WidgetFrame.js';
import type { IqTestFrameProps } from '../../react/types.js';

/** Встраивает исходные задания OMIB, числовой результат и PDF-разбор. */
export function IqTestFrame(props: IqTestFrameProps) {
  return <WidgetFrame {...props} widget='iq-test' />;
}
