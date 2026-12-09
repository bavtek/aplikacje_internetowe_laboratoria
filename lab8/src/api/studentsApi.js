import { request } from "./http"

export const studentsApi = {
  list(params = "", options = {}) {
    return request(`/students${params}`, options)
  },
  getById(id, options = {}) {
    return request(`/students/${id}`, options)
  },
  create(student) {
    return request("/students", {
      method: "POST",
      body: JSON.stringify(student)
    })
  },
  update(id, student) {
    return request(`/students/${id}`, {
      method: "PUT",
      body: JSON.stringify(student)
    })
  },
  patch(id, changes) {
    return request(`/students/${id}`, {
      method: "PATCH",
      body: JSON.stringify(changes)
    })
  },
  remove(id) {
    return request(`/students/${id}`, {
      method: "DELETE"
    })
  }
}
