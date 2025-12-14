import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProblemsModule } from './problems/problems.module';
import { SubmissionsModule } from './submissions/submissions.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST', 'database'),
        port: config.get('DB_PORT', 5432),
        username: config.get('DB_USER', 'postgres'),
        password: config.get(
          'DB_PASSWORD',
          config.get('POSTGRES_PASSWORD', 'postgres'),
        ),
        database: config.get('DB_NAME', 'postgres'),
        synchronize: true,
        autoLoadEntities: true,
      }),
    }),
    ProblemsModule,
    SubmissionsModule,
  ],
})
export class AppModule {}
