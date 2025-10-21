import QuizEntity from "../entities/QuizEntity";
import GetQuizsPayload from "../../application/types/GetQuizsPayload";
import GetQuizsResponse from "@/src/post/application/types/GetQuizsResponse";

export const IQuizRepositoryToken = Symbol("IQuizRepository");

export interface IQuizRepository {
  find: (id: number) => Promise<QuizEntity>;
  get: (data: GetQuizsPayload) => Promise<GetQuizsResponse>;
}
