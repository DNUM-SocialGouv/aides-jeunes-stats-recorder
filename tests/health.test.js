const request = require("supertest")

const app = require("../server.js")

describe("GET /health", () => {
  it("responds 200 with the date of the last record", async () => {
    await request(app).post("/benefits/").send({
      benefit_id: "health_benefit_id",
      hash_id: "hash_id",
      benefit_index: 1,
      event_type: "show",
      page_total: 1,
      version: 2,
    })

    const response = await request(app).get("/health")

    expect(response.statusCode).toBe(200)
    expect(response.body.status).toBe("ok")
    // The record was just created: less than a minute ago
    expect(Date.now() - new Date(response.body.last_record_at)).toBeLessThan(
      60 * 1000,
    )
  })
})
