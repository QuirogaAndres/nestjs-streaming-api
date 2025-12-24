import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { SeriesService } from './series.service';
import { CreateSerieDto } from './dto/create-serie.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('series')
export class SeriesController {
    constructor(private readonly seriesService: SeriesService) { }

    @Get()
    findAll() {
        return this.seriesService.findAll();
    }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() dto: CreateSerieDto) {
        return this.seriesService.create(dto);
    }
}
