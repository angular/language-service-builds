var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};

// packages/language-service/private.ts
var private_exports = {};
__export(private_exports, {
  AsciiSortPriority: () => AsciiSortPriority,
  AttributeCompletionKind: () => AttributeCompletionKind,
  BLOCKS_WITHOUT_PARENS: () => BLOCKS_WITHOUT_PARENS,
  BLOCKS_WITH_PARENS: () => BLOCKS_WITH_PARENS,
  BLOCK_COMPLETION_KEYWORDS: () => BLOCK_COMPLETION_KEYWORDS,
  BUILT_IN_NAMES_TO_DOC_MAP: () => BUILT_IN_NAMES_TO_DOC_MAP,
  CompletionNodeContext: () => CompletionNodeContext,
  TargetNodeKind: () => TargetNodeKind,
  TemplateLspSymbolKind: () => TemplateLspSymbolKind,
  TemplateSymbolVisitor: () => TemplateSymbolVisitor,
  buildBlockSnippet: () => buildBlockSnippet,
  findTightestNode: () => findTightestNode,
  getBlockCompletionsForParent: () => getBlockCompletionsForParent,
  getBuiltInQuickInfo: () => getBuiltInQuickInfo,
  getDirectiveMatchesForAttribute: () => getDirectiveMatchesForAttribute,
  getDirectiveMatchesForElementTag: () => getDirectiveMatchesForElementTag,
  getDocumentSymbolsForTemplate: () => getDocumentSymbolsForTemplate,
  getDollarAnyQuickInfo: () => getDollarAnyQuickInfo,
  getDollarSafeNavigationMigrationQuickInfo: () => getDollarSafeNavigationMigrationQuickInfo,
  getLinkedEditingRangeForTemplate: () => getLinkedEditingRangeForTemplate,
  getNgTemplateQuickInfo: () => getNgTemplateQuickInfo,
  getOutliningSpansForTemplate: () => getOutliningSpansForTemplate,
  getParentClassDeclaration: () => getParentClassDeclaration,
  getRenameTextAndSpanAtPosition: () => getRenameTextAndSpanAtPosition,
  getSelectionRangeForTemplate: () => getSelectionRangeForTemplate,
  getStructuralAttributes: () => getStructuralAttributes,
  getTargetAtPosition: () => getTargetAtPosition,
  getTcbNodesOfTemplateAtPosition: () => getTcbNodesOfTemplateAtPosition,
  getTextSpanOfNode: () => getTextSpanOfNode,
  isBoundEventWithSyntheticHandler: () => isBoundEventWithSyntheticHandler,
  isDollarAny: () => isDollarAny,
  isDollarEvent: () => isDollarEvent,
  isDollarSafeNavigationMigration: () => isDollarSafeNavigationMigration,
  isExpressionNode: () => isExpressionNode,
  isTemplateNode: () => isTemplateNode,
  isTemplateNodeWithKeyAndValue: () => isTemplateNodeWithKeyAndValue,
  isWithin: () => isWithin,
  isWithinKey: () => isWithinKey,
  isWithinKeyValue: () => isWithinKeyValue,
  makeElementSelector: () => makeElementSelector,
  nodeContextFromTarget: () => nodeContextFromTarget,
  resolveSignatureHelpTarget: () => resolveSignatureHelpTarget,
  selectorAttributes: () => selectorAttributes,
  shouldIncludeAttributeCompletion: () => shouldIncludeAttributeCompletion,
  stripBindingSugar: () => stripBindingSugar,
  toAttributeCssSelector: () => toAttributeCssSelector,
  toTextSpan: () => toTextSpan,
  unwrapTcbSpanTarget: () => unwrapTcbSpanTarget
});
module.exports = __toCommonJS(private_exports);

// packages/language-service/src/shared/completion_utils.js
var import_compiler3 = require("@angular/compiler");

// packages/language-service/src/shared/template_target.js
var import_compiler2 = require("@angular/compiler");

// packages/language-service/src/shared/template_utils.js
var import_compiler = require("@angular/compiler");
function getTextSpanOfNode(node) {
  if (isTemplateNodeWithKeyAndValue(node)) {
    return toTextSpan(node.keySpan);
  } else if (node instanceof import_compiler.BindingPipe || node instanceof import_compiler.PropertyRead) {
    return toTextSpan(node.nameSpan);
  } else {
    return toTextSpan(node.sourceSpan);
  }
}
function toTextSpan(span) {
  let start;
  let end;
  if (span instanceof import_compiler.AbsoluteSourceSpan || span instanceof import_compiler.ParseSpan) {
    start = span.start;
    end = span.end;
  } else {
    start = span.start.offset;
    end = span.end.offset;
  }
  return { start, length: end - start };
}
function isTemplateNodeWithKeyAndValue(node) {
  return isTemplateNode(node) && Object.hasOwn(node, "keySpan");
}
function isWithinKey(position, node) {
  let { keySpan, valueSpan } = node;
  if (valueSpan === void 0 && node instanceof import_compiler.TmplAstBoundEvent) {
    valueSpan = node.handlerSpan;
  }
  const isWithinKeyValue2 = isWithin(position, keySpan) || !!(valueSpan && isWithin(position, valueSpan));
  return isWithinKeyValue2;
}
function isWithinKeyValue(position, node) {
  let { keySpan, valueSpan } = node;
  if (valueSpan === void 0 && node instanceof import_compiler.TmplAstBoundEvent) {
    valueSpan = node.handlerSpan;
  }
  const isWithinKeyValue2 = isWithin(position, keySpan) || !!(valueSpan && isWithin(position, valueSpan));
  return isWithinKeyValue2;
}
function isTemplateNode(node) {
  return node.sourceSpan instanceof import_compiler.ParseSourceSpan;
}
function isExpressionNode(node) {
  return node instanceof import_compiler.AST;
}
function toAttributeCssSelector(attribute) {
  var _a, _b;
  let selector;
  if (attribute instanceof import_compiler.TmplAstBoundEvent || attribute instanceof import_compiler.TmplAstBoundAttribute) {
    selector = `[${attribute.name}]`;
  } else {
    selector = `[${attribute.name}=${(_b = (_a = attribute.valueSpan) == null ? void 0 : _a.toString()) != null ? _b : ""}]`;
  }
  return selector.replace(/\$/g, "\\$");
}
function getNodeName(node) {
  var _a;
  return node instanceof import_compiler.TmplAstTemplate ? (_a = node.tagName) != null ? _a : "ng-template" : node.name;
}
function getAttributes(node) {
  const attributes = [
    ...node.attributes,
    ...node.inputs,
    ...node.outputs
  ];
  if (node instanceof import_compiler.TmplAstTemplate) {
    attributes.push(...node.templateAttrs);
  }
  return attributes;
}
function difference(left, right) {
  const result = /* @__PURE__ */ new Set();
  for (const dir of left) {
    if (!right.has(dir)) {
      result.add(dir);
    }
  }
  return result;
}
function getDirectiveMatchesForElementTag(element, directives) {
  const attributes = getAttributes(element);
  const allAttrs = attributes.map(toAttributeCssSelector);
  const allDirectiveMatches = getDirectiveMatchesForSelector(directives, getNodeName(element) + allAttrs.join(""));
  const matchesWithoutElement = getDirectiveMatchesForSelector(directives, allAttrs.join(""));
  return difference(allDirectiveMatches, matchesWithoutElement);
}
function makeElementSelector(element) {
  const attributes = getAttributes(element);
  const allAttrs = attributes.map(toAttributeCssSelector);
  return getNodeName(element) + allAttrs.join("");
}
function getDirectiveMatchesForAttribute(name, hostNode, directives) {
  const attributes = getAttributes(hostNode);
  const allAttrs = attributes.map(toAttributeCssSelector);
  const allDirectiveMatches = getDirectiveMatchesForSelector(directives, getNodeName(hostNode) + allAttrs.join(""));
  const attrsExcludingName = attributes.filter((a) => a.name !== name).map(toAttributeCssSelector);
  const matchesWithoutAttr = getDirectiveMatchesForSelector(directives, getNodeName(hostNode) + attrsExcludingName.join(""));
  return difference(allDirectiveMatches, matchesWithoutAttr);
}
function getDirectiveMatchesForSelector(directives, selector) {
  try {
    const selectors = import_compiler.CssSelector.parse(selector);
    if (selectors.length === 0) {
      return /* @__PURE__ */ new Set();
    }
    return new Set(directives.filter((dir) => {
      if (dir.selector === null) {
        return false;
      }
      const matcher = new import_compiler.SelectorMatcher();
      matcher.addSelectables(import_compiler.CssSelector.parse(dir.selector));
      return selectors.some((s) => matcher.match(s, null));
    }));
  } catch (e) {
    return /* @__PURE__ */ new Set();
  }
}
function isDollarEvent(n) {
  return n instanceof import_compiler.PropertyRead && n.name === "$event" && n.receiver instanceof import_compiler.ImplicitReceiver;
}
function isWithin(position, span) {
  let start;
  let end;
  if (span instanceof import_compiler.ParseSourceSpan) {
    start = span.start.offset;
    end = span.end.offset;
  } else {
    start = span.start;
    end = span.end;
  }
  return start <= position && position <= end;
}
function isBoundEventWithSyntheticHandler(event) {
  let handler = event.handler;
  if (handler instanceof import_compiler.ASTWithSource) {
    handler = handler.ast;
  }
  if (handler instanceof import_compiler.LiteralPrimitive && handler.value === "ERROR") {
    return true;
  }
  return false;
}
function* selectorAttributes(selector) {
  for (let i = 0; i < selector.attrs.length; i += 2) {
    yield [selector.attrs[i], selector.attrs[i + 1]];
  }
}

