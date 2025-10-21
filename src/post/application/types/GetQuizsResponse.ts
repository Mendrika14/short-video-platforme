import QuizEntity from "@/src/post/domain/entities/QuizEntity";

export default interface GetQuizsResponse {
  results: QuizEntity[];
  count: number;
}
