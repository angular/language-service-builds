/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { TmplAstNode } from '@angular/compiler';
import { TextSpan } from './template_utils';
export interface TemplateOutliningSpan {
    textSpan: TextSpan;
    hintSpan: TextSpan;
    bannerText: string;
    autoCollapse: boolean;
    kind: 'region';
}
export declare function getOutliningSpansForTemplate(templateNodes: TmplAstNode[]): TemplateOutliningSpan[];
