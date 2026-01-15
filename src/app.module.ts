import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FibonnaciController } from './fibonnaci/fibonnaci.controller';
import { FibonnaciService } from './fibonnaci/fibonnaci.service';

@Module({
  imports: [],
  controllers: [AppController, FibonnaciController],
  providers: [AppService, FibonnaciService],
})
export class AppModule {}
