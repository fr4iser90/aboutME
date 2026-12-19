const { chromium } = require('playwright');

async function debugFloatingHeroDragArea() {
  console.log('🔍 Debugging FloatingHero Drag Area...\n');
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  try {
    // Navigate to the portfolio
    console.log('📱 Navigating to localhost:3000...');
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
    
    // Wait for FloatingHero to load
    await page.waitForSelector('[data-floating-hero]', { timeout: 5000 });
    console.log('✅ FloatingHero loaded!\n');
    
    // Get outer container dimensions
    const outerContainer = await page.evaluate(() => {
      const element = document.querySelector('[data-floating-hero]');
      if (!element) return null;
      
      const rect = element.getBoundingClientRect();
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom
      };
    });
    
    // Get inner element dimensions
    const innerElement = await page.evaluate(() => {
      const element = document.querySelector('[data-floating-hero] .glass-card');
      if (!element) return null;
      
      const rect = element.getBoundingClientRect();
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom
      };
    });
    
    console.log('📦 OUTER CONTAINER (Drag Area):');
    console.log(`  Position: (${Math.round(outerContainer.x)}, ${Math.round(outerContainer.y)})`);
    console.log(`  Size: ${Math.round(outerContainer.width)}x${Math.round(outerContainer.height)}px`);
    console.log(`  Bounds: left=${Math.round(outerContainer.left)}, top=${Math.round(outerContainer.top)}, right=${Math.round(outerContainer.right)}, bottom=${Math.round(outerContainer.bottom)}`);
    
    console.log('\n🎨 INNER ELEMENT (Visual Area):');
    console.log(`  Position: (${Math.round(innerElement.x)}, ${Math.round(innerElement.y)})`);
    console.log(`  Size: ${Math.round(innerElement.width)}x${Math.round(innerElement.height)}px`);
    console.log(`  Bounds: left=${Math.round(innerElement.left)}, top=${Math.round(innerElement.top)}, right=${Math.round(innerElement.right)}, bottom=${Math.round(innerElement.bottom)}`);
    
    // Calculate invisible areas
    const invisibleLeft = Math.max(0, innerElement.left - outerContainer.left);
    const invisibleRight = Math.max(0, outerContainer.right - innerElement.right);
    const invisibleTop = Math.max(0, innerElement.top - outerContainer.top);
    const invisibleBottom = Math.max(0, outerContainer.bottom - innerElement.bottom);
    
    console.log('\n🚫 INVISIBLE DRAG AREAS:');
    console.log(`  Left invisible area: ${Math.round(invisibleLeft)}px`);
    console.log(`  Right invisible area: ${Math.round(invisibleRight)}px`);
    console.log(`  Top invisible area: ${Math.round(invisibleTop)}px`);
    console.log(`  Bottom invisible area: ${Math.round(invisibleBottom)}px`);
    
    // Test clicking in invisible areas
    console.log('\n🧪 Testing clicks in invisible areas...');
    
    // Test left invisible area
    if (invisibleLeft > 0) {
      const testX = outerContainer.left + invisibleLeft / 2;
      const testY = outerContainer.top + outerContainer.height / 2;
      console.log(`\nTesting LEFT invisible area at (${Math.round(testX)}, ${Math.round(testY)})`);
      
      await page.mouse.click(testX, testY);
      console.log('  🖱️ Clicked - should NOT start drag');
    }
    
    // Test right invisible area
    if (invisibleRight > 0) {
      const testX = outerContainer.right - invisibleRight / 2;
      const testY = outerContainer.top + outerContainer.height / 2;
      console.log(`\nTesting RIGHT invisible area at (${Math.round(testX)}, ${Math.round(testY)})`);
      
      await page.mouse.click(testX, testY);
      console.log('  🖱️ Clicked - should NOT start drag');
    }
    
    // Test top invisible area
    if (invisibleTop > 0) {
      const testX = outerContainer.left + outerContainer.width / 2;
      const testY = outerContainer.top + invisibleTop / 2;
      console.log(`\nTesting TOP invisible area at (${Math.round(testX)}, ${Math.round(testY)})`);
      
      await page.mouse.click(testX, testY);
      console.log('  🖱️ Clicked - should NOT start drag');
    }
    
    // Test bottom invisible area
    if (invisibleBottom > 0) {
      const testX = outerContainer.left + outerContainer.width / 2;
      const testY = outerContainer.bottom - invisibleBottom / 2;
      console.log(`\nTesting BOTTOM invisible area at (${Math.round(testX)}, ${Math.round(testY)})`);
      
      await page.mouse.click(testX, testY);
      console.log('  🖱️ Clicked - should NOT start drag');
    }
    
    // Test visible area
    console.log(`\nTesting VISIBLE area at center (${Math.round(innerElement.left + innerElement.width/2)}, ${Math.round(innerElement.top + innerElement.height/2)})`);
    await page.mouse.click(innerElement.left + innerElement.width/2, innerElement.top + innerElement.height/2);
    console.log('  🖱️ Clicked - SHOULD start drag');
    
    // Take screenshot
    console.log('\n📸 Taking screenshot...');
    await page.screenshot({ path: 'debug-floating-hero-drag-area.png', fullPage: true });
    console.log('   Screenshot saved as debug-floating-hero-drag-area.png ✅');
    
    console.log('\n🎉 Drag area debug complete!');
    
  } catch (error) {
    console.error('❌ Error during debugging:', error);
  } finally {
    await browser.close();
  }
}

debugFloatingHeroDragArea().catch(console.error);