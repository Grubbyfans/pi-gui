import type { ComponentType, ReactNode } from "react";
import { BUILTIN_TOOL_KINDS, type BuiltinToolKind } from "../../../contracts/workbench";
import { translate, type MessageKey, type Translate } from "../../i18n";
import { DiffIcon, FileIcon, TerminalIcon } from "../../ui/icons";

interface BuiltinToolDefinition {
  readonly labelKey: MessageKey;
  /** Shown in the tool chooser. */
  readonly descriptionKey: MessageKey;
  readonly Icon: ComponentType;
  /** Key that toggles the tool with the platform modifier, when it has one. */
  readonly shortcutKey?: string;
}

/** Presentation for every built-in tool; a missing kind fails the build. */
export const BUILTIN_TOOLS: Record<BuiltinToolKind, BuiltinToolDefinition> = {
  files: {
    labelKey: "workbench.tools.files",
    descriptionKey: "workbench.tools.files-description",
    Icon: FileIcon,
  },
  changes: {
    labelKey: "common.review",
    descriptionKey: "workbench.tools.review-description",
    Icon: DiffIcon,
    shortcutKey: "R",
  },
  terminal: {
    labelKey: "workbench.tools.terminal",
    descriptionKey: "workbench.tools.terminal-description",
    Icon: TerminalIcon,
    shortcutKey: "J",
  },
};

export interface BuiltinToolEntry {
  readonly kind: BuiltinToolKind;
  readonly label: string;
  readonly description: string;
  readonly Icon: ComponentType;
  readonly shortcutKey?: string;
}

/** Chooser order follows the contract's kind list. */
export function builtinToolEntries(t: Translate = translate): readonly BuiltinToolEntry[] {
  return BUILTIN_TOOL_KINDS.map((kind) => {
    const tool = BUILTIN_TOOLS[kind];
    return {
      kind,
      label: t(tool.labelKey),
      description: t(tool.descriptionKey),
      Icon: tool.Icon,
      shortcutKey: tool.shortcutKey,
    };
  });
}

/** Default-locale entries for callers that have no translator to pass. */
export const BUILTIN_TOOL_ENTRIES = builtinToolEntries();

/** The composition root supplies one panel per built-in tool; rendered only while selected. */
type BuiltinToolPanels = Record<BuiltinToolKind, () => ReactNode>;

/** Requires a panel for every built-in kind, so a new tool cannot silently render nothing. */
export function renderBuiltinToolPanel(
  kind: BuiltinToolKind,
  panels: BuiltinToolPanels,
): ReactNode {
  return panels[kind]();
}
