/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { TmplAstNode } from '@angular/compiler';
import { TextSpan } from './template_utils';
export interface TemplateSelectionRange {
    textSpan: TextSpan;
    parent?: TemplateSelectionRange;
}
/**
 * Computes the smart selection range (nested ranges used by the editor's
 * "Expand/Shrink Selection" feature) for a position inside parsed template AST nodes.
 */
export declare function getSelectionRangeForTemplate(templateNodes: TmplAstNode[], position: number): TemplateSelectionRange | undefined;
