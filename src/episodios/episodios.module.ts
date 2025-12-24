import { Module } from '@nestjs/common';
import { EpisodiosController } from './episodios.controller';
import { EpisodiosService } from './episodios.service';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { Serie } from 'src/series/entities/serie.entity';
import { Episodio } from './entities/episodio.entity';

@Module({
  controllers: [EpisodiosController],
  providers: [EpisodiosService],
  imports: [TypeOrmModule.forFeature([Episodio, Serie])]
})
export class EpisodiosModule { }
