import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const portValue = Number(config.get<string>('DB_PORT', '5432'));

        return {
          type: 'postgres',
          host: config.get<string>('DB_HOST', 'localhost'),
          port: Number.isNaN(portValue) ? 5432 : portValue,
          username: config.get<string>('DB_USER', 'test'),
          password: config.get<string>('DB_PASSWORD', 'test'),
          database: config.get<string>('DB_NAME', 'test'),
          autoLoadEntities: true,
          synchronize: false,
        };
      },
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
