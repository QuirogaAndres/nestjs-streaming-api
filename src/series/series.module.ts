import { Module } from '@nestjs/common';
import { SeriesController } from './series.controller';
import { SeriesService } from './series.service';
import { Serie } from './entities/serie.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist';


@Module({
  controllers: [SeriesController],
  providers: [SeriesService],
  imports: [TypeOrmModule.forFeature([Serie])]
})
export class SeriesModule { }
