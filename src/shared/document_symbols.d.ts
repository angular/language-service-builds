/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { TmplAstBoundaryBlock, TmplAstBoundaryErrorBlock, TmplAstContent, TmplAstDeferredBlock, TmplAstDeferredBlockError, TmplAstDeferredBlockLoading, TmplAstDeferredBlockPlaceholder, TmplAstElement, TmplAstForLoopBlock, TmplAstForLoopBlockEmpty, TmplAstIfBlock, TmplAstIfBlockBranch, TmplAstLetDeclaration, TmplAstNode, TmplAstRecursiveVisitor, TmplAstReference, TmplAstSwitchBlock, TmplAstSwitchBlockCase, TmplAstSwitchBlockCaseGroup, TmplAstTemplate, TmplAstVariable } from '@angular/compiler';
import { TextSpan } from './template_utils';
/**
 * Plain string equivalents of the `ts.ScriptElementKind` values used for template document symbols,
 * avoiding a `typescript` dependency in the AST-only shared target.
 */
export type TemplateDocumentSymbolKind = 'function' | 'local var' | 'label' | 'keyword' | 'property' | 'class' | 'interface' | 'let';
/**
 * Angular-specific LSP SymbolKind values for template symbols.
 * Values match LSP SymbolKind enum (and `AngularSymbolKind` in `@angular/language-service/api`).
 */
export declare enum TemplateLspSymbolKind {
    Namespace = 3,
    Class = 5,
    Array = 18,
    Object = 19,
    Struct = 23,
    Event = 24
}
export interface SharedDocumentSymbolsOptions {
    /**
     * Show all implicit @for loop variables ($index, $count, $first, $last, $even, $odd).
     * When false (default), only explicitly aliased variables like `let i = $index` are shown.
     */
    showImplicitForVariables?: boolean;
}
export interface SharedTemplateDocumentSymbol {
    text: string;
    kind: TemplateDocumentSymbolKind;
    lspKind?: TemplateLspSymbolKind;
    spans: TextSpan[];
    nameSpan?: TextSpan;
    childItems?: SharedTemplateDocumentSymbol[];
    className?: string;
}
/**
 * Gets document symbols for parsed Angular template AST nodes.
 */
export declare function getDocumentSymbolsForTemplate(templateNodes: TmplAstNode[], options?: SharedDocumentSymbolsOptions): SharedTemplateDocumentSymbol[];
/**
 * Visitor that walks the template AST and creates document symbols.
 */
export declare class TemplateSymbolVisitor extends TmplAstRecursiveVisitor {
    private readonly symbols;
    private readonly symbolStack;
    /**
     * Set of variables that have already been processed explicitly.
     * Used to prevent duplicates when visitVariable is called via tmplAstVisitAll.
     */
    private readonly processedVariables;
    /**
     * Options for customizing symbol generation behavior.
     */
    private readonly options;
    constructor(options?: SharedDocumentSymbolsOptions);
    static getSymbols(templateNodes: TmplAstNode[], options?: SharedDocumentSymbolsOptions): SharedTemplateDocumentSymbol[];
    private addSymbol;
    private pushChildren;
    private popChildren;
    visitIfBlock(block: TmplAstIfBlock): void;
    private visitIfBlockBranchWithIndex;
    visitIfBlockBranch(_branch: TmplAstIfBlockBranch): void;
    visitForLoopBlock(block: TmplAstForLoopBlock): void;
    visitForLoopBlockEmpty(block: TmplAstForLoopBlockEmpty): void;
    visitSwitchBlock(block: TmplAstSwitchBlock): void;
    visitSwitchBlockCaseGroup(group: TmplAstSwitchBlockCaseGroup): void;
    visitSwitchBlockCase(_block: TmplAstSwitchBlockCase): void;
    visitDeferredBlock(block: TmplAstDeferredBlock): void;
    /**
     * Gets human-readable trigger information for a @defer block.
     */
    private getDeferTriggerInfo;
    /**
     * Gets human-readable prefetch trigger information for a @defer block.
     */
    private getPrefetchTriggerInfo;
    visitDeferredBlockPlaceholder(block: TmplAstDeferredBlockPlaceholder): void;
    visitDeferredBlockLoading(block: TmplAstDeferredBlockLoading): void;
    visitDeferredBlockError(block: TmplAstDeferredBlockError): void;
    visitBoundaryBlock(block: TmplAstBoundaryBlock): void;
    visitBoundaryErrorBlock(block: TmplAstBoundaryErrorBlock): void;
    visitElement(element: TmplAstElement): void;
    visitTemplate(template: TmplAstTemplate): void;
    private addTemplateVariableSymbol;
    /**
     * Detects structural directives and returns generic display information based
     * on microsyntax/template bindings (without directive-specific hardcoding).
     */
    private getStructuralDirectiveInfo;
    visitContent(content: TmplAstContent): void;
    visitReference(reference: TmplAstReference): void;
    visitVariable(variable: TmplAstVariable): void;
    visitLetDeclaration(decl: TmplAstLetDeclaration): void;
}
