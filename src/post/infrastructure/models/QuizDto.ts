import { Expose } from "class-transformer";
import ResponseDto from "src/core/infrastructure/models/ResponseDto";
import QuizEntity from "@/src/post/domain/entities/QuizEntity";

export default class QuizDto extends ResponseDto<QuizEntity> {
  @Expose()
  id!: number;

  @Expose()
  userId!: number;

  @Expose()
  title!: string;

  @Expose()
  body!: string;

  toDomain() {
    return {
      id: this.id,
      userId: this.userId,
      title: this.title,
      body: this.body,
    };
  }
}
