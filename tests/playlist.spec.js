const { test, expect } = require('@playwright/test');
const { parseDurationToSeconds } = require('../utils/helpers');

test.describe('Playlist App Functional Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Search Functionality: Filter available tracks', async ({ page }) => {
    const searchTerm = 'Winter Winds';
    const searchInput = page.locator('input[type="text"]');
    
    await searchInput.fill(searchTerm);
    await page.keyboard.press('Enter')

    // Verify only matching tracks are displayed
    const trackNames = page.locator(`p:has-text("${searchTerm}")`);
    const count = await trackNames.count();
    
    for (let i = 0; i < count; i++) {
      const text = await trackNames.nth(i).innerText();
      expect(text.toLowerCase()).toContain(searchTerm.toLowerCase());
    }
  });

  test("Add Track: Add track to Your Playlist using plus button", async ({ page }) => {
    // Locate the first track's name and its add button
    const firstTrack = await page.locator('button').filter({ hasText: '+' }).first();
    const trackName = await page.locator('body > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > p:nth-child(1)').innerText();

    await firstTrack.click();

    // Verify track appears in "Your Playlist" section
    const playlistTrack = page.locator(`//div[@id=\'playlist\']//p[@class=\'MuiTypography-root MuiTypography-body1 css-3ffyn9\'][normalize-space()=\'${trackName}\']`);
    await expect(playlistTrack).toBeVisible();
  });

  test('Duration: Verify total duration calculation in seconds', async ({ page }) => {
    // 1. Add multiple tracks to the playlist
    const tracksToClick = await page.locator('button').filter({ hasText: '+' });
    
    // Add first 3 tracks
    for (let i = 0; i < 3; i++) {
      await tracksToClick.nth(i).click();
    }

    // 2. Get durations from tracks inside the "Your Playlist" section
    const playlistTracks = page.locator('//p[text()="Your playlist"]/../../div/div');
    const trackCount = await playlistTracks.count();
    
    let expectedTotalSeconds = 0;

    for (let i = 0; i < trackCount; i++) {
      const trackInfo = await playlistTracks.nth(i).locator('xpath=.//div[3]/p').innerText();
      // Regex to extract mm:ss format
      const durationMatch = trackInfo.match(/\d+:\d+/);
      if (durationMatch) {
        expectedTotalSeconds += parseDurationToSeconds(durationMatch[0]);
      }
    }

    // 3. Verify total duration displayed in UI
    const totalDurationElement = page.locator('//p[@id=\'playlist-duration\']'); 
    const displayedTotalText = await totalDurationElement.innerText();
    
    // Extract number
    const displayedTotal = parseInt(displayedTotalText);
    
    await expect(displayedTotal).toBe(expectedTotalSeconds);
  });
});