import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Episodio } from '../../episodios/entities/episodio.entity';

@Entity()
export class Serie {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    titulo: string;

    @OneToMany(() => Episodio, (episodio: Episodio) => episodio.serie)
    episodios: Episodio[];
}
