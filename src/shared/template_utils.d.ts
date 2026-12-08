/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { AbsoluteSourceSpan, AST, CssSelector, ParseSourceSpan, ParseSpan, PropertyRead, TmplAstBoundAttribute, TmplAstBoundEvent, TmplAstElement, TmplAstNode, TmplAstTemplate, TmplAstTextAttribute } from '@angular/compiler';
/**
 * Structurally identical to `ts.TextSpan` without depending on `typescript`.
 */
export interface TextSpan {
    start: number;
    length: number;
}
export interface NodeWithKeyAndValue extends TmplAstNode {
    keySpan: ParseSourceSpan;
    valueSpan?: ParseSourceSpan;
}
export declare function getTextSpanOfNode(node: TmplAstNode | AST): TextSpan;
export declare function toTextSpan(span: AbsoluteSourceSpan | ParseSourceSpan | ParseSpan): TextSpan;
export declare function isTemplateNodeWithKeyAndValue(node: TmplAstNode | AST): node is NodeWithKeyAndValue;
export declare function isWithinKey(position: number, node: NodeWithKeyAndValue): boolean;
export declare function isWithinKeyValue(position: number, node: NodeWithKeyAndValue): boolean;
export declare function isTemplateNode(node: TmplAstNode | AST): node is TmplAstNode;
export declare function isExpressionNode(node: TmplAstNode | AST): node is AST;
/**
 * Given an attribute node, converts it to string form for use as a CSS selector.
 */
export declare function toAttributeCssSelector(attribute: TmplAstTextAttribute | TmplAstBoundAttribute | TmplAstBoundEvent): string;
/**
 * Given an element or template, determines which directives match because the tag is present. For
 * example, if a directive selector is `div[myAttr]`, this would match div elements but would not if
 * the selector were just `[myAttr]`. We find which directives are applied because of this tag by
 * elimination: compare the directive matches with the tag present against the directive matches
 * without it. The difference would be the directives which match because the tag is present.
 *
 * @param element The element or template node that the attribute/tag is part of.
 * @param directives The list of directives to match against.
 * @returns The list of directives matching the tag name via the strategy described above.
 */
export declare function getDirectiveMatchesForElementTag<T extends {
    selector: string | null;
}>(element: TmplAstTemplate | TmplAstElement, directives: T[]): Set<T>;
export declare function makeElementSelector(element: TmplAstElement | TmplAstTemplate): string;
/**
 * Given an attribute name, determines which directives match because the attribute is present. We
 * find which directives are applied because of this attribute by elimination: compare the directive
 * matches with the attribute present against the directive matches without it. The difference would
 * be the directives which match because the attribute is present.
 *
 * @param name The name of the attribute
 * @param hostNode The node which the attribute appears on
 * @param directives The list of directives to match against.
 * @returns The list of directives matching the attribute via the strategy described above.
 */
export declare function getDirectiveMatchesForAttribute<T extends {
    selector: string | null;
}>(name: string, hostNode: TmplAstTemplate | TmplAstElement, directives: T[]): Set<T>;
export declare function isDollarEvent(n: TmplAstNode | AST): n is PropertyRead;
export declare function isWithin(position: number, span: AbsoluteSourceSpan | ParseSourceSpan): boolean;
export declare function isBoundEventWithSyntheticHandler(event: TmplAstBoundEvent): boolean;
/**
 * Iterates over `CssSelector` attributes, which are internally represented in a zipped array style
 * which is not conducive to straightforward iteration.
 */
export declare function selectorAttributes(selector: CssSelector): Iterable<[string, string]>;
