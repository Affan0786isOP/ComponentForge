import { test, expect, type Page } from '@playwright/test';
import type { ThemeController } from '../components/theme-switcher/theme-controller';
declare global { interface Window { themeController: ThemeController; transitionCalls?: number; } }

const demo = '/demos/theme-switcher/demo.html';
const react = '/demos/theme-switcher/react.html';
const root = (page: Page) => page.locator('html');
const toggle = (page: Page) => page.locator('#theme-toggle');
const theme = (page: Page, value: 'light' | 'dark') => expect(root(page)).toHaveAttribute('data-theme', value);
async function ready(page: Page, url = demo) {
  await page.goto(url);
  await expect(toggle(page)).toBeVisible();
}
async function disableTransition(page: Page) {
  await page.addInitScript(() => Object.defineProperty(document, 'startViewTransition', { value: undefined, configurable: true }));
}
test('light by default, manual state persists and updates icons, chrome, favicon and glass', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await ready(page);
  await theme(page, 'light');
  await expect(toggle(page)).toHaveAccessibleName('Switch to dark theme');
  await expect(toggle(page).locator('[data-theme-icon=moon]')).toBeVisible();
  await toggle(page).click();
  await theme(page, 'dark');
  await expect(root(page)).toHaveClass('dark');
  await expect(root(page)).toHaveCSS('color-scheme', 'dark');
  await expect(toggle(page)).toHaveAccessibleName('Switch to light theme');
  await expect(toggle(page).locator('[data-theme-icon=sun]')).toBeVisible();
  await expect(toggle(page).locator('[data-theme-icon=moon]')).toBeHidden();
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', '#191919');
  await expect(page.locator('meta[name=color-scheme]')).toHaveAttribute('content', 'dark');
  await expect(page.locator('[data-adaptive-favicon]')).toHaveAttribute('href', '/theme-dark.svg');
  await expect(page.locator('header')).toHaveCSS('color', 'rgb(238, 238, 235)');
  await page.reload();
  await theme(page, 'dark');
  await toggle(page).click();
  await theme(page, 'light');
  await expect(page.locator('[data-adaptive-favicon]')).toHaveAttribute('href', '/theme-light.svg');
  await expect(root(page)).not.toHaveClass('dark');
});
test('first paint restores dark without loading the runtime module', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('componentforge-theme','dark'));
  await page.route('**/demo.ts', route => route.abort());
  await page.goto(demo);
  await theme(page,'dark');
  await expect(page.locator('html')).toHaveCSS('background-color','rgb(25, 25, 25)');
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content','#191919');
  await expect(page.locator('[data-adaptive-favicon]')).toHaveAttribute('href','/theme-dark.svg');
  await expect(toggle(page)).toBeHidden();
});
test('unsupported API falls back and keyboard keeps focus', async ({ page }) => {
  await disableTransition(page);
  await ready(page);
  await toggle(page).focus();
  await toggle(page).press('Enter');
  await theme(page,'dark');
  await expect(toggle(page)).toBeFocused();
  await toggle(page).press('Space');
  await theme(page,'light');
  await expect(toggle(page)).toBeFocused();
});
test('reduced motion never invokes the transition API or icon animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.addInitScript(() => {
    window.transitionCalls = 0;
    Object.defineProperty(document,'startViewTransition',{ value: () => { window.transitionCalls!++; throw new Error('not allowed'); }, configurable: true });
  });
  await ready(page);
  await toggle(page).click();
  await theme(page,'dark');
  expect(await page.evaluate(() => window.transitionCalls)).toBe(0);
  expect(await toggle(page).evaluate(el => el.getAnimations({subtree:true}).length)).toBe(0);
});
test('cross-tab and restored history sync, including storage removal', async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await ready(page);
  const other = await context.newPage();
  await other.emulateMedia({ reducedMotion: 'reduce' });
  await ready(other);
  await toggle(other).click();
  await theme(page,'dark');
  await expect(page.locator('[data-adaptive-favicon]')).toHaveAttribute('href','/theme-dark.svg');
  await other.evaluate(() => localStorage.removeItem('componentforge-theme'));
  await theme(page,'light');
  await page.evaluate(() => {
    localStorage.setItem('componentforge-theme','dark');
    window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));
  });
  await theme(page,'dark');
  await other.close();
});
test('blocked storage still permits switching', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window,'localStorage',{get:()=>{throw new Error('blocked');}});
  });
  await ready(page);
  await toggle(page).press('Enter');
  await theme(page,'dark');
  await toggle(page).press('Enter');
  await theme(page,'light');
});
test('mobile touch toggle retains a 44px hit target and no horizontal overflow', async ({ browser }, testInfo) => {
  const context = await browser.newContext({ viewport: { width: 320, height: 720 }, hasTouch: true, reducedMotion:'reduce' });
  const page = await context.newPage();
  await ready(page);
  const before=await toggle(page).boundingBox();
  expect(before?.width).toBe(44);
  expect(before?.height).toBe(44);
  await toggle(page).tap();
  await theme(page,'dark');
  expect(await toggle(page).boundingBox()).toEqual(before);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({path:testInfo.outputPath('mobile-dark.png')});
  await context.close();
});
test('radial animation follows the pointer when supported, and falls back otherwise', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'no-preference' });
  await ready(page);
  const supported=await page.evaluate(()=>typeof document.startViewTransition==='function');
  const box=(await toggle(page).boundingBox())!;
  const x=Math.round(box.x+8), y=Math.round(box.y+8);
  await page.mouse.click(x,y);
  await theme(page,'dark');
  if (supported) {
    await expect.poll(()=>page.evaluate(()=>{
      const animation=document.documentElement.getAnimations({subtree:true}).find(a=>a.effect instanceof KeyframeEffect && a.effect.pseudoElement==='::view-transition-new(root)');
      const effect=animation?.effect as KeyframeEffect | undefined;
      if(!effect)return null;
      return {clip:effect.getKeyframes()[0]?.clipPath, duration:effect.getTiming().duration};
    })).toEqual({clip:`circle(0px at ${x}px ${y}px)`,duration:900});
  }
  await expect(root(page)).not.toHaveAttribute('data-cf-theme-transition','');
});
test('rapid reversals converge to the last requested theme', async ({ page }) => {
  await ready(page);
  await page.evaluate(async()=>{
    const c=window.themeController;
    await Promise.all([c.setTheme('dark',{x:30,y:30}),c.setTheme('light',{x:30,y:30}),c.setTheme('dark',{x:30,y:30})]);
  });
  await theme(page,'dark');
  await expect(root(page)).not.toHaveAttribute('data-cf-theme-transition','');
  expect(await page.evaluate(()=>localStorage.getItem('componentforge-theme'))).toBe('dark');
});
test('mid-flight reduced motion settles immediately', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'no-preference' });
  await ready(page);
  await page.evaluate(()=>{ void window.themeController.setTheme('dark',{x:10,y:10}); });
  await page.emulateMedia({reducedMotion:'reduce'});
  await theme(page,'dark');
  await expect(root(page)).not.toHaveAttribute('data-cf-theme-transition','');
});
test('failed transition settles and removes marker', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(document,'startViewTransition',{value:()=>{throw new Error('transition failed');},configurable:true}));
  await ready(page);
  await toggle(page).click();
  await theme(page,'dark');
  await expect(root(page)).not.toHaveAttribute('data-cf-theme-transition','');
});
test('destroy removes handlers and permits React strict-mode remount', async ({ page }) => {
  const errors:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.emulateMedia({ reducedMotion:'reduce' });
  await ready(page,react);
  await toggle(page).click();
  await theme(page,'dark');
  await page.getByRole('button',{name:'Unmount toggle'}).click();
  await expect(toggle(page)).toHaveCount(0);
  await page.getByRole('button',{name:'Mount toggle'}).click();
  await expect(toggle(page)).toHaveAccessibleName('Switch to light theme');
  await toggle(page).click();
  await theme(page,'light');
  expect(errors).toEqual([]);
});
test('destroy cancels pending work and leaves no active listener', async ({ page }) => {
  await ready(page);
  await page.evaluate(()=>{
    const c=window.themeController;
    c.destroy();
    document.querySelector<HTMLButtonElement>('#theme-toggle')!.click();
    localStorage.setItem('componentforge-theme','dark');
    window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));
  });
  await theme(page,'light');
  await expect(toggle(page)).toBeHidden();
  await expect(root(page)).not.toHaveAttribute('data-cf-theme-transition','');
});
test('custom default, storage key and metadata opt-outs match bootstrap and controller', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.route('**/demo.html', async route => {
    const response = await route.fetch();
    const html = (await response.text()).replace('data-theme="light" data-cf-theme-dark-class="dark"',
      'data-theme="light" data-cf-theme-dark-class="night" data-cf-theme-default="dark" data-cf-theme-storage="custom-theme" data-cf-theme-favicon="false" data-cf-theme-chrome="false"');
    await route.fulfill({response,body:html});
  });
  await page.addInitScript(() => localStorage.setItem('componentforge-theme','light'));
  await ready(page);
  await theme(page,'dark');
  await expect(root(page)).toHaveClass('night');
  await expect(page.locator('[data-adaptive-favicon]')).toHaveAttribute('href','/theme-light.svg');
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content','#F6F5F3');
  await toggle(page).click();
  await theme(page,'light');
  expect(await page.evaluate(()=>localStorage.getItem('custom-theme'))).toBe('light');
  await page.reload();
  await theme(page,'light');
});
test('multiple bound controls stay in sync and stale cleanup is harmless', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await ready(page);
  await page.evaluate(()=>{
    const c=window.themeController;
    const second=document.querySelector<HTMLButtonElement>('#theme-toggle')!.cloneNode(true) as HTMLButtonElement;
    second.id='second-toggle';
    document.body.append(second);
    const cleanup=c.bindToggle(second);
    cleanup();
    c.bindToggle(second);
    cleanup();
  });
  const second=page.locator('#second-toggle');
  await expect(second).toBeVisible();
  await second.click();
  await theme(page,'dark');
  await expect(toggle(page)).toHaveAccessibleName('Switch to light theme');
  await expect(second).toHaveAccessibleName('Switch to light theme');
  await toggle(page).click();
  await theme(page,'light');
  await expect(second).toHaveAccessibleName('Switch to dark theme');
});
