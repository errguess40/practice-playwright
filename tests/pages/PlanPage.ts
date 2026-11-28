// pages/PlanPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PlanPage extends BasePage {

  public static async initialize(page: Page): Promise<PlanPage> {
    return new PlanPage(page);
  }

  private constructor(page: Page) {
    super(page);
  }

  public async navigateToReserve(planName: string): Promise<Page> {
    const planContainer = this.getPlanContainer(planName);
    const link = planContainer.locator('a').filter({ hasText: /このプランで予約/ });
    const pagePromise = this.page.waitForEvent('popup');
    await link.click();
    return pagePromise;
  }

  public getPlanName(planName: string): Locator {
    return this.page.locator('h5').filter({ hasText: planName });
  }

  private getPlanContainer(planName: string): Locator {
    const planNameLocator = this.page.locator('h5').filter({ hasText: planName });
    return planNameLocator.locator('..').locator('..');
  }

  public getPlanPrice(planName: string): Locator {
    const planContainer = this.getPlanContainer(planName);
    return planContainer.locator('li').filter({ hasText: /円/ });
  }

  public getPlanCapacity(planName: string): Locator {
    const planContainer = this.getPlanContainer(planName);
    return planContainer.locator('li').filter({ hasText: /名様/ });
  }

  public getPlanRoomType(planName: string, roomType: string): Locator {
    const planContainer = this.getPlanContainer(planName);
    return planContainer.locator('li').filter({ hasText: new RegExp(roomType.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))});
  }
}
