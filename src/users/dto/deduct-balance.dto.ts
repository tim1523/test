import { Transform } from 'class-transformer';
import { IsNumber, Max, Min } from 'class-validator';

export class DeductBalanceDto {
  @Transform(({ value }) => Number(value))
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(1_000_000)
  amount: number;
}
