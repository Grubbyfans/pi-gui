import { join } from "node:path";
import { expect, test } from "@playwright/test";
import {
  desktopShortcut,
  launchPackagedDesktop,
  makeUserDataDir,
  makeWorkspace,
  seedAgentDir,
} from "../helpers/electron-app";

test("packaged DeepSeek settings work without provider environment variables and retain Chinese", async () => {
  test.setTimeout(90_000);
  const userDataDir = await makeUserDataDir("pi-gui-packaged-provider-");
  const agentDir = join(userDataDir, "agent");
  const workspacePath = await makeWorkspace("packaged-provider-settings");
  await seedAgentDir(agentDir, {
    withOpenAiAuth: false,
    withDefaultModel: false,
    enabledModels: [],
  });
  const launch = () =>
    launchPackagedDesktop(userDataDir, {
      agentDir,
      initialWorkspaces: [workspacePath],
      scrubProviderEnv: true,
      envOverrides: { PI_APP_TEST_MODE: undefined },
    });
  const first = await launch();
  try {
    await first.focusWindow();
    const window = await first.firstWindow();
    await window.keyboard.press(desktopShortcut(","));
    await window.getByRole("button", { name: /^(Appearance|外观)$/ }).click();
    await window.getByRole("combobox", { name: /^(Language|语言)$/ }).selectOption("en");
    await window.getByRole("button", { name: "Providers", exact: true }).click();
    await window.getByLabel("Search providers").fill("deepseek");
    await window.getByRole("button", { name: "Set API key", exact: true }).click();
    const dialog = window.getByTestId("provider-api-key-dialog");
    await expect(dialog.locator("input")).toHaveAttribute("type", "password");
    await dialog.locator("input").fill("test-packaged-deepseek-key");
    await dialog.getByRole("button", { name: "Set API key", exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await expect(window.getByRole("button", { name: "Manage", exact: true })).toBeVisible();
    await window.getByRole("button", { name: "Models", exact: true }).click();
    await window.getByLabel("Search models").fill("deepseek");
    await expect(window.getByRole("switch", { name: /^Enable deepseek\// }).first()).toBeChecked();
    await window.getByRole("button", { name: "Appearance", exact: true }).click();
    await window.getByRole("combobox", { name: "Language", exact: true }).selectOption("zh-CN");
  } finally {
    await first.close();
  }
  const second = await launch();
  try {
    await second.focusWindow();
    const window = await second.firstWindow();
    await expect(window.locator("html")).toHaveAttribute("lang", "zh-CN");
    await window.keyboard.press(desktopShortcut(","));
    await window.getByRole("button", { name: "提供方", exact: true }).click();
    await window.getByLabel("搜索提供方").fill("deepseek");
    await window.getByRole("button", { name: "管理", exact: true }).click();
    const dialog = window.getByTestId("provider-api-key-dialog");
    await expect(dialog.locator("input")).toHaveValue("");
    await dialog.getByRole("button", { name: "移除已保存的密钥", exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await expect(window.getByRole("button", { name: "设置 API 密钥", exact: true })).toBeVisible();
  } finally {
    await second.close();
  }
});
