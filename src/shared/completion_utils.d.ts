/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { AST, TmplAstNode } from '@angular/compiler';
import { TargetContext } from './template_target';
/**
 * Differentiates different kinds of `AttributeCompletion`s.
 */
export declare enum AttributeCompletionKind {
    /**
     * Completion of an attribute from the HTML schema.
     *
     * Attributes often have a corresponding DOM property of the same name.
     */
    DomAttribute = 0,
    /**
     * Completion of a property from the DOM schema.
     *
     * `DomProperty` completions are generated only for properties which don't share their name with
     * an HTML attribute.
     */
    DomProperty = 1,
    /**
     * Completion of an event from the DOM schema.
     */
    DomEvent = 2,
    /**
     * Completion of an attribute that results in a new directive being matched on an element.
     */
    DirectiveAttribute = 3,
    /**
     * Completion of an attribute that results in a new structural directive being matched on an
     * element.
     */
    StructuralDirectiveAttribute = 4,
    /**
     * Completion of an input from a directive which is either present on the element, or becomes
     * present after the addition of this attribute.
     */
    DirectiveInput = 5,
    /**
     * Completion of an output from a directive which is either present on the element, or becomes
     * present after the addition of this attribute.
     */
    DirectiveOutput = 6
}
/**
 * Used to ensure Angular completions appear before DOM completions. Inputs and Outputs are
 * prioritized first while attributes which would match an additional directive are prioritized
 * second.
 *
 * This sort priority is based on the ASCII table. Other than `space`, the `!` is the first
 * printable character in the ASCII ordering.
 */
export declare enum AsciiSortPriority {
    First = "!",
    Second = "\""
}
export declare enum CompletionNodeContext {
    None = 0,
    ElementTag = 1,
    ElementAttributeKey = 2,
    ElementAttributeValue = 3,
    EventValue = 4,
    TwoWayBinding = 5
}
export type BindingSugarKind = 'property' | 'event' | 'attribute';
export interface StructuralDirectiveMeta {
    selector: string | null;
    inputs: {
        hasBindingPropertyName(name: string): boolean;
    };
}
export interface BlockCompletionKeyword {
    readonly name: string;
    readonly withParens: boolean;
}
export declare const BLOCKS_WITH_PARENS: readonly string[];
export declare const BLOCKS_WITHOUT_PARENS: readonly string[];
export declare const BLOCK_COMPLETION_KEYWORDS: readonly BlockCompletionKeyword[];
export declare function getBlockCompletionsForParent(parent: TmplAstNode | AST | null): readonly BlockCompletionKeyword[];
export declare function buildBlockSnippet(insertSnippet: boolean, blockName: string, withParens: boolean): string;
export declare function getStructuralAttributes(meta: StructuralDirectiveMeta): string[];
export declare function stripBindingSugar(binding: string): {
    name: string;
    kind: BindingSugarKind;
};
export declare function nodeContextFromTarget(target: TargetContext): CompletionNodeContext;
/**
 * Filter out attribute completions that do not make sense for the current target node and context.
 * For example, if the user is completing on a property binding `[foo|]`, do not offer output event
 * completions.
 */
export declare function shouldIncludeAttributeCompletion(completion: {
    kind: AttributeCompletionKind;
    twoWayBindingSupported?: boolean;
}, node: TmplAstNode | AST, nodeContext: CompletionNodeContext): boolean;
