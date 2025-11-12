from playwright.sync_api import Page, expect, sync_playwright

def verify_dashboard_page(page: Page):
  """
  This script verifies that the Dashboard page loads correctly and captures console output.
  """
  console_messages = []
  page.on("console", lambda msg: console_messages.append(msg.text))

  page.goto("http://localhost:3000")
  expect(page).to_have_title("React App")
  page.screenshot(path="verification/dashboard_page.png")

  print("Console messages:")
  for msg in console_messages:
    print(msg)

if __name__ == "__main__":
  with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    try:
      verify_dashboard_page(page)
    finally:
      browser.close()
