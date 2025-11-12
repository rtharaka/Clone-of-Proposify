
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Capture console logs
        page.on('console', lambda msg: print(f"Browser Console: {msg.text}"))

        await page.goto('http://localhost:3000')
        await page.screenshot(path='verification/dashboard_page.png')

        await browser.close()

if __name__ == '__main__':
    asyncio.run(main())
