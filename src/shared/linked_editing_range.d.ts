/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { TmplAstNode } from '@angular/compiler';
import { TextSpan } from './template_utils';
export interface TemplateLinkedEditingRanges {
    ranges: TextSpan[];
    wordPattern?: string;
}
/**
 * Gets linked editing ranges for synchronized editing of HTML tag pairs in a parsed template.
 *
 * When the cursor is on an element tag name, returns both the opening and closing
 * tag name spans so they can be edited simultaneously.
 */
export declare function getLinkedEditingRangeForTemplate(templateNodes: TmplAstNode[], position: number): TemplateLinkedEditingRanges | null;
