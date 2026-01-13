import axios from "axios"

const api = axios.create({
  baseURL: "https://opentdb.com",
  timeout: 10000,
})

export default api
