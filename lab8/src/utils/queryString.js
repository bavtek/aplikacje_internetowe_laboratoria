const allowedSort = ["fullName", "city", "year", "createdAt"]

export function buildQueryString({
  city = "",
  fieldOfStudy = "",
  sort = "fullName",
  order = "asc",
  page = 1,
  limit = 10
}) {
  const params = new URLSearchParams()

  if (city.trim()) {
    params.set("city", city.trim())
  }
  if (fieldOfStudy.trim()) {
    params.set("fieldOfStudy", fieldOfStudy.trim())
  }
  if (allowedSort.includes(sort)) {
    params.set("sort", sort)
  }

  params.set("order", order === "desc" ? "desc" : "asc")
  params.set("page", String(page))
  params.set("limit", String(limit))

  return `?${params.toString()}`
}
