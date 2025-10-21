import PostEntity from "@/src/post/domain/entities/QuizEntity";

export default interface FindPostStoreState {
  isLoading: boolean;
  post: PostEntity | null;
}
