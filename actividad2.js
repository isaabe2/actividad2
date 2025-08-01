// Actividad 2: Buscar "acetaminofen" en Farmatodo Colombia, seleccionar el primer producto y validar que contiene "acetaminofen"

const puppeteer = require("puppeteer")

;(async () => {
	const browser = await puppeteer.launch({
		headless: false,
		defaultViewport: null,
	})
	const page = await browser.newPage()

	await page.goto("https://www.farmatodo.com.co", { waitUntil: "networkidle2" })

	await new Promise((resolve) => setTimeout(resolve, 2000))
	const searchSelector = 'input[type="text"]'
	await page.waitForSelector(searchSelector, { visible: true })

	await page.click(searchSelector)
	// writting letter by letter with delay and waiting for the input to contain the full text
	const palabra = "acetaminofen"
	for (let i = 0; i < palabra.length; i++) {
		await page.type(searchSelector, palabra[i], { delay: 200 })
	}
	// waiting for the input to contain the full text before pressing Enter
	await page.waitForFunction(
		(selector, value) =>
			document.querySelector(selector).value.toLowerCase() === value,
		{},
		searchSelector,
		palabra
	)

	await page.keyboard.press("Enter")

	await page.waitForNavigation({ waitUntil: "networkidle2" })

	await page.waitForSelector('a[href*="/producto/"]', {
		timeout: 15000,
	})

	// click on the first product
	const firstProduct = await page.$('a[href*="/producto/"]')
	if (firstProduct) {
		await firstProduct.click()
	} else {
		console.log("❌ No se encontró el primer producto.")
		await browser.close()
		return
	}

	// Validate content
	const content = await page.content()
	if (content.toLowerCase().includes("acetaminofen")) {
		console.log('✅ El producto contiene "acetaminofen"')
	} else {
		console.log("❌ No se encontró acetaminofen en la página")
	}
	await browser.close()
})()
