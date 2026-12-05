const { chromium, uranium, cobalt, fluorite, magnesium, sulphur, metaAlloy, brucite, brookite } = require("items")
const { brine, fluorine } = require("liquids")
const { exponentiation } = require("cores")
const { lavon } = require("planets/lavon")

lavon.techTree = TechTree.nodeRoot("Lavon", exponentiation, true, () => {
	TechTree.nodeProduce(Items.beryllium, () => {
		TechTree.nodeProduce(Items.scrap, () => {})
		TechTree.nodeProduce(brucite, () => {})

		TechTree.nodeProduce(brookite, () => {
			TechTree.nodeProduce(Items.titanium, () => {
				TechTree.nodeProduce(fluorite, () => {
					TechTree.nodeProduce(fluorine, () => {})
				})
				TechTree.nodeProduce(chromium, () => {
					TechTree.nodeProduce(cobalt, () => {
						TechTree.nodeProduce(metaAlloy, () => {})
					})
					TechTree.nodeProduce(uranium, () => {
						TechTree.nodeProduce(Items.fissileMatter, () => {})
					})
				})
			})
		})
		TechTree.nodeProduce(Items.oxide, () => {})

		TechTree.nodeProduce(brine, () => {
			TechTree.nodeProduce(magnesium, () => {
				TechTree.nodeProduce(Items.silicon, () => {})
			})
			TechTree.nodeProduce(sulphur, () => {})
			TechTree.nodeProduce(Liquids.water, () => {
				TechTree.nodeProduce(Liquids.ozone, () => {})
				TechTree.nodeProduce(Liquids.hydrogen, () => {})
			})
		})
	})
})
