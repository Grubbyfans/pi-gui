import { translate, useTranslation, type Translate } from "../../i18n";
import type { SessionExtensionNoticeRecord } from "../../../contracts/desktop-state";

// Same words terminal pi prints before a warning or error notify; info has none.
function noticeLevelPrefixes(
  t: Translate = translate,
): Record<SessionExtensionNoticeRecord["level"], string | undefined> {
  return {
    info: undefined,
    warning: `${t("common.warning")}:`,
    error: `${t("common.error")}:`,
  };
}

/** Draws `ctx.ui.notify` toasts above the composer. Main adds and expires them. */
export function ExtensionNotices({
  notices,
}: {
  readonly notices?: readonly SessionExtensionNoticeRecord[];
}) {
  const { t } = useTranslation();
  const prefixes = noticeLevelPrefixes(t);
  // The live region stays mounted so screen readers announce notices as they arrive.
  return (
    <div className="extension-notices" data-testid="extension-notices" role="status">
      {notices?.map((notice) => {
        const prefix = prefixes[notice.level];
        return (
          <div
            className="extension-notice"
            data-level={notice.level}
            data-testid="extension-notice"
            key={notice.id}
          >
            {prefix ? <span className="extension-notice__level">{prefix}</span> : null}
            <span className="extension-notice__message">{notice.message}</span>
          </div>
        );
      })}
    </div>
  );
}
