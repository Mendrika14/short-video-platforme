import { getModuleContainer, module } from "inversiland";
import { GetPostsStore } from "./presentation/stores/GetPostsStore/GetPostsStore";
import { FindPostStore } from "./presentation/stores/FindQuizStore/FindQuizStore";
import { IPostRepositoryToken } from "./domain/specifications/IQuizRepository";
import PostRepository from "./infrastructure/implementations/QuizRepository";
import FindPostUseCase from "./application/useCases/FindPostUseCase";
import GetPostsUseCase from "./application/useCases/GetPostsUseCase";

@module({
  providers: [
    {
      provide: IPostRepositoryToken,
      useClass: PostRepository,
    },
    FindPostUseCase,
    GetPostsUseCase,
    {
      useClass: GetPostsStore,
      scope: "Transient",
    },
    {
      useClass: FindPostStore,
      scope: "Transient",
    },
  ],
})
export class PostModule {}

export const postModuleContainer = getModuleContainer(PostModule);
