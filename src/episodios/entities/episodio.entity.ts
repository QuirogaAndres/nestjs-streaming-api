import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Serie } from '../../series/entities/serie.entity';

@Entity()
export class Episodio {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    titulo: string;

    @Column()
    duracion: number;

    @Column()
    numeroCapitulo: number;

    @Column()
    genero: string;

    @Column()
    sinopsis: string;

    @Column()
    urlPortada: string;

    @ManyToOne(() => Serie, serie => serie.episodios, { onDelete: 'CASCADE' })
    serie: Serie;
}
