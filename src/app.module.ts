import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FibonnaciController } from './fibonnaci/fibonnaci.controller';

@Module({
  imports: [],
  controllers: [AppController, FibonnaciController],
  providers: [AppService],
})
export class AppModule {}
