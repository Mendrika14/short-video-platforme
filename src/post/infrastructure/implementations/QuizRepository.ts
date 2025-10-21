import GetQuizsPayload from "@/src/post/application/types/GetQuizsPayload";
import { injectable, inject } from "inversiland";
import { IQuizRepository } from "../../domain/specifications/IQuizRepository";
import GetQuizsResponse from "@/src/post/application/types/GetQuizsResponse";
import QuizDto from "../models/QuizDto";
import { plainToInstance } from "class-transformer";
import IHttpClient, {
  IHttpClientToken,
} from "src/core/domain/specifications/IHttpClient";

@injectable()
class QuizRepository implements IQuizRepository {
  private readonly baseUrl = "/quizs";

  constructor(
    @inject(IHttpClientToken) private readonly httpClient: IHttpClient
  ) {}

  public async find(id: number) {
    const response = await this.httpClient.get(`${this.baseUrl}/${id}`);
    const responseDto = plainToInstance(QuizDto, response);

    return responseDto.toDomain();
  }

  public async get({}: GetQuizsPayload): Promise<GetQuizsResponse> {
    const posts = await this.httpClient.get<unknown[]>(this.baseUrl);
    const response: GetQuizsResponse = {
      results: posts.map((post) => plainToInstance(QuizDto, post).toDomain()),
      count: posts.length,
    };

    return response;
  }
}

export default QuizRepository;
