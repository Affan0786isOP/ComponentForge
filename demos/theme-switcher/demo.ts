import { createThemeController } from '../../components/theme-switcher/theme-controller';
const controller = createThemeController();
const toggle = document.querySelector<HTMLButtonElement>('#theme-toggle')!;
controller.bindToggle(toggle);
// Expose only in this demo for lifecycle and programmatic API verification.
Object.assign(window, { themeController: controller });
