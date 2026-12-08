/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { TmplAstNode } from '@angular/compiler';
import ts from 'typescript';
/**
 * TCB nodes for the template at a given position, including the TCB node of the component.
 */
export interface TcbNodesInfoForTemplate {
    componentTcbNode: ts.Node;
    nodes: ts.Node[];
}
/**
 * Return the nodes in `TCB` of the node at the specified cursor `position`.
 */
export declare function getTcbNodesOfTemplateAtPosition(templateNodes: TmplAstNode[], position: number, tcb: ts.Node): TcbNodesInfoForTemplate | null;
