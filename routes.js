const { Router } = require("express")
const bodyParserMiddleware = require("body-parser")
const corsMiddleware = require("cors")

const config = require("./config/config.js")

const benefitsRecordsController = require("./controllers/benefitsRecords.controller.js")
const healthController = require("./controllers/health.controller.js")

const router = Router()

router.use(corsMiddleware(config.corsSettings))
router.use(bodyParserMiddleware.json())

router.get("/health", healthController.getHealth)
router.post("/benefits/", benefitsRecordsController.createBenefitRecord)
router.get(
  "/statistics/",
  benefitsRecordsController.getBenefitsRankingStatistics,
)
router.get("/benefits", benefitsRecordsController.aggregateBenefitEvents)

module.exports = router