// packages/language-service/src/shared/template_target.js
var TargetNodeKind;
(function(TargetNodeKind2) {
  TargetNodeKind2[TargetNodeKind2["RawExpression"] = 0] = "RawExpression";
  TargetNodeKind2[TargetNodeKind2["CallExpressionInArgContext"] = 1] = "CallExpressionInArgContext";
  TargetNodeKind2[TargetNodeKind2["RawTemplateNode"] = 2] = "RawTemplateNode";
  TargetNodeKind2[TargetNodeKind2["ElementInTagContext"] = 3] = "ElementInTagContext";
  TargetNodeKind2[TargetNodeKind2["ElementInBodyContext"] = 4] = "ElementInBodyContext";
  TargetNodeKind2[TargetNodeKind2["AttributeInKeyContext"] = 5] = "AttributeInKeyContext";
  TargetNodeKind2[TargetNodeKind2["AttributeInValueContext"] = 6] = "AttributeInValueContext";
  TargetNodeKind2[TargetNodeKind2["TwoWayBindingContext"] = 7] = "TwoWayBindingContext";
})(TargetNodeKind || (TargetNodeKind = {}));
var OutsideKeyValueMarkerAst = class extends import_compiler2.AST {
  visit() {
    return null;
  }
};
var OUTSIDE_K_V_MARKER = new OutsideKeyValueMarkerAst(new import_compiler2.ParseSpan(-1, -1), new import_compiler2.AbsoluteSourceSpan(-1, -1));
function getTargetAtPosition(template, position) {
  const path = TemplateTargetVisitor.visitTemplate(template, position);
  if (path.length === 0) {
    return null;
  }
  const candidate = path[path.length - 1];
  let context = null;
  for (let i = path.length - 2; i >= 0; i--) {
    const node = path[i];
    if (node instanceof import_compiler2.TmplAstTemplate) {
      context = node;
      break;
    }
  }
  let nodeInContext;
  if ((candidate instanceof import_compiler2.Call || candidate instanceof import_compiler2.SafeCall) && isWithin(position, candidate.argumentSpan)) {
    nodeInContext = {
      kind: TargetNodeKind.CallExpressionInArgContext,
      node: candidate
    };
  } else if (candidate instanceof import_compiler2.AST) {
    const parents = path.filter((value) => value instanceof import_compiler2.AST);
    parents.pop();
    nodeInContext = {
      kind: TargetNodeKind.RawExpression,
      node: candidate,
      parents
    };
  } else if (candidate instanceof import_compiler2.TmplAstElement) {
    nodeInContext = {
      kind: isWithinTagBody(position, candidate) ? TargetNodeKind.ElementInBodyContext : TargetNodeKind.ElementInTagContext,
      node: candidate
    };
  } else if ((candidate instanceof import_compiler2.TmplAstBoundAttribute || candidate instanceof import_compiler2.TmplAstBoundEvent || candidate instanceof import_compiler2.TmplAstTextAttribute) && candidate.keySpan !== void 0) {
    const previousCandidate = path[path.length - 2];
    if (candidate instanceof import_compiler2.TmplAstBoundEvent && previousCandidate instanceof import_compiler2.TmplAstBoundAttribute && candidate.name === previousCandidate.name + "Change") {
      const boundAttribute = previousCandidate;
      const boundEvent = candidate;
      nodeInContext = {
        kind: TargetNodeKind.TwoWayBindingContext,
        nodes: [boundAttribute, boundEvent]
      };
    } else if (isWithin(position, candidate.keySpan)) {
      nodeInContext = {
        kind: TargetNodeKind.AttributeInKeyContext,
        node: candidate
      };
    } else {
      nodeInContext = {
        kind: TargetNodeKind.AttributeInValueContext,
        node: candidate
      };
    }
  } else {
    nodeInContext = {
      kind: TargetNodeKind.RawTemplateNode,
      node: candidate
    };
  }
  let parent = null;
  if (nodeInContext.kind === TargetNodeKind.TwoWayBindingContext && path.length >= 3) {
    parent = path[path.length - 3];
  } else if (path.length >= 2) {
    parent = path[path.length - 2];
  }
  return { position, context: nodeInContext, template: context, parent };
}
var TemplateTargetVisitor = class _TemplateTargetVisitor {
  // Position must be absolute in the source file.
  constructor(position) {
    __publicField(this, "position");
    // We need to keep a path instead of the last node because we might need more
    // context for the last node, for example what is the parent node?
    __publicField(this, "path", []);
    this.position = position;
  }
  static visitTemplate(template, position) {
    const visitor = new _TemplateTargetVisitor(position);
    visitor.visitAll(template);
    const { path } = visitor;
    const strictPath = path.filter((v) => v !== OUTSIDE_K_V_MARKER);
    const candidate = strictPath[strictPath.length - 1];
    const matchedASourceSpanButNotAKvSpan = path.some((v) => v === OUTSIDE_K_V_MARKER);
    if (matchedASourceSpanButNotAKvSpan && (candidate instanceof import_compiler2.TmplAstTemplate || candidate instanceof import_compiler2.TmplAstElement)) {
      return [];
    }
    return strictPath;
  }
  visit(node) {
    if (!isWithinNode(this.position, node)) {
      return;
    }
    const last = this.path[this.path.length - 1];
    const withinKeySpanOfLastNode = last && isTemplateNodeWithKeyAndValue(last) && isWithin(this.position, last.keySpan);
    const withinKeySpanOfCurrentNode = isTemplateNodeWithKeyAndValue(node) && isWithin(this.position, node.keySpan);
    if (withinKeySpanOfLastNode && !withinKeySpanOfCurrentNode) {
      return;
    }
    if (last instanceof import_compiler2.TmplAstUnknownBlock && isWithin(this.position, last.nameSpan)) {
      return;
    }
    if (isTemplateNodeWithKeyAndValue(node) && !isWithinKeyValue(this.position, node)) {
      this.path.push(OUTSIDE_K_V_MARKER);
    } else if (node instanceof import_compiler2.TmplAstHostElement) {
      this.path.push(node);
      this.visitAll(node.bindings);
      this.visitAll(node.listeners);
    } else {
      this.path.push(node);
      node.visit(this);
    }
  }
  visitElement(element) {
    this.visitDirectiveHost(element);
  }
  visitTemplate(template) {
    this.visitDirectiveHost(template);
  }
  visitDirectiveHost(node) {
    const isTemplate = node instanceof import_compiler2.TmplAstTemplate;
    this.visitAll(node.attributes);
    this.visitAll(node.inputs);
    if (this.path[this.path.length - 1] !== node && !(this.path[this.path.length - 1] instanceof import_compiler2.TmplAstBoundAttribute)) {
      return;
    }
    this.visitAll(node.outputs);
    if (isTemplate) {
      this.visitAll(node.templateAttrs);
    }
    this.visitAll(node.references);
    if (isTemplate) {
      this.visitAll(node.variables);
    }
    if (this.path[this.path.length - 1] !== node) {
      return;
    }
    this.visitAll(node.children);
  }
  visitContent(content) {
    (0, import_compiler2.tmplAstVisitAll)(this, content.attributes);
    this.visitAll(content.children);
  }
  visitContentBlock(block) {
    this.visitAll(block.children);
  }
  visitVariable(_variable) {
  }
  visitReference(_reference) {
  }
  visitTextAttribute(_attribute) {
  }
  visitBoundAttribute(attribute) {
    if (attribute.valueSpan !== void 0) {
      this.visitBinding(attribute.value);
    }
  }
  visitBoundEvent(event) {
    if (!isBoundEventWithSyntheticHandler(event)) {
      this.visitBinding(event.handler);
    }
  }
  visitText(_text) {
  }
  visitBoundText(text) {
    this.visitBinding(text.value);
  }
  visitIcu(icu) {
    for (const boundText of Object.values(icu.vars)) {
      this.visit(boundText);
    }
    for (const boundTextOrText of Object.values(icu.placeholders)) {
      this.visit(boundTextOrText);
    }
  }
  visitDeferredBlock(deferred) {
    deferred.visitAll(this);
  }
  visitDeferredBlockPlaceholder(block) {
    this.visitAll(block.children);
  }
  visitDeferredBlockError(block) {
    this.visitAll(block.children);
  }
  visitDeferredBlockLoading(block) {
    this.visitAll(block.children);
  }
  visitDeferredTrigger(trigger) {
    if (trigger instanceof import_compiler2.TmplAstBoundDeferredTrigger) {
      this.visitBinding(trigger.value);
    } else if (trigger instanceof import_compiler2.TmplAstViewportDeferredTrigger && trigger.options !== null) {
      this.visitBinding(trigger.options);
    }
  }
  visitSwitchBlock(block) {
    this.visitBinding(block.expression);
    this.visitAll(block.groups);
    this.visitAll(block.unknownBlocks);
    if (block.exhaustiveCheck) {
      this.visit(block.exhaustiveCheck);
    }
  }
  visitSwitchBlockCase(block) {
    block.expression && this.visitBinding(block.expression);
  }
  visitSwitchBlockCaseGroup(block) {
    this.visitAll(block.cases);
    this.visitAll(block.children);
  }
  visitSwitchExhaustiveCheck(block) {
    block.expression && this.visitBinding(block.expression);
  }
  visitForLoopBlock(block) {
    this.visit(block.item);
    this.visitAll(block.contextVariables);
    this.visitBinding(block.expression);
    block.trackBy && this.visitBinding(block.trackBy);
    this.visitAll(block.children);
    block.empty && this.visit(block.empty);
  }
  visitForLoopBlockEmpty(block) {
    this.visitAll(block.children);
  }
  visitIfBlock(block) {
    this.visitAll(block.branches);
  }
  visitIfBlockBranch(block) {
    block.expression && this.visitBinding(block.expression);
    block.expressionAlias && this.visit(block.expressionAlias);
    this.visitAll(block.children);
  }
  visitBoundaryBlock(block) {
    this.visitAll(block.children);
    this.visitAll(block.errorBlocks);
  }
  visitBoundaryErrorBlock(block) {
    this.visitAll(block.contextVariables);
    block.expression && this.visitBinding(block.expression);
    this.visitAll(block.children);
  }
  visitUnknownBlock(_block) {
  }
  visitLetDeclaration(decl) {
    this.visitBinding(decl.value);
  }
  visitAll(nodes) {
    for (const node of nodes) {
      this.visit(node);
    }
  }
  visitBinding(expression) {
    const visitor = new ExpressionVisitor(this.position);
    visitor.visit(expression, this.path);
  }
};
var ExpressionVisitor = class extends import_compiler2.RecursiveAstVisitor {
  // Position must be absolute in the source file.
  constructor(position) {
    super();
    __publicField(this, "position");
    this.position = position;
  }
  visit(node, path) {
    if (node instanceof import_compiler2.ASTWithSource) {
      node = node.ast;
    }
    if (isWithin(this.position, node.sourceSpan) && !(node instanceof import_compiler2.ImplicitReceiver) && !(node instanceof import_compiler2.ThisReceiver)) {
      path.push(node);
      node.visit(this, path);
    }
  }
};
function getSpanIncludingEndTag(ast) {
  const result = {
    start: ast.sourceSpan.start.offset,
    end: ast.sourceSpan.end.offset
  };
  if (ast instanceof import_compiler2.TmplAstElement || ast instanceof import_compiler2.TmplAstTemplate) {
    if (ast.endSourceSpan) {
      result.end = ast.endSourceSpan.end.offset;
    } else if (ast.children.length > 0) {
      result.end = getSpanIncludingEndTag(ast.children[ast.children.length - 1]).end;
    } else {
    }
  }
  return result;
}
function isWithinNode(position, node) {
  if (!(node instanceof import_compiler2.TmplAstHostElement)) {
    return isWithin(position, getSpanIncludingEndTag(node));
  }
  return node.bindings.length > 0 && node.bindings.some((binding) => isWithin(position, binding.sourceSpan)) || node.listeners.length > 0 && node.listeners.some((listener) => isWithin(position, listener.sourceSpan));
}
function isWithinTagBody(position, node) {
  const tagEndPos = node.sourceSpan.start.offset + 1 + node.name.length;
  return position > tagEndPos;
}

