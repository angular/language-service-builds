/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { AST, TmplAstNode } from '@angular/compiler';
import { TextSpan } from './template_utils';
export interface RenameTextAndSpan {
    text: string;
    span: TextSpan;
}
/**
 * Finds the text and `TextSpan` for the node at a position in a template.
 */
export declare function getRenameTextAndSpanAtPosition(node: TmplAstNode | AST, position: number): RenameTextAndSpan | null;
