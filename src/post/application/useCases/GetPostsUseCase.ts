import {
  IPostRepository,
  IPostRepositoryToken,
} from "@/src/post/domain/specifications/IQuizRepository";
import GetPostsPayload from "@/src/post/application/types/GetQuizsPayload";
import { injectable, inject } from "inversiland";
import { UseCase } from "src/core/application/UseCase";
import GetPostsResponse from "../types/GetQuizsResponse";

@injectable()
export default class GetPostsUseCase
  implements UseCase<GetPostsPayload, Promise<GetPostsResponse>>
{
  constructor(
    @inject(IPostRepositoryToken)
    private readonly postRepository: IPostRepository
  ) {}

  public execute(payload: GetPostsPayload) {
    return this.postRepository.get(payload);
  }
}
