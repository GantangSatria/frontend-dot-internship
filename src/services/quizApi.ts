import api from "@/services/api"
import { Question } from "@/types/quiz"

interface OpenTDBResponse {
  response_code: number
  results: Question[]
}

export const fetchQuestions = async (): Promise<Question[]> => {
  try {
    const { data } = await api.get<OpenTDBResponse>(
      "/api.php",
      {
        params: {
          amount: 10,
          category: 21,
          difficulty: "easy",
          type: "multiple",
        },
      }
    )

    return data.results
  } catch (error) {
    console.error("Fetch questions error:", error)
    throw new Error("Failed to fetch questions")
  }
}
