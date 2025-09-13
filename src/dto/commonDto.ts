import { Expose } from 'class-transformer';
import {
  IsNotEmpty
} from 'class-validator';


export class PaginationDTO {
  @Expose()
  @IsNotEmpty({ message: 'PAGE_REQUIRED' })
  page!: number;

  @Expose()
  @IsNotEmpty({ message: 'PAGE_SIZE_REQUIRED' })
  pageSize!: number;
}
