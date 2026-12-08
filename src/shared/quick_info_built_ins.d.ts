/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { AST, Call, TmplAstBlockNode, TmplAstDeferredTrigger, TmplAstNode } from '@angular/compiler';
import { TextSpan } from './template_utils';
export type BuiltInQuickInfoKind = 'block' | 'trigger' | 'keyword' | 'method' | 'template';
export interface BuiltInDocInfo {
    docString: string;
    links: string[];
    kind: BuiltInQuickInfoKind;
}
export interface BuiltInQuickInfo {
    name: string;
    kind: BuiltInQuickInfoKind;
    docString: string;
    links: string[];
    span: TextSpan;
    type?: string;
}
export declare function isDollarAny(node: TmplAstNode | AST): node is Call;
export declare function getDollarAnyQuickInfo(node: Call): BuiltInQuickInfo;
export declare function isDollarSafeNavigationMigration(node: TmplAstNode | AST): node is Call;
export declare function getDollarSafeNavigationMigrationQuickInfo(node: Call): BuiltInQuickInfo;
export declare function getNgTemplateQuickInfo(node: TmplAstNode | AST): BuiltInQuickInfo;
export declare function getBuiltInQuickInfo(node: TmplAstDeferredTrigger | TmplAstBlockNode, cursorPositionInTemplate: number): BuiltInQuickInfo | undefined;
export declare const BUILT_IN_NAMES_TO_DOC_MAP: Readonly<Record<string, BuiltInDocInfo>>;
