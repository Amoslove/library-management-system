import { IsDateString, IsNotEmpty, Matches } from "class-validator";

export class CreateBookingDto {
  @IsNotEmpty()
  spaceName: string;

  @IsDateString()
  date: string;

  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  startTime: string;

  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  endTime: string;
}
