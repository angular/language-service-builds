/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { Call, SafeCall } from '@angular/compiler';
import { SymbolKind } from '@angular/compiler-cli/private/hybrid_analysis';
import ts from 'typescript';
import { TemplateTarget } from './template_target';
export interface SignatureHelpSymbol {
    kind: SymbolKind;
    tcbLocation?: {
        positionInFile: number;
    };
}
export interface SignatureHelpTarget {
    shimPosition: number;
    callExpr: Call | SafeCall;
}
/**
 * Resolves the TCB shim position and enclosing template `Call | SafeCall` AST node for signature
 * help at a template target.
 */
export declare function resolveSignatureHelpTarget(target: TemplateTarget, symbol: SignatureHelpSymbol | null, tcbSf: ts.SourceFile | undefined): SignatureHelpTarget | null;