// packages/language-service/src/shared/completion_utils.js
var AttributeCompletionKind;
(function(AttributeCompletionKind2) {
  AttributeCompletionKind2[AttributeCompletionKind2["DomAttribute"] = 0] = "DomAttribute";
  AttributeCompletionKind2[AttributeCompletionKind2["DomProperty"] = 1] = "DomProperty";
  AttributeCompletionKind2[AttributeCompletionKind2["DomEvent"] = 2] = "DomEvent";
  AttributeCompletionKind2[AttributeCompletionKind2["DirectiveAttribute"] = 3] = "DirectiveAttribute";
  AttributeCompletionKind2[AttributeCompletionKind2["StructuralDirectiveAttribute"] = 4] = "StructuralDirectiveAttribute";
  AttributeCompletionKind2[AttributeCompletionKind2["DirectiveInput"] = 5] = "DirectiveInput";
  AttributeCompletionKind2[AttributeCompletionKind2["DirectiveOutput"] = 6] = "DirectiveOutput";
})(AttributeCompletionKind || (AttributeCompletionKind = {}));
var AsciiSortPriority;
(function(AsciiSortPriority2) {
  AsciiSortPriority2["First"] = "!";
  AsciiSortPriority2["Second"] = '"';
})(AsciiSortPriority || (AsciiSortPriority = {}));
var CompletionNodeContext;
(function(CompletionNodeContext2) {
  CompletionNodeContext2[CompletionNodeContext2["None"] = 0] = "None";
  CompletionNodeContext2[CompletionNodeContext2["ElementTag"] = 1] = "ElementTag";
  CompletionNodeContext2[CompletionNodeContext2["ElementAttributeKey"] = 2] = "ElementAttributeKey";
  CompletionNodeContext2[CompletionNodeContext2["ElementAttributeValue"] = 3] = "ElementAttributeValue";
  CompletionNodeContext2[CompletionNodeContext2["EventValue"] = 4] = "EventValue";
  CompletionNodeContext2[CompletionNodeContext2["TwoWayBinding"] = 5] = "TwoWayBinding";
})(CompletionNodeContext || (CompletionNodeContext = {}));
var BLOCKS_WITH_PARENS = [
  "if",
  "else if",
  "for",
  "switch",
  "case",
  "defer"
];
var BLOCKS_WITHOUT_PARENS = [
  "else",
  "empty",
  "placeholder",
  "error",
  "loading",
  "default",
  "boundary"
];
var BLOCK_COMPLETION_KEYWORDS = [
  ...BLOCKS_WITH_PARENS.map((name) => ({ name, withParens: true })),
  ...BLOCKS_WITHOUT_PARENS.map((name) => ({ name, withParens: false }))
];
var SWITCH_BLOCK_COMPLETION_KEYWORDS = [
  { name: "case", withParens: true },
  { name: "default", withParens: false }
];
function getBlockCompletionsForParent(parent) {
  if (parent instanceof import_compiler3.TmplAstSwitchBlock) {
    return SWITCH_BLOCK_COMPLETION_KEYWORDS;
  }
  return BLOCK_COMPLETION_KEYWORDS;
}
function buildBlockSnippet(insertSnippet, blockName, withParens) {
  if (!insertSnippet) {
    return blockName;
  }
  if (blockName === "for") {
    return `${blockName} (\${1:item} of \${2:items}; track \${3:\\$index}) {$4}`;
  }
  if (withParens) {
    return `${blockName} ($1) {$2}`;
  }
  return `${blockName} {$1}`;
}
function getStructuralAttributes(meta) {
  if (meta.selector === null) {
    return [];
  }
  const structuralAttributes = [];
  const selectors = import_compiler3.CssSelector.parse(meta.selector);
  for (const selector of selectors) {
    if (selector.element !== null && selector.element !== "ng-template") {
      continue;
    }
    const attributeSelectors = Array.from(selectorAttributes(selector));
    if (!attributeSelectors.every(([_, attrValue]) => attrValue === "")) {
      continue;
    }
    const attributes = attributeSelectors.map(([attrName, _]) => attrName);
    const baseAttr = attributes.reduce((prev, curr) => prev === null || curr.length < prev.length ? curr : prev, null);
    if (baseAttr === null) {
      continue;
    }
    const isValid = (attr) => {
      if (attr === baseAttr) {
        return true;
      }
      if (!attr.startsWith(baseAttr)) {
        return false;
      }
      if (!meta.inputs.hasBindingPropertyName(attr)) {
        return false;
      }
      return true;
    };
    if (!attributes.every(isValid)) {
      continue;
    }
    structuralAttributes.push(baseAttr);
  }
  return structuralAttributes;
}
var BINDING_SUGAR = /[\[\(\)\]]/g;
function stripBindingSugar(binding) {
  const name = binding.replace(BINDING_SUGAR, "");
  if (binding.startsWith("[")) {
    return { name, kind: "property" };
  } else if (binding.startsWith("(")) {
    return { name, kind: "event" };
  } else {
    return { name, kind: "attribute" };
  }
}
function nodeContextFromTarget(target) {
  switch (target.kind) {
    case TargetNodeKind.ElementInTagContext:
      return CompletionNodeContext.ElementTag;
    case TargetNodeKind.ElementInBodyContext:
      return CompletionNodeContext.ElementAttributeKey;
    case TargetNodeKind.TwoWayBindingContext:
      return CompletionNodeContext.TwoWayBinding;
    case TargetNodeKind.AttributeInKeyContext:
      return CompletionNodeContext.ElementAttributeKey;
    case TargetNodeKind.AttributeInValueContext:
      if (target.node instanceof import_compiler3.TmplAstBoundEvent) {
        return CompletionNodeContext.EventValue;
      } else if (target.node instanceof import_compiler3.TmplAstTextAttribute) {
        return CompletionNodeContext.ElementAttributeValue;
      } else {
        return CompletionNodeContext.None;
      }
    default:
      return CompletionNodeContext.None;
  }
}
function shouldIncludeAttributeCompletion(completion, node, nodeContext) {
  switch (completion.kind) {
    case AttributeCompletionKind.DomEvent:
      return !(node instanceof import_compiler3.TmplAstBoundAttribute);
    case AttributeCompletionKind.DomAttribute:
    case AttributeCompletionKind.DomProperty:
      return !(node instanceof import_compiler3.TmplAstBoundEvent);
    case AttributeCompletionKind.DirectiveInput:
      if (node instanceof import_compiler3.TmplAstBoundEvent) {
        return false;
      }
      if (!completion.twoWayBindingSupported && nodeContext === CompletionNodeContext.TwoWayBinding) {
        return false;
      }
      return true;
    case AttributeCompletionKind.DirectiveOutput:
      return !(node instanceof import_compiler3.TmplAstBoundAttribute);
    case AttributeCompletionKind.DirectiveAttribute:
      return !(node instanceof import_compiler3.TmplAstBoundAttribute || node instanceof import_compiler3.TmplAstBoundEvent);
    default:
      return true;
  }
}

