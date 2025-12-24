import { Injectable } from '@nestjs/common';
import { CreateSerieDto } from './dto/create-serie.dto';

@Injectable()
export class SeriesService {
    [x: string]: any;
    findAll() {
        return this.serieRepository.find({
            relations: ['episodios'],
        });
    }

    create(dto: CreateSerieDto) {
        const serie = this.serieRepository.create(dto);
        return this.serieRepository.save(serie);
    }

}