// packages/language-service/src/shared/document_symbols.js
var import_compiler4 = require("@angular/compiler");
var TemplateLspSymbolKind;
(function(TemplateLspSymbolKind2) {
  TemplateLspSymbolKind2[TemplateLspSymbolKind2["Namespace"] = 3] = "Namespace";
  TemplateLspSymbolKind2[TemplateLspSymbolKind2["Class"] = 5] = "Class";
  TemplateLspSymbolKind2[TemplateLspSymbolKind2["Array"] = 18] = "Array";
  TemplateLspSymbolKind2[TemplateLspSymbolKind2["Object"] = 19] = "Object";
  TemplateLspSymbolKind2[TemplateLspSymbolKind2["Struct"] = 23] = "Struct";
  TemplateLspSymbolKind2[TemplateLspSymbolKind2["Event"] = 24] = "Event";
})(TemplateLspSymbolKind || (TemplateLspSymbolKind = {}));
var MAX_EXPRESSION_LENGTH = 30;
function getExpressionText(expr) {
  if (expr === null) {
    return "";
  }
  if (expr instanceof import_compiler4.ASTWithSource && expr.source !== null) {
    const source = expr.source.trim();
    if (source.length > MAX_EXPRESSION_LENGTH) {
      return source.substring(0, MAX_EXPRESSION_LENGTH) + "\u2026";
    }
    return source;
  }
  return "\u2026";
}
function getDocumentSymbolsForTemplate(templateNodes, options) {
  return TemplateSymbolVisitor.getSymbols(templateNodes, options);
}
var TemplateSymbolVisitor = class _TemplateSymbolVisitor extends import_compiler4.TmplAstRecursiveVisitor {
  constructor(options) {
    super();
    __publicField(this, "symbols", []);
    __publicField(this, "symbolStack", []);
    /**
     * Set of variables that have already been processed explicitly.
     * Used to prevent duplicates when visitVariable is called via tmplAstVisitAll.
     */
    __publicField(this, "processedVariables", /* @__PURE__ */ new Set());
    /**
     * Options for customizing symbol generation behavior.
     */
    __publicField(this, "options");
    this.options = options != null ? options : {};
  }
  static getSymbols(templateNodes, options) {
    const visitor = new _TemplateSymbolVisitor(options);
    visitor.symbolStack.push(visitor.symbols);
    (0, import_compiler4.tmplAstVisitAll)(visitor, templateNodes);
    return visitor.symbols;
  }
  addSymbol(symbol) {
    const current = this.symbolStack[this.symbolStack.length - 1];
    current.push(symbol);
  }
  pushChildren(symbol) {
    symbol.childItems = [];
    this.symbolStack.push(symbol.childItems);
  }
  popChildren() {
    this.symbolStack.pop();
  }
  // Control flow blocks
  visitIfBlock(block) {
    for (let i = 0; i < block.branches.length; i++) {
      this.visitIfBlockBranchWithIndex(block.branches[i], i);
    }
  }
  visitIfBlockBranchWithIndex(branch, index) {
    let name;
    if (branch.expression === null) {
      name = "@else";
    } else if (index === 0) {
      const exprText = getExpressionText(branch.expression);
      const aliasText = branch.expressionAlias ? `; as ${branch.expressionAlias.name}` : "";
      name = `@if (${exprText}${aliasText})`;
    } else {
      const exprText = getExpressionText(branch.expression);
      const aliasText = branch.expressionAlias ? `; as ${branch.expressionAlias.name}` : "";
      name = `@else if (${exprText}${aliasText})`;
    }
    const symbol = {
      text: name,
      kind: "function",
      lspKind: TemplateLspSymbolKind.Struct,
      // Control flow → Struct
      spans: [toTextSpan(branch.sourceSpan)],
      nameSpan: toTextSpan(branch.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    if (branch.expressionAlias) {
      this.processedVariables.add(branch.expressionAlias);
      const aliasSymbol = {
        text: `as ${branch.expressionAlias.name}`,
        kind: "local var",
        spans: [toTextSpan(branch.expressionAlias.keySpan)],
        nameSpan: toTextSpan(branch.expressionAlias.keySpan)
      };
      this.addSymbol(aliasSymbol);
    }
    (0, import_compiler4.tmplAstVisitAll)(this, branch.children);
    this.popChildren();
  }
  // Keep the base class method as a no-op since we handle branches in visitIfBlock
  visitIfBlockBranch(_branch) {
  }
  visitForLoopBlock(block) {
    const exprText = getExpressionText(block.expression);
    const name = `@for (${block.item.name} of ${exprText})`;
    const symbol = {
      text: name,
      kind: "function",
      lspKind: TemplateLspSymbolKind.Array,
      // @for loop → Array
      spans: [toTextSpan(block.mainBlockSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    this.processedVariables.add(block.item);
    const itemSymbol = {
      text: `let ${block.item.name}`,
      kind: "local var",
      spans: [toTextSpan(block.item.keySpan)],
      nameSpan: toTextSpan(block.item.keySpan)
    };
    this.addSymbol(itemSymbol);
    for (const contextVar of block.contextVariables) {
      this.processedVariables.add(contextVar);
      const isExplicitlyAliased = contextVar.name !== contextVar.value;
      if (isExplicitlyAliased || this.options.showImplicitForVariables) {
        const contextSymbol = {
          text: `let ${contextVar.name}`,
          kind: "local var",
          spans: [toTextSpan(contextVar.keySpan)],
          nameSpan: toTextSpan(contextVar.keySpan)
        };
        this.addSymbol(contextSymbol);
      }
    }
    (0, import_compiler4.tmplAstVisitAll)(this, block.children);
    if (block.empty) {
      block.empty.visit(this);
    }
    this.popChildren();
  }
  visitForLoopBlockEmpty(block) {
    const symbol = {
      text: "@empty",
      kind: "function",
      lspKind: TemplateLspSymbolKind.Array,
      // @empty is part of @for → Array
      spans: [toTextSpan(block.sourceSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    (0, import_compiler4.tmplAstVisitAll)(this, block.children);
    this.popChildren();
  }
  visitSwitchBlock(block) {
    const exprText = getExpressionText(block.expression);
    const name = `@switch (${exprText})`;
    const symbol = {
      text: name,
      kind: "function",
      lspKind: TemplateLspSymbolKind.Struct,
      // @switch → Struct
      spans: [toTextSpan(block.sourceSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    (0, import_compiler4.tmplAstVisitAll)(this, block.groups);
    this.popChildren();
  }
  visitSwitchBlockCaseGroup(group) {
    if (group.cases.length === 0) {
      return;
    }
    const caseLabels = [];
    let hasDefault = false;
    for (const caseBlock of group.cases) {
      if (caseBlock.expression === null) {
        hasDefault = true;
        caseLabels.push("@default");
      } else {
        const exprText = getExpressionText(caseBlock.expression);
        caseLabels.push(`@case (${exprText})`);
      }
    }
    const name = caseLabels.length === 1 ? caseLabels[0] : caseLabels.join(" | ");
    const symbol = {
      text: name,
      kind: hasDefault ? "label" : "function",
      lspKind: TemplateLspSymbolKind.Struct,
      // @case/@default → Struct
      spans: [toTextSpan(group.sourceSpan)],
      nameSpan: toTextSpan(group.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    (0, import_compiler4.tmplAstVisitAll)(this, group.children);
    this.popChildren();
  }
  // Keep the base class method as a no-op since we handle cases in visitSwitchBlockCaseGroup
  visitSwitchBlockCase(_block) {
  }
  visitDeferredBlock(block) {
    const triggers = this.getDeferTriggerInfo(block);
    const name = triggers.length > 0 ? `@defer (${triggers.join("; ")})` : "@defer";
    const symbol = {
      text: name,
      kind: "function",
      lspKind: TemplateLspSymbolKind.Event,
      // @defer → Event
      spans: [toTextSpan(block.mainBlockSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    const prefetchTriggers = this.getPrefetchTriggerInfo(block);
    if (prefetchTriggers.length > 0) {
      const prefetchSymbol = {
        text: `prefetch ${prefetchTriggers.join("; ")}`,
        kind: "keyword",
        spans: [toTextSpan(block.startSourceSpan)],
        nameSpan: toTextSpan(block.startSourceSpan)
      };
      this.addSymbol(prefetchSymbol);
    }
    (0, import_compiler4.tmplAstVisitAll)(this, block.children);
    if (block.placeholder) {
      block.placeholder.visit(this);
    }
    if (block.loading) {
      block.loading.visit(this);
    }
    if (block.error) {
      block.error.visit(this);
    }
    this.popChildren();
  }
  /**
   * Gets human-readable trigger information for a @defer block.
   */
  getDeferTriggerInfo(block) {
    const triggers = [];
    const t = block.triggers;
    if (t.when) {
      const exprText = getExpressionText(t.when.value);
      triggers.push(`when ${exprText}`);
    }
    if (t.idle) {
      triggers.push("on idle");
    }
    if (t.immediate) {
      triggers.push("on immediate");
    }
    if (t.timer) {
      const delay = t.timer.delay;
      triggers.push(`on timer(${delay}ms)`);
    }
    if (t.viewport) {
      const ref = t.viewport.reference;
      triggers.push(ref ? `on viewport(${ref})` : "on viewport");
    }
    if (t.interaction) {
      const ref = t.interaction.reference;
      triggers.push(ref ? `on interaction(${ref})` : "on interaction");
    }
    if (t.hover) {
      const ref = t.hover.reference;
      triggers.push(ref ? `on hover(${ref})` : "on hover");
    }
    if (t.never) {
      triggers.push("on never");
    }
    return triggers;
  }
  /**
   * Gets human-readable prefetch trigger information for a @defer block.
   */
  getPrefetchTriggerInfo(block) {
    const triggers = [];
    const t = block.prefetchTriggers;
    if (t.when) {
      const exprText = getExpressionText(t.when.value);
      triggers.push(`when ${exprText}`);
    }
    if (t.idle) {
      triggers.push("on idle");
    }
    if (t.immediate) {
      triggers.push("on immediate");
    }
    if (t.timer) {
      const delay = t.timer.delay;
      triggers.push(`on timer(${delay}ms)`);
    }
    if (t.viewport) {
      const ref = t.viewport.reference;
      triggers.push(ref ? `on viewport(${ref})` : "on viewport");
    }
    if (t.interaction) {
      const ref = t.interaction.reference;
      triggers.push(ref ? `on interaction(${ref})` : "on interaction");
    }
    if (t.hover) {
      const ref = t.hover.reference;
      triggers.push(ref ? `on hover(${ref})` : "on hover");
    }
    return triggers;
  }
  visitDeferredBlockPlaceholder(block) {
    const minTime = block.minimumTime;
    const name = minTime !== null ? `@placeholder (minimum ${minTime}ms)` : "@placeholder";
    const symbol = {
      text: name,
      kind: "function",
      lspKind: TemplateLspSymbolKind.Event,
      // @placeholder → Event
      spans: [toTextSpan(block.sourceSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    (0, import_compiler4.tmplAstVisitAll)(this, block.children);
    this.popChildren();
  }
  visitDeferredBlockLoading(block) {
    const timings = [];
    if (block.afterTime !== null) {
      timings.push(`after ${block.afterTime}ms`);
    }
    if (block.minimumTime !== null) {
      timings.push(`minimum ${block.minimumTime}ms`);
    }
    const name = timings.length > 0 ? `@loading (${timings.join("; ")})` : "@loading";
    const symbol = {
      text: name,
      kind: "function",
      lspKind: TemplateLspSymbolKind.Event,
      // @loading → Event
      spans: [toTextSpan(block.sourceSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    (0, import_compiler4.tmplAstVisitAll)(this, block.children);
    this.popChildren();
  }
  visitDeferredBlockError(block) {
    const symbol = {
      text: "@error",
      kind: "function",
      lspKind: TemplateLspSymbolKind.Event,
      // @error → Event
      spans: [toTextSpan(block.sourceSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    (0, import_compiler4.tmplAstVisitAll)(this, block.children);
    this.popChildren();
  }
  visitBoundaryBlock(block) {
    const symbol = {
      text: "@boundary",
      kind: "function",
      lspKind: TemplateLspSymbolKind.Event,
      // @boundary → Event
      spans: [toTextSpan(block.mainBlockSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    (0, import_compiler4.tmplAstVisitAll)(this, block.children);
    (0, import_compiler4.tmplAstVisitAll)(this, block.errorBlocks);
    this.popChildren();
  }
  visitBoundaryErrorBlock(block) {
    const triggers = [];
    if (block.expression) {
      const exprText = getExpressionText(block.expression);
      triggers.push(`when ${exprText}`);
    }
    const name = triggers.length > 0 ? `@error (${triggers.join("; ")})` : "@error";
    const symbol = {
      text: name,
      kind: "function",
      lspKind: TemplateLspSymbolKind.Event,
      // @error → Event
      spans: [toTextSpan(block.sourceSpan)],
      nameSpan: toTextSpan(block.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    for (const contextVar of block.contextVariables) {
      this.processedVariables.add(contextVar);
      const isExplicitlyAliased = contextVar.name !== contextVar.value;
      if (isExplicitlyAliased || this.options.showImplicitForVariables) {
        const contextSymbol = {
          text: `let ${contextVar.name}`,
          kind: "local var",
          spans: [toTextSpan(contextVar.keySpan)],
          nameSpan: toTextSpan(contextVar.keySpan)
        };
        this.addSymbol(contextSymbol);
      }
    }
    (0, import_compiler4.tmplAstVisitAll)(this, block.children);
    this.popChildren();
  }
  // Elements and components
  visitElement(element) {
    const symbol = {
      text: `<${element.name}>`,
      kind: "property",
      // Use Object for elements
      lspKind: TemplateLspSymbolKind.Object,
      spans: [toTextSpan(element.sourceSpan)],
      nameSpan: toTextSpan(element.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    for (const ref of element.references) {
      ref.visit(this);
    }
    (0, import_compiler4.tmplAstVisitAll)(this, element.children);
    this.popChildren();
  }
  visitTemplate(template) {
    const structuralDirective = this.getStructuralDirectiveInfo(template);
    let name;
    let kind;
    let lspKind;
    if (structuralDirective) {
      name = structuralDirective.displayName;
      kind = "class";
      lspKind = TemplateLspSymbolKind.Class;
    } else {
      name = template.tagName ? `<${template.tagName}>` : "<ng-template>";
      kind = "property";
      lspKind = TemplateLspSymbolKind.Object;
    }
    const symbol = {
      text: name,
      kind,
      lspKind,
      spans: [toTextSpan(template.sourceSpan)],
      nameSpan: toTextSpan(template.startSourceSpan)
    };
    this.addSymbol(symbol);
    this.pushChildren(symbol);
    for (const ref of template.references) {
      ref.visit(this);
    }
    for (const variable of template.variables) {
      this.addTemplateVariableSymbol(variable, structuralDirective !== null);
    }
    (0, import_compiler4.tmplAstVisitAll)(this, template.children);
    this.popChildren();
  }
  addTemplateVariableSymbol(variable, isStructuralDirectiveTemplate) {
    const isAsSyntax = variable.valueSpan !== void 0 && variable.value !== "$implicit" ? variable.valueSpan.start.offset < variable.keySpan.start.offset : false;
    const isMicrosyntaxAlias = isStructuralDirectiveTemplate && variable.value !== "$implicit" && isAsSyntax;
    const text = isMicrosyntaxAlias ? `as ${variable.name}` : `let ${variable.name}`;
    const symbol = {
      text,
      kind: "local var",
      spans: [toTextSpan(variable.keySpan)],
      nameSpan: toTextSpan(variable.keySpan)
    };
    this.addSymbol(symbol);
  }
  /**
   * Detects structural directives and returns generic display information based
   * on microsyntax/template bindings (without directive-specific hardcoding).
   */
  getStructuralDirectiveInfo(template) {
    if (template.templateAttrs.length === 0) {
      return null;
    }
    const textAttrs = template.templateAttrs.filter((attr) => attr instanceof import_compiler4.TmplAstTextAttribute);
    const boundAttrs = template.templateAttrs.filter((attr) => attr instanceof import_compiler4.TmplAstBoundAttribute);
    const prefixAttr = textAttrs[0];
    if (prefixAttr) {
      const directiveName = prefixAttr.name;
      const directiveNameLower = directiveName.toLowerCase();
      const primaryBound = boundAttrs.find((attr) => attr.name.toLowerCase() === directiveNameLower);
      if (primaryBound) {
        const expr = getExpressionText(primaryBound.value);
        return { displayName: `*${directiveName} (${expr})`, directiveName };
      }
      const keyedBound = boundAttrs.find((attr) => {
        if (!attr.name.toLowerCase().startsWith(directiveNameLower)) {
          return false;
        }
        if (attr.name.length <= directiveName.length) {
          return false;
        }
        const keySuffix = attr.name.slice(directiveName.length);
        return /^[A-Z][A-Za-z0-9]*$/.test(keySuffix);
      });
      if (keyedBound) {
        const itemVar = template.variables.find((v) => v.value === "$implicit");
        const itemName = (itemVar == null ? void 0 : itemVar.name) || "item";
        const expr = getExpressionText(keyedBound.value);
        const rawKeyword = keyedBound.name.slice(directiveName.length);
        const keyword = rawKeyword[0].toLowerCase() + rawKeyword.slice(1);
        return {
          displayName: `*${directiveName} (let ${itemName} ${keyword} ${expr})`,
          directiveName
        };
      }
      const firstBound = boundAttrs[0];
      if (firstBound) {
        const expr = getExpressionText(firstBound.value);
        return { displayName: `*${directiveName} (${expr})`, directiveName };
      }
      return { displayName: `*${directiveName}`, directiveName };
    }
    if (boundAttrs.length > 0) {
      const firstBound = boundAttrs[0];
      const expr = getExpressionText(firstBound.value);
      return { displayName: `*${firstBound.name} (${expr})`, directiveName: firstBound.name };
    }
    return null;
  }
  visitContent(content) {
    const selector = content.selector ? ` select="${content.selector}"` : "";
    const symbol = {
      text: `<ng-content${selector}>`,
      kind: "interface",
      spans: [toTextSpan(content.sourceSpan)],
      nameSpan: toTextSpan(content.startSourceSpan)
    };
    this.addSymbol(symbol);
  }
  // Template variables and references
  visitReference(reference) {
    const symbol = {
      text: `#${reference.name}`,
      kind: "local var",
      spans: [toTextSpan(reference.sourceSpan)],
      nameSpan: toTextSpan(reference.keySpan)
    };
    this.addSymbol(symbol);
  }
  visitVariable(variable) {
    if (this.processedVariables.has(variable)) {
      return;
    }
    const symbol = {
      text: `let ${variable.name}`,
      kind: "local var",
      spans: [toTextSpan(variable.sourceSpan)],
      nameSpan: toTextSpan(variable.keySpan)
    };
    this.addSymbol(symbol);
  }
  visitLetDeclaration(decl) {
    const symbol = {
      text: `@let ${decl.name}`,
      kind: "let",
      spans: [toTextSpan(decl.sourceSpan)],
      nameSpan: toTextSpan(decl.nameSpan)
    };
    this.addSymbol(symbol);
  }
};

// packages/language-service/src/shared/linked_editing_range.js
function getLinkedEditingRangeForTemplate(templateNodes, position) {
  const target = getTargetAtPosition(templateNodes, position);
  if (target === null) {
    return null;
  }
  let element = null;
  if (target.context.kind === TargetNodeKind.ElementInTagContext) {
    element = target.context.node;
  } else if (target.context.kind === TargetNodeKind.ElementInBodyContext) {
    const potentialElement = target.context.node;
    if (isOnClosingTagName(potentialElement, position)) {
      element = potentialElement;
    }
  }
  if (element === null) {
    return null;
  }
  if (element.isSelfClosing) {
    return null;
  }
  if (!isOnTagName(element, position)) {
    return null;
  }
  const ranges = getLinkedTagNameRanges(element);
  if (ranges.length !== 2) {
    return null;
  }
  return {
    ranges,
    // Word pattern for valid tag names (letters, digits, hyphens)
    wordPattern: "[-\\w]+"
  };
}
function isOnTagName(element, position) {
  return isOnOpeningTagName(element, position) || isOnClosingTagName(element, position);
}
function isOnOpeningTagName(element, position) {
  const tagStart = element.startSourceSpan.start.offset + 1;
  const tagEnd = tagStart + element.name.length;
  return position >= tagStart && position <= tagEnd;
}
function isOnClosingTagName(element, position) {
  if (!element.endSourceSpan) {
    return false;
  }
  const tagStart = element.endSourceSpan.start.offset + 2;
  const tagEnd = tagStart + element.name.length;
  return position >= tagStart && position <= tagEnd;
}
function getLinkedTagNameRanges(element) {
  const ranges = [];
  const openStart = element.startSourceSpan.start.offset + 1;
  ranges.push({
    start: openStart,
    length: element.name.length
  });
  if (element.endSourceSpan) {
    const closeStart = element.endSourceSpan.start.offset + 2;
    ranges.push({
      start: closeStart,
      length: element.name.length
    });
  }
  return ranges;
}

// packages/language-service/src/shared/outlining_spans.js
var import_compiler5 = require("@angular/compiler");
function getOutliningSpansForTemplate(templateNodes) {
  return BlockVisitor.getBlockSpans(templateNodes);
}
var BlockVisitor = class _BlockVisitor extends import_compiler5.TmplAstRecursiveVisitor {
  constructor() {
    super(...arguments);
    __publicField(this, "blocks", []);
  }
  static getBlockSpans(templateNodes) {
    const visitor = new _BlockVisitor();
    (0, import_compiler5.tmplAstVisitAll)(visitor, templateNodes);
    const { blocks } = visitor;
    return blocks.map((block) => {
      let mainBlockSpan = block.sourceSpan;
      if (block instanceof import_compiler5.TmplAstForLoopBlock || block instanceof import_compiler5.TmplAstDeferredBlock || block instanceof import_compiler5.TmplAstBoundaryBlock) {
        mainBlockSpan = block.mainBlockSpan;
      }
      return {
        // We move the end back 1 character so we do not consume the close brace of the block in the
        // range.
        textSpan: toTextSpan(new import_compiler5.ParseSourceSpan(block.startSourceSpan.end, mainBlockSpan.end.moveBy(-1))),
        hintSpan: toTextSpan(block.startSourceSpan),
        bannerText: "...",
        autoCollapse: false,
        kind: "region"
      };
    });
  }
  visit(node) {
    if (node instanceof import_compiler5.TmplAstBlockNode && // Omit `IfBlock` because we include the branches individually
    !(node instanceof import_compiler5.TmplAstIfBlock) && // Omit `SwitchBlockCase` because we include the groups
    !(node instanceof import_compiler5.TmplAstSwitchBlockCase)) {
      this.blocks.push(node);
    }
    node.visit(this);
  }
};

// packages/language-service/src/shared/quick_info_built_ins.js
var import_compiler6 = require("@angular/compiler");
function isDollarAny(node) {
  return node instanceof import_compiler6.Call && node.receiver instanceof import_compiler6.PropertyRead && node.receiver.receiver instanceof import_compiler6.ImplicitReceiver && node.receiver.name === "$any" && node.args.length === 1;
}
function getDollarAnyQuickInfo(node) {
  return {
    name: "$any",
    kind: "method",
    type: "any",
    docString: "function to cast an expression to the `any` type",
    links: [],
    span: getTextSpanOfNode(node.receiver)
  };
}
function isDollarSafeNavigationMigration(node) {
  return node instanceof import_compiler6.Call && node.receiver instanceof import_compiler6.PropertyRead && node.receiver.receiver instanceof import_compiler6.ImplicitReceiver && node.receiver.name === "$safeNavigationMigration" && node.args.length === 1;
}
function getDollarSafeNavigationMigrationQuickInfo(node) {
  return {
    name: "$safeNavigationMigration",
    kind: "method",
    type: "null",
    docString: "function to use legacy optional chaining behavior, where ?. yields `null` rather than `undefined`",
    links: [],
    span: getTextSpanOfNode(node.receiver)
  };
}
function getNgTemplateQuickInfo(node) {
  return {
    name: "ng-template",
    kind: "template",
    docString: "The `<ng-template>` is an Angular element for rendering HTML. It is never displayed directly.",
    links: [],
    span: getTextSpanOfNode(node)
  };
}
function getBuiltInQuickInfo(node, cursorPositionInTemplate) {
  let partSpan;
  if (node instanceof import_compiler6.TmplAstDeferredTrigger) {
    if (node.prefetchSpan !== null && isWithin(cursorPositionInTemplate, node.prefetchSpan)) {
      partSpan = node.prefetchSpan;
    } else if (node.hydrateSpan && isWithin(cursorPositionInTemplate, node.hydrateSpan)) {
      partSpan = node.hydrateSpan;
    } else if (node.whenOrOnSourceSpan !== null && isWithin(cursorPositionInTemplate, node.whenOrOnSourceSpan)) {
      partSpan = node.whenOrOnSourceSpan;
    } else if (node.nameSpan !== null && isWithin(cursorPositionInTemplate, node.nameSpan)) {
      partSpan = node.nameSpan;
    } else {
      return void 0;
    }
  } else {
    if (node instanceof import_compiler6.TmplAstDeferredBlock || node instanceof import_compiler6.TmplAstDeferredBlockError || node instanceof import_compiler6.TmplAstDeferredBlockLoading || node instanceof import_compiler6.TmplAstDeferredBlockPlaceholder || node instanceof import_compiler6.TmplAstForLoopBlockEmpty && isWithin(cursorPositionInTemplate, node.nameSpan)) {
      partSpan = node.nameSpan;
    } else if (node instanceof import_compiler6.TmplAstForLoopBlock && node.trackKeywordSpan !== null && isWithin(cursorPositionInTemplate, node.trackKeywordSpan)) {
      partSpan = node.trackKeywordSpan;
    } else {
      return void 0;
    }
  }
  const partName = partSpan.toString().trim();
  const partInfo = BUILT_IN_NAMES_TO_DOC_MAP[partName];
  if (partInfo === void 0) {
    return void 0;
  }
  return {
    name: partName,
    kind: partInfo.kind,
    docString: partInfo.docString,
    links: partInfo.links,
    span: toTextSpan(partSpan)
  };
}
var triggerDescriptionPreamble = "A trigger to start loading the defer content after ";
var BUILT_IN_NAMES_TO_DOC_MAP = {
  "@defer": {
    docString: `A type of block that can be used to defer load the JavaScript for components, directives and pipes used inside a component template.`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#defer)"],
    kind: "block"
  },
  "@placeholder": {
    docString: `A block for content shown prior to defer loading (Optional)`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#placeholder)"],
    kind: "block"
  },
  "@error": {
    docString: `A block for content shown when defer loading errors occur (Optional)`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#error)"],
    kind: "block"
  },
  "@loading": {
    docString: `A block for content shown during defer loading (Optional)`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#loading)"],
    kind: "block"
  },
  "@empty": {
    docString: `A block to display when the for loop variable is empty.`,
    links: [
      "[Reference](https://angular.dev/guide/templates/control-flow#providing-a-fallback-for-for-blocks-with-the-empty-block)"
    ],
    kind: "block"
  },
  "track": {
    docString: `Keyword to control how the for loop compares items in the list to compute updates.`,
    links: [
      "[Reference](https://angular.dev/guide/templates/control-flow#why-is-track-in-for-blocks-important)"
    ],
    kind: "keyword"
  },
  "idle": {
    docString: triggerDescriptionPreamble + `the browser reports idle state. Accepts an optional timeout.`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#on-idle)"],
    kind: "trigger"
  },
  "immediate": {
    docString: triggerDescriptionPreamble + `the page finishes rendering.`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#on-immediate)"],
    kind: "trigger"
  },
  "hover": {
    docString: triggerDescriptionPreamble + `the element has been hovered.`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#on-hover)"],
    kind: "trigger"
  },
  "timer": {
    docString: triggerDescriptionPreamble + `a specific timeout.`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#on-timer)"],
    kind: "trigger"
  },
  "interaction": {
    docString: triggerDescriptionPreamble + `the element is clicked, touched, or focused.`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#on-interaction)"],
    kind: "trigger"
  },
  "viewport": {
    docString: triggerDescriptionPreamble + `the element enters the viewport.`,
    links: ["[Reference](https://angular.dev/guide/templates/defer#on-viewport)"],
    kind: "trigger"
  },
  "prefetch": {
    docString: "Keyword that indicates that the trigger configures when prefetching the defer block contents should start. You can use `on` and `when` conditions as prefetch triggers.",
    links: ["[Reference](https://angular.dev/guide/templates/defer#prefetching)"],
    kind: "keyword"
  },
  "hydrate": {
    docString: "Keyword that indicates when the block's content will be hydrated. You can use `on` and `when` conditions as hydration triggers, or `hydrate never` to disable hydration for this block.",
    links: ["[Reference](https://angular.dev/guide/incremental-hydration)"],
    kind: "keyword"
  },
  "when": {
    docString: "Keyword that starts the expression-based trigger section. Should be followed by an expression that returns a boolean.",
    links: ["[Reference](https://angular.dev/guide/templates/defer#triggers)"],
    kind: "keyword"
  },
  "on": {
    docString: "Keyword that starts the event-based trigger section. Should be followed by one of the built-in triggers.",
    links: ["[Reference](https://angular.dev/guide/templates/defer#triggers)"],
    kind: "keyword"
  }
};

// packages/language-service/src/shared/rename_utils.js
var import_compiler7 = require("@angular/compiler");
function getRenameTextAndSpanAtPosition(node, position) {
  if (node instanceof import_compiler7.TmplAstBoundAttribute || node instanceof import_compiler7.TmplAstTextAttribute || node instanceof import_compiler7.TmplAstBoundEvent) {
    return node.keySpan === void 0 ? null : { text: node.name, span: toTextSpan(node.keySpan) };
  } else if (node instanceof import_compiler7.TmplAstLetDeclaration && isWithin(position, node.nameSpan)) {
    return { text: node.nameSpan.toString(), span: toTextSpan(node.nameSpan) };
  } else if (node instanceof import_compiler7.TmplAstVariable || node instanceof import_compiler7.TmplAstReference) {
    if (isWithin(position, node.keySpan)) {
      return { text: node.keySpan.toString(), span: toTextSpan(node.keySpan) };
    } else if (node.valueSpan && isWithin(position, node.valueSpan)) {
      return { text: node.valueSpan.toString(), span: toTextSpan(node.valueSpan) };
    }
  } else if (node instanceof import_compiler7.PropertyRead || node instanceof import_compiler7.SafePropertyRead || node instanceof import_compiler7.BindingPipe) {
    return { text: node.name, span: toTextSpan(node.nameSpan) };
  } else if (node instanceof import_compiler7.Binary && node.operation === "=" && node.left instanceof import_compiler7.PropertyRead) {
    return getRenameTextAndSpanAtPosition(node.left, position);
  } else if (node instanceof import_compiler7.LiteralPrimitive) {
    const span = toTextSpan(node.sourceSpan);
    if (typeof node.value === "string") {
      span.start += 1;
      span.length -= 2;
    }
    return { text: `${node.value}`, span };
  } else if (node instanceof import_compiler7.TmplAstElement) {
    return { text: node.name, span: toTextSpan(node.startSourceSpan) };
  }
  return null;
}

// packages/language-service/src/shared/signature_help.js
var import_compiler8 = require("@angular/compiler");
var import_hybrid_analysis2 = require("@angular/compiler-cli/private/hybrid_analysis");
var import_typescript2 = __toESM(require("typescript"));

// packages/language-service/src/shared/tcb_utils.js
var import_hybrid_analysis = require("@angular/compiler-cli/private/hybrid_analysis");
var import_typescript = __toESM(require("typescript"));
function findTightestNode(node, position) {
  var _a;
  if (node.getStart() <= position && position < node.getEnd()) {
    return (_a = node.forEachChild((c) => findTightestNode(c, position))) != null ? _a : node;
  }
  return void 0;
}
function getParentClassDeclaration(startNode) {
  let curr = startNode;
  while (curr !== void 0) {
    if (import_typescript.default.isClassDeclaration(curr)) {
      return curr;
    }
    curr = curr.parent;
  }
  return void 0;
}
function unwrapTcbSpanTarget(sf, startOffset) {
  const tcbNode = findTightestNode(sf, startOffset);
  if (tcbNode === void 0 || (0, import_hybrid_analysis.hasExpressionIdentifier)(sf, tcbNode, import_hybrid_analysis.ExpressionIdentifier.EVENT_PARAMETER)) {
    return null;
  }
  if ((0, import_hybrid_analysis.hasExpressionIdentifier)(sf, tcbNode, import_hybrid_analysis.ExpressionIdentifier.VARIABLE_AS_EXPRESSION)) {
    let curr = tcbNode;
    while (curr !== void 0 && !import_typescript.default.isVariableDeclaration(curr)) {
      curr = curr.parent;
    }
    if (curr !== void 0 && import_typescript.default.isVariableDeclaration(curr)) {
      const nameNode = curr.name;
      const start2 = nameNode.getStart(sf);
      return {
        node: nameNode,
        span: { start: start2, length: nameNode.getEnd() - start2 },
        wasUnwrapped: true
      };
    }
  }
  const start = tcbNode.getStart(sf);
  return {
    node: tcbNode,
    span: { start, length: tcbNode.getEnd() - start },
    wasUnwrapped: false
  };
}

// packages/language-service/src/shared/signature_help.js
function resolveSignatureHelpTarget(target, symbol, tcbSf) {
  var _a, _b;
  if (symbol === null || symbol.kind !== import_hybrid_analysis2.SymbolKind.Expression || !symbol.tcbLocation) {
    return null;
  }
  switch (target.context.kind) {
    case TargetNodeKind.RawExpression: {
      let callExpr = null;
      const parents = target.context.parents;
      for (let i = parents.length - 1; i >= 0; i--) {
        const parent = parents[i];
        if (parent instanceof import_compiler8.Call || parent instanceof import_compiler8.SafeCall) {
          callExpr = parent;
          break;
        }
      }
      if (callExpr === null) {
        return null;
      }
      return {
        shimPosition: symbol.tcbLocation.positionInFile,
        callExpr
      };
    }
    case TargetNodeKind.CallExpressionInArgContext: {
      if (tcbSf === void 0) {
        return null;
      }
      let shimNode = (_a = findTightestNode(tcbSf, symbol.tcbLocation.positionInFile)) != null ? _a : null;
      while (shimNode !== null) {
        if (import_typescript2.default.isCallExpression(shimNode)) {
          break;
        }
        shimNode = (_b = shimNode.parent) != null ? _b : null;
      }
      if (shimNode === null || !import_typescript2.default.isCallExpression(shimNode)) {
        return null;
      }
      return {
        shimPosition: shimNode.arguments.pos,
        callExpr: target.context.node
      };
    }
    default:
      return null;
  }
}

// packages/language-service/src/shared/smart_selection.js
var import_compiler9 = require("@angular/compiler");
function getSelectionRangeForTemplate(templateNodes, position) {
  const spans = SelectionSpanVisitor.getSpansContainingPosition(templateNodes, position);
  if (spans.length === 0) {
    return void 0;
  }
  spans.sort((a, b) => a.length - b.length);
  let result = void 0;
  let innermost = void 0;
  for (const textSpan of spans) {
    if (result !== void 0) {
      const prev = result.textSpan;
      const isSameSpan = textSpan.start === prev.start && textSpan.length === prev.length;
      const containsPrev = textSpan.start <= prev.start && textSpan.start + textSpan.length >= prev.start + prev.length;
      if (isSameSpan || !containsPrev) {
        continue;
      }
    }
    const range = { textSpan };
    if (result === void 0) {
      innermost = range;
    } else {
      result.parent = range;
    }
    result = range;
  }
  return innermost;
}
var SelectionSpanVisitor = class _SelectionSpanVisitor extends import_compiler9.TmplAstRecursiveVisitor {
  constructor(position) {
    super();
    __publicField(this, "position");
    __publicField(this, "spans", []);
    this.position = position;
  }
  static getSpansContainingPosition(templateNodes, position) {
    const visitor = new _SelectionSpanVisitor(position);
    (0, import_compiler9.tmplAstVisitAll)(visitor, templateNodes);
    return visitor.spans;
  }
  addSpan(start, end) {
    if (start <= this.position && this.position <= end && end > start) {
      this.spans.push({ start, length: end - start });
    }
  }
  visit(node) {
    const { sourceSpan } = node;
    if (this.position < sourceSpan.start.offset || this.position > sourceSpan.end.offset) {
      return;
    }
    this.addSpan(sourceSpan.start.offset, sourceSpan.end.offset);
    if (node instanceof import_compiler9.TmplAstBlockNode && !(node instanceof import_compiler9.TmplAstIfBlock)) {
      let endSpan = node.endSourceSpan;
      if (node instanceof import_compiler9.TmplAstForLoopBlock || node instanceof import_compiler9.TmplAstDeferredBlock || node instanceof import_compiler9.TmplAstBoundaryBlock) {
        this.addSpan(node.mainBlockSpan.start.offset, node.mainBlockSpan.end.offset);
        endSpan = node.mainBlockSpan;
      }
      if (endSpan !== null) {
        const contentEnd = endSpan === node.endSourceSpan ? endSpan.start.offset : endSpan.end.offset - 1;
        this.addSpan(node.startSourceSpan.end.offset, contentEnd);
      }
    } else if (node instanceof import_compiler9.TmplAstElement || node instanceof import_compiler9.TmplAstTemplate) {
      if (node.endSourceSpan !== null && node.endSourceSpan !== node.startSourceSpan) {
        this.addSpan(node.startSourceSpan.end.offset, node.endSourceSpan.start.offset);
      }
    }
    this.visitExpression(node);
    node.visit(this);
  }
  /**
   * Adds the spans of the expression AST nodes attached to a template node so
   * that the selection can expand within e.g. `{{ user.address.city }}` or
   * `(click)="save(item)"` one step at a time.
   */
  visitExpression(node) {
    let expression = null;
    if (node instanceof import_compiler9.TmplAstBoundText) {
      expression = node.value;
    } else if (node instanceof import_compiler9.TmplAstBoundAttribute) {
      expression = node.value;
    } else if (node instanceof import_compiler9.TmplAstBoundEvent) {
      expression = node.handler;
    } else if (node instanceof import_compiler9.TmplAstIfBlockBranch) {
      expression = node.expression;
    } else if (node instanceof import_compiler9.TmplAstForLoopBlock) {
      expression = node.expression;
    } else if (node instanceof import_compiler9.TmplAstSwitchBlock) {
      expression = node.expression;
    } else if (node instanceof import_compiler9.TmplAstSwitchBlockCase) {
      expression = node.expression;
    } else if (node instanceof import_compiler9.TmplAstLetDeclaration) {
      expression = node.value;
    }
    if (expression !== null) {
      new ExpressionSpanVisitor(this.position, this.spans).visit(expression);
    }
  }
};
var ExpressionSpanVisitor = class extends import_compiler9.RecursiveAstVisitor {
  constructor(position, spans) {
    super();
    __publicField(this, "position");
    __publicField(this, "spans");
    this.position = position;
    this.spans = spans;
  }
  visit(ast) {
    if (ast instanceof import_compiler9.ASTWithSource) {
      this.visit(ast.ast);
      return;
    }
    if (ast instanceof import_compiler9.ImplicitReceiver || ast instanceof import_compiler9.ThisReceiver) {
      return;
    }
    const { start, end } = ast.sourceSpan;
    if (start <= this.position && this.position <= end && end > start) {
      this.spans.push({ start, length: end - start });
    }
    ast.visit(this);
  }
};

// packages/language-service/src/shared/tcb_target.js
var import_compiler10 = require("@angular/compiler");
var import_hybrid_analysis3 = require("@angular/compiler-cli/private/hybrid_analysis");
var import_typescript3 = __toESM(require("typescript"));
function findFirstMatchingNodeForSourceSpan(tcb, sourceSpan) {
  return (0, import_hybrid_analysis3.findFirstMatchingNode)(tcb, {
    withSpan: sourceSpan,
    filter: (node) => true
  });
}
function getTcbNodesOfTemplateAtPosition(templateNodes, position, tcb) {
  var _a;
  const target = getTargetAtPosition(templateNodes, position);
  if (target === null) {
    return null;
  }
  const tcbNodes = [];
  if (target.context.kind === TargetNodeKind.RawExpression) {
    const targetNode = target.context.node;
    if (targetNode instanceof import_compiler10.PropertyRead) {
      const tsNode = (0, import_hybrid_analysis3.findFirstMatchingNode)(tcb, {
        withSpan: targetNode.nameSpan,
        filter: (node) => import_typescript3.default.isPropertyAccessExpression(node)
      });
      tcbNodes.push((_a = tsNode == null ? void 0 : tsNode.name) != null ? _a : null);
    } else {
      tcbNodes.push(findFirstMatchingNodeForSourceSpan(tcb, target.context.node.sourceSpan));
    }
  } else if (target.context.kind === TargetNodeKind.TwoWayBindingContext) {
    const targetNodes = target.context.nodes.map((n) => n.sourceSpan).map((node) => findFirstMatchingNodeForSourceSpan(tcb, node));
    tcbNodes.push(...targetNodes);
  } else {
    tcbNodes.push(findFirstMatchingNodeForSourceSpan(tcb, target.context.node.sourceSpan));
  }
  return {
    nodes: tcbNodes.filter((n) => n !== null),
    componentTcbNode: tcb
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AsciiSortPriority,
  AttributeCompletionKind,
  BLOCKS_WITHOUT_PARENS,
  BLOCKS_WITH_PARENS,
  BLOCK_COMPLETION_KEYWORDS,
  BUILT_IN_NAMES_TO_DOC_MAP,
  CompletionNodeContext,
  TargetNodeKind,
  TemplateLspSymbolKind,
  TemplateSymbolVisitor,
  buildBlockSnippet,
  findTightestNode,
  getBlockCompletionsForParent,
  getBuiltInQuickInfo,
  getDirectiveMatchesForAttribute,
  getDirectiveMatchesForElementTag,
  getDocumentSymbolsForTemplate,
  getDollarAnyQuickInfo,
  getDollarSafeNavigationMigrationQuickInfo,
  getLinkedEditingRangeForTemplate,
  getNgTemplateQuickInfo,
  getOutliningSpansForTemplate,
  getParentClassDeclaration,
  getRenameTextAndSpanAtPosition,
  getSelectionRangeForTemplate,
  getStructuralAttributes,
  getTargetAtPosition,
  getTcbNodesOfTemplateAtPosition,
  getTextSpanOfNode,
  isBoundEventWithSyntheticHandler,
  isDollarAny,
  isDollarEvent,
  isDollarSafeNavigationMigration,
  isExpressionNode,
  isTemplateNode,
  isTemplateNodeWithKeyAndValue,
  isWithin,
  isWithinKey,
  isWithinKeyValue,
  makeElementSelector,
  nodeContextFromTarget,
  resolveSignatureHelpTarget,
  selectorAttributes,
  shouldIncludeAttributeCompletion,
  stripBindingSugar,
  toAttributeCssSelector,
  toTextSpan,
  unwrapTcbSpanTarget
});
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
//# sourceMappingURL=private_bundle.js.map
